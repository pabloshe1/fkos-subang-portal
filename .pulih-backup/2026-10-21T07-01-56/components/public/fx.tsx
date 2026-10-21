"use client"
import { useEffect } from "react"

type Layer = { b: number; a: number; f: number; s: number; c: string; l?: string; r?: number; g?: number }

function drawHills(el: Element, L: Layer[], w: number, h: number) {
  let o = ""
  const wave = (l: Layer, x: number, off: number) => l.b + off + Math.sin(x / l.f + l.s) * l.a + Math.sin(x / (l.f / 2.4) + l.s * 2) * l.a * 0.5
  for (const l of L) {
    let d = `M0 ${h}`
    for (let x = 0; x <= w; x += 20) d += ` L${x} ${wave(l, x, 0).toFixed(1)}`
    o += `<path d="${d} L${w} ${h} Z" fill="${l.c}"/>`
    for (let k = 1; k <= (l.r ?? 0); k++) {
      let p = ""
      for (let x = 0; x <= w; x += 20) p += `${x ? " L" : "M"}${x} ${wave(l, x, k * (l.g ?? 0)).toFixed(1)}`
      o += `<path d="${p}" fill="none" stroke="${l.l}" stroke-width="1.4" opacity=".6"/>`
    }
  }
  el.setAttribute("viewBox", `0 0 ${w} ${h}`)
  el.innerHTML = o
}

// Semua efek landing (bukit, reveal, hitung angka, kata menyala, parallax, carousel, marquee) dari fkos-landing-v3.html.
export function LandingFx() {
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id)
    const cleanups: (() => void)[] = []
    const layers: Layer[][] = [
      [{ b: 120, a: 24, f: 190, s: 1, c: "#CFE8C8", l: "#A9D3A0", r: 6, g: 14 }],
      [{ b: 150, a: 28, f: 230, s: 3, c: "#7FBF8E", l: "#5CA974", r: 5, g: 15 }],
      [{ b: 190, a: 22, f: 160, s: 5, c: "#1F7A4D", l: "#3E9868", r: 4, g: 14 }],
    ]
    const hs = $("hills")
    const sv: SVGSVGElement[] = []
    if (hs) {
      hs.innerHTML = ""
      layers.forEach((L) => {
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg")
        s.setAttribute("preserveAspectRatio", "none")
        drawHills(s, L, 1440, 300); hs.appendChild(s); sv.push(s)
      })
    }
    const edge = $("edge")
    if (edge) drawHills(edge, [{ b: 60, a: 24, f: 200, s: 2, c: "#0E3B2A" }], 1440, 120)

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
    if (wr && !wr.querySelector("span")) wr.innerHTML = (wr.textContent ?? "").split(" ").map((w) => `<span>${w}</span>`).join(" ")
    const ws = wr ? Array.from(wr.querySelectorAll("span")) : []
    const nav = $("nav"), hero = $("hero")
    const sc = () => {
      const y = window.scrollY
      nav?.classList.toggle("s", y > 30)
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
    window.addEventListener("scroll", sc, { passive: true }); sc()
    cleanups.push(() => window.removeEventListener("scroll", sc))

    const tr = $("track")
    const nx = () => tr?.scrollBy({ left: 320, behavior: "smooth" }), pv = () => tr?.scrollBy({ left: -320, behavior: "smooth" })
    $("next")?.addEventListener("click", nx); $("prev")?.addEventListener("click", pv)
    cleanups.push(() => { $("next")?.removeEventListener("click", nx); $("prev")?.removeEventListener("click", pv) })

    document.querySelectorAll(".lp .mq>div").forEach((d) => { if (!d.getAttribute("data-dup")) { d.innerHTML += d.innerHTML; d.setAttribute("data-dup", "1") } })
    return () => cleanups.forEach((c) => c())
  }, [])
  return null
}
