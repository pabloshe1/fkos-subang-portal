"use server"
import { getPublicClient } from "@/lib/supabase/public"
import { partnershipSchema, type FormState } from "@/lib/validators/partnership"

export async function submitPartnership(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot: kolom "website" tersembunyi; bot yang mengisinya pura-pura kita terima.
  if (fd.get("website")) return { ok: true, message: "Terima kasih, pesan kamu sudah kami terima." }
  const parsed = partnershipSchema.safeParse(Object.fromEntries(fd))
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message
    return { ok: false, message: "Ada isian yang perlu diperbaiki.", errors }
  }
  const sb = getPublicClient()
  if (!sb) return { ok: false, message: "Layanan belum terhubung ke database. Coba lagi nanti." }
  const { phone, ...rest } = parsed.data
  const { error } = await sb.from("partnership_requests").insert({ ...rest, phone: phone || null })
  if (error) return { ok: false, message: "Gagal mengirim. Coba lagi sebentar lagi." }
  return { ok: true, message: "Terima kasih! Pesan kamu sudah masuk dan akan dibalas lewat email." }
}
