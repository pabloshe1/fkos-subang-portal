"use client"
import { useState } from "react"
import { useActionState } from "react"
import { signIn, type LoginState } from "@/app/actions/auth"
import { User, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from "lucide-react"

const init: LoginState = { message: "" }
const field = "w-full rounded-full border border-[#9AD7AE]/50 bg-black/15 py-3 pl-12 pr-5 text-white outline-none transition placeholder:text-white/40 focus:border-[#F2B705] focus:bg-black/25 focus:ring-2 focus:ring-[#F2B705]/30"

export function LoginForm() {
  const [s, action, pending] = useActionState(signIn, init)
  const [show, setShow] = useState(false)

  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <label htmlFor="nisn" className="mb-2 block pl-4 text-sm font-semibold text-[#BFE8C6]">NISN</label>
        <div className="relative">
          <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#BFE8C6]/70" />
          <input
            id="nisn" name="nisn" placeholder="10 digit NISN" inputMode="numeric" maxLength={10}
            autoComplete="username" required className={field}
            onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "") }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="mb-2 block pl-4 text-sm font-semibold text-[#BFE8C6]">Password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#BFE8C6]/70" />
          <input
            id="password" name="password" type={show ? "text" : "password"} placeholder="Password kamu"
            autoComplete="current-password" required className={`${field} pr-14`}
          />
          <button
            type="button" onClick={() => setShow(!show)}
            aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#BFE8C6]/70 transition hover:bg-white/10 hover:text-white"
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {s.message && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl border border-red-300/30 bg-red-500/15 px-4 py-3 text-sm text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {s.message}
        </p>
      )}

      <button
        disabled={pending}
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B705] px-6 py-3.5 font-semibold text-[#0E3B2A] shadow-lg shadow-black/20 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-70 sm:w-auto sm:min-w-44"
      >
        {pending ? (<><Loader2 className="h-5 w-5 animate-spin" /> Memeriksa...</>) : (<>Masuk <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>)}
      </button>
    </form>
  )
}
