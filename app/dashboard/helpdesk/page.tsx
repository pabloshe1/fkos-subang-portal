import { getServerClient } from "@/lib/supabase/server"
import { PageHeader } from "@/components/dashboard/page-header"
import { TicketForm } from "@/components/dashboard/ticket-form"
import { Inbox } from "lucide-react"

export default async function HelpdeskPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: tickets } = await sb.from("helpdesk_tickets").select("*").eq("user_id", user?.id).order("created_at", { ascending: false })

  return (
    <div>
      <PageHeader title="Helpdesk" description="Ajukan kendala, pertanyaan, atau laporan teknis kepengurusan." />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 font-bold text-[#0E3B2A] dark:text-zinc-100">Buat Tiket Baru</h2>
            <TicketForm />
          </div>
        </div>
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-white/10 p-5 dark:border-zinc-800">
              <Inbox className="h-5 w-5 text-[#0E3B2A] dark:text-zinc-100" />
              <h2 className="font-bold text-[#0E3B2A] dark:text-zinc-100">Tiket Saya</h2>
              <span className="ml-auto rounded-full bg-gray-100 dark:bg-white/10 dark:bg-white/5 px-2.5 py-1 text-xs text-gray-600 dark:bg-zinc-800 dark:text-zinc-400 border border-white/10">{tickets?.length || 0} tiket</span>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-zinc-800">
              {tickets && tickets.length > 0 ? tickets.map((t: any) => (
                <div key={t.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-[#0E3B2A] dark:text-zinc-100">{t.title}</h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">{t.description}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${t.status === 'open' ? 'bg-yellow-50 dark:bg-yellow-950/40 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400' : 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400'}`}>
                      {t.status}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-4 text-xs text-gray-400 dark:text-zinc-500">
                    <span className="capitalize">{t.category}</span>
                    <span>{new Date(t.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>
              )) : (
                <div className="p-10 text-center">
                  <Inbox className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
                  <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Belum ada tiket. Silakan buat tiket pertama Anda.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
