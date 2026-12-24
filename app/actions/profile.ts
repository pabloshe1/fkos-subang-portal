"use server"
import { revalidatePath } from "next/cache"
import { createClient } from "@supabase/supabase-js"
import { getServerClient } from "@/lib/supabase/server"

function serviceClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })
}

export type ProfileState = { ok: boolean; error?: string }

export async function updateProfile(fd: FormData): Promise<ProfileState> {
  try {
    const sb = await getServerClient()
    const { data: { user } } = await sb.auth.getUser()
    if (!user) return { ok: false, error: "Sesi habis, silakan login ulang." }

    const str = (k: string) => String(fd.get(k) ?? "").trim()
    const row: Record<string, string | null> = {
      nickname: str("nickname") || null,
      school: str("school") || null,
      nisn: str("nisn") || null,
      phone: str("phone") || null,
      contact_email: str("contact_email") || null,
      jabatan: str("jabatan") || null,
      department: str("department") || null,
    }
    const avatar = str("avatar_url")
    if (avatar) row.avatar_url = avatar

    const { error } = await serviceClient().from("profiles").update(row).eq("id", user.id)
    if (error) return { ok: false, error: error.message }

    revalidatePath("/dashboard", "layout")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "Terjadi kesalahan" }
  }
}
