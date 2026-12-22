import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Disc3, ImagePlus, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { AlbumGenre, AlbumItem, CoverPattern } from '../types/album';

interface AlbumFormModalProps {
  isOpen: boolean;
  editingAlbum: AlbumItem | null;
  onClose: () => void;
  onSave: (album: AlbumItem) => void;
  onResetDefaults?: () => void;
}

const GENRE_OPTIONS: AlbumGenre[] = [
  'City Pop',
  'Indie / Alt',
  'Electronic',
  'Jazz / Soul',
];

const PATTERN_OPTIONS: CoverPattern[] = [
  'prism',
  'waves',
  'circles',
  'minimal',
  'sunburst',
  'stripes',
  'grid',
  'rings',
];

const EMPTY_FORM = {
  title: '',
  artist: '',
  year: new Date().getFullYear(),
  genre: 'Indie / Alt' as AlbumGenre,
  rating: 4.0,
  favoriteTrack: '',
  favoriteTracksText: '',
  duration: '40:00',
  accentColor: '#f59e0b',
  secondaryColor: '#fde68a',
  backgroundColor: '#18181b',
  pattern: 'prism' as CoverPattern,
  coverImageUrl: '',
  notes: '',
  itunesQuery: '',
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AlbumFormModal({
  isOpen,
  editingAlbum,
  onClose,
  onSave,
  onResetDefaults,
}: AlbumFormModalProps) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (!isOpen) return;
    if (editingAlbum) {
      setForm({
        title: editingAlbum.title,
        artist: editingAlbum.artist,
        year: editingAlbum.year,
        genre: editingAlbum.genre,
        rating: editingAlbum.rating,
        favoriteTrack: editingAlbum.favoriteTrack,
        favoriteTracksText: (editingAlbum.favoriteTracks ?? []).join('\n'),
        duration: editingAlbum.duration,
        accentColor: editingAlbum.accentColor,
        secondaryColor: editingAlbum.secondaryColor,
        backgroundColor: editingAlbum.backgroundColor,
        pattern: editingAlbum.pattern,
        coverImageUrl: editingAlbum.coverImageUrl ?? '',
        notes: editingAlbum.notes,
        itunesQuery: editingAlbum.itunesQuery,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [isOpen, editingAlbum]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, coverImageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const artist = form.artist.trim();
    const favoriteTrack = form.favoriteTrack.trim() || title;
    if (!title || !artist) return;

    const favoriteTracks = form.favoriteTracksText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const id =
      editingAlbum?.id ??
      `${slugify(title)}-${slugify(artist)}-${Date.now().toString(36)}`;

    const album: AlbumItem = {
      id,
      title,
      artist,
      year: Number(form.year) || new Date().getFullYear(),
      genre: form.genre,
      rating: Math.min(5, Math.max(0, Number(form.rating) || 0)),
      favoriteTrack,
      favoriteTracks,
      duration: form.duration.trim() || '00:00',
      accentColor: form.accentColor,
      secondaryColor: form.secondaryColor,
      backgroundColor: form.backgroundColor,
      pattern: form.pattern,
      coverImageUrl: form.coverImageUrl.trim() || undefined,
      notes: form.notes.trim(),
      itunesQuery: form.itunesQuery.trim() || `${artist} ${favoriteTrack}`,
    };

    onSave(album);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/95 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Disc3 className="h-5 w-5 text-amber-400" />
                <h2 className="text-base font-bold text-white">
                  {editingAlbum ? 'Edit Vinyl' : 'Tambah Vinyl Baru'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup form"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-4 overflow-y-auto p-5 text-xs"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-zinc-400">Judul Album *</span>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Contoh: Folklore"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Artis *</span>
                  <input
                    required
                    type="text"
                    value={form.artist}
                    onChange={(e) => setForm({ ...form, artist: e.target.value })}
                    placeholder="Contoh: Taylor Swift"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className="space-y-1">
                  <span className="text-zinc-400">Tahun</span>
                  <input
                    type="number"
                    min={1900}
                    max={2100}
                    value={form.year}
                    onChange={(e) =>
                      setForm({ ...form, year: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white focus:border-amber-400/60 focus:outline-none"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Rating</span>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={5}
                    value={form.rating}
                    onChange={(e) =>
                      setForm({ ...form, rating: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white focus:border-amber-400/60 focus:outline-none"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Durasi</span>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    placeholder="42:10"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Genre</span>
                  <select
                    value={form.genre}
                    onChange={(e) =>
                      setForm({ ...form, genre: e.target.value as AlbumGenre })
                    }
                    className="w-full rounded-xl border border-white/10 bg-zinc-900 px-2.5 py-2 text-white focus:border-amber-400/60 focus:outline-none"
                  >
                    {GENRE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-zinc-400">Lagu Favorit Utama</span>
                  <input
                    type="text"
                    value={form.favoriteTrack}
                    onChange={(e) =>
                      setForm({ ...form, favoriteTrack: e.target.value })
                    }
                    placeholder="Contoh: cardigan"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">
                    Pencarian Preview iTunes (opsional)
                  </span>
                  <input
                    type="text"
                    value={form.itunesQuery}
                    onChange={(e) =>
                      setForm({ ...form, itunesQuery: e.target.value })
                    }
                    placeholder="Otomatis dari Artis + Lagu"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-zinc-400">
                  Daftar Lagu Favorit Lainnya (satu lagu per baris)
                </span>
                <textarea
                  rows={3}
                  value={form.favoriteTracksText}
                  onChange={(e) =>
                    setForm({ ...form, favoriteTracksText: e.target.value })
                  }
                  placeholder={'august\nexile\nmy tears ricochet'}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-zinc-400">Catatan Kolektor</span>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Kenapa album ini spesial buat kamu..."
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                />
              </label>

              {/* Custom Album Cover Image */}
              <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                    <ImagePlus className="h-3.5 w-3.5 text-amber-400" />
                    Gambar Sampul Album (Opsional)
                  </span>
                  {form.coverImageUrl && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, coverImageUrl: '' })}
                      className="flex items-center gap-1 text-[11px] text-zinc-400 transition hover:text-red-400"
                    >
                      <Trash2 className="h-3 w-3" />
                      Hapus
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                    {form.coverImageUrl ? (
                      <img
                        src={form.coverImageUrl}
                        alt="Preview sampul"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-zinc-600">
                        <Disc3 className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:bg-white/10">
                      <ImagePlus className="h-3.5 w-3.5" />
                      Upload dari Perangkat
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="url"
                      value={form.coverImageUrl.startsWith('data:') ? '' : form.coverImageUrl}
                      onChange={(e) =>
                        setForm({ ...form, coverImageUrl: e.target.value })
                      }
                      placeholder="Atau tempel URL gambar (https://...)"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-white placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className="space-y-1">
                  <span className="text-zinc-400">Warna Aksen</span>
                  <input
                    type="color"
                    value={form.accentColor}
                    onChange={(e) =>
                      setForm({ ...form, accentColor: e.target.value })
                    }
                    className="h-9 w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 p-1"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Warna Kedua</span>
                  <input
                    type="color"
                    value={form.secondaryColor}
                    onChange={(e) =>
                      setForm({ ...form, secondaryColor: e.target.value })
                    }
                    className="h-9 w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 p-1"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Latar Cover</span>
                  <input
                    type="color"
                    value={form.backgroundColor}
                    onChange={(e) =>
                      setForm({ ...form, backgroundColor: e.target.value })
                    }
                    className="h-9 w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 p-1"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-zinc-400">Pola Cover</span>
                  <select
                    value={form.pattern}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        pattern: e.target.value as CoverPattern,
                      })
                    }
                    className="h-9 w-full rounded-xl border border-white/10 bg-zinc-900 px-2 text-white focus:border-amber-400/60 focus:outline-none"
                  >
                    {PATTERN_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                {!editingAlbum && onResetDefaults ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          'Reset koleksi kembali ke data awal bawaan?'
                        )
                      ) {
                        onResetDefaults();
                        onClose();
                      }
                    }}
                    className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-zinc-400 transition hover:bg-white/5 hover:text-zinc-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Default
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/10 px-4 py-2 font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 font-semibold text-zinc-950 transition hover:bg-amber-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {editingAlbum ? 'Simpan Perubahan' : 'Simpan Vinyl'}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
