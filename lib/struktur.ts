import { getPublicClient } from "@/lib/supabase/public"
import { BPH_ROLES, DEPARTMENTS, DEPT_ROLES } from "@/lib/content"

// Satu baris tabel `struktur`. department = null artinya BPH (Badan Pengurus Harian).
export type Pengurus = {
  id: string; full_name: string | null; position: string; department: string | null
  school: string | null; photo_url: string | null; sort_order: number
}
export type StrukturData = { bph: Pengurus[]; byDept: Record<string, Pengurus[]>; sample: boolean }

const slot = (key: string, position: string, department: string | null): Pengurus =>
  ({ id: key, full_name: null, position, department, school: null, photo_url: null, sort_order: 0 })

// Urutkan sesuai daftar jabatan, lalu sort_order, lalu nama.
function sortBy(roles: readonly string[]) {
  const rank = (p: string) => { const i = roles.indexOf(p); return i < 0 ? roles.length : i }
  return (a: Pengurus, b: Pengurus) =>
    rank(a.position) - rank(b.position) || a.sort_order - b.sort_order || (a.full_name ?? "").localeCompare(b.full_name ?? "")
}

// Baca struktur dari Supabase. Grup yang belum ada isinya diganti slot kosong supaya halaman tetap utuh.
export async function getStruktur(): Promise<StrukturData> {
  let rows: Pengurus[] = []
  const sb = getPublicClient()
  if (sb) {
    try {
      const { data } = await sb.from("struktur")
        .select("id, full_name, position, department, school, photo_url, sort_order")
        .eq("is_active", true)
      if (data) rows = data as Pengurus[]
    } catch { /* DB bermasalah: pakai slot kosong */ }
  }
  const bph = rows.filter((r) => !r.department).sort(sortBy(BPH_ROLES))
  const byDept: Record<string, Pengurus[]> = {}
  for (const d of DEPARTMENTS) {
    const list = rows.filter((r) => r.department === d.slug).sort(sortBy(DEPT_ROLES))
    byDept[d.slug] = list.length ? list : DEPT_ROLES.map((p, i) => slot(`${d.slug}-${i}`, p, d.slug))
  }
  return {
    bph: bph.length ? bph : BPH_ROLES.map((p, i) => slot(`bph-${i}`, p, null)),
    byDept,
    sample: rows.length === 0,
  }
}
