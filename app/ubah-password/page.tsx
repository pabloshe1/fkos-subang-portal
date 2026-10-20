"use client"
import { useActionState } from "react"
import { changePassword, type PwState } from "@/app/actions/password"

const init: PwState = {}

export default function UbahPasswordPage() {
  const [state, action, pending] = useActionState(changePassword, init)
  const field =
    "mt-1 w-full rounded-lg border border-[#0E3B2A]/20 bg-white px-4 py-3 text-[#0E3B2A] outline-none transition focus:border-[#0E3B2A]"
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-4">
      <form action={action} className="w-full max-w-sm space-y-4 rounded-2xl border border-[#0E3B2A]/10 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-xl font-bold text-[#0E3B2A]">Ganti Password</h1>
          <p className="mt-1 text-sm text-[#0E3B2A]/60">Demi keamanan, ganti password bawaan dulu sebelum masuk.</p>
        </div>
        <label className="block text-sm font-medium text-[#0E3B2A]">
          Password baru
          <input name="password" type="password" required minLength={8} className={field} placeholder="minimal 8 karakter" />
        </label>
        <label className="block text-sm font-medium text-[#0E3B2A]">
          Ulangi password
          <input name="confirm" type="password" required className={field} placeholder="ketik ulang" />
        </label>
        {state.error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-full bg-[#0E3B2A] px-6 py-3 font-semibold text-white transition hover:brightness-125 disabled:opacity-60"
        >
          {pending ? "Menyimpan…" : "Simpan & Masuk"}
        </button>
      </form>
    </main>
  )
}
