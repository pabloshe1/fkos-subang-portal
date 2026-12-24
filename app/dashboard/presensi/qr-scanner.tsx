"use client"
import { useEffect, useState } from "react"
import { Html5Qrcode } from "html5-qrcode"
import { ScanLine, X } from "lucide-react"

export function QrScanner({ onScan }: { onScan: (code: string) => void }) {
  const [scanning, setScanning] = useState(false)

  useEffect(() => {
    let html5QrCode: Html5Qrcode | null = null
    if (scanning) {
      html5QrCode = new Html5Qrcode("qr-reader")
      html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          onScan(decodedText)
          html5QrCode?.stop().catch(() => {})
          setScanning(false)
        },
        () => {}
      ).catch(() => setScanning(false))
    }
    return () => {
      if (html5QrCode && html5QrCode.isScanning) html5QrCode.stop().catch(() => {})
    }
  }, [scanning, onScan])

  return (
    <div className="space-y-3">
      {!scanning ? (
        <button type="button" onClick={() => setScanning(true)} className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#0E3B2A]/40 py-2 text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50 transition hover:border-[#0E3B2A] hover:bg-[#0E3B2A] hover:text-white dark:border-zinc-600 dark:text-zinc-200 dark:hover:border-[#F2B705] dark:hover:bg-[#F2B705] dark:hover:text-[#0E3B2A] dark:text-emerald-50">
          <ScanLine className="h-4 w-4" /> Scan QR Code
        </button>
      ) : (
        <div className="space-y-2">
          <div id="qr-reader" className="overflow-hidden rounded-lg border border-gray-300 bg-black dark:border-zinc-700"></div>
          <button type="button" onClick={() => { setScanning(false); window.location.reload() }} className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-500 py-2 text-sm font-semibold text-white transition hover:bg-red-600 border border-white/10">
            <X className="h-4 w-4" /> Batal Scan
          </button>
        </div>
      )}
    </div>
  )
}
