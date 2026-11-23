/**
 * Due dates are calendar dates without a time or time zone, stored as ISO strings
 * ("2026-11-30"). Keeping them date-only avoids deadlines shifting by a day when the
 * time zone changes. "Today" is the local date of the computer running Weekwise.
 */
export type IsoDate = string;

const isoDatePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export const MIN_YEAR = 2000;
export const MAX_YEAR = 2100;

/** True for a real calendar date in YYYY-MM-DD form (rejects e.g. 2026-02-30). */
export function isIsoDate(value: string): boolean {
  const match = isoDatePattern.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

/** The local calendar date of `now` as YYYY-MM-DD. */
export function toIsoDate(now: Date): IsoDate {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayIso(now: Date = new Date()): IsoDate {
  return toIsoDate(now);
}

function toUtcDays(date: IsoDate): number {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day) / 86_400_000;
}

/** Whole days from `from` to `to` (negative if `to` is earlier). Independent of time zones. */
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return toUtcDays(to) - toUtcDays(from);
}

/** The date `days` days after `date` (or before, if negative). */
export function addDays(date: IsoDate, days: number): IsoDate {
  const result = new Date((toUtcDays(date) + days) * 86_400_000);
  return result.toISOString().slice(0, 10);
}

/** Long, unambiguous English date, e.g. "Monday, 30 November 2026". */
export function formatDate(date: IsoDate): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
