"use client"
import { useState, useEffect } from "react"
import { Palette } from "lucide-react"

const blobs = [
  { className: "-left-32 -top-32 h-[500px] w-[500px] bg-emerald-500/40 dark:bg-emerald-500/30", delay: "0s" },
  { className: "-right-32 top-20 h-[600px] w-[600px] bg-[#F2B705]/35 dark:bg-[#F2B705]/25", delay: "-5s" },
  { className: "bottom-[-10rem] left-1/3 h-[550px] w-[550px] bg-teal-400/35 dark:bg-teal-500/25", delay: "-10s" },
  { className: "bottom-[-8rem] -right-24 h-[480px] w-[480px] bg-green-400/35 dark:bg-green-500/25", delay: "-15s" },
]

const keyframes = `
@keyframes fkos-blob {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  25% { transform: translate(40px, -50px) scale(1.12); }
  50% { transform: translate(-30px, 30px) scale(0.92); }
  75% { transform: translate(50px, 20px) scale(1.06); }
}
`

export function AuroraBackground() {
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("fkos-aurora")
    if (stored !== null) setEnabled(stored === "true")
  }, [])

  function toggle() {
    const next = !enabled
    setEnabled(next)
    localStorage.setItem("fkos-aurora", String(next))
  }

  return (
    <>
      <style>{keyframes}</style>
      {enabled && (
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          {blobs.map((b, i) => (
            <div
              key={i}
              className={`absolute rounded-full blur-3xl ${b.className}`}
              style={{ animation: "fkos-blob 22s infinite ease-in-out", animationDelay: b.delay }}
            />
          ))}
        </div>
      )}

      <button
        onClick={toggle}
        title={enabled ? "Matikan efek aurora" : "Nyalakan efek aurora"}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-white/80 dark:bg-white/5 p-3 shadow-lg backdrop-blur transition hover:bg-white dark:bg-zinc-800/80 dark:hover:bg-zinc-800 border border-white/10"
      >
        <Palette className={`h-5 w-5 transition ${enabled ? "text-[#F2B705] dark:text-emerald-50" : "text-gray-400"}`} />
      </button>
    </>
  )
}
