import { getServerClient } from "@/lib/supabase/server"
import { createNews } from "@/app/actions/admin"
import { PageHeader } from "@/components/dashboard/page-header"
import { Newspaper, CalendarDays, PenLine } from "lucide-react"

export default async function BeritaPage() {
  const sb = await getServerClient()
  const { data: { user } } = await sb.auth.getUser()
  const { data: profile } = await sb.from("profiles").select("role_app, role").eq("id", user?.id).single()
  const userRole = profile?.role_app || profile?.role
  const { data: news } = await sb.from("news_posts").select("*").order("published_at", { ascending: false })
  const isAdmin = userRole === 'super_admin'

  const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100 dark:placeholder-zinc-500"

  return (
    <div>
      <PageHeader title="Berita & Pengumuman" description="Informasi terbaru dari FKOS Subang." />
      {isAdmin && (
        <div className="mb-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0E3B2A] dark:text-zinc-100"><PenLine className="h-4 w-4" /> Tulis Berita Baru</h2>
          <form action={async (fd: FormData) => { "use server"; await createNews(fd) }} className="space-y-4">
            <input name="title" placeholder="Judul berita" required className={input} />
            <input name="cover_url" placeholder="URL foto utama (opsional, contoh: https://example.com/foto.jpg)" className={input} />
            <textarea name="excerpt" placeholder="Ringkasan singkat (opsional, otomatis dari isi kalau kosong)" rows={2} className={input}></textarea>
            <textarea name="content" placeholder="Isi berita lengkap" rows={6} required className={input}></textarea>
            <div className="flex gap-3">
              <select name="status" className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#F2B705] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100">
                <option value="draft">Draft</option>
                <option value="published">Publish</option>
              </select>
              <button className="rounded-lg bg-[#0E3B2A] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#0a2d20] dark:bg-[#F2B705] dark:text-[#0E3B2A] dark:hover:brightness-110 border border-white/10">Simpan</button>
            </div>
          </form>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {news && news.length > 0 ? news.map((n: any) => (
          <div key={n.id} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#143422] p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between">
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${n.status === 'published' ? 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:bg-green-500/10 dark:text-green-400' : 'bg-yellow-50 dark:bg-yellow-950/40 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400'}`}>{n.status}</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-500"><CalendarDays className="h-3.5 w-3.5" /> {n.published_at ? new Date(n.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">{n.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-zinc-400">{n.content}</p>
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
