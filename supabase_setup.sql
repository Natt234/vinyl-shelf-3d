-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor -> New query -> Run

-- 1. Buat tabel albums untuk menyimpan seluruh koleksi vinyl & lagu favorit
create table if not exists public.albums (
  id text primary key,
  data jsonb not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 2. Aktifkan Row Level Security (RLS)
alter table public.albums enable row level security;

-- 3. Aturan: Semua orang (pengunjung umum) BOLEH MELIHAT koleksi
drop policy if exists "Public can read albums" on public.albums;
create policy "Public can read albums"
  on public.albums
  for select
  using (true);

-- 4. Aturan: HANYA user yang sudah login (Admin) yang BOLEH tambah/ubah/hapus
drop policy if exists "Admin can insert albums" on public.albums;
create policy "Admin can insert albums"
  on public.albums
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admin can update albums" on public.albums;
create policy "Admin can update albums"
  on public.albums
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin can delete albums" on public.albums;
create policy "Admin can delete albums"
  on public.albums
  for delete
  to authenticated
  using (true);
