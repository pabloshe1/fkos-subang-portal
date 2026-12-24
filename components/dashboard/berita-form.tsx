"use client"
import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { createNews } from "@/app/actions/admin"
import { NewsImageUploader } from "@/components/dashboard/news-image-uploader"
import { PenLine } from "lucide-react"

export function BeritaForm() {
  const router = useRouter()
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const urlsRef = useRef<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const handleImagesChange = (urls: string[]) => {
    setImageUrls(urls)
    urlsRef.current = urls
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Guard: cegah double-submit
    if (submitting) return
    
    const fd = new FormData(e.currentTarget)
    const urls = urlsRef.current
    if (urls.length === 0) {
      if (!confirm("Belum ada foto yang berhasil diupload. Lanjut simpan tanpa galeri?")) return
    }
    fd.set("image_urls", JSON.stringify(urls))
    setSubmitting(true)
    setMsg(null)
    
    try {
      const res = await createNews(fd)
      if (res?.ok) {
        setMsg({ type: "ok", text: "✅ Berita tersimpan & tayang." })
        e.currentTarget.reset()
        handleImagesChange([])
        router.refresh()
      } else {
        setMsg({ type: "err", text: "❌ Gagal: " + (res?.error || "terjadi kesalahan") })
      }
    } catch (err: any) {
      setMsg({ type: "err", text: "❌ Error: " + (err?.message || "unknown error") })
    } finally {
      // PASTI dipanggil, sukses atau gagal
      setSubmitting(false)
    }
  }

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100"><PenLine className="h-4 w-4" /> Tulis Berita Baru</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" placeholder="Judul berita" required className={input} />
        <input name="cover_url" placeholder="URL foto utama / thumbnail (opsional, otomatis dari galeri)" className={input} />
        <textarea name="excerpt" placeholder="Ringkasan singkat (opsional)" rows={2} className={input}></textarea>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">Galeri Foto Kegiatan</label>
          <NewsImageUploader onImagesChange={handleImagesChange} />
        </div>
        <textarea name="content" placeholder="Isi berita lengkap" rows={6} required className={input}></textarea>
        <input type="hidden" name="image_urls" value={JSON.stringify(imageUrls)} />
        <div className="flex gap-3 items-center">
          <select name="status" className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100">
            <option value="draft">Draft</option>
            <option value="published">Publish</option>
          </select>
          <button 
            type="submit"
            disabled={submitting} 
            className="rounded-lg bg-[#0E3B2A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-50 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10"
          >
            {submitting ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
        {msg && (
          <p className={`text-sm font-medium ${msg.type === "ok" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{msg.text}</p>
        )}
      </form>
    </div>
  )
}
