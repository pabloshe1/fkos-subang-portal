"use client"
import { Logo } from "@/components/public/logo"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "@/app/actions/auth"
import { ThemeToggle } from "@/components/dashboard/theme-toggle"
import { 
  LayoutDashboard, HelpCircle, BookOpen, CheckSquare, 
  Calendar, Newspaper, BarChart3, Settings, LogOut, Network
, User, IdCard} from "lucide-react"

export function Navbar({ profile }: { profile: any }) {
  const pathname = usePathname()
  const userRole = profile?.role || profile?.role_app
  const isAdmin = userRole === 'super_admin'

  const menus = [
    { href: "/dashboard", label: "Beranda", icon: LayoutDashboard },
    { href: "/dashboard/helpdesk", label: "Helpdesk", icon: HelpCircle },
    { href: "/dashboard/lms", label: "LMS", icon: BookOpen },
    { href: "/dashboard/presensi", label: "Presensi", icon: CheckSquare },
    { href: "/dashboard/events", label: "Kegiatan", icon: Calendar },
    { href: "/dashboard/berita", label: "Berita", icon: Newspaper },
  ]

  if (isAdmin) {
    menus.push({ href: "/dashboard/rapor", label: "Rapor", icon: BarChart3 })
    menus.push({ href: "/dashboard/admin/struktur", label: "Struktur", icon: Network })
    menus.push({ href: "/dashboard/admin", label: "Admin", icon: Settings })
  }

  const initial = profile?.full_name ? profile.full_name.charAt(0).toUpperCase() : "U"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 dark:bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/6 dark:bg-white/50 dark:border-zinc-800 dark:bg-zinc-950/90 dark:supports-[backdrop-filter]:bg-zinc-950/60">
      <div className="flex h-16 items-center px-4 md:px-6">
        <Link href="/dashboard" className="mr-8 flex items-center gap-2 text-xl font-bold text-[#0E3B2A] dark:text-zinc-100">
          <Logo />
          <span className="hidden md:inline">FKOS Subang</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 overflow-x-auto text-sm font-medium md:flex">
          {menus.map((menu) => {
            const Icon = menu.icon
            const isActive = pathname === menu.href
            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 transition-colors ${
                  isActive 
                    ? "bg-[#0E3B2A] text-white" 
                    : "text-gray-600 hover:bg-gray-100 hover:text-[#0E3B2A] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{menu.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-4">
          <div className="relative group hidden md:block">
            <button type="button" className="flex items-center gap-3 outline-none">
              <div className="text-right">
                <p className="text-sm font-semibold leading-tight text-[#0E3B2A] dark:text-zinc-100">{profile?.full_name || "Pengurus"}</p>
                <p className="text-xs capitalize text-gray-500 dark:text-zinc-400">{userRole || "Anggota"}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B705] dark:bg-[#143422] text-lg font-bold text-[#0E3B2A] dark:text-emerald-50 border border-white/10 ring-2 ring-transparent group-hover:ring-[#F2B705]/50 transition-all">
                {initial}
              </div>
            </button>
            
            {/* Dropdown Menu */}
            <div className="invisible absolute right-0 top-full z-50 mt-3 w-56 translate-y-2 rounded-xl border border-[#0E3B2A]/10 bg-white p-1 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-white/10 dark:bg-[#143422]">
              <Link href="/dashboard/profile" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#0E3B2A] hover:bg-[#E8F1EB] dark:text-emerald-50 dark:hover:bg-white/10">
                <User className="h-4 w-4" /> Edit Profil
              </Link>
              <Link href="/dashboard/id-card" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#0E3B2A] hover:bg-[#E8F1EB] dark:text-emerald-50 dark:hover:bg-white/10">
                <IdCard className="h-4 w-4" /> Kartu Digital
              </Link>
              <div className="my-1 h-px bg-[#0E3B2A]/10 dark:bg-white/10"></div>
              <form action={signOut}>
                <button type="submit" className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40">
                  <LogOut className="h-4 w-4" /> Keluar
                </button>
              </form>
            </div>
          </div>
          <ThemeToggle />
          
        </div>
      </div>
      
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-gray-100 px-2 pb-2 text-xs font-medium md:hidden dark:border-zinc-800">
        {menus.map((menu) => {
          const Icon = menu.icon
          const isActive = pathname === menu.href
          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`flex min-w-fit flex-col items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors ${
                isActive ? "font-bold text-[#0E3B2A] dark:text-zinc-100" : "text-gray-500 dark:text-zinc-400"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{menu.label}</span>
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
