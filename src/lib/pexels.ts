/**
 * Pexels API client for fetching stock photography.
 * Uses NEXT_PUBLIC_PEXELS_KEY from environment.
 * Falls back gracefully if key is missing or request fails.
 */

const PEXELS_BASE = "https://api.pexels.com/v1";

interface PexelsPhoto {
  id: number;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    landscape: string;
  };
  photographer: string;
  photographer_url: string;
  alt: string;
}

interface PexelsSearchResponse {
  photos: PexelsPhoto[];
  total_results: number;
}

// In-memory cache to avoid redundant API calls within a session
const imageCache = new Map<string, PexelsPhoto | null>();

function getApiKey(): string | null {
  if (typeof window === "undefined") return null;
  return process.env.NEXT_PUBLIC_PEXELS_KEY || null;
}

/**
 * Search Pexels for a photo matching a keyword.
 * Returns the best match or null if unavailable.
 */
export async function searchPexelsImage(
  query: string,
  orientation: "landscape" | "portrait" | "square" = "landscape",
  perPage = 15,
  seed = 0
): Promise<PexelsPhoto | null> {
  const key = getApiKey();
  if (!key) return null;

  // Check cache first
  const cacheKey = `${query}:${orientation}:${seed}`;
  if (imageCache.has(cacheKey)) return imageCache.get(cacheKey) ?? null;

  try {
    const params = new URLSearchParams({
      query,
      orientation,
      per_page: String(perPage),
      size: "medium",
    });

    const res = await fetch(`${PEXELS_BASE}/search?${params}`, {
      headers: { Authorization: key },
    });

    if (!res.ok) {
      console.warn(`[Pexels] ${res.status} for query "${query}"`);
      imageCache.set(cacheKey, null);
      return null;
    }

    const data: PexelsSearchResponse = await res.json();
    if (data.photos.length === 0) {
      imageCache.set(cacheKey, null);
      return null;
    }
    
    const photo = data.photos[seed % data.photos.length] ?? null;
    imageCache.set(cacheKey, photo);
    return photo;
  } catch (err) {
    console.warn("[Pexels] Fetch failed:", err);
    imageCache.set(cacheKey, null);
    return null;
  }
}

interface PexelsVideo {
  id: number;
  video_files: {
    link: string;
    quality: "hd" | "sd";
    file_type: string;
  }[];
}

interface PexelsVideoSearchResponse {
  videos: PexelsVideo[];
}

/**
 * Search Pexels for a video matching a keyword.
 * Returns the video URL or null if unavailable.
 */
export async function searchPexelsVideo(
  query: string,
  perPage = 5,
  seed = 0
): Promise<string | null> {
  const key = getApiKey();
  if (!key) return null;

  try {
    const params = new URLSearchParams({
      query,
      per_page: String(perPage),
    });

    const res = await fetch(`https://api.pexels.com/videos/search?${params}`, {
      headers: { Authorization: key },
    });

    if (!res.ok) {
      console.warn(`[Pexels Video] \${res.status} for query "\${query}"`);
      return null;
    }

    const data: PexelsVideoSearchResponse = await res.json();
    if (data.videos.length === 0) return null;
    
    const video = data.videos[seed % data.videos.length];
    // Find HD file if possible
    const file = video.video_files.find(f => f.quality === "hd") || video.video_files[0];
    return file?.link || null;
  } catch (err) {
    console.warn("[Pexels Video] Fetch failed:", err);
    return null;
  }
}

/**
 * Get the best image URL for a given size target.
 */
export function getPexelsUrl(
  photo: PexelsPhoto,
  size: "small" | "medium" | "large" = "medium"
): string {
  switch (size) {
    case "small": return photo.src.small;
    case "large": return photo.src.large;
    default: return photo.src.medium;
  }
}

/**
 * Check if Pexels API key is configured.
 */
export function hasPexelsKey(): boolean {
  return !!getApiKey();
}
