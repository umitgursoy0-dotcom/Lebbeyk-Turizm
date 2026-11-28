import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PROGRAM_FILTERS,
  filterAndSortPrograms,
  filterFaqItems,
  toggleComparisonSlug,
} from './programFilters';
import { contactEnquirySchema, preReservationSchema } from './validation';
import type { FaqItem, UmrahProgram } from '../types/models';

const samplePrograms: UmrahProgram[] = [
  {
    id: '1',
    slug: 'huzur-7-gun',
    title: '7 Günlük Huzur Umresi Kurgusu',
    subtitle: 'Kısa dönemli yoğunlaşmış ibadet akışı',
    status: 'planning_blueprint',
    durationDays: 7,
    makkahNights: 4,
    madinahNights: 2,
    preferredMonths: ['2026-12', '2027-01'],
    departureSeasonLabel: 'Kış Dönemi',
    occupancyOptions: ['2-kisilik', '3-kisilik'],
    priceLabel: 'Doğrulanmış fiyat bekleniyor',
    dateLabel: 'Tarihler danışmanlıkla kesinleşir',
    availabilityLabel: 'Ön talep açık',
    hotelAllocationNote: 'Doğrulanmış otel ataması bekleniyor',
    summary: 'Zamanı kısıtlı misafirler için Mekke ve Medine dengesi.',
    highlights: ['Rehberli ziyaret', 'Hazırlık semineri'],
    includedCategories: ['Ulaşım planlaması'],
    itineraryOutline: [],
    visualPlate: 'makkah-dawn',
  },
  {
    id: '2',
    slug: 'derinlik-14-gun',
    title: '14 Günlük Derinlik ve Ziyaret Programı',
    subtitle: 'Geniş zamanlı Mekke ve Medine deneyimi',
    status: 'planning_blueprint',
    durationDays: 14,
    makkahNights: 8,
    madinahNights: 5,
    preferredMonths: ['2027-02', '2027-03'],
    departureSeasonLabel: 'Ramazan Hazırlık',
    occupancyOptions: ['2-kisilik', '3-kisilik', '4-kisilik', 'aile-odasi'],
    priceLabel: 'Doğrulanmış fiyat bekleniyor',
    dateLabel: 'Tarihler danışmanlıkla kesinleşir',
    availabilityLabel: 'Ön talep açık',
    hotelAllocationNote: 'Doğrulanmış otel ataması bekleniyor',
    summary: 'İki şehirde sakin ritimli konaklama ve ziyaret akışı.',
    highlights: ['Aile dostu tempo'],
    includedCategories: ['Rehberlik'],
    itineraryOutline: [],
    visualPlate: 'madinah-courtyard',
  },
];

test('filterAndSortPrograms filters by duration, occupancy, month and verifiedOnly honestly', () => {
  const shortOnly = filterAndSortPrograms(samplePrograms, {
    ...DEFAULT_PROGRAM_FILTERS,
    durationRange: 'short',
  });
  assert.equal(shortOnly.length, 1);
  assert.equal(shortOnly[0].slug, 'huzur-7-gun');

  const familyOnly = filterAndSortPrograms(samplePrograms, {
    ...DEFAULT_PROGRAM_FILTERS,
    roomOccupancy: 'aile-odasi',
  });
  assert.equal(familyOnly.length, 1);
  assert.equal(familyOnly[0].slug, 'derinlik-14-gun');

  const verifiedOnly = filterAndSortPrograms(samplePrograms, {
    ...DEFAULT_PROGRAM_FILTERS,
    verifiedOnly: true,
  });
  assert.equal(verifiedOnly.length, 0);
});

test('filterAndSortPrograms sorts ascending and descending by duration', () => {
  const desc = filterAndSortPrograms(samplePrograms, {
    ...DEFAULT_PROGRAM_FILTERS,
    sortBy: 'duration-desc',
  });
  assert.equal(desc[0].durationDays, 14);

  const asc = filterAndSortPrograms(samplePrograms, {
    ...DEFAULT_PROGRAM_FILTERS,
    sortBy: 'duration-asc',
  });
  assert.equal(asc[0].durationDays, 7);
});

test('toggleComparisonSlug adds, removes, and caps at 3 items', () => {
  let slugs = toggleComparisonSlug([], 'a');
  slugs = toggleComparisonSlug(slugs, 'b');
  slugs = toggleComparisonSlug(slugs, 'c');
  assert.deepEqual(slugs, ['a', 'b', 'c']);

  slugs = toggleComparisonSlug(slugs, 'd');
  assert.deepEqual(slugs, ['b', 'c', 'd']);

  slugs = toggleComparisonSlug(slugs, 'c');
  assert.deepEqual(slugs, ['b', 'd']);
});

test('filterFaqItems handles Turkish character search and categories', () => {
  const faqs: FaqItem[] = [
    {
      id: 'f1',
      category: 'İbadet & Rehberlik',
      question: 'İhrama nerede ve nasıl girilir?',
      answer: 'Mikat sınırları geçilmeden önce niyet ve telbiye ile ihrama girilir.',
    },
    {
      id: 'f2',
      category: 'Hazırlık & Vize',
      question: 'Pasaport geçerlilik süresi ne kadar olmalıdır?',
      answer: 'Seyahat bitiş tarihinden itibaren en az 6 ay geçerli olmalıdır.',
    },
  ];

  const byTurkishSearch = filterFaqItems(faqs, 'ihram', 'all');
  assert.equal(byTurkishSearch.length, 1);
  assert.equal(byTurkishSearch[0].id, 'f1');

  const byCategory = filterFaqItems(faqs, '', 'Hazırlık & Vize');
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].id, 'f2');
});

test('Zod validation enforces required Turkish rules for enquiries and pre-reservations', () => {
  const badContact = contactEnquirySchema.safeParse({
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    topic: 'program-bilgi',
    message: 'Kısa',
    privacyNoticeAcknowledged: false,
  });
  assert.equal(badContact.success, false);

  const goodContact = contactEnquirySchema.safeParse({
    fullName: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    phone: '+90 532 111 22 33',
    topic: 'program-bilgi',
    message: 'Aralık ayı için 2 kişilik umre programı hakkında bilgi almak istiyorum.',
    privacyNoticeAcknowledged: true,
  });
  assert.equal(goodContact.success, true);

  const goodPreRes = preReservationSchema.safeParse({
    programSlug: 'huzur-7-gun',
    preferredMonth: '2026-12',
    durationPreference: '7-gun',
    travelerCount: 2,
    roomOccupancy: '2-kisilik',
    departureCity: 'İstanbul',
    fullName: 'Fatma Kaya',
    email: 'fatma@example.com',
    phone: '+90 555 222 33 44',
    specialNotes: 'Yaşlı ebeveyn için yakın yürüme mesafesi tercih ediyoruz.',
    privacyNoticeAcknowledged: true,
  });
  assert.equal(goodPreRes.success, true);
});
