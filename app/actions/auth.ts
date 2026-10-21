"use server"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

export type LoginState = { message: string }

// Masuk pakai NISN (10 digit) atau email. Akun hasil pendaftaran memakai email asli,
// jadi NISN dicari dulu ke tabel profiles. Akun buatan admin memakai NISN@fkos.local.
export async function signIn(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const id = String(fd.get("nisn") ?? fd.get("id") ?? fd.get("identifier") ?? "").trim()
  const password = String(fd.get("password") ?? "")
  if (!id) return { message: "NISN wajib diisi." }
  if (!password) return { message: "Password wajib diisi." }
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return { message: "Database belum terhubung (cek .env.local)." }

  let email = id.toLowerCase()
  if (!id.includes("@")) {
    if (!/^\d{10}$/.test(id)) return { message: "NISN harus 10 digit angka." }
    email = `${id}@fkos.local`
    try {
      const admin = createAdminClient()
      const { data: prof } = await admin.from("profiles").select("id").eq("nisn", id).maybeSingle()
      if (prof) {
        const { data: u } = await admin.auth.admin.getUserById(prof.id)
        if (u?.user?.email) email = u.user.email
      }
    } catch { /* service role belum diisi: pakai email internal */ }
  }

  const sb = await getServerClient()
  const { error } = await sb.auth.signInWithPassword({ email, password })
  if (error) {
    console.error("LOGIN ERROR:", error.status, error.code, error.message)
    return { message: "NISN atau password salah." }
  }
  redirect("/dashboard")
}

export async function signOut(_fd?: FormData): Promise<void> {
  const sb = await getServerClient()
  await sb.auth.signOut()
  redirect("/login")
}

// Alias supaya file lama yang masih memanggil login/logout tidak error.
export async function login(prev: LoginState, fd: FormData): Promise<LoginState> { return signIn(prev, fd) }
export async function logout(fd?: FormData): Promise<void> { return signOut(fd) }
