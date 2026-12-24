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
  return (profile?.role === "super_admin" || profile?.role_app === "super_admin")
}

export async function approveUser(fd: FormData): Promise<void> {
  if (!(await requireSuperAdmin())) return
  const userId = String(fd.get("userId") ?? "")
  if (!userId) return
  await serviceClient().from("profiles").update({ status: "active" }).eq("id", userId)
  revalidatePath("/dashboard/admin/approval")
}

export async function rejectUser(fd: FormData): Promise<void> {
  if (!(await requireSuperAdmin())) return
  const userId = String(fd.get("userId") ?? "")
  if (!userId) return
  const admin = serviceClient()
  await admin.from("profiles").delete().eq("id", userId)
  await admin.auth.admin.deleteUser(userId)
  revalidatePath("/dashboard/admin/approval")
}

export async function createDepartment(fd: FormData): Promise<void> {
  if (!(await requireSuperAdmin())) return
  const data: Record<string, string> = {}
  for (const [k, v] of fd.entries()) data[k] = String(v)
  if (!data.name) return
  const { error } = await serviceClient().from("departments").insert(data)
  if (error) console.error("createDepartment error:", error.message)
  revalidatePath("/dashboard/admin")
}

export async function createNews(fd: FormData): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  try {
    const data: Record<string, any> = {}
    for (const [k, v] of fd.entries()) {
      if (k === "image_urls") continue
      data[k] = v instanceof File ? "" : String(v)
    }
    if (!data.title) return { ok: false, error: "judul kosong" }
    if (!data.slug) data.slug = String(data.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    if (!data.excerpt && data.content) data.excerpt = String(data.content).slice(0, 150) + "..."
    if (data.status === "published" && !data.published_at) data.published_at = new Date().toISOString()

    const raw = fd.get("image_urls")
    let urls: string[] = []
    if (raw) { try { urls = JSON.parse(String(raw)) } catch { urls = [] } }
    if (!Array.isArray(urls)) urls = []
    if (!data.cover_url && urls.length > 0) data.cover_url = urls[0]

    const { data: newsData, error: newsError } = await serviceClient()
      .from("news_posts").insert(data).select().single()
    if (newsError) return { ok: false, error: newsError.message }

    if (urls.length > 0 && newsData?.id) {
      const rows = urls.map((url, idx) => ({ news_id: newsData.id, url, sort_order: idx }))
      const { error: imgError } = await serviceClient().from("news_images").insert(rows)
      if (imgError) return { ok: false, error: "berita masuk, tapi galeri gagal: " + imgError.message }
    }

    revalidatePath("/dashboard/berita")
    revalidatePath("/")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "unknown error" }
  }
}
