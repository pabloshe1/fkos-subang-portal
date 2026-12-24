"use client"
import { useCallback, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDropzone } from "react-dropzone"
import { Upload, Trash2, CheckCircle2 } from "lucide-react"
import { createClient } from "@supabase/supabase-js"
import { saveHeroPhoto, deleteHeroPhoto } from "@/app/actions/admin"

export function HeroPhotoUploader({ currentUrl }: { currentUrl: string | null }) {
  const router = useRouter()
  const [sb, setSb] = useState<any>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  useEffect(() => {
    const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
    setSb(c)
  }, [])

  const onDrop = useCallback(async (files: File[]) => {
    if (!sb || !files[0]) return
    setBusy(true); setMsg(null)
    try {
      const file = files[0]
      const path = `hero-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`
      const { error } = await sb.storage.from("hero-images").upload(path, file, { cacheControl: "3600", upsert: true })
      if (error) throw error
      const { data: pub } = sb.storage.from("hero-images").getPublicUrl(path)
      const res = await saveHeroPhoto(pub.publicUrl)
      if (!res?.ok) throw new Error(res?.error || "gagal simpan")
      setMsg({ type: "ok", text: "✅ Foto hero berhasil diganti!" })
      router.refresh()
    } catch (e: any) {
      setMsg({ type: "err", text: "❌ " + e.message })
    } finally { setBusy(false) }
  }, [sb, router])

  const handleDelete = async () => {
    if (!confirm("Hapus foto hero? Landing akan kembali ke placeholder.")) return
    setBusy(true)
    const res = await deleteHeroPhoto()
    setBusy(false)
    if (res?.ok) { setMsg({ type: "ok", text: "🗑️ Foto hero dihapus." }); router.refresh() }
    else setMsg({ type: "err", text: "❌ " + res?.error })
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, multiple: false, accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] }
  })

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 items-start">
        <div className="rounded-xl border border-gray-200 dark:border-zinc-700 overflow-hidden bg-zinc-100 dark:bg-zinc-900 aspect-[4/3] flex items-center justify-center">
          {currentUrl ? (
            <img src={currentUrl} alt="Foto hero saat ini" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center text-gray-400 dark:text-zinc-600 p-4">
              <p className="text-sm font-medium">Belum ada foto hero</p>
              <p className="text-xs mt-1">Landing akan tampil placeholder</p>
            </div>
          )}
        </div>

        <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${isDragActive ? "border-[#F2B705] bg-[#F2B705]/5" : "border-gray-300 dark:border-zinc-700 hover:border-[#0E3B2A] dark:hover:border-[#F2B705]"}`}>
          <input {...getInputProps()} />
          <Upload className="mx-auto h-10 w-10 text-gray-400 mb-3" />
          <p className="text-sm font-medium text-gray-700 dark:text-zinc-300">
            {isDragActive ? "Lepaskan foto..." : currentUrl ? "Drag foto baru / klik untuk ganti" : "Drag & drop foto hero, atau klik untuk pilih"}
          </p>
          <p className="text-xs text-gray-500 mt-1">1 foto saja • rasio ±4:3 • PNG/JPG/WEBP</p>
          {busy && <p className="mt-2 text-sm text-[#0E3B2A] dark:text-[#F2B705] animate-pulse">⏳ Menyimpan...</p>}
        </div>
      </div>

      {msg && (
        <p className={`flex items-center gap-1.5 text-sm font-medium ${msg.type === "ok" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
          {msg.type === "ok" && <CheckCircle2 className="h-4 w-4" />}{msg.text}
        </p>
      )}

      {currentUrl && (
        <button type="button" onClick={handleDelete} disabled={busy} className="flex items-center gap-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 px-4 py-2 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-100 transition disabled:opacity-50">
          <Trash2 className="h-3.5 w-3.5" /> Hapus Foto Hero
        </button>
      )}
    </div>
  )
}
