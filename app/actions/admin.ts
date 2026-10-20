"use server"
import { revalidatePath } from "next/cache"
import { getServerClient } from "@/lib/supabase/server"

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export async function createNews(fd: FormData): Promise<{ error?: string; success?: boolean }> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { error: "Harus login" }
  const { data: profile } = await sb.from("profiles").select("role_app").eq("id", user.id).single()
  if (profile?.role_app !== 'super_admin') return { error: "Akses ditolak" }

  const title = String(fd.get("title") ?? "").trim()
  const content = String(fd.get("content") ?? "").trim()
  const status = String(fd.get("status") ?? "draft").trim()
  if (!title) return { error: "Judul wajib diisi" }

  const { error } = await sb.from("news_posts").insert({
    title, slug: slugify(title) + '-' + Date.now(), content, status, author_id: user.id
  })
  if (error) return { error: "Gagal membuat berita" }
  revalidatePath("/dashboard/berita")
  return { success: true }
}

export async function createDepartment(fd: FormData): Promise<{ error?: string; success?: boolean }> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { error: "Harus login" }
  const { data: profile } = await sb.from("profiles").select("role_app").eq("id", user.id).single()
  if (profile?.role_app !== 'super_admin') return { error: "Akses ditolak" }

  const name = String(fd.get("name") ?? "").trim()
  const description = String(fd.get("description") ?? "").trim()
  if (!name) return { error: "Nama departemen wajib diisi" }

  const { error } = await sb.from("departments").insert({ name, description })
  if (error) return { error: "Gagal membuat departemen" }
  revalidatePath("/dashboard/admin")
  return { success: true }
}
