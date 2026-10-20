import Link from "next/link"
import { notFound } from "next/navigation"
import { getPublicClient } from "@/lib/supabase/public"
import { DEPARTMENTS } from "@/lib/struktur"
import { RosterCard } from "@/components/public/roster-card"
import { ArrowLeft } from "lucide-react"

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ departemen: d.slug }))
}

export default async function DepartemenPage({ params }: { params: Promise<{ departemen: string }> }) {
  const { departemen } = await params
  const dep = DEPARTMENTS.find((d) => d.slug === departemen)
  if (!dep) notFound()

  const sb = getPublicClient()
  const { data } = sb ? await sb.from("gen9_roster").select("*").eq("department", dep.name) : { data: null }
  const members: any[] = data || []
  const ketua = members.find((m) => m.position.startsWith("Ketua"))

  return (
    <div className="space-y-10">
      <Link href="/struktur" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E3B2A]/70 hover:text-[#0E3B2A]">
        <ArrowLeft className="h-4 w-4" /> Kembali ke struktur
      </Link>

      <section className="relative overflow-hidden rounded-3xl bg-[#0E3B2A] p-8 text-white md:p-10">
        <span className={`absolute inset-x-0 top-0 h-2 ${dep.bar}`} />
        <p className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] ${dep.chip}`}>Departemen {dep.short}</p>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{dep.name}</h1>
        <p className="mt-3 max-w-2xl text-white/70">
          {ketua ? `Dipimpin oleh ${ketua.full_name} (${ketua.position}) dari ${ketua.school}. ` : ""}
          Beranggotakan {members.length} pengurus Generasi 9.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((p) => <RosterCard key={p.id} p={p} />)}
      </section>
    </div>
  )
}
