import type { ReactNode } from "react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { logout } from "@/app/actions/auth"
import { ThemeToggle } from "@/components/dashboard/theme-toggle"
import { SideNav } from "@/components/dashboard/side-nav"

const ADMIN_ROLES = ["super_admin", "Ketua Umum", "Ketua 1", "Ketua 2", "Sekretaris Umum"]

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect("/login")

  const admin = createAdminClient()
  const { data: profile } = await admin
    .from("profiles")
    .select("full_name, role, username")
    .eq("id", user.id)
    .maybeSingle()
  if (!profile) redirect("/login")

  const isSuper = profile.role === "super_admin"
  const isAdmin = ADMIN_ROLES.includes(profile.role)
  const firstName = profile.full_name?.split(" ")[0] ?? "Pengurus"
  const initial = profile.full_name?.[0]?.toUpperCase() ?? "U"

  return (
    <div className="flex min-h-screen bg-[#F4F7F5] text-[#0E3B2A] dark:bg-[#0A1B12] dark:text-emerald-50">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-[#0E3B2A] p-5 text-white md:flex">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
            <img src="/logo-fkos.png" alt="FKOS Subang" className="h-full w-full object-contain" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-extrabold">FKOS Subang</p>
            <p className="text-xs text-emerald-100/70">Generasi 9</p>
          </div>
        </Link>

        <div className="mt-8">
          <SideNav isAdmin={isAdmin} isSuper={isSuper} />
        </div>

        <div className="mt-auto rounded-2xl bg-white/10 p-4">
          <p className="truncate text-sm font-semibold">{profile.full_name}</p>
          <p className="truncate text-xs text-emerald-100/70">{profile.role} • {profile.username}</p>
          <form action={logout} className="mt-3">
            <button className="h-10 w-full rounded-full bg-[#F2B705] text-sm font-bold text-[#0E3B2A] transition hover:brightness-110">
              Keluar
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[#0E3B2A]/10 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-[#0A1B12]/90">
          <div className="flex items-center gap-3 px-4 py-3 md:px-8">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 md:hidden">
              <img src="/logo-fkos.png" alt="FKOS Subang" className="h-full w-full object-contain" />
            </div>
            <p className="hidden text-sm text-gray-500 md:block dark:text-emerald-100/70">
              Selamat datang kembali, <span className="font-semibold text-[#0E3B2A] dark:text-emerald-50">{firstName}</span>
            </p>
            <div className="ml-auto flex items-center gap-3">
              <ThemeToggle />
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B705] font-bold text-[#0E3B2A]">
                {initial}
              </div>
              <form action={logout} className="md:hidden">
                <button className="rounded-full bg-[#0E3B2A] px-3 py-1.5 text-xs font-semibold text-white">Keluar</button>
              </form>
            </div>
          </div>
          <div className="border-t border-[#0E3B2A]/5 px-4 py-2 md:hidden">
            <SideNav isAdmin={isAdmin} isSuper={isSuper} variant="mobile" />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}
