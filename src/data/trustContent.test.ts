import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOTEL_PORTFOLIO,
  PRESS_MENTIONS,
  AWARDS,
  publishedHotels,
  publishedPress,
  publishedAwards,
  type VerifiedHotel,
  type VerifiedPressMention,
  type VerifiedAward,
} from './trustContent';

test('Published portfolio contains six client-provided hotels, two reported stories and one sourced award', () => {
  assert.equal(HOTEL_PORTFOLIO.length, 6);
  assert.equal(PRESS_MENTIONS.length, 2);
  assert.equal(AWARDS.length, 1);
  assert.equal(publishedHotels().length, 6);
  assert.equal(publishedPress().length, 2);
  assert.equal(publishedAwards().length, 1);
  assert.deepEqual(publishedHotels().filter(x=>x.city==='Mekke').length, 2);
  assert.deepEqual(publishedHotels().filter(x=>x.city==='Medine').length, 4);
  assert.match(AWARDS[0].awardName, /Güvenilir Umre/i);
  assert.ok(AWARDS[0].evidenceUrl.includes('turkiyegazetesi.com.tr'));
});

const hotel: VerifiedHotel = {
  id: 'test-hotel', slug: 'test-otel', name: 'Test Otel', city: 'Mekke',
  galleryUrls: [], sourceUrl: 'https://example.org/hotel', lastVerifiedAt: '2026-11-25',
  verifiedBy: 'Editör', published: true, sourceLicenseNote: 'Otelin onaylı veri sayfası',
  summary: 'Test amaçlı kayıt', amenities: ['Asansör'], roomTypes: ['Çift kişilik'],
  programSlugs: [],
};
test('Hotel distance must have a traceable source when publicly claimed', () => {
  assert.equal(publishedHotels([hotel]).length, 1);
  assert.equal(publishedHotels([{ ...hotel, walkingDistanceMeters: 500 }]).length, 0);
  assert.equal(publishedHotels([{ ...hotel, walkingDistanceMeters: 500, walkingDistanceSource: 'https://example.org/distance' }]).length, 1);
  assert.equal(publishedHotels([{ ...hotel, published: false }]).length, 0);
  assert.equal(publishedHotels([{ ...hotel, sourceUrl: 'javascript:alert(1)' }]).length, 0);
});

const press: VerifiedPressMention = {
  id: 'test-press',slug: 'test',headline: 'Doğrulanmış haber',publisher: 'Örnek yayın',
  publishedAt: '2026-11-25',articleUrl: 'https://example.org/article',
  summary: 'Test kaydı',category: 'haber',published: true,verifiedBy: 'Editör',
};
test('Press must have publication provenance and valid date', () => {
  assert.equal(publishedPress([press]).length, 1);
  assert.equal(publishedPress([{ ...press, articleUrl: '' }]).length, 0);
  assert.equal(publishedPress([{ ...press, publishedAt: 'unknown' }]).length, 0);
  assert.equal(publishedPress([{ ...press, published: false }]).length, 0);
});

const award: VerifiedAward = {
  id: 'test-award',slug: 'test',awardName: 'Örnek ödül',awardingOrganization: 'Örnek kurum',
  awardYear: 2026,evidenceUrl: 'https://example.org/evidence',
  description: 'Test kaydı',published: true,verifiedBy: 'Editör',
};
test('Awards cannot be public without awarder, verified source and publication approval', () => {
  assert.equal(publishedAwards([award]).length, 1);
  assert.equal(publishedAwards([{ ...award, evidenceUrl: '' }]).length, 0);
  assert.equal(publishedAwards([{ ...award, awardingOrganization: '' }]).length, 0);
  assert.equal(publishedAwards([{ ...award, awardYear: 1820 }]).length, 0);
  assert.equal(publishedAwards([{ ...award, published: false }]).length, 0);
});
