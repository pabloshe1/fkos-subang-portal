"use server"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"

export type PwState = { error?: string }

export async function changePassword(_prev: PwState, fd: FormData): Promise<PwState> {
  const pw = String(fd.get("password") ?? "")
  const pw2 = String(fd.get("confirm") ?? "")
  if (pw.length < 8) return { error: "Password minimal 8 karakter." }
  if (pw !== pw2) return { error: "Konfirmasi password tidak sama." }

  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return { error: "Sesi habis. Masuk ulang." }

  const { error } = await sb.auth.updateUser({ password: pw })
  if (error) return { error: "Gagal mengganti password. Coba lagi." }

  await sb.from("profiles").update({ must_change_password: false }).eq("id", user.id)
  return redirect("/dashboard")
}
