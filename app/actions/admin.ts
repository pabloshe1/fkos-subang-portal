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


function tglWib(s: string): string | null {
  if (!s) return null
  const x = s.length === 16 ? s + ":00" : s
  return new Date(x + "+07:00").toISOString()
}

function parseUrls(fd: FormData): string[] {
  const raw = fd.get("image_urls")
  let urls: string[] = []
  if (raw) { try { urls = JSON.parse(String(raw)) } catch { urls = [] } }
  return Array.isArray(urls) ? urls : []
}

export async function createNews(fd: FormData): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  try {
    const data: Record<string, any> = {}
    for (const [k, v] of fd.entries()) {
      if (k === "image_urls" || k === "news_id") continue
      data[k] = v instanceof File ? "" : String(v)
    }
    if (!data.title) return { ok: false, error: "judul kosong" }
    if (!data.slug) data.slug = String(data.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    if (!data.excerpt && data.content) data.excerpt = String(data.content).slice(0, 150) + "..."
    const tglKegiatan = tglWib(String(fd.get("published_at") ?? ""))
    if (tglKegiatan) data.published_at = tglKegiatan
    else if (data.status === "published" && !data.published_at) data.published_at = new Date().toISOString()
    data.is_featured = data.is_featured === "on" || data.is_featured === "true"

    const urls = parseUrls(fd)
    if (!data.cover_url && urls.length > 0) data.cover_url = urls[0]

    const { data: newsData, error: newsError } = await serviceClient().from("news_posts").insert(data).select().single()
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

export async function updateNews(fd: FormData): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  try {
    const id = String(fd.get("news_id"))
    if (!id) return { ok: false, error: "ID berita tidak ditemukan" }

    const data: Record<string, any> = {}
    for (const [k, v] of fd.entries()) {
      if (k === "image_urls" || k === "news_id") continue
      data[k] = v instanceof File ? "" : String(v)
    }
    data.is_featured = data.is_featured === "on" || data.is_featured === "true"

    const tglEdit = tglWib(String(fd.get("published_at") ?? ""))
    if (tglEdit) data.published_at = tglEdit
    else delete data.published_at

    const urls = parseUrls(fd)
    if (!data.cover_url && urls.length > 0) data.cover_url = urls[0]

    const { error: updateError } = await serviceClient().from("news_posts").update(data).eq("id", id)
    if (updateError) return { ok: false, error: updateError.message }

    // Sinkronkan galeri: selalu sesuai imageUrls yang dikirim (bisa nambah, ngurangin, atau hapus semua)
    await serviceClient().from("news_images").delete().eq("news_id", id)
    if (urls.length > 0) {
      const rows = urls.map((url, idx) => ({ news_id: id, url, sort_order: idx }))
      const { error: imgError } = await serviceClient().from("news_images").insert(rows)
      if (imgError) return { ok: false, error: "berita update, tapi galeri gagal: " + imgError.message }
    }

    revalidatePath("/dashboard/berita")
    revalidatePath("/")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "unknown error" }
  }
}

export async function deleteNews(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  if (!id) return { ok: false, error: "id kosong" }
  try {
    await serviceClient().from("news_images").delete().eq("news_id", id)
    const { error } = await serviceClient().from("news_posts").delete().eq("id", id)
    if (error) return { ok: false, error: error.message }
    revalidatePath("/dashboard/berita")
    revalidatePath("/")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "unknown error" }
  }
}

export async function saveHeroPhoto(url: string): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  try {
    if (!url) return { ok: false, error: "url kosong" }
    await serviceClient().from("hero_photo").delete().not("id", "is", null)
    const { error } = await serviceClient().from("hero_photo").insert({ url })
    if (error) return { ok: false, error: error.message }
    revalidatePath("/")
    revalidatePath("/dashboard/hero")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "unknown" }
  }
}

export async function deleteHeroPhoto(): Promise<{ ok: boolean; error?: string }> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "bukan super admin" }
  try {
    await serviceClient().from("hero_photo").delete().not("id", "is", null)
    revalidatePath("/")
    revalidatePath("/dashboard/hero")
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || "unknown" }
  }
}
