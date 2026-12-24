import { getServerClient } from "@/lib/supabase/server"
import { PageHeader } from "@/components/dashboard/page-header"
import { FileText, Download, PackageOpen } from "lucide-react"

export default async function LMSPage() {
  const sb = await getServerClient()
  const { data: materials } = await sb.from("lms_materials").select("*").order("created_at", { ascending: false })

  return (
    <div>
      <PageHeader title="LMS" description="Materi, dokumen, dan panduan kepengurusan FKOS." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {materials && materials.length > 0 ? materials.map((m: any) => (
          <div key={m.id} className="flex flex-col rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 transition hover:border-[#F2B705]/60 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-[#0E3B2A]/5 px-2.5 py-1 text-xs font-semibold capitalize text-[#0E3B2A] dark:bg-zinc-800 dark:text-zinc-200 border border-white/10">{m.category}</span>
              <span className="text-xs text-gray-400 dark:text-zinc-500">{new Date(m.created_at).toLocaleDateString('id-ID')}</span>
            </div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400 border border-white/10">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-[#0E3B2A] dark:text-zinc-100">{m.title}</h3>
            <p className="mt-1 flex-grow text-sm text-gray-500 dark:text-zinc-400">{m.description}</p>
            <a href={m.file_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0E3B2A] dark:text-emerald-50 transition hover:text-[#F2B705] dark:text-zinc-100 dark:hover:text-[#F2B705] dark:text-emerald-50">
              <Download className="h-4 w-4" /> Lihat / Unduh
            </a>
          </div>
        )) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white dark:bg-[#143422] p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <PackageOpen className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
            <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Belum ada materi yang tersedia.</p>
          </div>
        )}
      </div>
    </div>
  )
}
