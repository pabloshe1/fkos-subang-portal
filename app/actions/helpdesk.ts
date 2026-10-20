"use server"
import { revalidatePath } from "next/cache"
import { getServerClient } from "@/lib/supabase/server"

export async function createTicket(fd: FormData): Promise<{ error?: string; success?: boolean }> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  
  if (!user) return { error: "Harus login dulu" }

  const title = String(fd.get("title") ?? "").trim()
  const description = String(fd.get("description") ?? "").trim()
  const category = String(fd.get("category") ?? "umum")

  if (!title || !description) return { error: "Judul dan deskripsi wajib diisi" }

  const { error: insertError } = await sb.from("helpdesk_tickets").insert({
    user_id: user.id,
    title,
    description,
    category,
    status: "open"
  })

  if (insertError) return { error: "Gagal membuat tiket" }

  revalidatePath("/dashboard/helpdesk")
  return { success: true }
}
