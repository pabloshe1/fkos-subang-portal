import { requireAdmin } from "@/lib/auth/guard"
import { getServerClient } from "@/lib/supabase/server"
import { decide } from "./actions"

type Row = { id: string; full_name: string; nisn: string; created_at: string; sectors: { name: string } | null }

export default async function PersetujuanPage() {
  await requireAdmin()
  const supabase = await getServerClient()
  const { data } = await supabase
    .from("profiles").select("id, full_name, nisn, created_at, sectors(name)")
    .eq("approval_status", "pending").order("created_at")
  const rows = (data ?? []) as unknown as Row[]

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#0E3B2A] dark:text-zinc-100">Persetujuan pendaftaran</h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">{rows.length} menunggu keputusan.</p>
      </div>
      {rows.length === 0 && <p className="text-gray-500 dark:text-zinc-400">Tidak ada pendaftar baru.</p>}
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold text-[#0E3B2A] dark:text-zinc-100">{r.full_name}</p>
              <p className="text-sm text-gray-500 dark:text-zinc-400">NISN {r.nisn} · {r.sectors?.name ?? "Sektor belum dipilih"} · {new Date(r.created_at).toLocaleDateString("id-ID")}</p>
            </div>
            <form action={decide} className="flex items-center gap-2">
              <input type="hidden" name="id" value={r.id} />
              <select name="role" defaultValue="pengurus" className="rounded-lg border border-gray-300 bg-white dark:bg-[#143422] px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                <option value="pengurus">Pengurus</option><option value="anggota">Anggota</option>
                <option value="koordinator">Koordinator</option><option value="dewan">Dewan</option>
              </select>
              <button name="decision" value="approve" className="rounded-lg bg-[#0E3B2A] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#1F7A4D] border border-white/10">Setujui</button>
              <button name="decision" value="reject" className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50 dark:hover:bg-red-500/10 dark:border-white/10">Tolak</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  )
}
