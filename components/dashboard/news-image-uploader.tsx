"use client"
import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, X, GripVertical } from "lucide-react"

type UploadedImage = { file: File; url: string; id: string }

export function NewsImageUploader({ onImagesChange }: { onImagesChange: (urls: string[]) => void }) {
  const [images, setImages] = useState<UploadedImage[]>([])
  const [uploading, setUploading] = useState(false)

  const uploadToSupabase = async (file: File): Promise<string | null> => {
    try {
      const { createClient } = await import("@supabase/supabase-js")
      const sb = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`
      const { data, error } = await sb.storage.from("news-images").upload(fileName, file, {
        cacheControl: "3600", upsert: false
      })
      if (error) throw error
      const { data: publicUrl } = sb.storage.from("news-images").getPublicUrl(data.path)
      return publicUrl.publicUrl
    } catch (e) {
      console.error("Upload failed:", e)
      return null
    }
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true)
    const newImages: UploadedImage[] = []
    for (const file of acceptedFiles) {
      const url = await uploadToSupabase(file)
      if (url) newImages.push({ file, url, id: crypto.randomUUID() })
    }
    const updated = [...images, ...newImages]
    setImages(updated)
    onImagesChange(updated.map(img => img.url))
    setUploading(false)
  }, [images, onImagesChange])

  const removeImage = (id: string) => {
    const updated = images.filter(img => img.id !== id)
    setImages(updated)
    onImagesChange(updated.map(img => img.url))
  }

  const moveImage = (fromIndex: number, toIndex: number) => {
    const updated = [...images]
    const [moved] = updated.splice(fromIndex, 1)
    updated.splice(toIndex, 0, moved)
    setImages(updated)
    onImagesChange(updated.map(img => img.url))
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] }, multiple: true
  })

  return (
    <div className="space-y-4">
      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${isDragActive ? "border-[#F2B705] bg-[#F2B705]/5" : "border-gray-300 dark:border-zinc-700 hover:border-[#0E3B2A] dark:hover:border-[#F2B705]"}`}>
        <input {...getInputProps()} />
        <Upload className="mx-auto h-10 w-10 text-gray-400 mb-3" />
        <p className="text-sm font-medium text-gray-700 dark:text-zinc-300">
          {isDragActive ? "Lepaskan foto di sini..." : "Drag & drop foto kegiatan, atau klik untuk pilih"}
        </p>
        <p className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP • Maksimal 10 foto sekaligus</p>
      </div>

      {uploading && <p className="text-sm text-[#0E3B2A] dark:text-[#F2B705]">⏳ Mengunggah foto...</p>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <div key={img.id} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-700">
              <img src={img.url} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
              <button type="button" onClick={() => removeImage(img.id)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"><X className="h-3 w-3" /></button>
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] px-2 py-1 flex items-center justify-between">
                <span>{idx + 1}</span>
                <div className="flex gap-1">
                  <button type="button" disabled={idx === 0} onClick={() => moveImage(idx, idx - 1)} className="hover:text-[#F2B705] disabled:opacity-30">↑</button>
                  <button type="button" disabled={idx === images.length - 1} onClick={() => moveImage(idx, idx + 1)} className="hover:text-[#F2B705] disabled:opacity-30">↓</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
