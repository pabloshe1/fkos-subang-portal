import { redirect } from "next/navigation"
import { CompleteProfileForm } from "@/components/auth/complete-profile-form"
import { getServerClient } from "@/lib/supabase/server"

export default async function LengkapiPage() {
  const supabase = await getServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")
  const { data: p } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle()
  if (p) redirect("/menunggu")
  const { data: sectors } = await supabase.from("sectors").select("id, name").eq("is_active", true).order("name")
  const name = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : ""
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-10">
      <h1 className="font-display text-3xl font-extrabold text-[#0E3B2A]">Lengkapi data</h1>
      <p className="mb-6 mt-1 text-sm text-gray-600">Masuk sebagai {user.email}. Isi NISN agar admin FKOS bisa memverifikasi kamu.</p>
      <CompleteProfileForm defaultName={name} sectors={sectors ?? []} />
    </main>
  )
}
