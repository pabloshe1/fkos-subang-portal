-- FKOS: pendaftaran mandiri + persetujuan admin. Jalankan sekali. Akun lama otomatis 'approved'.

alter table public.profiles
  add column if not exists approval_status text not null default 'approved'
  check (approval_status in ('pending','approved','rejected'));

create or replace function public.is_approved()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select approval_status = 'approved' and is_active from public.profiles where id = auth.uid()), false);
$$;
revoke all on function public.is_approved() from public, anon;
grant execute on function public.is_approved() to authenticated;

-- Kunci kolom sensitif. Policy prof_update_self cuma melindungi `role`, padahal beberapa policy lama
-- membaca `role_app`: tanpa trigger ini user biasa bisa mengubah role_app-nya sendiri jadi 'super_admin'.
create or replace function public.guard_profile_columns()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then   -- SQL Editor / service role: auth.uid() null, lolos
    if new.role            is distinct from old.role
    or new.role_app        is distinct from old.role_app
    or new.approval_status is distinct from old.approval_status
    or new.is_active       is distinct from old.is_active
    or new.member_type     is distinct from old.member_type
    or new.nisn            is distinct from old.nisn
    or new.qr_token        is distinct from old.qr_token then
      raise exception 'Kolom ini hanya boleh diubah admin';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_guard_profile_columns on public.profiles;
create trigger trg_guard_profile_columns before update on public.profiles
  for each row execute function public.guard_profile_columns();

-- Profil otomatis untuk pendaftar mandiri: status selalu 'pending', role selalu default.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_nisn   text := new.raw_user_meta_data->>'nisn';
  v_name   text := nullif(trim(new.raw_user_meta_data->>'full_name'), '');
  v_sector uuid;
begin
  if coalesce(new.raw_user_meta_data->>'self_register','') <> 'true' then
    return new;
  end if;
  begin
    v_sector := nullif(new.raw_user_meta_data->>'sector_id','')::uuid;
  exception when others then
    v_sector := null;
  end;
  insert into public.profiles (id, nisn, full_name, sector_id, member_type, role, approval_status, must_change_password)
  values (new.id, v_nisn, coalesce(v_name, 'Tanpa nama'), v_sector, 'aktif', 'anggota', 'pending', false);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Data internal hanya untuk yang sudah disetujui
drop policy if exists lms_read on public.lms_documents;
create policy lms_read on public.lms_documents for select using (public.is_approved());
drop policy if exists ann_read on public.announcements;
create policy ann_read on public.announcements for select using (public.is_approved());
drop policy if exists prog_read on public.programs;
create policy prog_read on public.programs for select using (public.is_approved());
