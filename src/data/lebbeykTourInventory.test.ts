import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SOURCE_FLIGHTS, PERIOD_PRICES, MAKKAH_VISITS, MADINAH_VISITS,
  INCLUDED_SERVICES,
} from './lebbeykTourInventory';

test('All 43 source rows are unique and separate from 4 generic planning blueprints', () => {
  assert.equal(SOURCE_FLIGHTS.length, 43);
  assert.equal(new Set(SOURCE_FLIGHTS.map((item) => item.id)).size, 43);
  assert.equal(new Set(SOURCE_FLIGHTS.map((item) =>
    item.departureDate+'|'+item.departureTime+'|'+item.departureRoute+'|'+item.returnDate+'|'+item.returnRoute
  )).size,43);
});
test('Flight source discrepancies remain visible, not silently corrected', () => {
  const flagged=SOURCE_FLIGHTS.filter((item)=>item.reviewFlags.length>0);
  assert.equal(flagged.length,5);
  assert.ok(flagged.some((x)=>x.departureDate==='2026-11-14' && x.reviewFlags.some(y=>y.includes('alt tablosunda'))));
});
test('All flight years are inferred; no invented availability or per-flight price', () => {
  assert.ok(SOURCE_FLIGHTS.every(x=>x.sourceYearsInferred===true && x.status==='source_transcribed_unconfirmed'));
  assert.ok(SOURCE_FLIGHTS.every(x=>x.days===x.nights+1));
  assert.ok(SOURCE_FLIGHTS.every(x=>x.sourceUnlabeledNumber>0));
});
test('Source tariff reference must not imply verified public price', () => {
  assert.equal(PERIOD_PRICES.length,19);
  assert.ok(PERIOD_PRICES.every(x=>x.yearVerified===false && x.status==='period_reference_only'));
  assert.ok(PERIOD_PRICES.some(x=>x.period==='Mart (Şevval)' && x.single===null));
});
test('All supplied visit and inclusion lists preserved; airline exception explicit', () => {
  assert.equal(MAKKAH_VISITS.length,18);
  assert.equal(MADINAH_VISITS.length,12);
  assert.equal(INCLUDED_SERVICES.length,9);
  assert.ok(INCLUDED_SERVICES.some(x=>x.note.includes('Saudi Hava Yolları hariç')));
});
