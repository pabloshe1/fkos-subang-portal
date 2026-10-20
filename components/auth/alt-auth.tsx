import Link from "next/link"
import { GoogleButton } from "./google-button"

/** Dipasang di bawah form login: tombol Google + tautan Daftar. */
export function AltAuth() {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-3 text-xs text-white/50">
        <span className="h-px flex-1 bg-white/15" />atau<span className="h-px flex-1 bg-white/15" />
      </div>
      <GoogleButton tone="dark" />
      <p className="text-center text-sm text-white/70">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-semibold text-[#F2B705] underline-offset-4 hover:underline">Daftar di sini</Link>
      </p>
    </div>
  )
}
