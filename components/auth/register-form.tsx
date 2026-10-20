"use client"

import { useActionState } from "react"
import { register, verifyOtp, resendOtp, type AuthState } from "@/app/actions/register"

const input = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-[#0E3B2A] outline-none focus:border-[#F2B705] focus:ring-2 focus:ring-[#F2B705]/30"
const btn = "w-full rounded-lg bg-[#0E3B2A] px-4 py-2.5 font-semibold text-white transition hover:bg-[#1F7A4D] disabled:opacity-60"

export function RegisterForm({ sectors }: { sectors: { id: string; name: string }[] }) {
  const [reg, regAction, regPending] = useActionState<AuthState, FormData>(register, {})
  const [otp, otpAction, otpPending] = useActionState<AuthState, FormData>(verifyOtp, {})

  if (reg.step === "otp" && reg.email) {
    return (
      <form action={otpAction} className="space-y-4">
        <p className="text-sm text-gray-600">Kami mengirim kode verifikasi ke <b>{reg.email}</b>. Cek juga folder spam.</p>
        <input type="hidden" name="email" value={reg.email} />
        <label className="block text-sm font-medium">Kode verifikasi
          <input name="token" inputMode="numeric" autoComplete="one-time-code" required className={`${input} text-center text-2xl tracking-[0.4em]`} />
        </label>
        {otp.error && <p role="alert" className="text-sm text-red-700">{otp.error}</p>}
        <button className={btn} disabled={otpPending}>{otpPending ? "Memeriksa..." : "Verifikasi"}</button>
        <button type="button" onClick={() => resendOtp(reg.email!)} className="w-full text-sm text-[#1F7A4D] underline">Kirim ulang kode</button>
      </form>
    )
  }

  const fe = reg.fieldErrors ?? {}
  const Err = ({ k }: { k: string }) => (fe[k] ? <span className="mt-1 block text-xs text-red-700">{fe[k]}</span> : null)
  return (
    <form action={regAction} className="space-y-4">
      <label className="block text-sm font-medium">Nama lengkap<input name="full_name" required className={input} /><Err k="full_name" /></label>
      <label className="block text-sm font-medium">NISN (10 digit)<input name="nisn" inputMode="numeric" maxLength={10} required className={input} /><Err k="nisn" /></label>
      <label className="block text-sm font-medium">Email aktif<input name="email" type="email" autoComplete="email" required className={input} /><Err k="email" /></label>
      <label className="block text-sm font-medium">Kata sandi<input name="password" type="password" autoComplete="new-password" minLength={8} required className={input} /><Err k="password" /></label>
      <label className="block text-sm font-medium">Sektor / sekolah
        <select name="sector_id" className={input} defaultValue="">
          <option value="">Pilih (opsional)</option>
          {sectors.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      {reg.error && <p role="alert" className="text-sm text-red-700">{reg.error}</p>}
      <button className={btn} disabled={regPending}>{regPending ? "Mengirim..." : "Daftar"}</button>
      <p className="text-center text-xs text-gray-500">Akun baru perlu disetujui admin FKOS sebelum bisa membuka dashboard.</p>
    </form>
  )
}
