export type AlbumGenre = 'Electronic' | 'Indie / Alt' | 'Jazz / Soul' | 'City Pop';

export type CoverPattern =
  | 'prism'
  | 'waves'
  | 'circles'
  | 'minimal'
  | 'sunburst'
  | 'stripes'
  | 'grid'
  | 'rings';

export interface AlbumTrack {
  id: string;
  title: string;
  isFavorite?: boolean;
  audioUrl?: string;
  hasLocalAudio?: boolean;
}

export interface AlbumItem {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: AlbumGenre;
  rating: number;
  favoriteTrack: string;
  favoriteTracks?: string[];
  tracks?: AlbumTrack[];
  duration: string;
  accentColor: string;
  secondaryColor: string;
  backgroundColor: string;
  pattern: CoverPattern;
  coverImageUrl?: string;
  spotifyUrl?: string;
  notes: string;
  itunesQuery: string;
}

export interface ItunesPreviewData {
  artworkUrl: string | null;
  previewUrl: string | null;
  trackName: string | null;
}
