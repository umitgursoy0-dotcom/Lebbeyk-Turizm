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
  /** The selected room capacity is not fully occupied; final sharing/supplement must be confirmed. */
  occupancyNeedsConfirmation: boolean;
};

/** The estimate is per-person rate × passengers; room sharing and any single-use supplements require confirmation. */
export function calculateGroupPrice(
  perPerson: number | null | undefined,
  roomType: RoomType,
  travelers: number,
): PriceQuote | null {
  const capacity = ROOM_CAPACITY[roomType];
  if (perPerson === null || perPerson === undefined || !Number.isFinite(perPerson) || perPerson <= 0
    || !Number.isInteger(travelers) || travelers < 1 || travelers > 50) {
    return null;
  }
  return {
    roomCapacity: capacity,
    roomCount: Math.ceil(travelers / capacity),
    travelers,
    perPerson,
    total: perPerson * travelers,
    occupancyNeedsConfirmation: travelers % capacity !== 0,
  };
}
export const formatUsd = (amount: number): string => amount.toLocaleString('tr-TR') + ' $';
