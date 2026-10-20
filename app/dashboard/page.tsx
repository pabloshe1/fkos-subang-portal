import Link from "next/link"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"
import { logout } from "@/app/actions/auth"

export const dynamic = "force-dynamic"

const ROLE_LABEL: Record<string, string> = {
  super_admin: "Super Admin",
  ketua_umum: "Ketua Umum",
  bph: "BPH",
  pok: "POK",
  dewan: "Dewan",
  koordinator: "Koordinator Sektor",
  pengurus: "Pengurus",
  anggota: "Anggota",
}

export default async function DashboardPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const { data: prof } = await sb
    .from("profiles")
    .select("full_name, nisn, role, role_app, member_type, avatar_url, qr_token, sector:sectors(name)")
    .eq("id", user.id)
    .single()

  const nama = prof?.full_name ?? "Pengurus"
  const inisial = nama.charAt(0).toUpperCase()
  const roleLabel = ROLE_LABEL[prof?.role ?? ""] ?? prof?.role ?? "Anggota"

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0E3B2A]">
      <header className="border-b border-[#0E3B2A]/10 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E3B2A] text-sm font-black text-[#F2B705]">FK</span>
            FKOS Subang
          </Link>
          <form action={logout}>
            <button className="rounded-full border border-[#0E3B2A]/20 px-4 py-2 text-sm font-semibold transition hover:bg-[#0E3B2A] hover:text-white">
              Keluar
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
        <section className="flex flex-col items-start gap-5 rounded-3xl bg-[#0E3B2A] p-8 text-white md:flex-row md:items-center md:p-10">
          {prof?.avatar_url ? (
            <img src={prof.avatar_url} alt={nama} className="h-20 w-20 rounded-full object-cover ring-4 ring-[#F2B705]/30" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F2B705] text-3xl font-black text-[#0E3B2A]">{inisial}</div>
          )}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#F2B705]">Generasi 9</p>
            <h1 className="mt-1 text-2xl font-extrabold md:text-3xl">Halo, {nama}</h1>
            <p className="mt-1 text-white/70">{roleLabel}{sektorNama(prof?.sector) ? ` · Sektor ${sektorNama(prof?.sector)}` : ""}{prof?.nisn ? ` · NISN ${prof.nisn}` : ""}</p>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/struktur" className="rounded-2xl border border-[#0E3B2A]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <p className="font-bold">Struktur Pengurus</p>
            <p className="mt-1 text-sm text-[#0E3B2A]/60">Lihat susunan lengkap Gen 9 (publik).</p>
          </Link>
          <Link href="/ubah-password" className="rounded-2xl border border-[#0E3B2A]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <p className="font-bold">Ubah Password</p>
            <p className="mt-1 text-sm text-[#0E3B2A]/60">Ganti password akun lo kapan saja.</p>
          </Link>
          <div className="rounded-2xl border border-dashed border-[#0E3B2A]/20 bg-white/50 p-6">
            <p className="font-bold text-[#0E3B2A]/50">Panel Admin</p>
            <p className="mt-1 text-sm text-[#0E3B2A]/40">Setujui/Tolak pendaftaran & kelola pengurus — menyusul setelah alur OTP/SMTP aktif.</p>
          </div>
        </section>

        {prof?.qr_token && (
          <section className="rounded-2xl border border-[#0E3B2A]/10 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0E3B2A]/50">Token QR kehadiran</p>
            <p className="mt-1 break-all font-mono text-sm text-[#0E3B2A]/70">{prof.qr_token}</p>
          </section>
        )}
      </main>
    </div>
  )
}

function sektorNama(s: unknown): string | undefined {
  const x = s as any
  return x?.name ?? x?.[0]?.name
}
