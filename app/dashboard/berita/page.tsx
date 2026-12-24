"use client"
import { useState } from "react"
import { createNews } from "@/app/actions/admin"
import { PageHeader } from "@/components/dashboard/page-header"
import { NewsImageUploader } from "@/components/dashboard/news-image-uploader"
import { Newspaper, CalendarDays, PenLine } from "lucide-react"

export default function BeritaPage() {
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const fd = new FormData(e.currentTarget)
    // Inject image URLs sebagai JSON string ke FormData
    if (imageUrls.length > 0) {
      fd.set("image_urls", JSON.stringify(imageUrls))
    }
    await createNews(fd)
    setSubmitting(false)
    // Reset form manual karena ini client component
    e.currentTarget.reset()
    setImageUrls([])
  }

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div>
      <PageHeader title="Berita & Pengumuman" description="Informasi terbaru dari FKOS Subang." />
      <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100"><PenLine className="h-4 w-4" /> Tulis Berita Baru</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="title" placeholder="Judul berita" required className={input} />
          <input name="cover_url" placeholder="URL foto utama / thumbnail (opsional)" className={input} />
          <textarea name="excerpt" placeholder="Ringkasan singkat (opsional)" rows={2} className={input}></textarea>
          
          {/* Upload Galeri Foto */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">Galeri Foto Kegiatan</label>
            <NewsImageUploader onImagesChange={setImageUrls} />
          </div>

          <textarea name="content" placeholder="Isi berita lengkap" rows={6} required className={input}></textarea>
          
          <div className="flex gap-3">
            <select name="status" className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100">
              <option value="draft">Draft</option>
              <option value="published">Publish</option>
            </select>
            <button disabled={submitting} className="rounded-lg bg-[#0E3B2A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-50 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10">
              {submitting ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
      
      {/* List Berita (Static untuk sementara, nanti kita fetch via API route atau server component terpisah) */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white dark:bg-[#143422] p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <Newspaper className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
          <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Fitur list berita akan diupdate ke client-side fetching.</p>
        </div>
      </div>
    </div>
  )
}
