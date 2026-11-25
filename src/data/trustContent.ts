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
/* Original supplied hotel posters from the Lebbeyk portfolio ZIP, 25.11.2026.
   This records the client's presentation; it is NOT proof of guaranteed allocation
   for any departure, star rating, walking distance or contractual availability. */
const hotel = (slug: string, name: string, city: 'Mekke' | 'Medine', district: string, image: string): VerifiedHotel => ({
  id: slug, slug, name, city, district,
  heroImageUrl: '/assets/lebbeyk/media/' + image,
  galleryUrls: [],
  sourceUrl: 'https://lebbeykturizm.com/',
  lastVerifiedAt: '2026-11-25',
  verifiedBy: 'Müşterinin 25.11.2026 tarihli otel tanıtım görselleri',
  published: true,
  sourceLicenseNote: 'Lebbeyk Turizm tarafından sağlanan tanıtım postu; tur bazında tahsis ayrıca teyit edilir',
  summary: city + ' için paylaşılan Lebbeyk konaklama tanıtım portföyündeki tesis. Güncel oda, fiyat ve konaklama koşulları danışmanlık aşamasında teyit edilir.',
  amenities: [],
  roomTypes: [],
  programSlugs: [],
});
export const HOTEL_PORTFOLIO: VerifiedHotel[] = [
  hotel('orinsis-park-hotel','Orinsis Park Hotel','Mekke','Mahbes Bölgesi','hotel-orinsis.webp'),
  hotel('four-point-hotel','Four Point Hotel','Mekke','El Naseem Bölgesi','hotel-four-point.webp'),
  hotel('ancyra-hotel','Ancyra Hotel','Medine','Merkeziye Bölgesi','hotel-ancyra.webp'),
  hotel('castle-hotel','Castle Hotel','Medine','Merkeziye Bölgesi','hotel-castle.webp'),
  hotel('grand-al-sahba-hotel','Grand Al Sahba Hotel','Medine','Merkeziye Bölgesi','hotel-grand-al-sahba.webp'),
  hotel('new-medine-hotel','New Medine Hotel','Medine','Merkeziye Bölgesi','hotel-new-medine.webp'),
];

export const PRESS_MENTIONS: VerifiedPressMention[] = [
  {
    id:'turkiye-gazetesi-elmas-2026',slug:'turkiye-gazetesi-elmas-2026',
    headline:'6. Uluslararası Elmas Ödülleri sahiplerini buldu',
    publisher:'Türkiye Gazetesi',
    publishedAt:'2026-09-24',
    articleUrl:'https://www.turkiyegazetesi.com.tr/advertorial/6-uluslararasi-elmas-odulleri-sahiplerini-buldu-1818280',
    summary:'Advertorial haberin Lebbeyk Turizm bölümünde Yılın Güvenilir Umre Turizm Hizmetleri Markası ödülü ve Abdülmelik Şahin’in ödülü teslim aldığı bilgisi yer alıyor.',
    category:'haber',published:true,verifiedBy:'Türkiye Gazetesi yayımlanmış advertorial metni',
  },
  {
    id:'tgrt-elmas-2026',slug:'tgrt-elmas-2026',
    headline:'6. Uluslararası Elmas Ödülleri sahiplerini buldu',
    publisher:'TGRT Haber',
    publishedAt:'2026-09-24',
    articleUrl:'https://www.tgrthaber.com/advertorial/6-uluslararasi-elmas-odulleri-sahiplerini-buldu-3361296',
    summary:'21 Eylül 2026 tarihli törene ilişkin advertorial haber; Lebbeyk Turizm de ödül alan markalar arasında belirtiliyor.',
    category:'haber',published:true,verifiedBy:'TGRT Haber yayımlanmış advertorial metni',
  },
];

export const AWARDS: VerifiedAward[] = [
  {
    id:'elmas-2026',slug:'elmas-2026',
    awardName:'Yılın Güvenilir Umre Turizm Hizmetleri Markası',
    awardingOrganization:'6. Uluslararası Elmas Ödülleri',
    awardYear:2026,
    category:'Umre Turizm Hizmetleri',
    evidenceUrl:'https://www.turkiyegazetesi.com.tr/advertorial/6-uluslararasi-elmas-odulleri-sahiplerini-buldu-1818280',
    approvedImageUrl:'/assets/lebbeyk/media/award-ceremony-real.webp',
    imageCredit:'Lebbeyk tarafından sağlanan tören fotoğrafı',
    description:'21 Eylül 2026 tarihinde düzenlenen 6. Uluslararası Elmas Ödülleri’nde Lebbeyk Turizm adına ödülü Yönetim Kurulu Başkanı Abdülmelik Şahin aldı. Kaynak: Türkiye Gazetesi advertorial haberi.',
    published:true,verifiedBy:'Türkiye Gazetesi ödül haberi, 2026',
  },
];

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
    (item.heroImageUrl === undefined || isWebUrl(item.heroImageUrl) || item.heroImageUrl.startsWith('/assets/lebbeyk/media/')) &&
    item.galleryUrls.every((url) => isWebUrl(url) || url.startsWith('/assets/lebbeyk/media/')) &&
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
