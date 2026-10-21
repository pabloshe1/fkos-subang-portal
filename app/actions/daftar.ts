"use server"
import { redirect } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

export type DaftarState = { message: string }

export async function register(_prev: DaftarState, fd: FormData): Promise<DaftarState> {
  const nisn = String(fd.get("nisn") ?? "").trim()
  const full_name = String(fd.get("full_name") ?? "").trim()
  const school = String(fd.get("school") ?? "").trim()
  const password = String(fd.get("password") ?? "")

  if (!/^\d{10}$/.test(nisn)) return { message: "NISN harus 10 digit angka." }
  if (full_name.length < 3) return { message: "Nama lengkap wajib diisi." }
  if (!school) return { message: "Asal sekolah wajib diisi." }
  if (password.length < 6) return { message: "Password minimal 6 karakter." }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !service) return { message: "Server belum terhubung ke database. Cek .env.local." }

  const admin = createClient(url, service, { auth: { persistSession: false } })

  const { data, error } = await admin.auth.admin.createUser({
    email: `${nisn}@fkos.local`,
    password,
    email_confirm: true,
    user_metadata: { full_name, school, nisn },
  })
  if (error) {
    if (error.message.toLowerCase().includes("already")) return { message: "NISN ini sudah terdaftar. Silakan login atau hubungi pengurus." }
    return { message: "Gagal membuat akun. Coba lagi sebentar lagi." }
  }

  const { error: pErr } = await admin.from("profiles").insert({
    id: data.user.id,
    nisn,
    full_name,
    school,
    role: "pengurus",
    status: "pending",
  })
  if (pErr) {
    await admin.auth.admin.deleteUser(data.user.id)
    return { message: "Gagal menyimpan profil. Coba lagi." }
  }

  redirect("/menunggu")
}
