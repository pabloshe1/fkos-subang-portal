import { getServerClient } from "@/lib/supabase/server"
import { PageHeader } from "@/components/dashboard/page-header"
import { ScanCard } from "./scan-card"
import { MapPin, Clock, CheckCircle2, CalendarX2 } from "lucide-react"

export default async function PresensiPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: events } = await sb.from("events").select("*").order("starts_at", { ascending: false })
  
  let myAttendance: any[] = []
  if (user) {
    const { data } = await sb.from("attendance").select("event_id").eq("user_id", user.id)
    myAttendance = data || []
  }
  const attendedEventIds = myAttendance.map((a: any) => a.event_id)

  return (
    <div>
      <PageHeader title="Presensi Kegiatan" description="Catat kehadiran Anda di setiap agenda FKOS melalui kode atau pemindaian QR." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events && events.length > 0 ? events.map((e: any) => {
          const hasAttended = attendedEventIds.includes(e.id)
          return (
            <div key={e.id} className="flex flex-col rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-3 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${e.status === 'upcoming' ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : e.status === 'ongoing' ? 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400' : 'bg-gray-100 dark:bg-white/10 dark:bg-white/5 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>{e.status}</span>
                {hasAttended && <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />}
              </div>
              <h3 className="text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">{e.title}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">{e.description}</p>
              <div className="mt-3 space-y-1.5 text-xs text-gray-500 dark:text-zinc-400">
                <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {e.location || '-'}</p>
                <p className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {new Date(e.starts_at).toLocaleString('id-ID')}</p>
              </div>
              <div className="flex-grow"></div>
              {hasAttended ? (
                <div className="mt-4 w-full rounded-lg bg-green-50 dark:bg-green-950/40 py-2 text-center text-sm font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400 border border-white/10">Presensi tercatat</div>
              ) : (
                <ScanCard event={e} />
              )}
            </div>
          )
        }) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white dark:bg-[#143422] p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <CalendarX2 className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
            <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Belum ada agenda kegiatan.</p>
          </div>
        )}
      </div>
    </div>
  )
}
