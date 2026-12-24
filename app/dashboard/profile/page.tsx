import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { ProfileForm } from "./profile-form"

export default async function ProfilePage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await createAdminClient()
    .from("profiles").select("*").eq("id", user.id).maybeSingle()
  if (!profile) redirect("/login")

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold text-[#0E3B2A] dark:text-zinc-50">Edit Profil</h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-zinc-400">Perbarui data pribadi kamu sebagai pengurus FKOS.</p>
      <ProfileForm profile={profile} />
    </div>
  )
}
