import Link from "next/link"
import { ORG } from "@/lib/content"
import { SubangScene } from "@/components/public/subang-scene"
import { LoginForm } from "./login-form"

export const metadata = { title: `Masuk | ${ORG.short} Subang` }

export default function LoginPage() {
  return (
    <main className="lg">
      <div className="lg-card">
        <div className="lg-art">
          <SubangScene className="lg-scene" />
          <p className="lg-welcome d">Wilujeng Sumping</p>
          {/* tepi bergelombang panel hijau: vertikal di desktop, horizontal di HP */}
          <svg className="lg-wave v" viewBox="0 0 120 720" preserveAspectRatio="none" aria-hidden="true">
            <path d="M120 0 H70 C20 90 96 170 64 270 C36 360 4 420 52 520 C84 590 40 660 58 720 H120Z" />
          </svg>
          <svg className="lg-wave h" viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70 V40 C90 10 170 52 280 34 C400 14 470 52 600 26 V70Z" />
          </svg>
        </div>

        <div className="lg-panel">
          <Link href="/" className="lg-back">&larr; Kembali ke beranda</Link>
          <h1 className="d">Halo, Pengurus!<br /><span>Senang kamu kembali :)</span></h1>
          <p className="lg-sub">Masuk ke dashboard {ORG.short} Subang pakai NISN dan password dari Dewan Pengurus.</p>
          <LoginForm />
          <p className="mt-4 text-sm text-white/70">Belum punya akun? <Link href="/daftar" className="font-semibold text-[#F2B705] underline underline-offset-4 hover:text-white">Daftar di sini</Link></p>
          <p className="lg-help">Lupa password? Hubungi Departemen Kominfo atau Sekretaris Umum.</p>
          <p className="lg-foot">{ORG.name} · {ORG.slogan}</p>
        </div>
      </div>
    </main>
  )
}
