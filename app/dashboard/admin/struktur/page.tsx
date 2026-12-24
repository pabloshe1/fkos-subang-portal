import { getServerClient } from "@/lib/supabase/server"
import Link from "next/link"
import { PageHeader } from "@/components/dashboard/page-header"
import { Shield, MapPin, Users, GraduationCap } from "lucide-react"

const roleStyle: Record<string, string> = {
  ketua_umum: "bg-[#F2B705]/15 text-[#F2B705] dark:text-emerald-50",
  bph: "bg-purple-500/10 text-purple-400",
  koordinator: "bg-blue-500/10 text-blue-400",
  pok: "bg-green-500/10 text-green-400",
  pengurus: "bg-teal-500/10 text-teal-400",
  anggota: "bg-zinc-500/10 text-zinc-400",
}

function PersonCard({ p }: { p: any }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-[#0E3B2A] dark:text-zinc-100">{p.full_name}</p>
          <p className="text-sm text-gray-500 dark:text-zinc-400">{p.position}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyle[p.mapped_role] || roleStyle.anggota}`}>{p.mapped_role}</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-500">
        <GraduationCap className="h-3.5 w-3.5" /> {p.school}
      </p>
    </div>
  )
}

export default async function StrukturPage() {
  const sb = await getServerClient()
  const { data: roster } = await sb.from("gen9_roster").select("*").order("created_at")

  const bph = (roster || []).filter((r: any) => r.unit === 'bph')
  const sektor = (roster || []).filter((r: any) => r.unit === 'sektor')
  const depRows = (roster || []).filter((r: any) => r.unit === 'departemen')
  const depNames = [...new Set(depRows.map((r: any) => r.department))] as string[]

  return (
    <div>
      <PageHeader title="Struktur Gen 9" description="Susunan pengurus harian, koordinator sektor, dan departemen FKOS Generasi 9." />

      <div className="mb-6 flex items-center gap-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-4 text-sm text-gray-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        <Users className="h-5 w-5 text-[#F2B705] dark:text-emerald-50" />
        <p>Total <span className="font-bold text-[#0E3B2A] dark:text-zinc-100">{roster?.length || 0}</span> pengurus tercatat. Roster ini menjadi sumber data pembuatan akun massal setelah NISN terkumpul.</p>
      </div>

      <section className="mb-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100"><Shield className="h-5 w-5 text-[#F2B705] dark:text-emerald-50" /> Pengurus Harian</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{bph.map((p: any) => <PersonCard key={p.id} p={p} />)}</div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100"><MapPin className="h-5 w-5 text-[#F2B705] dark:text-emerald-50" /> Koordinator Sektor</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{sektor.map((p: any) => <PersonCard key={p.id} p={p} />)}</div>
      </section>

      {depNames.map((name) => (
        <section key={name} className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">Departemen {name}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {depRows.filter((r: any) => r.department === name).map((p: any) => <PersonCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}

      <p className="text-xs text-gray-400 dark:text-zinc-500">Catatan: akun super_admin saat ini tetap memegang akses penuh walau tercantum sebagai Anggota POK di struktur.</p>
    </div>
  )
}
