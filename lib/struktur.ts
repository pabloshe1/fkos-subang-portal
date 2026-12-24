import { getPublicClient } from "@/lib/supabase/public"
import { BPH_ROLES, DEPARTMENTS, DEPT_ROLES } from "@/lib/content"

// Satu baris tabel `struktur`. department = null artinya BPH atau Koordinator Sektor.
export type Pengurus = {
  id: string; full_name: string | null; position: string; department: string | null
  school: string | null; photo_url: string | null; sort_order: number
}
export type StrukturData = {
  bph: Pengurus[]; sektor: Pengurus[]; byDept: Record<string, Pengurus[]>; sample: boolean
}

const SEKTOR_ROLES = [
  "Ketua Sektor Pusat", "Wakil Sektor Pusat", "Ketua Sektor Selatan", "Wakil Sektor Selatan",
  "Ketua Sektor Barat", "Wakil Sektor Barat", "Ketua Sektor Utara", "Wakil Sektor Utara",
]

const isSektor = (p: string) => /sektor/i.test(p)

const slot = (key: string, position: string, department: string | null): Pengurus =>
  ({ id: key, full_name: null, position, department, school: null, photo_url: null, sort_order: 0 })

// Urutkan sesuai daftar jabatan, lalu sort_order, lalu nama.
function sortBy(roles: readonly string[]) {
  const rank = (p: string) => { const i = roles.indexOf(p); return i < 0 ? roles.length : i }
  return (a: Pengurus, b: Pengurus) =>
    rank(a.position) - rank(b.position) || a.sort_order - b.sort_order || (a.full_name ?? "").localeCompare(b.full_name ?? "")
}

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
  const pusat = rows.filter((r) => !r.department)
  const bph = pusat.filter((r) => !isSektor(r.position)).sort(sortBy(BPH_ROLES))
  const sektor = pusat.filter((r) => isSektor(r.position)).sort(sortBy(SEKTOR_ROLES))

  const byDept: Record<string, Pengurus[]> = {}
  for (const d of DEPARTMENTS) {
    const list = rows.filter((r) => r.department === d.slug).sort(sortBy(DEPT_ROLES))
    byDept[d.slug] = list.length ? list : DEPT_ROLES.map((p, i) => slot(`${d.slug}-${i}`, p, d.slug))
  }
  return {
    bph: bph.length ? bph : BPH_ROLES.filter((p) => !isSektor(p)).map((p, i) => slot(`bph-${i}`, p, null)),
    sektor: sektor.length ? sektor : SEKTOR_ROLES.map((p, i) => slot(`sektor-${i}`, p, null)),
    byDept,
    sample: rows.length === 0,
  }
}
