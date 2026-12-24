import { getServerClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { PageHeader } from "@/components/dashboard/page-header"
import { AgendaForm } from "@/components/dashboard/agenda-form"
import { AgendaCardActions } from "@/components/dashboard/agenda-card-actions"
import { CalendarDays } from "lucide-react"

export default async function AgendaPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const { edit } = await searchParams
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const isAdmin = (profile?.role_app || profile?.role) === "super_admin"

  if (!isAdmin) {
    return (
      <div>
        <PageHeader title="Agenda Landing" description="Halaman khusus super admin." />
        <p className="text-sm text-gray-500">Akses ditolak.</p>
      </div>
    )
  }

  const admin = createAdminClient()
  const { data: rows } = await admin
    .from("events")
    .select("id, title, type, starts_at, ends_at, location, description, cover_url, is_public")
    .order("starts_at", { ascending: false })

  const editData = edit ? (rows ?? []).find((r) => r.id === edit) ?? null : null
  const fmt = (iso: string) =>
    new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" })

  return (
    <div>
      <PageHeader title="Agenda Landing" description="Kegiatan yang tampil di bagian Kegiatan terdekat di landing page." />
      <AgendaForm key={editData?.id ?? "new"} initialData={editData} />

      <div className="grid gap-4 md:grid-cols-2">
        {rows && rows.length > 0 ? rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#1F7A4D] to-[#0E3B2A]">
                {r.cover_url && <img src={r.cover_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#E8F1EB] px-2 py-0.5 text-xs font-semibold text-[#0E3B2A]">{r.type || "Lainnya"}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.is_public ? "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400" : "bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-400"}`}>
                    {r.is_public ? "Tampil di publik" : "Disembunyikan"}
                  </span>
                </div>
                <h3 className="mt-2 truncate font-bold text-[#0E3B2A] dark:text-zinc-100">{r.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-zinc-400">
                  <CalendarDays className="h-3.5 w-3.5" /> {fmt(r.starts_at)} WIB{r.location ? ` · ${r.location}` : ""}
                </p>
              </div>
            </div>
            <AgendaCardActions id={r.id} />
          </div>
        )) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-sm text-gray-500 dark:text-zinc-400">Belum ada kegiatan.</p>
          </div>
        )}
      </div>
    </div>
  )
}
