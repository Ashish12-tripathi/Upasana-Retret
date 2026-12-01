/*
 * Booking rules for the availability form. Pure functions, no UI.
 * Dates are "yyyy-mm-dd" strings, the format used by <input type="date">.
 */

const DAY_MS = 86_400_000;

/** Formats a date as yyyy-mm-dd in the visitor's local time zone. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Adds whole days to a yyyy-mm-dd date. Returns "" for an invalid date. */
export function addDays(isoDate: string, days: number): string {
  const time = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(time)) return "";
  return new Date(time + days * DAY_MS).toISOString().slice(0, 10);
}

/** Whole nights between two dates, or 0 when either is missing or invalid. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const a = Date.parse(`${checkIn}T00:00:00Z`);
  const b = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / DAY_MS));
}

export type StayRequest = {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
};

export type StayValidationError = "missing-dates" | "too-short" | "too-many-rooms";

export type StayCheck = { ok: true; nights: number } | { ok: false; error: StayValidationError };

/** A stay needs both dates, at least one night, and no more rooms than guests. */
export function validateStay({ checkIn, checkOut, guests, rooms }: StayRequest): StayCheck {
  if (!checkIn || !checkOut) return { ok: false, error: "missing-dates" };
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return { ok: false, error: "too-short" };
  if (rooms > guests) return { ok: false, error: "too-many-rooms" };
  return { ok: true, nights };
}

/** 1, 2, ... max — options for guest and room pickers. */
export function range(max: number): number[] {
  return Array.from({ length: max }, (_, i) => i + 1);
}
