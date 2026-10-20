import { redirect } from "next/navigation"
import { XCircle } from "lucide-react"
import { getServerClient } from "@/lib/supabase/server"
import { signOut } from "@/app/actions/auth"

export default async function DitolakPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await sb
    .from("profiles").select("full_name, approval_status").eq("id", user.id).maybeSingle()
  if (!profile) redirect("/daftar/lengkapi")
  if (profile.approval_status === "approved") redirect("/dashboard")
  if (profile.approval_status !== "rejected") redirect("/menunggu")

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col items-center justify-center px-6 py-10 text-center">
      <XCircle className="h-14 w-14 text-red-600" aria-hidden />
      <h1 className="mt-5 font-display text-3xl font-extrabold text-[#0E3B2A]">Pendaftaran ditolak</h1>
      <p className="mt-3 text-gray-600">
        Halo, {profile.full_name}. Maaf, pendaftaran akunmu belum disetujui admin FKOS.
        Kalau menurutmu ini keliru, hubungi Dewan Pengurus FKOS.
      </p>
      <form action={signOut} className="mt-8 w-full">
        <button type="submit" className="w-full rounded-xl bg-[#0E3B2A] px-6 py-3.5 font-semibold text-white transition hover:brightness-125">
          Kembali ke halaman login
        </button>
      </form>
    </main>
  )
}
