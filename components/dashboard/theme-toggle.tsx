"use client"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("fkos-theme", next ? "dark" : "light")
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#0E3B2A] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 border border-white/10"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
