// Bukit bergelombang (hero landing + tepi footer). Murni fungsi, jadi bisa dipakai di server maupun klien.
export type Layer = { b: number; a: number; f: number; s: number; c: string; l?: string; r?: number; g?: number }

const wave = (l: Layer, x: number, off: number) =>
  l.b + off + Math.sin(x / l.f + l.s) * l.a + Math.sin(x / (l.f / 2.4) + l.s * 2) * l.a * 0.5

export function hillsMarkup(L: Layer[], w: number, h: number) {
  let o = ""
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
  return o
}

export const HERO_LAYERS: Layer[][] = [
  [{ b: 120, a: 24, f: 190, s: 1, c: "#CFE8C8", l: "#A9D3A0", r: 6, g: 14 }],
  [{ b: 150, a: 28, f: 230, s: 3, c: "#7FBF8E", l: "#5CA974", r: 5, g: 15 }],
  [{ b: 190, a: 22, f: 160, s: 5, c: "#1F7A4D", l: "#3E9868", r: 4, g: 14 }],
]
export const FOOTER_EDGE = hillsMarkup([{ b: 60, a: 24, f: 200, s: 2, c: "#0E3B2A" }], 1440, 120)
