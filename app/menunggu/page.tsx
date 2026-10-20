import { redirect } from "next/navigation"
import { signOut } from "@/app/actions/auth"
import { getServerClient } from "@/lib/supabase/server"

export default async function MenungguPage() {
  const supabase = await getServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")
  const { data: p } = await supabase.from("profiles").select("full_name, approval_status, is_active").eq("id", user.id).single()
  if (p?.approval_status === "approved" && p.is_active) redirect("/dashboard")

  if (!p) redirect("/daftar/lengkapi")
  const rejected = p?.approval_status === "rejected"
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 text-center">
      <h1 className="font-display text-3xl font-extrabold text-[#0E3B2A]">{rejected ? "Pendaftaran belum bisa diterima" : "Menunggu persetujuan"}</h1>
      <p className="mt-3 text-gray-600">
        {rejected
          ? "Admin FKOS belum menyetujui pendaftaran ini. Hubungi pengurus kalau menurut kamu ini keliru."
          : `Halo${p?.full_name ? `, ${p.full_name}` : ""}. Akun kamu sudah dibuat dan sedang diperiksa admin FKOS. Muat ulang halaman ini nanti.`}
      </p>
      <form action={signOut} className="mt-8"><button className="text-sm text-[#1F7A4D] underline">Keluar</button></form>
    </main>
  )
}
