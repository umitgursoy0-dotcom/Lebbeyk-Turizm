/**
 * VERIFIED EDITORIAL RECORDS
 *
 * All arrays intentionally start empty. A press mention, award or named hotel
 * becomes publicly visible ONLY after a source, publication permission and
 * an internal review have been recorded. Never invent awards, hotels,
 * distances, dates, accreditation or endorsements.
 */

export interface VerifiedHotel {
  id: string;
  slug: string;
  name: string;
  city: 'Mekke' | 'Medine';
  district?: string;
  officialUrl?: string;
  address?: string;
  heroImageUrl?: string;
  galleryUrls: string[];
  sourceUrl: string;
  lastVerifiedAt: string; // ISO YYYY-MM-DD
  verifiedBy: string;
  published: boolean;
  sourceLicenseNote: string;
  summary: string;
  amenities: string[];
  roomTypes: string[];
  accessNote?: string;
  /**
   * Do not substitute estimated straight-line distance for walking distance.
   * Provide only when a named, dated verification method exists.
   */
  walkingDistanceMeters?: number;
  walkingDistanceSource?: string;
  programSlugs: string[];
}

export interface VerifiedPressMention {
  id: string;
  slug: string;
  headline: string;
  publisher: string;
  publishedAt: string; // ISO date
  articleUrl: string;
  approvedImageUrl?: string;
  imageCredit?: string;
  summary: string;
  category: 'haber' | 'roportaj' | 'etkinlik' | 'yayin';
  published: boolean;
  verifiedBy: string;
}

export interface VerifiedAward {
  id: string;
  slug: string;
  awardName: string;
  awardingOrganization: string;
  awardYear: number;
  category?: string;
  evidenceUrl: string;
  approvedImageUrl?: string;
  imageCredit?: string;
  description: string;
  published: boolean;
  verifiedBy: string;
}

/** Publishable public inventory: no records until the client verifies them. */
export const HOTEL_PORTFOLIO: VerifiedHotel[] = [];
export const PRESS_MENTIONS: VerifiedPressMention[] = [];
export const AWARDS: VerifiedAward[] = [];

const isWebUrl = (value: string): boolean => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
};

const isDate = (value: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value + 'T00:00:00Z'));

export function publishedHotels(items: VerifiedHotel[] = HOTEL_PORTFOLIO): VerifiedHotel[] {
  return items.filter((item) =>
    item.published &&
    !!item.name.trim() &&
    !!item.verifiedBy.trim() &&
    isWebUrl(item.sourceUrl) &&
    isDate(item.lastVerifiedAt) &&
    !!item.sourceLicenseNote.trim() &&
    (item.heroImageUrl === undefined || isWebUrl(item.heroImageUrl)) &&
    item.galleryUrls.every(isWebUrl) &&
    (item.walkingDistanceMeters === undefined || (
      item.walkingDistanceMeters >= 0 && !!item.walkingDistanceSource?.trim() && isWebUrl(item.walkingDistanceSource)
    ))
  );
}

export function publishedPress(items: VerifiedPressMention[] = PRESS_MENTIONS): VerifiedPressMention[] {
  return items.filter((item) =>
    item.published &&
    !!item.headline.trim() &&
    !!item.publisher.trim() &&
    isDate(item.publishedAt) &&
    isWebUrl(item.articleUrl) &&
    !!item.verifiedBy.trim()
  ).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function publishedAwards(items: VerifiedAward[] = AWARDS): VerifiedAward[] {
  return items.filter((item) =>
    item.published &&
    !!item.awardName.trim() &&
    !!item.awardingOrganization.trim() &&
    isWebUrl(item.evidenceUrl) &&
    !!item.verifiedBy.trim() &&
    Number.isInteger(item.awardYear) &&
    item.awardYear >= 1900
  ).sort((a,b) => b.awardYear - a.awardYear);
}
