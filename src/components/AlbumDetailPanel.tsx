import { ChangeEvent, FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Heart,
  ListMusic,
  Pause,
  Pencil,
  Play,
  Plus,
  Shuffle,
  Star,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { AlbumItem, AlbumTrack, ItunesPreviewData } from '../types/album';

interface AlbumDetailPanelProps {
  album: AlbumItem | null;
  previewData: ItunesPreviewData | null;
  isLoadingPreview: boolean;
  isPlaying: boolean;
  activeTrackId: string | null;
  isShuffle: boolean;
  progress: number;
  onClose: () => void;
  onTogglePlay: () => void;
  onToggleShuffle: () => void;
  onPlayTrack: (album: AlbumItem, track: AlbumTrack) => void;
  onPlayAll: (album: AlbumItem, shuffle: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
  onEdit: (album: AlbumItem) => void;
  onDelete: (albumId: string) => void;
  onAddTrack: (
    albumId: string,
    title: string,
    audioFile: File | null,
    audioUrl: string
  ) => void;
  onToggleFavoriteTrack: (albumId: string, trackId: string) => void;
  onRemoveTrack: (albumId: string, trackId: string) => void;
}

export function AlbumDetailPanel({
  album,
  previewData,
  isLoadingPreview,
  isPlaying,
  activeTrackId,
  isShuffle,
  progress,
  onClose,
  onTogglePlay,
  onToggleShuffle,
  onPlayTrack,
  onPlayAll,
  onPrev,
  onNext,
  onEdit,
  onDelete,
  onAddTrack,
  onToggleFavoriteTrack,
  onRemoveTrack,
}: AlbumDetailPanelProps) {
  const [newTrackTitle, setNewTrackTitle] = useState('');
  const [newTrackUrl, setNewTrackUrl] = useState('');
  const [newTrackFile, setNewTrackFile] = useState<File | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setNewTrackFile(file);
    if (file && !newTrackTitle.trim()) {
      setNewTrackTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleAddTrack = (e: FormEvent) => {
    e.preventDefault();
    if (!album) return;
    const trimmed = newTrackTitle.trim();
    if (!trimmed) return;
    onAddTrack(album.id, trimmed, newTrackFile, newTrackUrl.trim());
    setNewTrackTitle('');
    setNewTrackUrl('');
    setNewTrackFile(null);
  };
  return (
    <AnimatePresence mode="wait">
      {album && (
        <motion.aside
          key={album.id}
          initial={{ opacity: 0, x: 40, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 40, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-4 right-4 top-20 z-30 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/12 bg-zinc-950/85 shadow-2xl backdrop-blur-xl sm:top-20"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: album.accentColor }}
              />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                {album.genre} • {album.year}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onEdit(album)}
                aria-label="Edit vinyl"
                title="Edit vinyl"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-amber-300"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      `Hapus "${album.title}" dari rak vinyl kamu?`
                    )
                  ) {
                    onDelete(album.id);
                  }
                }}
                aria-label="Hapus vinyl"
                title="Hapus vinyl"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <span className="mx-1 h-4 w-px bg-white/10" />
              <button
                type="button"
                onClick={onPrev}
                aria-label="Album sebelumnya"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Album berikutnya"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup panel"
                className="ml-1 rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            {/* Artwork + peeking vinyl disc */}
            <div className="relative mx-auto flex w-56 items-center justify-center py-2">
              <motion.div
                animate={{
                  x: isPlaying ? 34 : 18,
                  rotate: isPlaying ? 360 : 0,
                }}
                transition={
                  isPlaying
                    ? {
                        x: { type: 'spring', stiffness: 200, damping: 20 },
                        rotate: { repeat: Infinity, duration: 3, ease: 'linear' },
                      }
                    : { type: 'spring', stiffness: 200, damping: 20 }
                }
                className="absolute right-0 flex h-40 w-40 items-center justify-center rounded-full border border-zinc-700/70 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black shadow-xl"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-black/40"
                  style={{ backgroundColor: album.accentColor }}
                >
                  <div className="h-3 w-3 rounded-full bg-zinc-950" />
                </div>
              </motion.div>

              <div
                className="relative z-10 h-44 w-44 -translate-x-4 overflow-hidden rounded-xl border border-white/15 shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${album.backgroundColor}, ${album.accentColor}40)`,
                }}
              >
                {album.coverImageUrl || previewData?.artworkUrl ? (
                  <img
                    src={album.coverImageUrl || previewData?.artworkUrl || ''}
                    alt={`${album.title} cover`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-4">
                    <Disc3
                      className="h-8 w-8 opacity-80"
                      style={{ color: album.accentColor }}
                    />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                        {album.artist}
                      </p>
                      <p className="text-sm font-bold text-white leading-tight">
                        {album.title}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Title & rating */}
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold tracking-tight text-white">
                {album.title}
              </h2>
              <p className="text-sm font-medium text-zinc-400">{album.artist}</p>

              <div className="flex items-center gap-4 pt-1 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-0.5 font-medium text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                  {album.rating.toFixed(1)}
                </span>
                <span>Durasi {album.duration}</span>
              </div>
            </div>

            {/* Audio preview player */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                    Track Favorit
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {previewData?.trackName ?? album.favoriteTrack}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  disabled={isLoadingPreview || !previewData?.previewUrl}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow-lg transition hover:scale-105 hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                  aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: album.accentColor,
                  }}
                />
              </div>

              <p className="mt-2 text-[11px] text-zinc-500">
                {isLoadingPreview
                  ? 'Mengambil preview 30 detik dari iTunes...'
                  : previewData?.previewUrl
                  ? 'Preview audio 30 detik (iTunes Search API)'
                  : 'Preview audio tidak tersedia (mode offline)'}
              </p>
            </div>

            {/* Full-song tracklist with sequential / shuffle playback */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <ListMusic className="h-3.5 w-3.5 text-amber-400" />
                  Daftar Lagu ({(album.tracks ?? []).length})
                </h3>

                {(album.tracks ?? []).length > 0 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onPlayAll(album, false)}
                      title="Putar berurutan"
                      className="flex items-center gap-1 rounded-lg bg-amber-400 px-2 py-1 text-[10px] font-semibold text-zinc-950 transition hover:bg-amber-300"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Urut
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlayAll(album, true)}
                      title="Putar acak (Shuffle)"
                      className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold transition ${
                        isShuffle
                          ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                          : 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
                      }`}
                    >
                      <Shuffle className="h-3 w-3" />
                      Acak
                    </button>
                    <button
                      type="button"
                      onClick={onToggleShuffle}
                      title={isShuffle ? 'Matikan acak' : 'Aktifkan acak'}
                      className={`rounded-lg p-1 transition ${
                        isShuffle
                          ? 'text-amber-400'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                      aria-label="Toggle shuffle"
                    >
                      <Shuffle className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>

              {(album.tracks ?? []).length > 0 && (
                <ul className="space-y-1.5">
                  {(album.tracks ?? []).map((track, idx) => {
                    const isThisPlaying = isPlaying && activeTrackId === track.id;
                    const isThisActive = activeTrackId === track.id;
                    const canPlay = Boolean(track.hasLocalAudio || track.audioUrl);
                    return (
                      <li
                        key={track.id}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                          isThisActive
                            ? 'border-amber-400/40 bg-amber-400/10 text-white'
                            : 'border-white/10 bg-white/[0.03] text-zinc-200 hover:bg-white/[0.06]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onPlayTrack(album, track)}
                          disabled={!canPlay}
                          title={
                            canPlay
                              ? 'Putar lagu lengkap'
                              : 'Tambahkan file audio atau URL untuk memutar'
                          }
                          className="flex min-w-0 flex-1 items-center gap-2 text-left disabled:cursor-default disabled:opacity-70"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-medium text-amber-300">
                            {isThisPlaying ? (
                              <Pause className="h-2.5 w-2.5 fill-current" />
                            ) : canPlay ? (
                              <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                            ) : (
                              idx + 1
                            )}
                          </span>
                          <span className="truncate font-medium">
                            {track.title}
                          </span>
                          {canPlay && (
                            <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-emerald-300">
                              Full
                            </span>
                          )}
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onToggleFavoriteTrack(album.id, track.id)}
                            aria-label="Jadikan lagu favorit"
                            className="rounded p-1 transition hover:bg-white/10"
                          >
                            <Heart
                              className={`h-3.5 w-3.5 ${
                                track.isFavorite
                                  ? 'fill-rose-500 text-rose-500'
                                  : 'text-zinc-500 hover:text-rose-400'
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveTrack(album.id, track.id)}
                            aria-label={`Hapus ${track.title}`}
                            className="rounded p-1 text-zinc-500 transition hover:bg-white/10 hover:text-red-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Add full song form */}
              <form
                onSubmit={handleAddTrack}
                className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
              >
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newTrackTitle}
                    onChange={(e) => setNewTrackTitle(e.target.value)}
                    placeholder="Judul lagu lengkap..."
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Tambah lagu"
                    className="flex items-center justify-center rounded-lg bg-amber-400 px-2.5 py-1.5 text-zinc-950 transition hover:bg-amber-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-medium text-zinc-300 transition hover:bg-white/10">
                    <Upload className="h-3 w-3 text-amber-400" />
                    {newTrackFile ? (
                      <span className="max-w-[120px] truncate text-amber-300">
                        {newTrackFile.name}
                      </span>
                    ) : (
                      'Pilih File MP3/WAV'
                    )}
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  <input
                    type="url"
                    value={newTrackUrl}
                    onChange={(e) => setNewTrackUrl(e.target.value)}
                    placeholder="Atau URL audio..."
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
                  />
                </div>
              </form>
            </div>

            {/* Personal liner notes */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Catatan Kolektor
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">{album.notes}</p>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
