import Link from "next/link"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { Users, Lock, Settings, User, IdCard, CalendarDays, ShieldCheck, ArrowUpRight } from "lucide-react"

export default async function DashboardPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const admin = createAdminClient()
  const [{ data: profile }, { count: jumlahAkun }, { count: jumlahKegiatan }] = await Promise.all([
    admin.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    admin.from("profiles").select("id", { count: "exact", head: true }).not("username", "is", null),
    admin.from("events").select("id", { count: "exact", head: true }),
  ])
  if (!profile) redirect("/login")

  const isSuper = profile.role === "super_admin"
  const shown = profile.nickname || profile.full_name || "Pengurus"
  const initial = shown[0]?.toUpperCase() ?? "U"

  const stats = [
    { label: "Akun Pengurus", value: jumlahAkun ?? 0, icon: Users },
    { label: "Kegiatan", value: jumlahKegiatan ?? 0, icon: CalendarDays },
    { label: "Peran Kamu", value: profile.role ?? "Pengurus", icon: ShieldCheck },
  ]

  const tiles = [
    { href: "/dashboard/struktur", title: "Struktur Pengurus", desc: "Susunan lengkap Gen 9", icon: Users },
    { href: "/ubah-password", title: "Ubah Password", desc: "Ganti password akunmu", icon: Lock },
    { href: "/dashboard/profile", title: "Edit Profil", desc: "Data diri & foto avatar", icon: User },
    { href: "/dashboard/id-card", title: "Kartu Digital", desc: "ID Card & QR presensi", icon: IdCard },
    ...(isSuper ? [{ href: "/dashboard/admin", title: "Panel Admin", desc: "Kelola pengurus & persetujuan", icon: Settings }] : []),
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E3B2A] to-[#1F7A4D] p-6 text-white shadow-lg md:p-8">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F2B705]/10" />
        <div className="relative flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F2B705] text-2xl font-black text-[#0E3B2A] md:h-20 md:w-20 md:text-3xl">
            {profile.avatar_url ? <img src={profile.avatar_url} alt={shown} className="h-full w-full rounded-2xl object-cover" /> : initial}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F2B705]">Generasi 9</p>
            <h1 className="mt-1 text-2xl font-extrabold md:text-3xl">Halo, {shown}!</h1>
            <p className="mt-1 text-sm text-emerald-100/80">{profile.role} • ID Akun {profile.username}</p>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="flex items-center gap-4 rounded-2xl border border-[#0E3B2A]/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#0E3B2A] dark:bg-white/10 dark:text-emerald-50">
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-emerald-100/70">{s.label}</p>
                <p className="truncate text-xl font-bold">{s.value}</p>
              </div>
            </div>
          )
        })}
      </section>

      {/* Akses cepat */}
      <section>
        <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#0E3B2A]/70 dark:text-emerald-50/70">Akses Cepat</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {tiles.map((t) => {
            const Icon = t.icon
            return (
              <Link key={t.href} href={t.href}
                className="group flex flex-col gap-4 rounded-2xl border border-[#0E3B2A]/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#F2B705] hover:shadow-md dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#0E3B2A] transition group-hover:bg-[#F2B705] dark:bg-white/10 dark:text-emerald-50">
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0E3B2A]/30 transition group-hover:text-[#0E3B2A] dark:text-emerald-50/40" />
                </div>
                <div>
                  <h3 className="font-bold">{t.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-emerald-100/70">{t.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Token QR */}
      <section className="rounded-2xl border border-[#0E3B2A]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0E3B2A]/70 dark:text-emerald-50/70">Token QR Kehadiran</p>
        <p className="mt-2 break-all font-mono text-sm">{profile.qr_token || "Belum tersedia"}</p>
      </section>
    </div>
  )
}
