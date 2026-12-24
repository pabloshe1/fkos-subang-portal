"use server"
import { revalidatePath } from "next/cache"
import { getServerClient } from "@/lib/supabase/server"
import { createClient } from "@supabase/supabase-js"
import { redirect } from "next/navigation"

export type ProfileState = { message: string; ok?: boolean }

export async function updateProfile(_prev: ProfileState, fd: FormData): Promise<ProfileState> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const fields: Record<string, string | null> = {}
  for (const key of ["nickname", "school", "phone", "email_contact", "position_title", "department_slug"]) {
    const v = String(fd.get(key) ?? "").trim()
    fields[key] = v || null
  }

  // Handle upload avatar
  const file = fd.get("avatar") as File | null
  if (file && file.size > 0) {
    if (file.size > 2 * 1024 * 1024) return { message: "Foto maksimal 2 MB." }
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return { message: "Format harus JPG/PNG/WebP." }
    const ext = file.name.split(".").pop() || "jpg"
    const path = `${user.id}/avatar-${Date.now()}.${ext}`
    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { error: upErr } = await admin.storage.from("avatars").upload(path, file, { upsert: true })
    if (upErr) return { message: "Gagal upload foto: " + upErr.message }
    fields.avatar_url = admin.storage.from("avatars").getPublicUrl(path).data.publicUrl
  }

  const { error } = await sb.from("profiles").update(fields).eq("id", user.id)
  if (error) return { message: "Gagal simpan: " + error.message }

  revalidatePath("/dashboard/profile")
  revalidatePath("/dashboard/id-card")
  revalidatePath("/dashboard")
  return { message: "Profil berhasil disimpan!", ok: true }
}
