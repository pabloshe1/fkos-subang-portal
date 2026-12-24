import { getServerClient } from "@/lib/supabase/server"
import Link from "next/link"
import { PageHeader } from "@/components/dashboard/page-header"
import { CalendarDays, TrendingUp, Users, Ticket, ShieldAlert, Inbox } from "lucide-react"

export default async function RaporPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user?.id).single()
  const userRole = profile?.role

  if (userRole !== 'super_admin') {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/40 p-6 dark:border-red-500/30 dark:bg-red-500/10">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-red-700 dark:text-red-400" />
          <h1 className="text-xl font-bold text-red-800 dark:text-red-300">Akses Ditolak</h1>
        </div>
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">Hanya super_admin yang bisa melihat rapor keaktifan.</p>
        <Link href="/dashboard" className="mt-4 inline-block text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50 hover:underline dark:text-zinc-100">Kembali ke Beranda</Link>
      </div>
    )
  }

  const { data: members } = await sb.from("profiles").select("id, nisn, full_name")
  const { data: events } = await sb.from("events").select("id, title")
  const { data: attendance } = await sb.from("attendance").select("user_id")
  const { data: tickets } = await sb.from("helpdesk_tickets").select("id, user_id, title, category, status, created_at")

  const totalEvents = events?.length || 0
  const openTickets = (tickets || []).filter((t: any) => t.status === 'open').length

  const stats = (members || []).map((m: any) => {
    const attended = (attendance || []).filter((a: any) => a.user_id === m.id).length
    const pct = totalEvents > 0 ? Math.round((attended / totalEvents) * 100) : 0
    const myTickets = (tickets || []).filter((t: any) => t.user_id === m.id)
    return {
      id: m.id, nisn: m.nisn, full_name: m.full_name, attended, pct,
      ticketCount: myTickets.length,
      openCount: myTickets.filter((t: any) => t.status === 'open').length,
    }
  }).sort((a: any, b: any) => b.pct - a.pct)

  const avgPct = stats.length > 0 ? Math.round(stats.reduce((s: any, x: any) => s + x.pct, 0) / stats.length) : 0
  const nameOf = (id: string) => stats.find((s: any) => s.id === id)?.full_name || "Anggota"

  const badge = (pct: number) => {
    if (pct >= 75) return { label: "Rajin", cls: "bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400" }
    if (pct >= 50) return { label: "Cukup", cls: "bg-yellow-50 dark:bg-yellow-950/40 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400" }
    return { label: "Perlu Perhatian", cls: "bg-red-50 dark:bg-red-950/40 text-red-700 dark:bg-red-500/10 dark:text-red-400" }
  }

  const cards = [
    { label: "Total Kegiatan", value: String(totalEvents), icon: CalendarDays, color: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
    { label: "Rata-rata Kehadiran", value: avgPct + "%", icon: TrendingUp, color: "bg-green-50 dark:bg-green-950/40 text-green-600 dark:bg-green-500/10 dark:text-green-400" },
    { label: "Total Anggota", value: String(stats.length), icon: Users, color: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
    { label: "Tiket Terbuka", value: String(openTickets), icon: Ticket, color: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
  ]

  return (
    <div>
      <PageHeader title="Rapor Keaktifan" description="Rekap kehadiran dan aktivitas seluruh pengurus." />

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon
          return (
            <div key={c.label} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${c.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-[#0E3B2A] dark:text-zinc-100">{c.value}</p>
              <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400">{c.label}</p>
            </div>
          )
        })}
      </div>

      <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 font-bold text-[#0E3B2A] dark:text-zinc-100">Peringkat Keaktifan Anggota</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-[#0E2A1B] text-xs uppercase text-gray-600 dark:bg-zinc-800/50 dark:text-zinc-400">
              <tr>
                <th className="p-3">Nama</th>
                <th className="p-3">NISN</th>
                <th className="p-3">Kehadiran</th>
                <th className="w-48 p-3">Persentase</th>
                <th className="p-3">Status</th>
                <th className="p-3">Tiket</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s: any) => {
                const b = badge(s.pct)
                return (
                  <tr key={s.id} className="border-b hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50">
                    <td className="p-3 font-medium text-[#0E3B2A] dark:text-zinc-100">{s.full_name}</td>
                    <td className="p-3 font-mono text-xs text-gray-600 dark:text-zinc-400">{s.nisn}</td>
                    <td className="p-3 text-gray-600 dark:text-zinc-400">{s.attended}/{totalEvents} kegiatan</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-zinc-700 border border-white/10">
                          <div className="h-full rounded-full bg-[#0E3B2A] dark:bg-[#F2B705] dark:bg-[#143422] border border-white/10" style={{ width: s.pct + "%" }}></div>
                        </div>
                        <span className="w-10 text-xs font-semibold text-gray-700 dark:text-zinc-300">{s.pct}%</span>
                      </div>
                    </td>
                    <td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${b.cls}`}>{b.label}</span></td>
                    <td className="p-3 text-xs text-gray-500 dark:text-zinc-400">{s.ticketCount} tiket{s.openCount > 0 ? ` (${s.openCount} terbuka)` : ""}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100"><Inbox className="h-4 w-4" /> Tiket Helpdesk Terbaru</h2>
        <div className="space-y-2">
          {(tickets || []).slice(0, 5).map((t: any) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg bg-gray-50 dark:bg-[#0E2A1B] p-3 dark:bg-zinc-800/50 border border-white/10">
              <div>
                <p className="text-sm font-medium text-[#0E3B2A] dark:text-zinc-100">{t.title}</p>
                <p className="text-xs text-gray-500 dark:text-zinc-400">{nameOf(t.user_id)} • {t.category} • {new Date(t.created_at).toLocaleDateString('id-ID')}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${t.status === 'open' ? 'bg-yellow-50 dark:bg-yellow-950/40 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400' : 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400'}`}>{t.status}</span>
            </div>
          ))}
          {(!tickets || tickets.length === 0) && <p className="text-sm text-gray-500 dark:text-zinc-400">Belum ada tiket masuk.</p>}
        </div>
      </div>
    </div>
  )
}
