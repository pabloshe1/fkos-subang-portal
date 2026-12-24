import { getServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { IdCard } from "./id-card-view"

export default async function IdCardPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await sb.from("profiles").select("*").eq("id", user.id).single()

  return (
    <div className="mx-auto max-w-md space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0E3B2A] dark:text-emerald-50">Kartu Identitas Digital</h1>
        <p className="text-sm text-gray-600 dark:text-emerald-100/70">Tunjukkan QR ini saat presensi kegiatan atau verifikasi kepengurusan.</p>
      </div>
      <IdCard profile={profile} />
      <p className="text-center text-xs text-gray-500 dark:text-emerald-100/50">
        Screenshot kartu ini atau bagikan link portal untuk scan QR dari perangkat lain.
      </p>
    </div>
  )
}
