import { GraduationCap } from "lucide-react"

const roleStyle: Record<string, string> = {
  ketua_umum: "bg-[#F2B705] text-[#0E3B2A]",
  bph: "bg-purple-100 text-purple-800",
  koordinator: "bg-blue-100 text-blue-800",
  pok: "bg-green-100 text-green-800",
  pengurus: "bg-teal-100 text-teal-800",
  anggota: "bg-[#0E3B2A]/10 text-[#0E3B2A]",
}

export function RosterCard({ p }: { p: any }) {
  const initial = (p.full_name || "?").charAt(0).toUpperCase()
  return (
    <div className="flex flex-col rounded-2xl border border-[#0E3B2A]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-5 flex items-center gap-4">
        {p.avatar_url ? (
          <img src={p.avatar_url} alt={p.full_name} className="h-16 w-16 rounded-full object-cover" />
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0E3B2A] text-2xl font-bold text-[#F2B705]">{initial}</div>
        )}
        <div>
          <p className="font-bold leading-snug text-[#0E3B2A]">{p.full_name}</p>
          <p className="mt-0.5 text-sm text-[#0E3B2A]/60">{p.position}</p>
        </div>
      </div>
      <div className="mt-auto space-y-2.5">
        <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyle[p.mapped_role] || roleStyle.anggota}`}>{p.mapped_role}</span>
        <p className="flex items-center gap-1.5 text-xs text-[#0E3B2A]/60"><GraduationCap className="h-3.5 w-3.5" /> {p.school}</p>
      </div>
    </div>
  )
}
