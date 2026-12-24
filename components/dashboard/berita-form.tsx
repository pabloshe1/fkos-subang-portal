"use client"
import { useRef, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createNews, updateNews } from "@/app/actions/admin"
import { NewsImageUploader } from "@/components/dashboard/news-image-uploader"
import { PenLine, X } from "lucide-react"
import Link from "next/link"


function toLocalInput(iso?: string | null) {
  if (!iso) return ""
  const d = new Date(new Date(iso).getTime() + 7 * 3600e3)
  return d.toISOString().slice(0, 16)
}

export function BeritaForm({ initialData }: { initialData?: any }) {
  const router = useRouter()
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const urlsRef = useRef<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null)
  const isEditing = !!initialData?.id

  // Populate form saat mode edit
  useEffect(() => {
    if (initialData) {
      // Set image URLs dari data lama
      const existingImages = (initialData.news_images || [])
        .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((img: any) => img.url)
      setImageUrls(existingImages)
      urlsRef.current = existingImages
    }
  }, [initialData])

  const handleImagesChange = (urls: string[]) => {
    setImageUrls(urls)
    urlsRef.current = urls
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    
    const formEl = e.currentTarget
    const fd = new FormData(formEl)
    const urls = urlsRef.current
    if (urls.length === 0) {
      if (!confirm("Belum ada foto yang berhasil diupload. Lanjut simpan tanpa galeri?")) return
    }
    fd.set("image_urls", JSON.stringify(urls))
    setSubmitting(true)
    setMsg(null)
    
    try {
      // Pilih action berdasarkan mode
      const action = isEditing ? updateNews : createNews
      const res = await action(fd)
      
      if (res?.ok) {
        setMsg({ type: "ok", text: isEditing ? "✅ Berita berhasil diupdate." : "✅ Berita tersimpan & tayang." })
        if (!isEditing) {
          formEl.reset()
          handleImagesChange([])
        }
        router.refresh()
        // Jika mode edit, redirect ke halaman berita tanpa param edit
        if (isEditing) router.push("/dashboard/berita")
      } else {
        setMsg({ type: "err", text: "❌ Gagal: " + (res?.error || "terjadi kesalahan") })
      }
    } catch (err: any) {
      setMsg({ type: "err", text: "❌ Error: " + (err?.message || "unknown error") })
    } finally {
      setSubmitting(false)
    }
  }

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex justify-between items-center mb-4">
        <h2 className="flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100">
          <PenLine className="h-4 w-4" /> {isEditing ? "Edit Berita" : "Tulis Berita Baru"}
        </h2>
        {isEditing && (
          <Link href="/dashboard/berita" className="text-sm text-red-500 hover:underline flex items-center gap-1">
            <X className="h-4 w-4" /> Batal Edit
          </Link>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Hidden ID untuk mode edit */}
        {isEditing && <input type="hidden" name="news_id" value={initialData.id} />}
        
        <input name="title" defaultValue={initialData?.title} placeholder="Judul berita" required className={input} />
        <input name="cover_url" defaultValue={initialData?.cover_url} placeholder="URL foto utama / thumbnail (opsional, otomatis dari galeri)" className={input} />
        <textarea name="excerpt" defaultValue={initialData?.excerpt} placeholder="Ringkasan singkat (opsional)" rows={2} className={input}></textarea>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">Galeri Foto Kegiatan</label>
          <NewsImageUploader onImagesChange={handleImagesChange} initialUrls={imageUrls} />
        </div>
        
        <textarea name="content" defaultValue={initialData?.content} placeholder="Isi berita lengkap" rows={6} required className={input}></textarea>
        
        <input type="hidden" name="image_urls" value={JSON.stringify(imageUrls)} />
        
        <div className="flex gap-3 items-center flex-wrap">
          <div><label className="mb-1 block text-xs font-medium text-gray-600 dark:text-zinc-400">Tanggal kegiatan (WIB)</label><input type="datetime-local" name="published_at" defaultValue={toLocalInput(initialData?.published_at)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100" /></div>
          <select name="status" defaultValue={initialData?.status || "draft"} className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100">
            <option value="draft">Draft</option>
            <option value="published">Publish</option>
          </select>
          
          {/* Checkbox Berita Utama */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input 
              type="checkbox" 
              name="is_featured" 
              defaultChecked={initialData?.is_featured}
              className="w-4 h-4 text-[#F2B705] bg-gray-100 border-gray-300 rounded focus:ring-[#F2B705] dark:focus:ring-[#F2B705] dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Jadikan Berita Utama (Featured)</span>
          </label>

          <button 
            type="submit"
            disabled={submitting} 
            className="ml-auto rounded-lg bg-[#0E3B2A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-50 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10"
          >
            {submitting ? "Menyimpan..." : (isEditing ? "Update Berita" : "Simpan")}
          </button>
        </div>
        
        {msg && (
          <p className={`text-sm font-medium ${msg.type === "ok" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{msg.text}</p>
        )}
      </form>
    </div>
  )
}
