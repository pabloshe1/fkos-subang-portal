# FKOS Portal

Next.js (App Router) + TypeScript + Tailwind v4 + Supabase.

## Jalankan
1. Salin dari files.zip Step 1: `0001_init.sql` ke `supabase/migrations/`, `domain.ts` ke `types/`, `01-adart-ke-fitur.md` ke `docs/`.
2. `cp .env.example .env.local` lalu isi URL dan anon key Supabase (boleh kosong dulu; landing tampil dengan data contoh).
3. `npm install && npm run dev`, buka http://localhost:3000
4. Cek tipe: `npm run lint`

## Yang masih menyusul
- Logo FKOS: taruh di `public/`, ganti `components/public/logo.tsx`, samakan hex di `app/globals.css`.
- Daftar sektor: isi tabel `sectors`, marquee otomatis muncul.
- Teks bertanda DRAFT/CONTOH di `lib/content.ts`.

## Akses
- Landing page: publik.
- /dashboard: hanya pengurus ber-NISN + password (login NISN, middleware, RLS).

## Roadmap
Step 3 login NISN (selesai) + sidebar + kartu digital, Step 4 helpdesk + LMS, Step 5 presensi + kuorum, Step 6 admin + deploy.
