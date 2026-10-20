"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import type { AuthState } from "@/app/actions/register"

const schema = z.object({
  full_name: z.string().trim().min(3, "Nama minimal 3 huruf").max(100),
  nisn: z.string().trim().regex(/^\d{10}$/, "NISN harus 10 digit angka"),
  sector_id: z.string().optional(),
})

// Untuk akun Google: profil dibuat di sini, SELALU berstatus pending.
export async function completeProfile(_: AuthState, fd: FormData): Promise<AuthState> {
  const supabase = await getServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const p = schema.safeParse(Object.fromEntries(fd))
  if (!p.success) {
    const fieldErrors: Record<string, string> = {}
    for (const i of p.error.issues) fieldErrors[String(i.path[0])] ??= i.message
    return { fieldErrors }
  }
  const { full_name, nisn, sector_id } = p.data

  const admin = createAdminClient()
  const { data: existing } = await admin.from("profiles").select("id").eq("id", user.id).maybeSingle()
  if (existing) redirect("/menunggu")
  const { data: dup } = await admin.from("profiles").select("id").eq("nisn", nisn).maybeSingle()
  if (dup) return { error: "NISN ini sudah terdaftar. Hubungi pengurus kalau merasa belum pernah daftar." }

  const { error } = await admin.from("profiles").insert({
    id: user.id, nisn, full_name, sector_id: sector_id || null,
    member_type: "aktif", role: "anggota", approval_status: "pending", must_change_password: false,
  })
  if (error) return { error: "Gagal menyimpan data. Coba lagi." }
  redirect("/menunggu")
}
