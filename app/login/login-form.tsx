"use client"
import { useActionState, useState } from "react"
import { signIn, type LoginState } from "@/app/actions/auth"

const init: LoginState = { message: "" }

export function LoginForm() {
  const [s, action, pending] = useActionState(signIn, init)
  const [show, setShow] = useState(false)
  return (
    <form action={action} className="lg-form">
      <label className="lg-field">
        <span>ID Akun</span>
        <input 
          name="username" 
          placeholder="Contoh: 01-KETUM" 
          autoComplete="username" 
          required 
          aria-invalid={s.message ? true : undefined} 
        />
      </label>
      <label className="lg-field">
        <span>Password</span>
        <span className="lg-pw">
          <input name="password" type={show ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={show}>
            {show ? "Tutup" : "Lihat"}
          </button>
        </span>
      </label>
      {s.message && <p role="alert" className="lg-err">{s.message}</p>}
      <button className="lg-btn" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}</button>
    </form>
  )
}
