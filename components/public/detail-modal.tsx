"use client"
import { useEffect } from "react"

export type DetailItem = {
  title: string
  kicker?: string          // contoh: "Rapat Pleno" atau "Kabar"
  meta?: string            // contoh: "09:00 WIB · Sekretariat"
  date?: string            // contoh: "24 Desember 2026"
  image?: string | null
  body?: string | null
  gallery?: string[]
}

export function DetailModal({ item, onClose }: { item: DetailItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", esc)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", esc)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#0B241A]/60 backdrop-blur-sm animate-[fadeIn_.2s_ease]" onClick={onClose} />
      <article className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl animate-[popIn_.25s_ease]">
        <button type="button" onClick={onClose} aria-label="Tutup" className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0E3B2A] shadow hover:bg-[#F2B705]">✕</button>
        <div className="aspect-[16/9] w-full bg-gradient-to-br from-[#1F7A4D] to-[#0E3B2A]" style={item.image ? { backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
        <div className="p-6 sm:p-8">
          {item.kicker && <p className="text-xs font-bold uppercase tracking-widest text-[#1F7A4D]">{item.kicker}</p>}
          <h3 className="mt-2 text-2xl font-extrabold leading-tight text-[#0E3B2A]">{item.title}</h3>
          {(item.date || item.meta) && (
            <p className="mt-3 text-sm text-gray-500">{[item.date, item.meta].filter(Boolean).join(" · ")}</p>
          )}
          {item.body && <p className="mt-5 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-700">{item.body}</p>}
          {item.gallery && item.gallery.length > 0 && (
            <div className="mt-6 grid grid-cols-3 gap-2">
              {item.gallery.map((src, i) => (
                <img key={i} src={src} alt="" className="aspect-square w-full rounded-xl object-cover" loading="lazy" />
              ))}
            </div>
          )}
        </div>
      </article>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes popIn { from { opacity: 0; transform: translateY(16px) scale(.96) } to { opacity: 1; transform: none } }
      `}</style>
    </div>
  )
}
