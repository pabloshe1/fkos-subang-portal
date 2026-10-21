import { getPublicClient } from "@/lib/supabase/public"
import { SAMPLE_AGENDA, SAMPLE_NEWS, TRIMITRA_ROLES } from "@/lib/content"

export type AgendaItem = { id: string; title: string; type: string; starts_at: string; location: string | null }
export type NewsItem = { slug: string; title: string; excerpt: string | null; published_at: string; cover_url: string | null }
export type TrimitraPerson = { role: string; name: string | null; school: string | null; photo_url: string | null }
export type LandingData = {
  trimitra: TrimitraPerson[]; agenda: AgendaItem[]; agendaSample: boolean
  news: NewsItem[]; newsSample: boolean; sectors: string[]
}

// Baca dari Supabase kalau env + data ada; kalau tidak, jatuh ke contoh supaya situs tetap tampil.
export async function getLandingData(): Promise<LandingData> {
  const data: LandingData = {
    trimitra: TRIMITRA_ROLES.map((role) => ({ role, name: null, school: null, photo_url: null })),
    agenda: SAMPLE_AGENDA, agendaSample: true, news: SAMPLE_NEWS, newsSample: true, sectors: [],
  }
  const sb = getPublicClient()
  if (!sb) return data
  const now = new Date().toISOString()
  try {
    const [st, ev, nw, sc] = await Promise.all([
      sb.from("struktur").select("full_name, position, school, photo_url").is("department", null)
        .in("position", [...TRIMITRA_ROLES]).eq("is_active", true),
      sb.from("events").select("id, title, type, starts_at, location").eq("is_public", true).gte("starts_at", now).order("starts_at").limit(4),
      sb.from("news_posts").select("slug, title, excerpt, published_at, cover_url").not("published_at", "is", null).lte("published_at", now).order("published_at", { ascending: false }).limit(3),
      sb.from("sectors").select("name").eq("is_active", true).order("name"),
    ])
    if (st.data) {
      const rows = st.data as { full_name: string; position: string; school: string | null; photo_url: string | null }[]
      data.trimitra = TRIMITRA_ROLES.map((role) => {
        const r = rows.find((x) => x.position === role)
        return { role, name: r?.full_name ?? null, school: r?.school ?? null, photo_url: r?.photo_url ?? null }
      })
    }
    if (ev.data?.length) { data.agenda = ev.data as AgendaItem[]; data.agendaSample = false }
    if (nw.data?.length) { data.news = nw.data as NewsItem[]; data.newsSample = false }
    if (sc.data) data.sectors = (sc.data as { name: string }[]).map((s) => s.name)
  } catch { /* DB bermasalah: tetap tampilkan contoh */ }
  return data
}
