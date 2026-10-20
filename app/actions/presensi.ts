"use server"
import { revalidatePath } from "next/cache"
import { getServerClient } from "@/lib/supabase/server"

export async function checkIn(fd: FormData): Promise<{ error?: string; success?: boolean }> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { error: "Harus login dulu" }

  const eventId = String(fd.get("event_id") ?? "").trim()
  const code = String(fd.get("attendance_code") ?? "").trim().toUpperCase()

  if (!eventId || !code) return { error: "Data tidak lengkap" }

  const { data: event } = await sb.from("events").select("attendance_code").eq("id", eventId).single()
  if (!event || event.attendance_code !== code) return { error: "Kode presensi salah" }

  const { error: insertError } = await sb.from("attendance").insert({ event_id: eventId, user_id: user.id })
  if (insertError) {
    if (insertError.code === '23505') return { error: "Kamu sudah presensi di event ini" }
    return { error: "Gagal melakukan presensi" }
  }

  revalidatePath("/dashboard/presensi")
  return { success: true }
}

export async function createEvent(fd: FormData): Promise<{ error?: string; success?: boolean }> {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { error: "Harus login dulu" }

  const { data: profile } = await sb.from("profiles").select("role_app").eq("id", user.id).single()
  if (profile?.role_app !== 'super_admin') return { error: "Akses ditolak" }

  const title = String(fd.get("title") ?? "").trim()
  const location = String(fd.get("location") ?? "").trim()
  const starts_at = String(fd.get("starts_at") ?? "").trim()
  const attendance_code = String(fd.get("attendance_code") ?? "").trim().toUpperCase()
  const description = String(fd.get("description") ?? "").trim()

  if (!title || !starts_at || !attendance_code) return { error: "Judul, waktu, dan kode wajib diisi" }

  const { error } = await sb.from("events").insert({ title, location, starts_at, attendance_code, description, status: 'upcoming' })
  if (error) return { error: "Gagal membuat event" }

  revalidatePath("/dashboard/events")
  return { success: true }
}
