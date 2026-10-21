"use client"
import { useActionState } from "react"
import { login, type AuthState } from "@/app/actions/auth"

const init: AuthState = {}

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, init)
  const field =
    "mt-1 w-full rounded-lg border border-[#0E3B2A]/20 bg-white px-4 py-3 text-[#0E3B2A] outline-none transition focus:border-[#0E3B2A]"
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-4">
      <form action={action} className="w-full max-w-sm space-y-4 rounded-2xl border border-[#0E3B2A]/10 bg-white p-8 shadow-sm">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0E3B2A] text-lg font-black text-[#F2B705]">FK</span>
          <h1 className="mt-3 text-xl font-bold text-[#0E3B2A]">Masuk Pengurus</h1>
          <p className="mt-1 text-sm text-[#0E3B2A]/60">Gunakan NISN atau email terdaftar.</p>
        </div>
        <label className="block text-sm font-medium text-[#0E3B2A]">
          NISN / Email
          <input name="id" required autoFocus className={field} placeholder="mis. 1234567890" />
        </label>
        <label className="block text-sm font-medium text-[#0E3B2A]">
          Password
          <input name="password" type="password" required className={field} placeholder="••••••••" />
        </label>
        {state.error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-full bg-[#0E3B2A] px-6 py-3 font-semibold text-white transition hover:brightness-125 disabled:opacity-60"
        >
          {pending ? "Memeriksa…" : "Masuk"}
        </button>
        <p className="text-center text-xs text-[#0E3B2A]/50">Belum punya akun? Pendaftaran dibuka lewat panitia.</p>
      </form>
    </main>
  )
}
