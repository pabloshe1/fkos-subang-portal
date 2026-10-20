import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"

/** Harus login DAN sudah disetujui. RLS di database tetap jadi lapis kedua. */
export async function requireApproved() {
  const supabase = await getServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")
  const { data: profile } = await supabase
    .from("profiles").select("full_name, role, role_app, approval_status, is_active").eq("id", user.id).maybeSingle()
  if (!profile) redirect("/daftar/lengkapi")
  if (profile.approval_status === "rejected") redirect("/ditolak")
  if (profile.approval_status !== "approved" || !profile.is_active) redirect("/menunggu")
  return { user, profile }
}

export async function requireAdmin() {
  const r = await requireApproved()
  if (r.profile.role !== "super_admin") redirect("/dashboard") // kolom `role` = yang dipakai RLS
  return r
}
