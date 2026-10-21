// Semua teks statis landing page ada di sini. Bertanda CONTOH/DRAFT = ganti dengan data resmi.
export const ORG = {
  name: "Forum Komunikasi OSIS Subang", short: "FKOS", slogan: "Pelajar Subang Jawara", generation: 9,
  address: "Jl. Arif Rahman Hakim No. 35, Cigadung, Subang", email: "fkosubang@gmail.com",
} as const

export const NAV = [
  { label: "Trimitra", href: "#trimitra" }, { label: "Kegiatan", href: "#kegiatan" },
  { label: "Kabar", href: "#kabar" }, { label: "Sektor", href: "#sektor" },
] as const

// DRAFT: angka dari desain v3. Ganti dengan data resmi (sektor otomatis dari tabel `sectors` kalau sudah terisi).
export const STATS = { sektor: 24, pengurus: 120, proker: 18 } as const

// Trimitra = Ketua Umum, Ketua I, Ketua II. Teks `position` di memberships HARUS persis sama.
export const TRIMITRA_ROLES = ["Ketua Umum", "Ketua I", "Ketua II"] as const

export const MANIFESTO =
  "Satu forum yang mempertemukan pengurus OSIS se-Kabupaten Subang untuk belajar, berorganisasi, dan bergerak bersama sebagai Pelajar Subang Jawara."

export const PILLARS = [
  { t: "Belajar", d: "Tempat pengurus OSIS saling berbagi ilmu dan pengalaman." },
  { t: "Berorganisasi", d: "Menyatukan langkah antar sekolah lewat satu forum." },
  { t: "Bergerak", d: "Mewujudkan program nyata untuk pelajar Subang." },
] as const

// DRAFT: cocokkan dengan AD Pasal 16 sebelum rilis.
export const DEPARTMENTS = [
  { code: "PEND", name: "Pendidikan", desc: "Menumbuhkan budaya belajar, literasi, dan prestasi akademik pelajar." },
  { code: "POK", name: "Pengembangan Organisasi dan Kaderisasi", desc: "Merawat sistem organisasi dan menyiapkan kader pengurus." },
  { code: "AGAMA", name: "Agama", desc: "Menguatkan nilai keagamaan dan sikap saling menghargai." },
  { code: "SOSPOL", name: "Sosial dan Politik", desc: "Melatih kepedulian sosial dan kesadaran berdemokrasi." },
  { code: "KESBUD", name: "Kesenian dan Kebudayaan", desc: "Menjaga dan menampilkan budaya Subang." },
  { code: "MINBAK", name: "Pengembangan Minat dan Bakat", desc: "Menyalurkan potensi pelajar di bidang seni, olahraga, dan karya." },
  { code: "KOMINFO", name: "Informasi dan Komunikasi", desc: "Mengelola publikasi, media, dan sistem digital FKOS." },
  { code: "KEWIRAUSAHAAN", name: "Kewirausahaan", desc: "Menumbuhkan jiwa wirausaha sejak bangku sekolah." },
  { code: "DUTA", name: "Management Duta OSIS", desc: "Mengelola duta dan representasi FKOS di berbagai ajang." },
] as const

export const SLOGAN_WORDS = ["Pelajar Subang Jawara", "Ngahiji", "Berorganisasi", "Berkarya", "Bergerak Bersama"]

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
