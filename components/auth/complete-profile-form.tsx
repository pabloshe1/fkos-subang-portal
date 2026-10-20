"use client"

import { useActionState } from "react"
import { completeProfile } from "@/app/actions/lengkapi"
import type { AuthState } from "@/app/actions/register"

const input = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-[#0E3B2A] outline-none focus:border-[#F2B705] focus:ring-2 focus:ring-[#F2B705]/30"

export function CompleteProfileForm({ defaultName, sectors }: { defaultName: string; sectors: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(completeProfile, {})
  const fe = state.fieldErrors ?? {}
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-medium">Nama lengkap
        <input name="full_name" defaultValue={defaultName} required className={input} />
        {fe.full_name && <span className="mt-1 block text-xs text-red-700">{fe.full_name}</span>}
      </label>
      <label className="block text-sm font-medium">NISN (10 digit)
        <input name="nisn" inputMode="numeric" maxLength={10} required className={input} />
        {fe.nisn && <span className="mt-1 block text-xs text-red-700">{fe.nisn}</span>}
      </label>
      <label className="block text-sm font-medium">Sektor / sekolah
        <select name="sector_id" defaultValue="" className={input}>
          <option value="">Pilih (opsional)</option>
          {sectors.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-lg bg-[#0E3B2A] px-4 py-2.5 font-semibold text-white hover:bg-[#1F7A4D] disabled:opacity-60">
        {pending ? "Menyimpan..." : "Kirim untuk disetujui"}
      </button>
    </form>
  )
}
