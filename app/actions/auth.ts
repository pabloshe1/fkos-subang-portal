"use server"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"

export type LoginState = { message: string }

export async function signIn(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const id = String(fd.get("username") ?? "").trim().toLowerCase()
  const password = String(fd.get("password") ?? "")
  if (!id || !password) return { message: "ID Akun dan password wajib diisi." }
  const sb = await getServerClient()
  const { error } = await sb.auth.signInWithPassword({ email: id.includes("@") ? id : `${id}@fkos.local`, password })
  if (error) return { message: "ID Akun atau password salah." }
  redirect("/dashboard")
}
export async function signOut(_fd?: FormData): Promise<void> {
  const sb = await getServerClient()
  await sb.auth.signOut()
  redirect("/login")
}
export async function login(prev: LoginState, fd: FormData): Promise<LoginState> { return signIn(prev, fd) }
export async function logout(fd?: FormData): Promise<void> { return signOut(fd) }
