/**
 * Doğrulanmış Kurumsal Medya ve 3D Varlık Slotu Yapılandırması
 *
 * Tüm gerçek fotoğraf, resmî logo SVG, video röportaj ve lisanslı GLB/glTF 3D modelleri
 * ortam değişkenleri (`VITE_ASSET_*`) üzerinden doğrulandığında otomatik olarak devreye girer.
 * Kurgusal stok görsel veya doğrulanmamış mimari model kesinlikle atanmaz.
 */

const env = import.meta.env;

function optionalAsset(key: string): string | undefined {
  const val = env[key] as string | undefined;
  return val && val.trim().length > 0 ? val.trim() : undefined;
}

export interface BrandAssetManifest {
  officialLogoSvgUrl?: string;
  heroAtmospherePhotoUrl?: string;
  makkahEditorialPhotoUrl?: string;
  madinahEditorialPhotoUrl?: string;
  transitionHijazPhotoUrl?: string;
  makkahGlbUrl: string | null;
  madinahGlbUrl: string | null;
  programPhotos: Record<string, string | undefined>;
  guestInterviewVideos: Record<string, string | undefined>;
}

export const BRAND_ASSETS: BrandAssetManifest = {
  officialLogoSvgUrl: optionalAsset('VITE_ASSET_OFFICIAL_LOGO_SVG'),
  heroAtmospherePhotoUrl: optionalAsset('VITE_ASSET_HERO_PHOTO'),
  makkahEditorialPhotoUrl: optionalAsset('VITE_ASSET_MAKKAH_PHOTO'),
  madinahEditorialPhotoUrl: optionalAsset('VITE_ASSET_MADINAH_PHOTO'),
  transitionHijazPhotoUrl: optionalAsset('VITE_ASSET_TRANSITION_PHOTO'),
  makkahGlbUrl: optionalAsset('VITE_ASSET_MAKKAH_GLB') ?? null,
  madinahGlbUrl: optionalAsset('VITE_ASSET_MADINAH_GLB') ?? null,
  programPhotos: {
    '7-gunluk-huzur-umresi-kurgusu': optionalAsset('VITE_ASSET_PROGRAM_7_PHOTO'),
    '10-gunluk-mekke-medine-dengeli-kurgu': optionalAsset('VITE_ASSET_PROGRAM_10_PHOTO'),
    '14-gunluk-derinlik-ve-ziyaret-kurgusu': optionalAsset('VITE_ASSET_PROGRAM_14_PHOTO'),
    'ramazan-ayi-manevi-hazirlik-kurgusu': optionalAsset('VITE_ASSET_PROGRAM_RAMAZAN_PHOTO'),
  },
  guestInterviewVideos: {
    'story-slot-01': optionalAsset('VITE_ASSET_GUEST_VIDEO_01'),
    'story-slot-02': optionalAsset('VITE_ASSET_GUEST_VIDEO_02'),
  },
};
