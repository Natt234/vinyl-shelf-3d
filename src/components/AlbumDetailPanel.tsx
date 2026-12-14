import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Pause,
  Play,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { AlbumItem, ItunesPreviewData } from '../types/album';

interface AlbumDetailPanelProps {
  album: AlbumItem | null;
  previewData: ItunesPreviewData | null;
  isLoadingPreview: boolean;
  isPlaying: boolean;
  progress: number;
  onClose: () => void;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function AlbumDetailPanel({
  album,
  previewData,
  isLoadingPreview,
  isPlaying,
  progress,
  onClose,
  onTogglePlay,
  onPrev,
  onNext,
}: AlbumDetailPanelProps) {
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
                {previewData?.artworkUrl ? (
                  <img
                    src={previewData.artworkUrl}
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
