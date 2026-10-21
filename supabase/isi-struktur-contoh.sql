-- Template isi struktur. Jalankan SETELAH 20261021_struktur.sql.
-- Ganti nama/sekolah/photo_url (boleh null dulu). position Trimitra harus persis: 'Ketua Umum', 'Ketua I', 'Ketua II'.
-- department: null = BPH, atau slug: pendidikan, pok, agama, sospol, senbud, minbak, kominfo, kwu.
-- photo_url: Public URL dari Storage bucket 'struktur', atau '/struktur/nama.jpg' kalau fotonya ditaruh di folder public/struktur.
insert into public.struktur (full_name, position, department, school, photo_url, sort_order) values
  ('Nama Ketua Umum',      'Ketua Umum',            null,         'Nama Sekolah', null, 1),
  ('Nama Ketua I',         'Ketua I',               null,         'Nama Sekolah', null, 2),
  ('Nama Ketua II',        'Ketua II',              null,         'Nama Sekolah', null, 3),
  ('Nama Sekretaris Umum', 'Sekretaris Umum',       null,         'Nama Sekolah', null, 4),
  ('Nama Bendahara Umum',  'Bendahara Umum',        null,         'Nama Sekolah', null, 5),
  ('Nama Kepala POK',      'Kepala Departemen',     'pok',        'Nama Sekolah', null, 1),
  ('Nama Sekretaris POK',  'Sekretaris Departemen', 'pok',        'Nama Sekolah', null, 2),
  ('Nama Anggota POK',     'Anggota',               'pok',        'Nama Sekolah', null, 3),
  ('Nama Kepala Kominfo',  'Kepala Departemen',     'kominfo',    'Nama Sekolah', null, 1);
-- Tambah baris serupa untuk departemen lain. Ubah foto nanti: update public.struktur set photo_url = '...' where full_name = '...';
