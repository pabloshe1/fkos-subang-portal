"use client"
import { useEffect } from "react"

// Efek landing: reveal, hitung angka, manifesto menyala per kata, parallax hero, carousel agenda, marquee sektor.
export function LandingFx() {
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id)
    const cleanups: (() => void)[] = []

    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: 0.18 })
    document.querySelectorAll(".lp .r, .lp .pil").forEach((n) => io.observe(n))
    cleanups.push(() => io.disconnect())

    const co = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      co.unobserve(e.target)
      const el = e.target as HTMLElement, t = Number(el.dataset.n), s = performance.now()
      const f = (n: number) => { const k = Math.min(1, (n - s) / 1400); el.textContent = String(Math.round(t * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    }), { threshold: 0.5 })
    document.querySelectorAll<HTMLElement>(".lp [data-n]").forEach((n) => co.observe(n))
    cleanups.push(() => co.disconnect())

    const wr = $("wr")
    const ws = wr ? Array.from(wr.querySelectorAll("span")) : []
    const hero = $("hero")
    const sv = Array.from(document.querySelectorAll<SVGSVGElement>("#hills svg"))
    let raf = 0
    const tick = () => {
      const y = window.scrollY
      if (hero && y < window.innerHeight * 1.2) {
        hero.style.setProperty("--s", String(y))
        sv.forEach((v, i) => { v.style.transform = `translateY(${y * (0.03 + i * 0.05)}px)` })
      }
      if (wr) {
        const r = wr.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)))
        ws.forEach((w, i) => w.classList.toggle("on", i / ws.length < p * 1.05))
      }
    }
    const sc = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
    window.addEventListener("scroll", sc, { passive: true }); tick()
    cleanups.push(() => { cancelAnimationFrame(raf); window.removeEventListener("scroll", sc) })

    const tr = $("track")
    const nx = () => tr?.scrollBy({ left: 320, behavior: "smooth" }), pv = () => tr?.scrollBy({ left: -320, behavior: "smooth" })
    const bn = $("next"), bp = $("prev")
    bn?.addEventListener("click", nx); bp?.addEventListener("click", pv)
    cleanups.push(() => { bn?.removeEventListener("click", nx); bp?.removeEventListener("click", pv) })

    return () => cleanups.forEach((c) => c())
  }, [])
  return null
}
