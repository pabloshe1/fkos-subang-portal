import { GoogleButton } from "@/components/auth/google-button"
import Link from "next/link"
import { RegisterForm } from "@/components/auth/register-form"
import { getServerClient } from "@/lib/supabase/server"

export default async function DaftarPage() {
  const supabase = await getServerClient()
  const { data } = await supabase.from("sectors").select("id, name").eq("is_active", true).order("name")
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-10">
      <h1 className="font-display text-3xl font-extrabold text-[#0E3B2A]">Daftar FKOS</h1>
      <p className="mb-6 mt-1 text-sm text-gray-600">Buat akun, lalu tunggu persetujuan admin.</p>
      <RegisterForm sectors={data ?? []} />
      <div className="my-5 flex items-center gap-3 text-xs text-gray-400"><span className="h-px flex-1 bg-gray-200" />atau<span className="h-px flex-1 bg-gray-200" /></div>
      <GoogleButton />
      <p className="mt-6 text-center text-sm">Sudah punya akun? <Link href="/login" className="font-semibold text-[#1F7A4D] underline">Masuk</Link></p>
    </main>
  )
}
