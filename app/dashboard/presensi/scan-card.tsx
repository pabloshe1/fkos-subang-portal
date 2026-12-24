"use client"
import { useState } from "react"
import { checkIn } from "@/app/actions/presensi"
import { QrScanner } from "./qr-scanner"
import { CheckCircle2, AlertCircle } from "lucide-react"

export function ScanCard({ event }: { event: any }) {
  const [code, setCode] = useState("")
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)

  async function handleSubmit(fd: FormData) {
    const res = await checkIn(fd)
    if (res.error) { setMessage(res.error); setSuccess(false) }
    else { setMessage("Presensi berhasil tercatat"); setSuccess(true); setTimeout(() => window.location.reload(), 1500) }
  }

  if (success) {
    return (
      <div className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-green-50 dark:bg-green-950/40 py-2 text-sm font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400 border border-white/10">
        <CheckCircle2 className="h-4 w-4" /> Presensi tercatat
      </div>
    )
  }

  return (
    <form action={handleSubmit} className="mt-4 space-y-2">
      <input type="hidden" name="event_id" value={event.id} />
      <input name="attendance_code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Kode presensi" required className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm uppercase focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500" />
      <QrScanner onScan={(c) => setCode(c.toUpperCase())} />
      {message && (
        <p className={`flex items-center justify-center gap-1.5 text-xs font-semibold ${success ? "text-green-700 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
          {success ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />} {message}
        </p>
      )}
      <button className="w-full rounded-lg bg-[#0E3B2A] py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10">Kirim Presensi</button>
    </form>
  )
}
