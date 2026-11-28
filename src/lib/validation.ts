import { z } from 'zod';

const turkishPhoneRegex = /^[0-9+\-\s()]{10,20}$/;

export const contactEnquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, 'Lütfen ad ve soyadınızı en az 3 karakter olarak girin.')
      .max(100, 'Ad soyad alanı 100 karakteri aşamaz.'),
    email: z
      .string()
      .trim()
      .email('Lütfen geçerli bir e-posta adresi girin.')
      .max(150, 'E-posta adresi çok uzun.'),
    phone: z
      .string()
      .trim()
      .regex(turkishPhoneRegex, 'Lütfen geçerli bir telefon numarası girin (örn. +90 5XX XXX XX XX).'),
    topic: z.enum([
      'program-bilgi',
      'ozel-grup',
      'konaklama-danismanlik',
      'kurumsal-isbirligi',
      'diger',
    ]),
    message: z
      .string()
      .trim()
      .min(12, 'Lütfen talebinizi en az 12 karakterle açıklayın.')
      .max(2000, 'Mesajınız 2000 karakteri aşamaz.'),
    privacyNoticeAcknowledged: z.literal(true, {
      message: 'Devam etmek için KVKK aydınlatmasını okuduğunuzu belirtiniz.',
    }),
  })
  .strict();

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export const preReservationSchema = z
  .object({
    programSlug: z.string().trim().min(1, 'Lütfen bir program kurgusu veya özel talep seçin.').max(120),
    preferredMonth: z.string().trim().min(2, 'Lütfen tercih ettiğiniz dönem bilgisini seçin.').max(60),
    durationPreference: z.enum(['7-gun', '10-gun', '14-gun', 'esnek']),
    travelerCount: z.coerce
      .number()
      .int('Yolcu sayısı tam sayı olmalıdır.')
      .min(1, 'En az 1 yolcu seçmelisiniz.')
      .max(50, '50 kişi üzeri grup talepleri için iletişim sayfasını kullanın.'),
    roomOccupancy: z.enum(['2-kisilik', '3-kisilik', '4-kisilik', 'aile-odasi']),
    departureCity: z.string().trim().min(2, 'Lütfen hareket şehrini belirtin.').max(80),
    fullName: z
      .string()
      .trim()
      .min(3, 'Lütfen ad ve soyadınızı girin.')
      .max(100, 'Ad soyad 100 karakteri aşamaz.'),
    email: z.string().trim().email('Lütfen geçerli bir e-posta adresi girin.').max(150),
    phone: z
      .string()
      .trim()
      .regex(turkishPhoneRegex, 'Lütfen ulaşılabilir bir telefon numarası girin.'),
    specialNotes: z.string().trim().max(1500, 'Özel notlar 1500 karakteri aşamaz.').optional().default(''),
    privacyNoticeAcknowledged: z.literal(true, {
      message: 'Ön kayıt talebi için KVKK aydınlatma metnini okuduğunuzu belirtiniz.',
    }),
  })
  .strict();

export type PreReservationInput = z.infer<typeof preReservationSchema>;

export interface SubmissionConfirmation {
  ok: true;
  referenceCode: string;
  submittedAt: string;
  storageMode: 'server-file-store' | 'firestore';
  message: string;
}
