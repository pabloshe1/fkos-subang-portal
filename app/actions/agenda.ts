"use server"
import { revalidatePath } from "next/cache"
import { createClient } from "@supabase/supabase-js"
import { getServerClient } from "@/lib/supabase/server"

function serviceClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })
}

async function requireSuperAdmin(): Promise<boolean> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return false
  const { data: profile } = await sb.from("profiles").select("role, role_app").eq("id", user.id).single()
  return profile?.role === "super_admin" || profile?.role_app === "super_admin"
}

// Input datetime-local tanpa zona dianggap WIB
function wib(s: string): string | null {
  if (!s) return null
  const x = s.length === 16 ? s + ":00" : s
  return new Date(x + "+07:00").toISOString()
}

function toRow(fd: FormData) {
  const str = (k: string) => String(fd.get(k) ?? "").trim()
  return {
    title: str("title"),
    type: str("type") || "Lainnya",
    starts_at: wib(str("starts_at")),
    ends_at: wib(str("ends_at")),
    location: str("location") || null,
    description: str("description") || null,
    cover_url: str("cover_url") || null,
    is_public: fd.get("is_public") === "on",
  }
}

type Res = { ok: boolean; error?: string }

export async function createAgenda(fd: FormData): Promise<Res> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  const row = toRow(fd)
  if (!row.title || !row.starts_at) return { ok: false, error: "judul dan waktu mulai wajib diisi" }
  const { error } = await serviceClient().from("events").insert({ ...row, status: "upcoming" })
  if (error) return { ok: false, error: error.message }
  revalidatePath("/")
  revalidatePath("/dashboard/agenda")
  return { ok: true }
}

export async function updateAgenda(fd: FormData): Promise<Res> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  const id = String(fd.get("event_id") ?? "")
  if (!id) return { ok: false, error: "ID kegiatan tidak ditemukan" }
  const row = toRow(fd)
  if (!row.title || !row.starts_at) return { ok: false, error: "judul dan waktu mulai wajib diisi" }
  const { error } = await serviceClient().from("events").update(row).eq("id", id)
  if (error) return { ok: false, error: error.message }
  revalidatePath("/")
  revalidatePath("/dashboard/agenda")
  return { ok: true }
}

export async function deleteAgenda(id: string): Promise<Res> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  if (!id) return { ok: false, error: "id kosong" }
  const admin = serviceClient()
  const { count } = await admin.from("attendances").select("id", { count: "exact", head: true }).eq("event_id", id)
  if ((count ?? 0) > 0) {
    return { ok: false, error: `dipakai presensi (${count} absen), tidak bisa dihapus. Matikan centang tampil di publik saja.` }
  }
  const { error } = await admin.from("events").delete().eq("id", id)
  if (error) return { ok: false, error: error.message }
  revalidatePath("/")
  revalidatePath("/dashboard/agenda")
  return { ok: true }
}
