"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

export type AuthState = { step?: "otp"; email?: string; error?: string; fieldErrors?: Record<string, string> }

const registerSchema = z.object({
  full_name: z.string().trim().min(3, "Nama minimal 3 huruf").max(100),
  nisn: z.string().trim().regex(/^\d{10}$/, "NISN harus 10 digit angka"),
  email: z.string().trim().toLowerCase().email("Format email belum benar").max(150),
  password: z.string().min(8, "Kata sandi minimal 8 karakter").max(72),
  sector_id: z.string().optional(),
})

export async function register(_: AuthState, fd: FormData): Promise<AuthState> {
  const p = registerSchema.safeParse(Object.fromEntries(fd))
  if (!p.success) {
    const fieldErrors: Record<string, string> = {}
    for (const i of p.error.issues) fieldErrors[String(i.path[0])] ??= i.message
    return { fieldErrors }
  }
  const { email, password, nisn, full_name, sector_id } = p.data

  // Pra-cek NISN supaya pesan errornya jelas (error trigger dari Supabase Auth itu generik).
  const admin = createAdminClient()
  const { data: dup } = await admin.from("profiles").select("id").eq("nisn", nisn).maybeSingle()
  if (dup) return { error: "NISN ini sudah terdaftar. Coba masuk, atau hubungi pengurus kalau merasa belum pernah daftar." }

  const supabase = await getServerClient()
  const { data, error } = await supabase.auth.signUp({
    email, password,
    options: { data: { self_register: true, nisn, full_name, ...(sector_id ? { sector_id } : {}) } },
  })
  if (error) {
    console.error("REGISTER ERROR:", error.status, error.code, error.message)
    const msg = error.message.toLowerCase()
    if (error.status === 429 || msg.includes("rate limit")) return { error: "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi." }
    if (msg.includes("password")) return { error: "Kata sandi terlalu pendek atau lemah. Coba yang lebih panjang." }
    if (msg.includes("already")) return { error: "Email ini sudah terdaftar. Coba masuk." }
    if (msg.includes("database error")) return { error: "Server gagal menyimpan akun. Hubungi admin FKOS." }
    return { error: "Pendaftaran gagal. Periksa isian lalu coba lagi." }
  }
  if (data.user && data.user.identities?.length === 0) return { error: "Email ini sudah terdaftar. Coba masuk." }

  if (data.session) redirect("/menunggu")   // "Confirm email" OFF: langsung ke tahap tunggu
  return { step: "otp", email }             // "Confirm email" ON: minta kode dari email
}

export async function verifyOtp(_: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") ?? "")
  const token = String(fd.get("token") ?? "").replace(/\s/g, "")
  if (!/^\d{6,10}$/.test(token)) return { step: "otp", email, error: "Kode terdiri dari 6 sampai 10 angka." }
  const supabase = await getServerClient()
  const { error } = await supabase.auth.verifyOtp({ email, token, type: "signup" })
  if (error) return { step: "otp", email, error: "Kode salah atau sudah kedaluwarsa." }
  redirect("/menunggu")
}

export async function resendOtp(email: string) {
  const supabase = await getServerClient()
  await supabase.auth.resend({ type: "signup", email })
}
