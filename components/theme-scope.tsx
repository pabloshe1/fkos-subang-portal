"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function ThemeScope() {
  const pathname = usePathname()
  useEffect(() => {
    const t = localStorage.getItem("fkos-theme")
    const pilihGelap = t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches
    document.documentElement.classList.toggle("dark", pathname.startsWith("/dashboard") && pilihGelap)
  }, [pathname])
  return null
}
