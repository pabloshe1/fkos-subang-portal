import { getServerClient } from "@/lib/supabase/server"
import { PageHeader } from "@/components/dashboard/page-header"
import { BeritaForm } from "@/components/dashboard/berita-form"
import { Newspaper, CalendarDays, Edit2, Trash2 } from "lucide-react"
import Link from "next/link"

export default async function BeritaPage({ searchParams }: { searchParams: { edit?: string } }) {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const userRole = profile?.role_app || profile?.role
  const isAdmin = userRole === 'super_admin'

  // Fetch semua berita untuk list
  const { data: news } = await sb.from("news_posts").select("*").order("published_at", { ascending: false })
  
  // Jika mode edit, fetch data berita yang dipilih
  let editData: any = null
  if (searchParams.edit && isAdmin) {
    const { data } = await sb.from("news_posts").select("*, news_images(url, sort_order)").eq("id", searchParams.edit).single()
    editData = data
  }

  return (
    <div>
      <PageHeader title="Berita & Pengumuman" description="Informasi terbaru dari FKOS Subang." />
      
      {isAdmin && <BeritaForm initialData={editData} />}

      <div className="grid gap-4 md:grid-cols-2">
        {news && news.length > 0 ? news.map((n: any) => (
          <div key={n.id} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 dark:border-zinc-800 dark:bg-zinc-900 relative group">
            <div className="flex items-center justify-between mb-2">
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${n.status === 'published' ? 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400' : 'bg-yellow-50 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400'}`}>
                {n.status} {n.is_featured && '⭐'}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-500">
                <CalendarDays className="h-3.5 w-3.5" /> {n.published_at ? new Date(n.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">{n.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-zinc-400">{n.content}</p>
            
            {/* Tombol Edit */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Link href={`/dashboard/berita?edit=${n.id}`} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400">
                <Edit2 className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white dark:bg-[#143422] p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <Newspaper className="mx-auto h-10 w-10 text-gray-300 dark:text-zinc-600" />
            <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">Belum ada berita.</p>
          </div>
        )}
      </div>
    </div>
  )
}
