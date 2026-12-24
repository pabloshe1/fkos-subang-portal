"use client"
import { useActionState } from "react"
import { updateProfile, type ProfileState } from "@/app/actions/profile"

const init: ProfileState = { message: "" }
const field = "w-full rounded-xl border border-[#0E3B2A]/20 bg-white px-4 py-2.5 text-[#0E3B2A] placeholder:text-[#0E3B2A]/40 focus:border-[#0E3B2A] focus:outline-none dark:bg-[#0F241A] dark:border-white/10 dark:text-emerald-50 dark:placeholder:text-emerald-100/40"
const label = "mb-1 block text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50"

export function ProfileForm({ profile }: { profile: any }) {
  const [s, action, pending] = useActionState(updateProfile, init)

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-[#0E3B2A]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#143422]">
      {/* Avatar preview */}
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[#E8F1EB] ring-2 ring-[#0E3B2A]/10 dark:bg-[#0F241A] dark:ring-white/10">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt="Avatar" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[#0E3B2A] dark:text-emerald-100">
              {(profile?.full_name || "?")[0]}
            </div>
          )}
        </div>
        <div className="flex-1">
          <label className={label}>Foto Profil (opsional)</label>
          <input name="avatar" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-full file:border-0 file:bg-[#0E3B2A] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#0a2d20] dark:text-emerald-100/70 dark:file:bg-[#F2B705] dark:file:text-[#0E3B2A]" />
          <p className="mt-1 text-xs text-gray-500 dark:text-emerald-100/50">JPG/PNG/WebP, maks 2 MB.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Nama Lengkap</label>
          <input name="full_name_display" defaultValue={profile?.full_name} disabled className={field + " opacity-60"} />
          <p className="mt-1 text-xs text-gray-500 dark:text-emerald-100/50">Ubah lewat Super Admin.</p>
        </div>
        <div>
          <label className={label}>Nama Panggilan</label>
          <input name="nickname" defaultValue={profile?.nickname ?? ""} placeholder="Contoh: Febri" className={field} />
        </div>
        <div>
          <label className={label}>NISN</label>
          <input value={profile?.nisn ?? ""} disabled className={field + " opacity-60 font-mono"} />
        </div>
        <div>
          <label className={label}>Asal Sekolah</label>
          <input name="school" defaultValue={profile?.school ?? ""} placeholder="SMKN 1 Subang" className={field} />
        </div>
        <div>
          <label className={label}>No. HP / WhatsApp</label>
          <input name="phone" defaultValue={profile?.phone ?? ""} placeholder="08xxxxxxxxxx" inputMode="tel" className={field} />
        </div>
        <div>
          <label className={label}>Email Kontak</label>
          <input name="email_contact" type="email" defaultValue={profile?.email_contact ?? ""} placeholder="nama@email.com" className={field} />
        </div>
        <div>
          <label className={label}>Jabatan</label>
          <input name="position_title" defaultValue={profile?.position_title ?? ""} placeholder="Anggota Kominfo" className={field} />
        </div>
        <div>
          <label className={label}>Departemen</label>
          <select name="department_slug" defaultValue={profile?.department_slug ?? ""} className={field}>
            <option value="">— Pilih departemen —</option>
            <option value="pok">POK</option>
            <option value="agama">Agama</option>
            <option value="sospol">Sospol</option>
            <option value="senbud">Senbud</option>
            <option value="minbak">Minbak</option>
            <option value="kominfo">Kominfo</option>
            <option value="kwu">KWU</option>
            <option value="pendidikan">Pendidikan</option>
            <option value="bph">BPH (Trimitra)</option>
          </select>
        </div>
      </div>

      {s.message && (
        <p role="alert" className={"rounded-lg px-4 py-2 text-sm " + (s.ok ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-200" : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-200")}>
          {s.message}
        </p>
      )}

      <button disabled={pending} className="w-full rounded-full bg-[#0E3B2A] px-6 py-3 font-semibold text-white transition hover:bg-[#0a2d20] disabled:opacity-60 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110">
        {pending ? "Menyimpan…" : "Simpan Perubahan"}
      </button>
    </form>
  )
}
