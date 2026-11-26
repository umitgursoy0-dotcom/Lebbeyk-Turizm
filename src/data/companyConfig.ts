export interface CompanyConfig {
  brandName: string;
  slogan: string;
  coreMessage: string;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  tursabBelgeNo: string | null;
  workingHoursNote: string;
}

function readEnv(key: string): string | null {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const val = metaEnv?.[key]?.trim();
  return val && val.length > 0 ? val : null;
}

export const COMPANY_CONFIG: CompanyConfig = {
  brandName: 'LEBBEYK TURİZM',
  slogan: 'Hep Birlikte Lebbeyk Diyelim.',
  coreMessage: 'Bir Niyetle Başlayan Yolculuk.',
  phone: readEnv('VITE_COMPANY_PHONE'),
  // Existing Lebbeyk contact number already used on tour pages; production env overrides it.
  whatsapp: readEnv('VITE_COMPANY_WHATSAPP') ?? '905461922522',
  email: readEnv('VITE_COMPANY_EMAIL'),
  address: readEnv('VITE_COMPANY_ADDRESS'),
  tursabBelgeNo: readEnv('VITE_TURSAB_BELGE_NO'),
  workingHoursNote: 'Doğrulanmış çağrı merkezi ve ofis saatleri kurumsal yapılandırma ile yayınlanır.',
};
