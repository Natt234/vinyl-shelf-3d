import { createClient } from '@supabase/supabase-js';
import { AlbumItem } from '../types/album';

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  'https://jdyusvzrskyycfwxoxut.supabase.co';
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  'sb_publishable_0y9N1_tCqiV-Nx9ig5Ra4A_C5t4IdaL';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function fetchAlbumsFromSupabase(): Promise<AlbumItem[] | null> {
  const { data, error } = await supabase
    .from('albums')
    .select('data')
    .order('sort_order', { ascending: true });

  if (error || !data) {
    return null;
  }

  return data.map((row) => row.data as AlbumItem);
}

export async function upsertAlbumToSupabase(
  album: AlbumItem,
  sortOrder: number
): Promise<boolean> {
  const { error } = await supabase.from('albums').upsert({
    id: album.id,
    data: album,
    sort_order: sortOrder,
    updated_at: new Date().toISOString(),
  });
  return !error;
}

export async function deleteAlbumFromSupabase(albumId: string): Promise<boolean> {
  const { error } = await supabase.from('albums').delete().eq('id', albumId);
  return !error;
}

export async function replaceAllAlbumsInSupabase(
  albums: AlbumItem[]
): Promise<boolean> {
  const rows = albums.map((album, idx) => ({
    id: album.id,
    data: album,
    sort_order: idx,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await supabase.from('albums').upsert(rows);
  return !error;
}
