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
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single()
  return profile?.role === "super_admin"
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

export async function createNews(fd: FormData): Promise<void> {
  if (!(await requireSuperAdmin())) return
  
  const data: Record<string, any> = {}
  for (const [k, v] of fd.entries()) data[k] = String(v)
  
  if (!data.title) return
  
  // Generate slug otomatis
  if (!data.slug) data.slug = String(data.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  
  // Auto excerpt kalau kosong
  if (!data.excerpt && data.content) data.excerpt = String(data.content).slice(0, 150) + "..."
  
  // Set published_at kalau status publish
  if (data.status === "published" && !data.published_at) data.published_at = new Date().toISOString()
  
  // Insert berita utama
  const { data: newsData, error: newsError } = await serviceClient()
    .from("news_posts")
    .insert(data)
    .select()
    .single()
    
  if (newsError) {
    console.error("createNews error:", newsError.message)
    return
  }
  
  // Insert galeri gambar kalau ada
  const imageUrlsRaw = fd.get("image_urls") as string | null
  if (imageUrlsRaw && newsData?.id) {
    try {
      const urls: string[] = JSON.parse(imageUrlsRaw)
      const imagesToInsert = urls.map((url, idx) => ({
        news_id: newsData.id,
        url,
        sort_order: idx
      }))
      
      if (imagesToInsert.length > 0) {
        const { error: imgError } = await serviceClient()
          .from("news_images")
          .insert(imagesToInsert)
        if (imgError) console.error("insert images error:", imgError.message)
      }
    } catch (e) {
      console.error("Parse image URLs error:", e)
    }
  }
  
  revalidatePath("/dashboard/berita")
  revalidatePath("/")
}
