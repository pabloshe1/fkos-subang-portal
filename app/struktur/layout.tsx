import Link from "next/link"

export const metadata = { title: "Struktur Pengurus | FKOS Subang" }

export default function StrukturLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0E3B2A]">
      <header className="sticky top-0 z-40 border-b border-[#0E3B2A]/10 bg-[#F7F6F2]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E3B2A] text-sm font-black text-[#F2B705]">FK</span>
            FKOS Subang
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/struktur" className="hover:underline">Struktur</Link>
            <Link href="/login" className="rounded-full bg-[#0E3B2A] px-4 py-2 text-white transition hover:brightness-125">Masuk Pengurus</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
      <footer className="border-t border-[#0E3B2A]/10 py-6 text-center text-xs text-[#0E3B2A]/60">
        © {new Date().getFullYear()} FKOS Subang — Forum Komunikasi OSIS Kabupaten Subang
      </footer>
    </div>
  )
}
