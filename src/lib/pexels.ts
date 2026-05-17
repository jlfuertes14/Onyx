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
  perPage = 1
): Promise<PexelsPhoto | null> {
  const key = getApiKey();
  if (!key) return null;

  // Check cache first
  const cacheKey = `${query}:${orientation}`;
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
    const photo = data.photos[0] ?? null;
    imageCache.set(cacheKey, photo);
    return photo;
  } catch (err) {
    console.warn("[Pexels] Fetch failed:", err);
    imageCache.set(cacheKey, null);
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
