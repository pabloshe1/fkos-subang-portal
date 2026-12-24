// Semua teks statis ada di sini. Bertanda CONTOH/DRAFT = ganti dengan data resmi.
export const ORG = {
  name: "Forum Komunikasi OSIS Subang", short: "FKOS", slogan: "Pelajar Subang Jawara", generation: 9,
  period: "2024/2025", // DRAFT: samakan dengan periode kepengurusan resmi
  address: "Jl. Arif Rahman Hakim No. 35, Cigadung, Subang", email: "fkostore@gmail.com",
  instagram: "https://www.instagram.com/fkosubang/",
} as const

// Link "/#x" tetap jalan dari halaman mana pun (di landing cuma scroll).
export const NAV = [
  { label: "Trimitra", href: "/#trimitra" }, { label: "Kegiatan", href: "/#kegiatan" },
  { label: "Kabar", href: "/#kabar" }, { label: "Departemen", href: "/#departemen" },
  { label: "Struktur", href: "/struktur" },
] as const

// Trimitra = Ketua Umum, Ketua I, Ketua II. Kolom `position` di tabel struktur HARUS persis sama.
export const TRIMITRA_ROLES = ["Ketua Umum", "Ketua I", "Ketua II"] as const

// DRAFT: urutan jabatan BPH di halaman struktur. Jabatan lain di database tetap tampil, di urutan belakang.
export const BPH_ROLES = [
  ...TRIMITRA_ROLES, "Sekretaris Umum", "Sekretaris I", "Bendahara Umum", "Bendahara I",
] as const
// Slot kosong yang tampil di tiap departemen selama database belum terisi.
export const DEPT_ROLES = ["Kepala Departemen", "Sekretaris Departemen", "Anggota", "Anggota"] as const

export const MANIFESTO =
  "Satu forum yang mempertemukan pengurus OSIS se-Kabupaten Subang untuk belajar, berorganisasi, dan bergerak bersama sebagai Pelajar Subang Jawara."

export const PILLARS = [
  { t: "Belajar", d: "Tempat pengurus OSIS saling berbagi ilmu dan pengalaman." },
  { t: "Berorganisasi", d: "Menyatukan langkah antar sekolah lewat satu forum." },
  { t: "Bergerak", d: "Mewujudkan program nyata untuk pelajar Subang." },
] as const

// DRAFT: cocokkan dengan AD Pasal 16. `slug` dipakai di URL /struktur/[slug] dan kolom `department` tabel struktur.
// `color` = warna identitas departemen, `tint` = latar lembut, `on` = warna teks di atas `color`.
export const DEPARTMENTS = [
  { slug: "pendidikan", short: "Pendidikan", name: "Pendidikan", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Menumbuhkan budaya belajar, literasi, dan prestasi akademik pelajar." },
  { slug: "pok", short: "POK", name: "Pengembangan Organisasi dan Kaderisasi", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Merawat sistem organisasi dan menyiapkan kader pengurus." },
  { slug: "agama", short: "Agama", name: "Agama", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Menguatkan nilai keagamaan dan sikap saling menghargai." },
  { slug: "sospol", short: "Sospol", name: "Sosial dan Politik", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Melatih kepedulian sosial dan kesadaran berdemokrasi." },
  { slug: "senbud", short: "Senbud", name: "Kesenian dan Kebudayaan", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Menjaga dan menampilkan budaya Subang." },
  { slug: "minbak", short: "Minbak", name: "Minat dan Bakat", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Menyalurkan potensi pelajar di bidang seni, olahraga, dan karya." },
  { slug: "kominfo", short: "Kominfo", name: "Komunikasi dan Informasi", color: "#0E3B2A", tint: "#E8F1EB", on: "#E8F1EB",
    desc: "Mengelola publikasi, media, dan sistem digital FKOS." },
  { slug: "kwu", short: "KWU", name: "Kewirausahaan", color: "#0E3B2A", tint: "#E8F1EB", on: "#0E3B2A",
    desc: "Menumbuhkan jiwa wirausaha sejak bangku sekolah." },
] as const
export type Department = (typeof DEPARTMENTS)[number]
export const deptBySlug = (slug: string | null | undefined) => DEPARTMENTS.find((d) => d.slug === slug)

const ANGKA = ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas", "Dua belas"]
export const terbilang = (n: number) => ANGKA[n] ?? String(n)

// DRAFT: angka dari desain v3. Ganti dengan data resmi (sektor otomatis dari tabel `sectors` kalau sudah terisi).
export const STATS = { sektor: 4, pengurus: 61, proker: 24 } as const

export const MEETING_LABEL: Record<string, string> = {
  mubes: "Mubes", muslub: "Muslub", musda: "Musda", rapim: "Rapim", raker: "Raker", rapimda: "Rapimda",
  upgrading: "Upgrading", pleno: "Rapat Pleno", harian: "Rapat Harian", departemen: "Rapat Departemen",
  koordinasi: "Koordinasi", khusus: "Khusus",
}

// CONTOH: dipakai hanya saat database belum berisi data.
export const SAMPLE_AGENDA = [
  { id: "s1", title: "Rapat Pleno Dewan Pengurus", type: "pleno", starts_at: "2026-11-08T09:00:00+07:00", location: "Sekretariat FKOS" },
  { id: "s2", title: "Upgrading Pengurus Gen 9", type: "upgrading", starts_at: "2026-11-22T08:00:00+07:00", location: "Subang" },
  { id: "s3", title: "Rapat Kerja Program Tahunan", type: "raker", starts_at: "2026-12-06T09:00:00+07:00", location: "Subang" },
]
export const SAMPLE_NEWS = [
  { slug: "contoh-1", title: "Contoh judul kabar pertama FKOS", excerpt: "Ringkasan kabar akan tampil di sini setelah berita pertama diterbitkan dari dashboard.", published_at: "2026-10-01T08:00:00+07:00", cover_url: null },
  { slug: "contoh-2", title: "Contoh judul kabar kedua", excerpt: "Berita diterbitkan oleh Departemen Kominfo lewat dashboard pengurus.", published_at: "2026-09-20T08:00:00+07:00", cover_url: null },
  { slug: "contoh-3", title: "Contoh judul kabar ketiga", excerpt: "Teks ini hanya contoh dan hilang begitu ada berita sungguhan.", published_at: "2026-09-05T08:00:00+07:00", cover_url: null },
]
