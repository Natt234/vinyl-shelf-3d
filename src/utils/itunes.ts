import { ItunesPreviewData } from '../types/album';

const previewCache = new Map<string, ItunesPreviewData>();

interface ItunesSearchResult {
  artworkUrl100?: string;
  previewUrl?: string;
  trackName?: string;
}

interface ItunesApiResponse {
  results?: ItunesSearchResult[];
}

/**
 * Fetches track preview audio (30s) and high-res album artwork from the public iTunes Search API.
 * Uses an in-memory cache and fails gracefully when offline or rate-limited.
 */
export async function fetchItunesPreview(
  query: string,
  signal?: AbortSignal
): Promise<ItunesPreviewData> {
  const cached = previewCache.get(query);
  if (cached) {
    return cached;
  }

  try {
    const endpoint = `https://itunes.apple.com/search?term=${encodeURIComponent(
      query
    )}&entity=song&limit=1`;

    const response = await fetch(endpoint, { signal });
    if (!response.ok) {
      throw new Error(`iTunes API responded with ${response.status}`);
    }

    const data = (await response.json()) as ItunesApiResponse;
    const hit = data.results?.[0];

    const result: ItunesPreviewData = {
      artworkUrl: hit?.artworkUrl100
        ? hit.artworkUrl100.replace('100x100bb', '600x600bb')
        : null,
      previewUrl: hit?.previewUrl ?? null,
      trackName: hit?.trackName ?? null,
    };

    previewCache.set(query, result);
    return result;
  } catch {
    return {
      artworkUrl: null,
      previewUrl: null,
      trackName: null,
    };
  }
}
