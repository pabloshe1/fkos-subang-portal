"use client"
import { useCallback, useState } from "react"
import { useRouter } from "next/navigation"
import { useDropzone } from "react-dropzone"
import { createClient } from "@supabase/supabase-js"
import { updateProfile } from "@/app/actions/profile"
import { AvatarCropper } from "@/components/dashboard/avatar-cropper"

const DEPARTEMEN = ["BPH", "Sektor Pusat", "Sektor Selatan", "Sektor Barat", "Sektor Utara", "POK", "Agama", "Sospol", "Minbak", "Kominfo", "KWU", "Pendidikan", "Senbud"]

export function ProfileForm({ profile }: { profile: any }) {
  const router = useRouter()
  const [avatar, setAvatar] = useState<string | null>(profile.avatar_url ?? null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [cropFile, setCropFile] = useState<File | null>(null)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  const onDrop = useCallback((files: File[]) => {
    const file = files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { setMsg({ ok: false, text: "Foto maksimal 2 MB." }); return }
    setMsg(null); setFileName(file.name); setCropFile(file)
  }, [])

  const uploadCropped = async (out: File) => {
    setCropFile(null); setUploading(true)
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
    const path = `avatar-${Date.now()}.jpg`
    const { error } = await sb.storage.from("news-images").upload(path, out, { cacheControl: "3600", upsert: false })
    if (error) setMsg({ ok: false, text: "Upload foto gagal: " + error.message })
    else setAvatar(sb.storage.from("news-images").getPublicUrl(path).data.publicUrl)
    setUploading(false)
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop, multiple: false, accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp"] },
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (saving || uploading) return
    const form = e.currentTarget
    const fd = new FormData(form)
    fd.set("avatar_url", avatar ?? "")
    setSaving(true); setMsg(null)
    try {
      const res = await updateProfile(fd)
      if (res.ok) {
        setMsg({ ok: true, text: "✅ Profil berhasil disimpan." })
        router.refresh()
      } else {
        setMsg({ ok: false, text: "❌ Gagal: " + (res.error ?? "terjadi kesalahan") })
      }
    } catch (err: any) {
      setMsg({ ok: false, text: "❌ Error: " + (err?.message ?? "unknown") })
    } finally {
      setSaving(false)
    }
  }

  const input = "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100"
  const label = "mb-1.5 block text-sm font-medium text-gray-700 dark:text-zinc-300"

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
      <div className="mb-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E8F1EB] text-3xl font-black text-[#0E3B2A]">
          {avatar ? <img src={avatar} alt="Foto profil" className="h-full w-full object-cover" /> : (profile.full_name?.[0] ?? "U")}
        </div>
        <div className="flex-1">
          <p className={label}>Foto profil (opsional)</p>
          <div {...getRootProps()} className="inline-flex cursor-pointer items-center gap-3">
            <input {...getInputProps()} />
            <span className="rounded-full bg-[#0E3B2A] px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
              {uploading ? "Mengunggah..." : "Pilih File"}
            </span>
            <span className="text-sm text-gray-500 dark:text-zinc-400">{fileName ?? "Belum ada file dipilih"}</span>
          </div>
          <p className="mt-1 text-xs text-gray-400">JPG/PNG/WebP, maks 2 MB.</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label}>Nama lengkap</label>
          <input defaultValue={profile.full_name ?? ""} readOnly className={input + " cursor-not-allowed opacity-70"} />
          <p className="mt-1 text-xs text-gray-400">Diubah lewat Super Admin.</p>
        </div>
        <div>
          <label className={label}>Nama panggilan</label>
          <input name="nickname" defaultValue={profile.nickname ?? ""} placeholder="Contoh: Febri" className={input} />
        </div>
        <div>
          <label className={label}>NISN</label>
          <input name="nisn" defaultValue={profile.nisn ?? ""} inputMode="numeric" maxLength={10} className={input} />
        </div>
        <div>
          <label className={label}>Asal sekolah</label>
          <input name="school" defaultValue={profile.school ?? ""} className={input} />
        </div>
        <div>
          <label className={label}>No. HP / WhatsApp</label>
          <input name="phone" defaultValue={profile.phone ?? ""} placeholder="08xxxxxxxxxx" className={input} />
        </div>
        <div>
          <label className={label}>Email kontak</label>
          <input name="contact_email" type="email" defaultValue={profile.contact_email ?? ""} placeholder="nama@email.com" className={input} />
        </div>
        <div>
          <label className={label}>Jabatan</label>
          <input name="jabatan" defaultValue={profile.jabatan ?? ""} placeholder="Contoh: Anggota Kominfo" className={input} />
        </div>
        <div>
          <label className={label}>Departemen</label>
          <select name="department" defaultValue={profile.department ?? ""} className={input}>
            <option value="">— Pilih departemen —</option>
            {DEPARTEMEN.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <button type="submit" disabled={saving || uploading}
        className="mt-8 w-full rounded-full bg-[#0E3B2A] py-3 text-sm font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-50 dark:bg-[#F2B705] dark:text-[#0E3B2A]">
        {saving ? "Menyimpan..." : "Simpan Perubahan"}
      </button>

      {msg && (
        <p className={`mt-4 text-center text-sm font-medium ${msg.ok ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{msg.text}</p>
      )}
      {cropFile && <AvatarCropper file={cropFile} onCancel={() => setCropFile(null)} onDone={uploadCropped} />}
    </form>
  )
}
