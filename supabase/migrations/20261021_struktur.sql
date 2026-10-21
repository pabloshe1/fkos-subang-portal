-- Struktur kepengurusan publik (dipakai landing Trimitra, /struktur, /struktur/[slug]).
-- department NULL = BPH. Selain itu isi dengan slug departemen di lib/content.ts.
create table if not exists public.struktur (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null check (char_length(full_name) between 2 and 100),
  position    text not null check (char_length(position) between 2 and 60),
  department  text check (department in ('pendidikan','pok','agama','sospol','senbud','minbak','kominfo','kwu')),
  school      text check (char_length(school) <= 120),
  photo_url   text check (char_length(photo_url) <= 500),
  sort_order  int  not null default 100,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);
create index if not exists struktur_department_idx on public.struktur (department, sort_order);

alter table public.struktur enable row level security;

-- Publik hanya boleh membaca yang aktif. Tambah/ubah data lewat dashboard Supabase (atau admin di Step 6).
drop policy if exists "struktur dibaca publik" on public.struktur;
create policy "struktur dibaca publik" on public.struktur
  for select to anon, authenticated using (is_active);

-- Bucket foto pengurus (publik). Upload lewat dashboard Supabase > Storage > struktur,
-- lalu salin Public URL ke kolom photo_url. Rasio foto ideal 3:4, wajah di tengah.
insert into storage.buckets (id, name, public)
values ('struktur', 'struktur', true)
on conflict (id) do nothing;

-- Contoh isi (hapus tanda komentar lalu ganti datanya):
-- insert into public.struktur (full_name, position, department, school, photo_url, sort_order) values
--   ('Nama Ketua Umum', 'Ketua Umum', null, 'SMAN 1 Subang', null, 1),
--   ('Nama Ketua I',    'Ketua I',    null, 'SMKN 1 Subang', null, 2),
--   ('Nama Ketua II',   'Ketua II',   null, 'MAN 1 Subang',  null, 3),
--   ('Nama Kepala',     'Kepala Departemen', 'pendidikan', 'SMAN 2 Subang', null, 1);
