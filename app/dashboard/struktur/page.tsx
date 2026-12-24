import Link from "next/link"
import { createAdminClient } from "@/lib/supabase/admin"

export const dynamic = "force-dynamic"

// Dicoret (merah) di PDF Struktur Gen 9, atau akun sistem
const HIDDEN = ["00-ADMIN", "37-MINBAK", "54-PENDIDIKAN"]

// Urutan grup sesuai PDF
const GROUPS = [
  { key: "BPH", title: "Badan Pengurus Harian" },
  { key: "SEKTOR", title: "Koordinator Sektor" },
  { key: "POK", title: "Departemen Pengembangan Organisasi dan Kaderisasi" },
  { key: "Agama", title: "Departemen Agama" },
  { key: "Sospol", title: "Departemen Sosial dan Politik" },
  { key: "Minbak", title: "Departemen Minat dan Bakat" },
  { key: "Kominfo", title: "Departemen Komunikasi dan Informasi" },
  { key: "KWU", title: "Departemen Kewirausahaan" },
  { key: "Pendidikan", title: "Departemen Pendidikan" },
  { key: "Senbud", title: "Departemen Kesenian dan Kebudayaan" },
]

function groupKey(dept: string | null) {
  if (!dept) return "LAIN"
  if (dept.startsWith("Sektor")) return "SEKTOR"
  return dept
}

export default async function StrukturDashboardPage() {
  const admin = createAdminClient()
  const { data } = await admin
    .from("profiles")
    .select("username, full_name, role, school, department")
    .not("username", "is", null)

  const rows = (data ?? [])
    .filter((p) => p.username && !HIDDEN.includes(p.username))
    .sort((a, b) => a.username!.localeCompare(b.username!))

  const grup = new Map<string, typeof rows>()
  for (const p of rows) {
    const k = groupKey(p.department)
    grup.set(k, [...(grup.get(k) ?? []), p])
  }

  const total = rows.length

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0E3B2A] dark:text-emerald-50">Struktur Pengurus</h1>
        <p className="text-sm text-gray-500 dark:text-emerald-100/70">
          Susunan FKOS Subang Generasi 9 · {total} pengurus
        </p>
      </div>

      {GROUPS.map((g) => {
        const anggota = grup.get(g.key) ?? []
        if (anggota.length === 0) return null
        return (
          <section key={g.key} className="rounded-2xl border border-[#0E3B2A]/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-[#0E3B2A] dark:text-emerald-50">{g.title}</h2>
              <span className="rounded-full bg-[#E8F1EB] px-3 py-1 text-xs font-semibold text-[#0E3B2A]">{anggota.length} orang</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {anggota.map((a) => (
                <div key={a.username} className="flex items-center gap-3 rounded-xl bg-[#F4F7F5] p-3 dark:bg-white/5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E3B2A] font-bold text-white">
                    {a.full_name?.[0]?.toUpperCase() ?? "?"}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{a.full_name}</p>
                    <p className="truncate text-xs text-gray-500 dark:text-emerald-100/70">{a.role}</p>
                    {a.school && <p className="truncate text-xs text-gray-400">{a.school}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      })}

      <Link href="/dashboard" className="inline-block text-sm font-semibold text-[#0E3B2A] hover:underline dark:text-emerald-50">
        ← Kembali ke Beranda
      </Link>
    </div>
  )
}
