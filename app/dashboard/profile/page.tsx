import { getServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ProfileForm } from "./profile-form"

export default async function ProfilePage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await sb.from("profiles").select("*").eq("id", user.id).single()

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0E3B2A] dark:text-emerald-50">Edit Profil</h1>
        <p className="text-sm text-gray-600 dark:text-emerald-100/70">Perbarui data pribadi kamu sebagai pengurus FKOS.</p>
      </div>
      <ProfileForm profile={profile} />
    </div>
  )
}
