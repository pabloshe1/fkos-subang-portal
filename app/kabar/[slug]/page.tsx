import { getPublicClient } from "@/lib/supabase/public"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, CalendarDays } from "lucide-react"
import type { Metadata } from "next"

export const revalidate = 300

async function getPost(slug: string) {
  const sb = getPublicClient()
  if (!sb) return null
  const { data } = await sb
    .from("news_posts")
    .select("*, news_images(url, caption, sort_order)")
    .eq("slug", slug)
    .eq("status", "published")
    .not("published_at", "is", null)
    .single()
  return data
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: "Berita tidak ditemukan | FKOS Subang" }
  return {
    title: `${post.title} | FKOS Subang`,
    description: post.excerpt || String(post.content || "").slice(0, 150),
  }
}

export default async function KabarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const galeri = (post.news_images || []).sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
  const tanggal = post.published_at
    ? new Date(post.published_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
    : ""

  return (
    <main className="min-h-screen bg-[#F7F5EF] dark:bg-[#0B241A]">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
        <Link
          href="/#kabar"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E3B2A] dark:text-[#F2B705] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Kabar
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#0E3B2A]/60 dark:text-[#F2B705]/70">Kabar</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-[#0E3B2A] dark:text-zinc-50 sm:text-4xl">
          {post.title}
        </h1>
        {tanggal && (
          <p className="mt-3 flex items-center gap-1.5 text-sm text-gray-500 dark:text-zinc-400">
            <CalendarDays className="h-4 w-4" /> {tanggal}
          </p>
        )}

        {post.cover_url && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-black/5">
            <img src={post.cover_url} alt={post.title} className="h-64 w-full object-cover sm:h-80" />
          </div>
        )}

        <article className="mt-8 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-700 dark:text-zinc-300">
          {post.content}
        </article>

        {galeri.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-lg font-bold text-[#0E3B2A] dark:text-zinc-100">Dokumentasi Kegiatan</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {galeri.map((img: any, i: number) => (
                <figure key={i} className="overflow-hidden rounded-xl border border-black/5 bg-white dark:bg-zinc-900">
                  <img src={img.url} alt={img.caption || `Foto ${i + 1}`} className="aspect-square w-full object-cover" loading="lazy" />
                  {img.caption && (
                    <figcaption className="px-2 py-1.5 text-[11px] text-gray-500 dark:text-zinc-400">{img.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
