import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateGroupPrice } from './tourPricing';

test('2-person room rate $1400 per person -> two passengers $2800', () => {
  assert.deepEqual(calculateGroupPrice(1400, '2-kisilik', 2), {
    roomCapacity: 2, roomCount: 1, travelers: 2, perPerson: 1400, total: 2800, occupancyNeedsConfirmation: false,
  });
});
test('multiple fully occupied rooms multiply the per-person tariff', () => {
  assert.equal(calculateGroupPrice(1400, '2-kisilik', 4)?.total, 5600);
  assert.equal(calculateGroupPrice(1200, '3-kisilik', 3)?.total, 3600);
  assert.equal(calculateGroupPrice(1150, '4-kisilik', 8)?.total, 9200);
});
test('any party size is allowed, while incomplete occupancy is flagged', () => {
  assert.equal(calculateGroupPrice(null, '2-kisilik', 2), null);
  assert.deepEqual(calculateGroupPrice(1400, '2-kisilik', 1), {
    roomCapacity: 2, roomCount: 1, travelers: 1, perPerson: 1400, total: 1400, occupancyNeedsConfirmation: true,
  });
  assert.equal(calculateGroupPrice(1400, '3-kisilik', 1)?.occupancyNeedsConfirmation, true);
  assert.equal(calculateGroupPrice(1400, '4-kisilik', 1)?.total, 1400);
  assert.equal(calculateGroupPrice(1400, '2-kisilik', 3)?.total, 4200);
  assert.equal(calculateGroupPrice(0, '2-kisilik', 2), null);
});

test('missing or invalid prices cannot produce a fictional quote', () => {
  assert.equal(calculateGroupPrice(null, '2-kisilik', 2), null);
  assert.equal(calculateGroupPrice(0, '3-kisilik', 1), null);
  assert.equal(calculateGroupPrice(1400, '4-kisilik', 0), null);
});
