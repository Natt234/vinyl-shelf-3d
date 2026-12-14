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

export interface AlbumItem {
  id: string;
  title: string;
  artist: string;
  year: number;
  genre: AlbumGenre;
  rating: number;
  favoriteTrack: string;
  duration: string;
  accentColor: string;
  secondaryColor: string;
  backgroundColor: string;
  pattern: CoverPattern;
  notes: string;
  itunesQuery: string;
}

export interface ItunesPreviewData {
  artworkUrl: string | null;
  previewUrl: string | null;
  trackName: string | null;
}
