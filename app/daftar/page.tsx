"use client"
import Link from "next/link"
import { useActionState } from "react"
import { register, type DaftarState } from "@/app/actions/daftar"

const init: DaftarState = { message: "" }
const field = "w-full rounded-xl border border-[#0E3B2A]/20 bg-white px-4 py-3 text-[#0E3B2A] placeholder:text-[#0E3B2A]/40 focus:border-[#0E3B2A] focus:outline-none"

export default function DaftarPage() {
  const [s, action, pending] = useActionState(register, init)
  return (
    <main className="grid min-h-screen place-items-center bg-[#E8F1EB] px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/login" className="mb-6 inline-block text-sm font-semibold text-[#0E3B2A] hover:underline">&larr; Kembali ke login</Link>
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="text-3xl font-extrabold text-[#0E3B2A]">Daftar Akun Pengurus</h1>
          <p className="mt-2 text-sm text-[#0E3B2A]/70">Akun baru harus disetujui dulu oleh Super Admin sebelum bisa masuk dashboard.</p>
          <form action={action} className="mt-6 space-y-4" noValidate>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#0E3B2A]">NISN</label>
              <input name="nisn" inputMode="numeric" maxLength={10} placeholder="10 digit angka" required className={field} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#0E3B2A]">Nama lengkap</label>
              <input name="full_name" placeholder="Febriana Nugraha" required className={field} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#0E3B2A]">Asal sekolah</label>
              <input name="school" placeholder="Contoh: SMK-IT ASSYIFA BOARDING SCHOOL SUBANG" required className={field} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#0E3B2A]">Password</label>
              <input name="password" type="password" minLength={6} placeholder="Minimal 6 karakter" required className={field} />
            </div>
            {s.message && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{s.message}</p>}
            <button disabled={pending} className="w-full rounded-full bg-[#0E3B2A] px-6 py-3 font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-60">
              {pending ? "Mendaftarkan…" : "Daftar sekarang"}
            </button>
          </form>
          <p className="mt-6 text-xs text-[#0E3B2A]/60">
            Setelah daftar, akun berstatus <strong>menunggu</strong> sampai disetujui Super Admin (pengurus POK & Trimitra).
          </p>
        </div>
      </div>
    </main>
  )
}
