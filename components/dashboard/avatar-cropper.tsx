"use client"
import { useEffect, useRef, useState } from "react"

const SIZE = 280   // area preview lingkaran (px)
const OUT = 512    // ukuran hasil akhir (px)

export function AvatarCropper({ file, onCancel, onDone }: {
  file: File
  onCancel: () => void
  onDone: (out: File) => void
}) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)

  useEffect(() => {
    const url = URL.createObjectURL(file)
    const i = new Image()
    i.onload = () => setImg(i)
    i.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])

  // skala: sisi terpendek foto pas dengan area preview, lalu dikali zoom
  const base = img ? SIZE / Math.min(img.width, img.height) : 1
  const scale = base * zoom
  const maxX = img ? Math.max(0, (img.width * scale - SIZE) / 2) : 0
  const maxY = img ? Math.max(0, (img.height * scale - SIZE) / 2) : 0
  const clamp = (x: number, y: number) => ({
    x: Math.min(maxX, Math.max(-maxX, x)),
    y: Math.min(maxY, Math.max(-maxY, y)),
  })

  const onZoom = (z: number) => {
    setZoom(z)
    if (!img) return
    const s = base * z
    const mx = Math.max(0, (img.width * s - SIZE) / 2)
    const my = Math.max(0, (img.height * s - SIZE) / 2)
    setPos((p) => ({
      x: Math.min(mx, Math.max(-mx, p.x)),
      y: Math.min(my, Math.max(-my, p.y)),
    }))
  }

  const onDown = (e: React.PointerEvent) => {
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return
    const d = drag.current
    setPos(clamp(d.ox + e.clientX - d.sx, d.oy + e.clientY - d.sy))
  }
  const onUp = () => { drag.current = null }

  const save = () => {
    if (!img) return
    // pojok kiri-atas area lingkaran dalam koordinat gambar asli
    const sx = img.width / 2 - (SIZE / 2 + pos.x) / scale
    const sy = img.height / 2 - (SIZE / 2 + pos.y) / scale
    const side = SIZE / scale
    const canvas = document.createElement("canvas")
    canvas.width = OUT; canvas.height = OUT
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(img, sx, sy, side, side, 0, 0, OUT, OUT)
    canvas.toBlob((blob) => {
      if (!blob) return
      onDone(new File([blob], `avatar-${Date.now()}.jpg`, { type: "image/jpeg" }))
    }, "image/jpeg", 0.9)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl dark:bg-zinc-900">
        <p className="mb-3 font-bold text-[#0E3B2A] dark:text-zinc-100">Sesuaikan foto profil</p>
        <div className="relative mx-auto overflow-hidden rounded-full bg-zinc-100 touch-none"
          style={{ width: SIZE, height: SIZE, cursor: drag.current ? "grabbing" : "grab" }}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          {img && (
            <img src={img.src} alt="" draggable={false} className="pointer-events-none absolute max-w-none select-none"
              style={{
                width: img.width * scale, height: img.height * scale,
                left: SIZE / 2 - (img.width * scale) / 2 + pos.x,
                top: SIZE / 2 - (img.height * scale) / 2 + pos.y,
              }} />
          )}
        </div>
        <label className="mt-5 block text-xs font-medium text-gray-600 dark:text-zinc-400">Perbesar</label>
        <input type="range" min={1} max={3} step={0.01} value={zoom}
          onChange={(e) => onZoom(Number(e.target.value))}
          className="w-full accent-[#0E3B2A]" />
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={onCancel} className="flex-1 rounded-full border border-gray-300 py-2 text-sm font-semibold text-gray-700 dark:border-zinc-700 dark:text-zinc-300">Batal</button>
          <button type="button" onClick={save} className="flex-1 rounded-full bg-[#0E3B2A] py-2 text-sm font-semibold text-white dark:bg-[#F2B705] dark:text-[#0E3B2A]">Pakai foto ini</button>
        </div>
      </div>
    </div>
  )
}
