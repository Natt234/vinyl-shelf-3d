import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Disc3, RotateCcw, Search } from 'lucide-react';
import { ALBUMS, GENRES } from './data/albums';
import { AlbumGenre, ItunesPreviewData } from './types/album';
import { fetchItunesPreview } from './utils/itunes';
import { VinylShelfCanvas } from './components/VinylShelfCanvas';
import { AlbumDetailPanel } from './components/AlbumDetailPanel';
import { MiniPlayerBar } from './components/MiniPlayerBar';

export function App() {
  const [selectedGenre, setSelectedGenre] = useState<'All' | AlbumGenre>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  // Audio & iTunes preview state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [previewData, setPreviewData] = useState<ItunesPreviewData | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeAudioAlbumId, setActiveAudioAlbumId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const selectedAlbum = useMemo(
    () => ALBUMS.find((a) => a.id === selectedAlbumId) ?? null,
    [selectedAlbumId]
  );

  const activeAudioAlbum = useMemo(
    () => ALBUMS.find((a) => a.id === activeAudioAlbumId) ?? null,
    [activeAudioAlbumId]
  );

  const matchingIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const ids = ALBUMS.filter((album) => {
      const genreOk = selectedGenre === 'All' || album.genre === selectedGenre;
      const searchOk =
        !q ||
        album.title.toLowerCase().includes(q) ||
        album.artist.toLowerCase().includes(q) ||
        album.favoriteTrack.toLowerCase().includes(q);
      return genreOk && searchOk;
    }).map((a) => a.id);

    return new Set(ids);
  }, [selectedGenre, searchQuery]);

  // Create shared audio element once
  useEffect(() => {
    const audio = new Audio();
    audio.volume = 0.65;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      if (audio.duration > 0) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Fetch iTunes preview metadata whenever a new album is selected
  useEffect(() => {
    if (!selectedAlbum) {
      setPreviewData(null);
      setIsLoadingPreview(false);
      return;
    }

    const controller = new AbortController();
    setIsLoadingPreview(true);

    fetchItunesPreview(selectedAlbum.itunesQuery, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setPreviewData(data);
          setIsLoadingPreview(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setIsLoadingPreview(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [selectedAlbum]);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setProgress(0);
    setActiveAudioAlbumId(null);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // If toggling the currently active album's audio
    if (selectedAlbum && activeAudioAlbumId === selectedAlbum.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else if (audio.src) {
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
      return;
    }

    // Start playing newly selected album preview
    if (selectedAlbum && previewData?.previewUrl) {
      audio.src = previewData.previewUrl;
      audio.currentTime = 0;
      setProgress(0);
      setActiveAudioAlbumId(selectedAlbum.id);
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else if (activeAudioAlbumId && !selectedAlbum) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else if (audio.src) {
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  }, [selectedAlbum, activeAudioAlbumId, isPlaying, previewData]);

  const handleSelectAlbum = useCallback(
    (albumId: string | null) => {
      // Stop playback when switching to a different record
      if (albumId && albumId !== activeAudioAlbumId && isPlaying) {
        stopAudio();
      }
      setSelectedAlbumId(albumId);
    },
    [activeAudioAlbumId, isPlaying, stopAudio]
  );

  const handleStepAlbum = useCallback(
    (direction: -1 | 1) => {
      if (!selectedAlbumId) return;
      const currentIdx = ALBUMS.findIndex((a) => a.id === selectedAlbumId);
      if (currentIdx === -1) return;
      const nextIdx = (currentIdx + direction + ALBUMS.length) % ALBUMS.length;
      handleSelectAlbum(ALBUMS[nextIdx].id);
    },
    [selectedAlbumId, handleSelectAlbum]
  );

  // Keyboard shortcuts (Escape closes panel, Space toggles play/pause)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      if (isTyping) return;

      if (event.key === 'Escape' && selectedAlbumId) {
        setSelectedAlbumId(null);
      } else if (event.key === ' ' && (selectedAlbum || activeAudioAlbum)) {
        event.preventDefault();
        handleTogglePlay();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAlbumId, selectedAlbum, activeAudioAlbum, handleTogglePlay]);

  const isSelectedPlaying =
    Boolean(selectedAlbum) &&
    isPlaying &&
    activeAudioAlbumId === selectedAlbum?.id;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0e0d12]">
      {/* 3D Canvas */}
      <VinylShelfCanvas
        albums={ALBUMS}
        matchingIds={matchingIds}
        selectedAlbumId={selectedAlbumId}
        isPlaying={isSelectedPlaying}
        resetSignal={resetSignal}
        onSelectAlbum={handleSelectAlbum}
      />

      {/* Top Navigation & Filter Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 p-4">
        {/* Brand */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-white/10 bg-zinc-950/75 px-3.5 py-2 backdrop-blur-xl">
          <Disc3 className="h-5 w-5 text-amber-400" />
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">
              SPIN <span className="font-normal text-zinc-500">//</span> 3D Vinyl Archive
            </h1>
            <p className="text-[11px] text-zinc-400">
              {matchingIds.size} dari {ALBUMS.length} piringan hitam
            </p>
          </div>
        </div>

        {/* Genre Pills */}
        <nav
          aria-label="Filter genre"
          className="pointer-events-auto hidden items-center gap-1 rounded-2xl border border-white/10 bg-zinc-950/75 p-1 backdrop-blur-xl lg:flex"
        >
          {GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-genre-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-amber-400"
                  />
                )}
                {genre}
              </button>
            );
          })}
        </nav>

        {/* Search & Reset View */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari album / artis..."
              className="w-40 rounded-xl border border-white/10 bg-zinc-950/75 py-2 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 backdrop-blur-xl focus:border-amber-400/60 focus:outline-none sm:w-52"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedAlbumId(null);
              setResetSignal((n) => n + 1);
            }}
            title="Reset Kamera"
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/75 px-3 py-2 text-xs font-medium text-zinc-200 backdrop-blur-xl transition hover:border-white/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset View</span>
          </button>
        </div>
      </header>

      {/* Hint pill when idle */}
      {!selectedAlbum && !activeAudioAlbum && (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-zinc-950/70 px-4 py-1.5 text-xs text-zinc-400 backdrop-blur-md">
          Geser untuk memutar rak • Scroll untuk zoom • Klik album untuk memutar vinyl
        </div>
      )}

      {/* Animated Album Detail Drawer */}
      <AlbumDetailPanel
        album={selectedAlbum}
        previewData={previewData}
        isLoadingPreview={isLoadingPreview}
        isPlaying={isSelectedPlaying}
        progress={selectedAlbum?.id === activeAudioAlbumId ? progress : 0}
        onClose={() => setSelectedAlbumId(null)}
        onTogglePlay={handleTogglePlay}
        onPrev={() => handleStepAlbum(-1)}
        onNext={() => handleStepAlbum(1)}
      />

      {/* Persistent Mini Player when playing */}
      <MiniPlayerBar
        album={activeAudioAlbum}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onStop={stopAudio}
        onFocusAlbum={() => {
          if (activeAudioAlbum) {
            setSelectedAlbumId(activeAudioAlbum.id);
          }
        }}
      />
    </div>
  );
}

export default App;
