"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./side-nav.module.css"
import {
  LayoutDashboard, LifeBuoy, BookOpen, CalendarCheck, CalendarDays,
  Newspaper, BarChart3, Users, ShieldCheck, Image as ImageIcon, type LucideIcon,
} from "lucide-react"

type Item = { href: string; label: string; icon: LucideIcon; need?: "admin" | "super" }

const ITEMS: Item[] = [
  { href: "/dashboard", label: "Beranda", icon: LayoutDashboard },
  { href: "/dashboard/helpdesk", label: "Helpdesk", icon: LifeBuoy },
  { href: "/dashboard/lms", label: "LMS", icon: BookOpen },
  { href: "/dashboard/presensi", label: "Presensi", icon: CalendarCheck },
  { href: "/dashboard/events", label: "Kegiatan", icon: CalendarDays },
  { href: "/dashboard/berita", label: "Berita", icon: Newspaper },
  { href: "/dashboard/hero", label: "Foto Hero", icon: ImageIcon, need: "super" },
  { href: "/dashboard/agenda", label: "Agenda Landing", icon: CalendarDays, need: "super" },
  { href: "/dashboard/rapor", label: "Rapor", icon: BarChart3, need: "super" },
  { href: "/dashboard/struktur", label: "Struktur", icon: Users },
  { href: "/dashboard/admin", label: "Panel Admin", icon: ShieldCheck, need: "admin" },
]

export function SideNav({ isAdmin, isSuper, variant = "desktop" }: { isAdmin: boolean; isSuper: boolean; variant?: "desktop" | "mobile" }) {
  const pathname = usePathname()
  const items = ITEMS.filter((i) => !i.need || (i.need === "super" ? isSuper : isAdmin))
  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(href + "/")

  if (variant === "mobile") {
    return (
      <nav className="flex gap-1 overflow-x-auto">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition active:scale-95 ${
                isActive(item.href) ? "bg-[#0E3B2A] text-white" : "text-[#0E3B2A]/70 hover:bg-[#E8F1EB]"}`}>
              <Icon className="h-4 w-4" />{item.label}
            </Link>
          )
        })}
      </nav>
    )
  }

  return (
    <nav className="flex flex-col gap-1.5">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Link key={item.href} href={item.href}
            className={`${styles.item} ${isActive(item.href) ? styles.active : ""}`}>
            <span className={styles.icon}><Icon className="h-4 w-4" /></span>
            <span className="truncate">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
