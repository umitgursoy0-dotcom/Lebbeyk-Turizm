export type VerificationStatus = 'verified' | 'planning_blueprint' | 'awaiting_verified_data';

export type RoomOccupancyOption = '2-kisilik' | '3-kisilik' | '4-kisilik' | 'aile-odasi';

export interface UmrahProgram {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  status: VerificationStatus;
  durationDays: number;
  makkahNights: number;
  madinahNights: number;
  preferredMonths: string[];
  departureSeasonLabel: string;
  occupancyOptions: RoomOccupancyOption[];
  priceLabel: string;
  dateLabel: string;
  availabilityLabel: string;
  hotelAllocationNote: string;
  summary: string;
  highlights: string[];
  includedCategories: string[];
  itineraryOutline: {
    phase: string;
    city: 'Mekke' | 'Medine' | 'Transfer';
    title: string;
    description: string;
  }[];
  visualPlate: 'makkah-dawn' | 'madinah-courtyard' | 'journey-horizon' | 'sanctuary-arch';
  verifiedImageUrl?: string;
}

export interface DepartureCalendarSlot {
  id: string;
  monthKey: string; // e.g. '2026-12'
  monthLabel: string;
  hijriSeasonNote: string;
  status: VerificationStatus;
  relatedProgramSlug: string;
  programTitle: string;
  durationDays: number;
  note: string;
}

export interface SacredPlace {
  id: string;
  slug: string;
  city: 'Mekke' | 'Medine';
  name: string;
  arabicName: string;
  category: string;
  coordinatesLabel: string;
  shortDescription: string;
  verifiedHistory: string;
  traditionAndAttributionNote: string;
  architecturalContext: string;
  visitingEtiquette: string[];
  visualPlate: 'kaaba-axis' | 'safa-marwa' | 'jabal-nur' | 'arafat-plain' | 'nabawi-dome' | 'quba-light' | 'uhud-ridge' | 'qiblatayn-arch';
  verifiedImageUrl?: string;
}

export interface HotelRecord {
  id: string;
  slug: string;
  city: 'Mekke' | 'Medine';
  name: string;
  status: VerificationStatus;
  distanceContext: string;
  walkingAccessNote: string;
  categoryLabel: string;
  summary: string;
  verifiedFactsNote: string;
  suitabilityTags: string[];
  relatedProgramSlugs: string[];
  visualPlate: 'sanctuary-suite' | 'courtyard-stone';
  verifiedImageUrl?: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  stage: 'Hazırlık' | 'Yolculuk' | 'Mekke & Medine' | 'Dönüş';
  summary: string;
  details: string[];
  verificationNote: string;
}

export interface ReligiousGuide {
  id: string;
  name: string;
  role: string;
  status: VerificationStatus;
  focusAreas: string[];
  bio: string;
  languages: string[];
}

export interface GuestStory {
  id: string;
  title: string;
  format: 'video-roportaj' | 'yazili-deneyim';
  status: VerificationStatus;
  guestNameLabel: string;
  journeyContext: string;
  summary: string;
  videoDurationSlot?: string;
}

export interface GuideArticle {
  id: string;
  slug: string;
  category: 'Manevi Hazırlık' | 'İbadet Rehberi' | 'Yolculuk Pratikleri' | 'Mimari & Tarih';
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  authorNote: string;
  summary: string;
  sections: {
    heading: string;
    body: string[];
    callout?: string;
  }[];
  sourceNote: string;
  visualPlate: 'ihram-study' | 'madinah-courtyard' | 'makkah-dawn' | 'sanctuary-arch';
}

export interface FaqItem {
  id: string;
  category: 'Hazırlık & Vize' | 'Program & Konaklama' | 'İbadet & Rehberlik' | 'Sağlık & Ulaşım';
  question: string;
  answer: string;
}

export interface CorporateDocumentSlot {
  id: string;
  title: string;
  authority: string;
  status: VerificationStatus;
  description: string;
  documentCodePlaceholder: string;
}

export interface ProgramFilterState {
  search: string;
  preferredMonth: string;
  durationRange: 'all' | 'short' | 'medium' | 'long';
  travelerCount: number;
  roomOccupancy: 'all' | RoomOccupancyOption;
  verifiedOnly: boolean;
  sortBy: 'recommended' | 'duration-asc' | 'duration-desc';
}
