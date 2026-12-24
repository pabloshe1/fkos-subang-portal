import { getServerClient } from "@/lib/supabase/server"
import { createEvent } from "@/app/actions/presensi"
import { PageHeader } from "@/components/dashboard/page-header"
import { QRCodeSVG } from "qrcode.react"
import { MapPin, Clock, CalendarX2, Plus, QrCode } from "lucide-react"

export default async function EventsPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const userRole = profile?.role_app || profile?.role
  const { data: events } = await sb.from("events").select("*").order("starts_at", { ascending: false })
  const isAdmin = userRole === 'super_admin'

  const input = "rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div>
      <PageHeader title="Daftar Kegiatan" description="Event dan agenda organisasi FKOS Subang." />
      {isAdmin && (
        <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-bold text-[#0E3B2A] dark:text-zinc-100">Buat Event Baru</h2>
          <form action={async (fd: FormData) => { "use server"; await createEvent(fd) }} className="grid gap-4 md:grid-cols-2">
            <input name="title" placeholder="Judul event" required className={input} />
            <input name="location" placeholder="Lokasi" className={input} />
            <input name="starts_at" type="datetime-local" required className={input} />
            <input name="attendance_code" placeholder="Kode presensi / QR" required maxLength={10} className={input + " font-mono uppercase"} />
            <textarea name="description" placeholder="Deskripsi" rows={2} className={input + " md:col-span-2"}></textarea>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-[#0E3B2A] py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] md:col-span-2 dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10">
              <Plus className="h-4 w-4" /> Simpan Event
            </button>
          </form>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events && events.length > 0 ? events.map((e: any) => (
          <div key={e.id} className="flex flex-col rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${e.status === 'upcoming' ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : e.status === 'ongoing' ? 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400' : 'bg-gray-100 dark:bg-white/10 dark:bg-white/5 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>{e.status}</span>
            <h3 className="mt-3 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">{e.title}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">{e.description}</p>
            <div className="mt-3 flex-grow space-y-1.5 text-xs text-gray-500 dark:text-zinc-400">
              <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {e.location || '-'}</p>
              <p className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {new Date(e.starts_at).toLocaleString('id-ID')}</p>
            </div>
            {isAdmin && (
              <div className="mt-4 flex flex-col items-center rounded-lg border border-dashed border-gray-300 bg-gray-50 dark:bg-[#0E2A1B] p-3 dark:border-zinc-700 dark:bg-zinc-800/50">
                <div className="rounded-lg bg-white dark:bg-[#143422] p-2 border border-white/10">
                  <QRCodeSVG value={e.attendance_code} size={130} />
                </div>
                <p className="mt-2 font-mono text-xs font-bold text-gray-600 dark:text-zinc-300">{e.attendance_code}</p>
                <p className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-zinc-500"><QrCode className="h-3 w-3" /> Tampilkan ke anggota untuk presensi</p>
              </div>
            )}
          </div>
        )) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white dark:bg-[#143422] p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <CalendarX2 className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
            <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Belum ada event.</p>
          </div>
        )}
      </div>
    </div>
  )
}
