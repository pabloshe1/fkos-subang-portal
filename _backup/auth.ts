"use server"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"

export type AuthState = { error?: string }

const NISN_RE = /^\d{10}$/

export async function login(_prev: AuthState, fd: FormData): Promise<AuthState> {
  const idRaw = String(fd.get("id") ?? "").trim()
  const password = String(fd.get("password") ?? "")
  if (!idRaw || !password) return { error: "Isi NISN/email dan password." }

  // NISN 10 digit -> email internal; selain itu dianggap email.
  const email = NISN_RE.test(idRaw) ? `${idRaw}@fkos.local` : idRaw

  const sb = await getServerClient()
  const { error } = await sb.auth.signInWithPassword({ email, password })
  if (error) return { error: "NISN/email atau password salah." }

  // Satu instance sb dipakai lagi -> sesi hasil signIn sudah terbaca (RLS aktif).
  const { data: prof } = await sb
    .from("profiles")
    .select("must_change_password, is_active")
    .eq("id", (await sb.auth.getUser()).data.user!.id)
    .single()

  if (prof && prof.is_active === false) {
    await sb.auth.signOut()
    return { error: "Akun belum disetujui pengurus. Hubungi admin." }
  }
  if (prof?.must_change_password) return redirect("/ubah-password")
  return redirect("/dashboard")
}

export async function logout(_fd?: FormData): Promise<void> {
  const sb = await getServerClient()
  await sb.auth.signOut()
  return redirect("/")
}
