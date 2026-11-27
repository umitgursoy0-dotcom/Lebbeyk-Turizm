/** Monetary calculations are per person, not per room. Source period tariffs are unverified references. */
export type RoomType = '1-kisilik' | '2-kisilik' | '3-kisilik' | '4-kisilik';
export const ROOM_CAPACITY: Record<RoomType, number> = {
  '1-kisilik': 1,
  '2-kisilik': 2,
  '3-kisilik': 3,
  '4-kisilik': 4,
};

export type PriceQuote = {
  roomCapacity: number;
  roomCount: number;
  travelers: number;
  perPerson: number;
  total: number;
};

/**
 * Each selected room must be fully occupied. Otherwise a different room / single-use
 * tariff is required and an exact total cannot safely be inferred.
 */
export function calculateGroupPrice(
  perPerson: number | null | undefined,
  roomType: RoomType,
  travelers: number,
): PriceQuote | null {
  const capacity = ROOM_CAPACITY[roomType];
  if (!Number.isFinite(perPerson) || perPerson === null || perPerson === undefined || perPerson <= 0
    || !Number.isInteger(travelers) || travelers < 1 || travelers > 50
    || travelers % capacity !== 0) {
    return null;
  }
  return {
    roomCapacity: capacity,
    roomCount: travelers / capacity,
    travelers,
    perPerson,
    total: perPerson * travelers,
  };
}
export const formatUsd = (amount: number): string => amount.toLocaleString('tr-TR') + ' $';
