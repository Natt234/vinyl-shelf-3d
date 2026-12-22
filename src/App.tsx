import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Disc3, Lock, LogOut, Plus, RotateCcw, Search } from 'lucide-react';
import { ALBUMS, GENRES } from './data/albums';
import { AlbumGenre, AlbumItem, AlbumTrack, ItunesPreviewData } from './types/album';
import { fetchItunesPreview } from './utils/itunes';
import {
  deleteTrackAudio,
  getTrackAudioUrl,
  saveTrackAudio,
} from './utils/audioStorage';
import {
  deleteAlbumFromSupabase,
  fetchAlbumsFromSupabase,
  replaceAllAlbumsInSupabase,
  supabase,
  upsertAlbumToSupabase,
} from './lib/supabase';
import { VinylShelfCanvas } from './components/VinylShelfCanvas';
import { AlbumDetailPanel } from './components/AlbumDetailPanel';
import { AlbumFormModal } from './components/AlbumFormModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { MiniPlayerBar } from './components/MiniPlayerBar';

const STORAGE_KEY = 'vinyl-shelf-3d:albums';

function loadInitialAlbums(): AlbumItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return ALBUMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as AlbumItem[];
    }
  } catch {
    // Fallback to default albums if localStorage is unavailable or corrupted
  }
  return ALBUMS;
}

export function App() {
  const [albums, setAlbums] = useState<AlbumItem[]>(loadInitialAlbums);
  const [selectedGenre, setSelectedGenre] = useState<'All' | AlbumGenre>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<AlbumItem | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Sync Supabase auth state (Admin vs public read-only visitor)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsAdmin(Boolean(data.session));
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(Boolean(session));
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Load latest public collection from Supabase on mount
  useEffect(() => {
    fetchAlbumsFromSupabase().then((remoteAlbums) => {
      if (remoteAlbums && remoteAlbums.length > 0) {
        setAlbums(remoteAlbums);
      }
    });
  }, []);

  // Persist albums to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    } catch {
      // Ignore storage quota errors
    }
  }, [albums]);

  // Audio & iTunes preview state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [previewData, setPreviewData] = useState<ItunesPreviewData | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeAudioAlbumId, setActiveAudioAlbumId] = useState<string | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const objectUrlRef = useRef<string | null>(null);

  const selectedAlbum = useMemo(
    () => albums.find((a) => a.id === selectedAlbumId) ?? null,
    [albums, selectedAlbumId]
  );

  const activeAudioAlbum = useMemo(
    () => albums.find((a) => a.id === activeAudioAlbumId) ?? null,
    [albums, activeAudioAlbumId]
  );

  const matchingIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const ids = albums.filter((album) => {
      const genreOk = selectedGenre === 'All' || album.genre === selectedGenre;
      const favTracksMatch = (album.favoriteTracks ?? []).some((t) =>
        t.toLowerCase().includes(q)
      );
      const searchOk =
        !q ||
        album.title.toLowerCase().includes(q) ||
        album.artist.toLowerCase().includes(q) ||
        album.favoriteTrack.toLowerCase().includes(q) ||
        favTracksMatch;
      return genreOk && searchOk;
    }).map((a) => a.id);

    return new Set(ids);
  }, [albums, selectedGenre, searchQuery]);

  const revokeCurrentObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const playAlbumTrack = useCallback(
    async (album: AlbumItem, track: AlbumTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      let src: string | null = null;
      if (track.hasLocalAudio) {
        src = await getTrackAudioUrl(track.id);
        if (src) {
          revokeCurrentObjectUrl();
          objectUrlRef.current = src;
        }
      } else if (track.audioUrl) {
        revokeCurrentObjectUrl();
        src = track.audioUrl;
      }

      if (!src) return;

      audio.src = src;
      audio.currentTime = 0;
      setProgress(0);
      setActiveAudioAlbumId(album.id);
      setActiveTrackId(track.id);
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    },
    [revokeCurrentObjectUrl]
  );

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

    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      revokeCurrentObjectUrl();
    };
  }, [revokeCurrentObjectUrl]);

  // Auto-advance sequentially when a full track ends
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (activeAudioAlbumId && activeTrackId) {
        const album = albums.find((a) => a.id === activeAudioAlbumId);
        const playable = (album?.tracks ?? []).filter(
          (t) => t.hasLocalAudio || t.audioUrl
        );
        if (album && playable.length > 0) {
          const idx = playable.findIndex((t) => t.id === activeTrackId);
          if (idx !== -1 && idx + 1 < playable.length) {
            void playAlbumTrack(album, playable[idx + 1]);
            return;
          }
        }
      }
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [albums, activeAudioAlbumId, activeTrackId, playAlbumTrack]);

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
    revokeCurrentObjectUrl();
    setIsPlaying(false);
    setProgress(0);
    setActiveAudioAlbumId(null);
    setActiveTrackId(null);
  }, [revokeCurrentObjectUrl]);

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
      if (!selectedAlbumId || albums.length === 0) return;
      const currentIdx = albums.findIndex((a) => a.id === selectedAlbumId);
      if (currentIdx === -1) return;
      const nextIdx = (currentIdx + direction + albums.length) % albums.length;
      handleSelectAlbum(albums[nextIdx].id);
    },
    [albums, selectedAlbumId, handleSelectAlbum]
  );

  const handleSaveAlbum = useCallback((saved: AlbumItem) => {
    setAlbums((prev) => {
      const exists = prev.some((a) => a.id === saved.id);
      const next = exists
        ? prev.map((a) => (a.id === saved.id ? saved : a))
        : [...prev, saved];
      const sortOrder = next.findIndex((a) => a.id === saved.id);
      void upsertAlbumToSupabase(saved, sortOrder >= 0 ? sortOrder : next.length);
      return next;
    });
    setSelectedAlbumId(saved.id);
  }, []);

  const handleDeleteAlbum = useCallback(
    (albumId: string) => {
      if (activeAudioAlbumId === albumId) {
        stopAudio();
      }
      setAlbums((prev) => prev.filter((a) => a.id !== albumId));
      setSelectedAlbumId((prev) => (prev === albumId ? null : prev));
      void deleteAlbumFromSupabase(albumId);
    },
    [activeAudioAlbumId, stopAudio]
  );

  const handlePlayAll = useCallback(
    (album: AlbumItem) => {
      const playable = (album.tracks ?? []).filter(
        (t) => t.hasLocalAudio || t.audioUrl
      );
      if (playable.length === 0) return;
      void playAlbumTrack(album, playable[0]);
    },
    [playAlbumTrack]
  );

  const handleUpdateSpotifyUrl = useCallback(
    (albumId: string, spotifyUrl: string) => {
      setAlbums((prev) => {
        const next = prev.map((a) =>
          a.id === albumId
            ? { ...a, spotifyUrl: spotifyUrl.trim() || undefined }
            : a
        );
        const updated = next.find((a) => a.id === albumId);
        const idx = next.findIndex((a) => a.id === albumId);
        if (updated) void upsertAlbumToSupabase(updated, idx);
        return next;
      });
    },
    []
  );

  const handleAddTrack = useCallback(
    async (
      albumId: string,
      title: string,
      audioFile: File | null,
      audioUrl: string
    ) => {
      const trackId = `trk-${Date.now().toString(36)}-${Math.random()
        .toString(36)
        .slice(2, 6)}`;
      let hasLocalAudio = false;
      if (audioFile) {
        await saveTrackAudio(trackId, audioFile);
        hasLocalAudio = true;
      }

      const newTrack: AlbumTrack = {
        id: trackId,
        title,
        isFavorite: false,
        audioUrl: audioUrl || undefined,
        hasLocalAudio,
      };

      setAlbums((prev) =>
        prev.map((a) =>
          a.id === albumId
            ? { ...a, tracks: [...(a.tracks ?? []), newTrack] }
            : a
        )
      );
    },
    []
  );

  const handleToggleFavoriteTrack = useCallback(
    (albumId: string, trackId: string) => {
      setAlbums((prev) =>
        prev.map((a) => {
          if (a.id !== albumId) return a;
          return {
            ...a,
            tracks: (a.tracks ?? []).map((t) =>
              t.id === trackId ? { ...t, isFavorite: !t.isFavorite } : t
            ),
          };
        })
      );
    },
    []
  );

  const handleRemoveTrack = useCallback(
    (albumId: string, trackId: string) => {
      if (activeTrackId === trackId) {
        stopAudio();
      }
      void deleteTrackAudio(trackId);
      setAlbums((prev) =>
        prev.map((a) => {
          if (a.id !== albumId) return a;
          return {
            ...a,
            tracks: (a.tracks ?? []).filter((t) => t.id !== trackId),
          };
        })
      );
    },
    [activeTrackId, stopAudio]
  );

  const handleResetDefaults = useCallback(() => {
    stopAudio();
    setAlbums(ALBUMS);
    setSelectedAlbumId(null);
    void replaceAllAlbumsInSupabase(ALBUMS);
  }, [stopAudio]);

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
        albums={albums}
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
              {matchingIds.size} dari {albums.length} piringan hitam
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

          {isAdmin ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setEditingAlbum(null);
                  setIsFormOpen(true);
                }}
                title="Tambah Vinyl Baru"
                className="flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tambah</span>
              </button>
              <button
                type="button"
                onClick={() => void supabase.auth.signOut()}
                title="Keluar Admin"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/75 px-3 py-2 text-xs font-medium text-zinc-300 backdrop-blur-xl transition hover:border-white/25 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsLoginOpen(true)}
              title="Login Admin"
              aria-label="Login Admin"
              className="flex items-center justify-center rounded-xl border border-white/10 bg-zinc-950/75 p-2 text-zinc-400 backdrop-blur-xl transition hover:border-amber-400/40 hover:text-amber-300"
            >
              <Lock className="h-3.5 w-3.5" />
            </button>
          )}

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
        isAdmin={isAdmin}
        previewData={previewData}
        isLoadingPreview={isLoadingPreview}
        isPlaying={isSelectedPlaying}
        activeTrackId={activeTrackId}
        progress={selectedAlbum?.id === activeAudioAlbumId ? progress : 0}
        onClose={() => setSelectedAlbumId(null)}
        onTogglePlay={handleTogglePlay}
        onPlayTrack={(album, track) => void playAlbumTrack(album, track)}
        onPlayAll={handlePlayAll}
        onUpdateSpotifyUrl={handleUpdateSpotifyUrl}
        onPrev={() => handleStepAlbum(-1)}
        onNext={() => handleStepAlbum(1)}
        onEdit={(album) => {
          setEditingAlbum(album);
          setIsFormOpen(true);
        }}
        onDelete={handleDeleteAlbum}
        onAddTrack={(albumId, title, file, url) =>
          void handleAddTrack(albumId, title, file, url)
        }
        onToggleFavoriteTrack={handleToggleFavoriteTrack}
        onRemoveTrack={handleRemoveTrack}
      />

      {/* Add / Edit Album Modal */}
      <AlbumFormModal
        isOpen={isFormOpen && isAdmin}
        editingAlbum={editingAlbum}
        onClose={() => {
          setIsFormOpen(false);
          setEditingAlbum(null);
        }}
        onSave={handleSaveAlbum}
        onResetDefaults={handleResetDefaults}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={() => setIsAdmin(true)}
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
