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
  const data: Record<string, string> = {}
  for (const [k, v] of fd.entries()) data[k] = String(v)
  if (!data.title) return
  if (!data.slug) data.slug = String(data.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  const { error } = await serviceClient().from("news_posts").insert(data)
  if (error) console.error("createNews error:", error.message)
  revalidatePath("/dashboard/berita")
}
