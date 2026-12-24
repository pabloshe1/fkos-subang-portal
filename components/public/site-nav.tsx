"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { NAV, ORG } from "@/lib/content"
import { Logo } from "./logo"

// Navbar semua halaman publik. Jadi solid saat discroll, punya menu lipat di HP.
export function SiteNav({ active }: { active?: string }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30)
    on(); window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  return (
    <nav className={`${solid || open ? "s" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="brand d flex items-center gap-2.5" href="/" onClick={() => setOpen(false)}>
          <Logo />
          <span className="brand-text"><b className="d">{ORG.short}</b><small>Forum Komunikasi OSIS Subang · Generasi {ORG.generation}</small></span>
        </Link>
        <div className="menu">
          {NAV.map((n) => (
            <a key={n.href} className={`h${active === n.href ? " on" : ""}`} href={n.href}>{n.label}</a>
          ))}
          <Link className="btn sm" href="/login">Login pengurus</Link>
          <button type="button" className="burger" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      {open && (
        <div className="drawer">
          {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </div>
      )}
    </nav>
  )
}
