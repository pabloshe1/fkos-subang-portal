"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { requireAdmin } from "@/lib/auth/guard"
import { getServerClient } from "@/lib/supabase/server"

const ROLES = ["pengurus", "anggota", "koordinator", "dewan"] as const // role lebih tinggi diatur terpisah

export async function decide(fd: FormData) {
  await requireAdmin()
  const id = z.string().uuid().parse(fd.get("id"))
  const approve = fd.get("decision") === "approve"
  const role = z.enum(ROLES).catch("pengurus").parse(fd.get("role"))

  const supabase = await getServerClient() // sesi admin: RLS + trigger tetap berlaku
  const patch = approve ? { approval_status: "approved", role } : { approval_status: "rejected" }
  const { error } = await supabase.from("profiles").update(patch).eq("id", id)
  if (error) throw new Error("Gagal menyimpan keputusan")
  revalidatePath("/dashboard/persetujuan")
}
