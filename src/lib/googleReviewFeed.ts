/**
 * Lebbeyk public Google review feed.
 *
 * Preferred: verified Google Business Profile OAuth with pagination.
 * Fallback: Places API (New), which exposes only up to five relevant reviews.
 *
 * All credentials remain on the server. Never fabricate testimonials.
 */
export interface ReviewCard {
  id: string;
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  text: string;
  rating: number;
  publishedAt?: string;
  relativeDate?: string;
  reviewUrl?: string;
}

export interface ReviewFeed {
  status: 'ready' | 'unconfigured' | 'error';
  source: 'business-profile' | 'places' | null;
  placeName: string;
  overallRating?: number;
  totalReviewCount?: number;
  googleMapsUrl?: string;
  reviews: ReviewCard[];
  filterDescription: string;
  fetchedAt?: string;
}

type JSONObject = Record<string, unknown>;
const object = (value: unknown): JSONObject => (value && typeof value === 'object' && !Array.isArray(value) ? value as JSONObject : {});
const string = (value: unknown): string => typeof value === 'string' ? value : '';
const numeric = (value: unknown): number | undefined => typeof value === 'number' && Number.isFinite(value) ? value : undefined;
const published = (value: unknown): string | undefined => {
  const v = string(value);
  return v && !Number.isNaN(Date.parse(v)) ? v : undefined;
};
const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=Lebbeyk%20Turizm%20Fatih%20Istanbul';
const safeUrl = (value: unknown): string | undefined => {
  const candidate = string(value);
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === 'https:' ? candidate : undefined;
  } catch {
    return undefined;
  }
};
const cleanReview = (review: ReviewCard): ReviewCard | null => {
  // The selected 5-star collection is explicitly labelled, not the full rating distribution.
  return review.rating === 5 && review.text.trim().length > 0 ? review : null;
};
const base = (source: ReviewFeed['source']): ReviewFeed => ({
  status: source ? 'ready' : 'unconfigured',
  source,
  placeName: 'Lebbeyk Turizm',
  googleMapsUrl: mapsSearch,
  reviews: [],
  filterDescription: 'Google üzerinden getirilen, yazılı ve 5 yıldızlı seçili yorumlar. Bütün değerlendirmeleri temsil etmez.',
});

async function jsonFetch(url: string, init: RequestInit): Promise<JSONObject> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error('Google reviews provider HTTP ' + response.status);
  return object(await response.json());
}

async function businessProfileFeed(): Promise<ReviewFeed> {
  const location = process.env.GOOGLE_BUSINESS_LOCATION_NAME || '';
  const clientId = process.env.GOOGLE_BUSINESS_CLIENT_ID || '';
  const clientSecret = process.env.GOOGLE_BUSINESS_CLIENT_SECRET || '';
  const refreshToken = process.env.GOOGLE_BUSINESS_REFRESH_TOKEN || '';
  if (!/^accounts\/[^/]+\/locations\/[^/]+$/.test(location) || !clientId || !clientSecret || !refreshToken) {
    throw new Error('Business Profile credentials incomplete');
  }

  const tokenResponse = await jsonFetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });
  const accessToken = string(tokenResponse.access_token);
  if (!accessToken) throw new Error('Business Profile access token unavailable');

  const result = base('business-profile');
  result.googleMapsUrl = safeUrl(process.env.GOOGLE_BUSINESS_MAPS_URL) || mapsSearch;
  const collected: ReviewCard[] = [];
  let next = '';
  let pageCount = 0;
  do {
    const url = new URL('https://mybusiness.googleapis.com/v4/' + location + '/reviews');
    url.searchParams.set('pageSize', '50');
    url.searchParams.set('orderBy', 'updateTime desc');
    if (next) url.searchParams.set('pageToken', next);
    const data = await jsonFetch(url.toString(), { headers: { authorization: 'Bearer ' + accessToken } });
    result.overallRating = numeric(data.averageRating) ?? result.overallRating;
    result.totalReviewCount = numeric(data.totalReviewCount) ?? result.totalReviewCount;
    const entries = Array.isArray(data.reviews) ? data.reviews : [];
    for (const entry of entries) {
      const raw = object(entry);
      const author = object(raw.reviewer);
      const review: ReviewCard = {
        id: string(raw.reviewId) || string(raw.name) || String(pageCount) + '-' + String(collected.length),
        author: string(author.displayName) || 'Google kullanıcısı',
        authorPhoto: safeUrl(author.profilePhotoUrl),
        text: string(raw.comment),
        rating: raw.starRating === 'FIVE' ? 5 : numeric(raw.starRating) ?? 0,
        publishedAt: published(raw.createTime || raw.updateTime),
        reviewUrl: result.googleMapsUrl,
      };
      const selected = cleanReview(review);
      if (selected) collected.push(selected);
    }
    next = string(data.nextPageToken);
    pageCount += 1;
  } while (next && pageCount < 8 && collected.length < 30);

  result.reviews = collected.slice(0, 30);
  result.fetchedAt = new Date().toISOString();
  return result;
}

async function placesFeed(): Promise<ReviewFeed> {
  const placeId = (process.env.GOOGLE_PLACE_ID || '').trim();
  const key = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
  if (!/^[a-zA-Z0-9_-]{12,256}$/.test(placeId) || !key) throw new Error('Places credentials incomplete');
  const endpoint = 'https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId);
  const data = await jsonFetch(endpoint + '?languageCode=tr', {
    headers: {
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
    },
  });
  const result = base('places');
  result.placeName = string(object(data.displayName).text) || result.placeName;
  result.overallRating = numeric(data.rating);
  result.totalReviewCount = numeric(data.userRatingCount);
  result.googleMapsUrl = safeUrl(data.googleMapsUri) || mapsSearch;
  const entries = Array.isArray(data.reviews) ? data.reviews : [];
  result.reviews = entries.map((item, index): ReviewCard | null => {
    const raw = object(item);
    const author = object(raw.authorAttribution);
    return cleanReview({
      id: string(raw.name) || 'places-' + index,
      author: string(author.displayName) || 'Google kullanıcısı',
      authorPhoto: safeUrl(author.photoUri),
      authorUrl: safeUrl(author.uri),
      text: string(object(raw.text).text) || string(object(raw.originalText).text),
      rating: numeric(raw.rating) || 0,
      publishedAt: published(raw.publishTime),
      relativeDate: string(raw.relativePublishTimeDescription),
      reviewUrl: safeUrl(raw.googleMapsUri) || result.googleMapsUrl,
    });
  }).filter((item): item is ReviewCard => item !== null);
  result.filterDescription = 'Google Places tarafından ilgililiğe göre sunulan en fazla 5 yorum arasındaki yazılı, 5 yıldızlı değerlendirmeler. Tüm yorumları temsil etmez.';
  result.fetchedAt = new Date().toISOString();
  return result;
}

export function hasReviewCredentials(): boolean {
  return Boolean(
    (process.env.GOOGLE_BUSINESS_LOCATION_NAME && process.env.GOOGLE_BUSINESS_CLIENT_ID
      && process.env.GOOGLE_BUSINESS_CLIENT_SECRET && process.env.GOOGLE_BUSINESS_REFRESH_TOKEN)
    || (process.env.GOOGLE_PLACE_ID && process.env.GOOGLE_PLACES_API_KEY),
  );
}

/** Live data is requested on each page entry; 10 min server reuse prevents unnecessary Google API billing. */
let cache: { at: number; data: ReviewFeed } | null = null;
let inflight: Promise<ReviewFeed> | null = null;
export async function getGoogleReviewFeed(): Promise<ReviewFeed> {
  if (!hasReviewCredentials()) return base(null);
  if (cache && Date.now() - cache.at < 10 * 60 * 1000) return cache.data;
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const data = process.env.GOOGLE_BUSINESS_LOCATION_NAME
        ? await businessProfileFeed()
        : await placesFeed();
      cache = { at: Date.now(), data };
      return data;
    } catch (error) {
      console.error('Google reviews feed unavailable:', error instanceof Error ? error.message : 'unknown');
      // Never return stale reviews indefinitely or silently fabricate testimonials.
      return { ...base(null), status: 'error' as const };
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}
