import { AnimatePresence, motion } from 'motion/react';
import { Disc3, Pause, Play, Square } from 'lucide-react';
import { AlbumItem } from '../types/album';

interface MiniPlayerBarProps {
  album: AlbumItem | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStop: () => void;
  onFocusAlbum: () => void;
}

export function MiniPlayerBar({
  album,
  isPlaying,
  onTogglePlay,
  onStop,
  onFocusAlbum,
}: MiniPlayerBarProps) {
  return (
    <AnimatePresence>
      {album && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
          className="fixed bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-white/12 bg-zinc-950/85 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={onFocusAlbum}
            className="flex items-center gap-3 text-left"
          >
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={
                isPlaying
                  ? { repeat: Infinity, duration: 2.5, ease: 'linear' }
                  : { duration: 0.2 }
              }
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5"
            >
              <Disc3 className="h-6 w-6" style={{ color: album.accentColor }} />
            </motion.div>

            <div className="max-w-[160px]">
              <p className="truncate text-xs font-semibold text-white">
                {album.favoriteTrack}
              </p>
              <p className="truncate text-[11px] text-zinc-400">
                {album.artist} — {album.title}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 pl-1">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="rounded-lg bg-white/10 p-1.5 text-white transition hover:bg-white/20"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop"
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
