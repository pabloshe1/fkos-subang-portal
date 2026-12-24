"use client"
import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useDropzone } from "react-dropzone"
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { createAgenda, updateAgenda } from "@/app/actions/agenda"
import { Upload, X, CalendarDays } from "lucide-react"

// ISO → "YYYY-MM-DDTHH:mm" dalam WIB untuk datetime-local
function toLocalInput(iso?: string | null) {
  if (!iso) return ""
  const d = new Date(new Date(iso).getTime() + 7 * 3600e3)
  return d.toISOString().slice(0, 16)
}

export function AgendaForm({ initialData }: { initialData?: any }) {
  const router = useRouter()
  const isEditing = !!initialData?.id
  const [sb, setSb] = useState<SupabaseClient | null>(null)
  const [cover, setCover] = useState<string | null>(initialData?.cover_url ?? null)
  const [uploading, setUploading] = useState(false)
  const [uploadErr, setUploadErr] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  useEffect(() => {
    setSb(createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!))
  }, [])

  const onDrop = useCallback(async (files: File[]) => {
    const file = files[0]
    if (!file || !sb) return
    setUploading(true); setUploadErr(null)
    const path = `agenda-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`
    const { error } = await sb.storage.from("news-images").upload(path, file, { cacheControl: "3600", upsert: false })
    if (error) setUploadErr(error.message)
    else setCover(sb.storage.from("news-images").getPublicUrl(path).data.publicUrl)
    setUploading(false)
  }, [sb])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, multiple: false, accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const fd = new FormData(e.currentTarget)
    fd.set("cover_url", cover ?? "")
    setSubmitting(true); setMsg(null)
    try {
      const res = isEditing ? await updateAgenda(fd) : await createAgenda(fd)
      if (res.ok) {
        setMsg({ type: "ok", text: isEditing ? "✅ Kegiatan berhasil diupdate." : "✅ Kegiatan tersimpan." })
        if (isEditing) router.push("/dashboard/agenda")
        else { e.currentTarget.reset(); setCover(null); router.refresh() }
      } else {
        setMsg({ type: "err", text: "❌ Gagal: " + (res.error || "terjadi kesalahan") })
      }
    } catch (err: any) {
      setMsg({ type: "err", text: "❌ Error: " + (err?.message || "unknown") })
    } finally {
      setSubmitting(false)
    }
  }

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100">
          <CalendarDays className="h-4 w-4" /> {isEditing ? "Edit Kegiatan" : "Tambah Kegiatan"}
        </h2>
        {isEditing && (
          <Link href="/dashboard/agenda" className="flex items-center gap-1 text-sm text-red-500 hover:underline">
            <X className="h-4 w-4" /> Batal Edit
          </Link>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isEditing && <input type="hidden" name="event_id" value={initialData.id} />}

        <input name="title" required defaultValue={initialData?.title ?? ""} placeholder="Judul kegiatan" className={input} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-zinc-400">Tipe kegiatan (bisa isi bebas)</label>
            <input name="type" list="agenda-types" defaultValue={initialData?.type ?? "Rapat Pleno"} className={input} />
            <datalist id="agenda-types">
              <option value="Rapat Pleno" />
              <option value="Upgrading" />
              <option value="Raker" />
              <option value="Rapat Harian" />
              <option value="Lainnya" />
            </datalist>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-zinc-400">Lokasi</label>
            <input name="location" defaultValue={initialData?.location ?? ""} placeholder="Contoh: Sekretariat FKOS" className={input} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-zinc-400">Mulai (WIB)</label>
            <input name="starts_at" type="datetime-local" required defaultValue={toLocalInput(initialData?.starts_at)} className={input} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-zinc-400">Selesai (WIB, opsional)</label>
            <input name="ends_at" type="datetime-local" defaultValue={toLocalInput(initialData?.ends_at)} className={input} />
          </div>
        </div>

        <textarea name="description" rows={4} defaultValue={initialData?.description ?? ""} placeholder="Deskripsi kegiatan" className={input} />

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-300">Foto kegiatan (1 foto)</label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
              {cover ? (
                <div className="relative h-full w-full">
                  <img src={cover} alt="Foto kegiatan" className="h-full w-full object-cover" />
                  <button type="button" onClick={() => setCover(null)} className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"><X className="h-3 w-3" /></button>
                </div>
              ) : (
                <p className="text-xs text-gray-400 dark:text-zinc-600">Belum ada foto</p>
              )}
            </div>
            <div {...getRootProps()} className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${isDragActive ? "border-[#F2B705] bg-[#F2B705]/5" : "border-gray-300 hover:border-[#0E3B2A] dark:border-zinc-700 dark:hover:border-[#F2B705]"}`}>
              <input {...getInputProps()} />
              <Upload className="mb-2 h-8 w-8 text-gray-400" />
              <p className="text-sm font-medium text-gray-700 dark:text-zinc-300">{uploading ? "⏳ Mengunggah..." : "Drag foto / klik untuk pilih"}</p>
              {uploadErr && <p className="mt-2 text-xs text-red-500">{uploadErr}</p>}
            </div>
          </div>
        </div>

        <label className="flex cursor-pointer select-none items-center gap-2">
          <input type="checkbox" name="is_public" defaultChecked={initialData ? !!initialData.is_public : true} className="h-4 w-4 accent-[#0E3B2A]" />
          <span className="text-sm font-medium text-gray-700 dark:text-zinc-300">Tampilkan di landing page (Kegiatan terdekat)</span>
        </label>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={submitting || uploading} className="ml-auto rounded-lg bg-[#0E3B2A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-50 dark:bg-[#F2B705] dark:text-[#0E3B2A]">
            {submitting ? "Menyimpan..." : isEditing ? "Update Kegiatan" : "Simpan Kegiatan"}
          </button>
        </div>
        {msg && <p className={`text-sm font-medium ${msg.type === "ok" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{msg.text}</p>}
      </form>
    </div>
  )
}
