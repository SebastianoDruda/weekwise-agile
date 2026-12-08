import { formatEffort, hoursTextToMinutes } from '#lib/domain/shared/effort.ts';

/** Minutes available for studying on one day; null means "not set", which is not the same as 0. */
export type AvailabilityMinutes = number | null;

export const MAX_DAY_MINUTES = 24 * 60;

export type AvailabilityResult =
  { ok: true; minutes: AvailabilityMinutes } | { ok: false; message: string };

/**
 * Parses the hours a student has for studying on one day. Empty means "not set"; 0 means
 * "no study time"; decimals with a point or a comma ("1.5", "1,5") or hours and minutes
 * ("1:30"); at most 24 hours.
 */
export function parseAvailability(raw: unknown): AvailabilityResult {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (text === '') return { ok: true, minutes: null };
  if (/^-/.test(text)) {
    return { ok: false, message: 'Hours cannot be negative. Enter 0 if you have no time.' };
  }
  const minutes = hoursTextToMinutes(text);
  if (minutes === null) {
    return { ok: false, message: 'Enter hours as a number, for example 2, 1.5 or 1:30.' };
  }
  if (minutes > MAX_DAY_MINUTES) return { ok: false, message: 'A day has at most 24 hours.' };
  return { ok: true, minutes };
}

/** "Not set", "No study time", "2 h 30 min". */
export function formatAvailability(minutes: AvailabilityMinutes): string {
  if (minutes === null) return 'Not set';
  if (minutes === 0) return 'No study time';
  return formatEffort(minutes);
}

/** The value to show in the hours input, e.g. 90 → "1.5", 0 → "0", null → "". */
export function availabilityToInput(minutes: AvailabilityMinutes): string {
  if (minutes === null) return '';
  return String(Math.round((minutes / 60) * 100) / 100);
}

export type AvailabilityDays =
  | { ok: true; minutes: Map<string, AvailabilityMinutes> }
  | { ok: false; values: Record<string, string>; errors: Partial<Record<string, string>> };

/**
 * Parses the hours typed for several days at once. Either every day is valid, or each invalid
 * day gets its message and the typed values are returned to show the form again.
 */
export function parseAvailabilityDays(raw: ReadonlyMap<string, unknown>): AvailabilityDays {
  const values: Record<string, string> = {};
  const errors: Partial<Record<string, string>> = {};
  const minutes = new Map<string, AvailabilityMinutes>();
  for (const [date, input] of raw) {
    values[date] = typeof input === 'string' ? input : '';
    const result = parseAvailability(input);
    if (result.ok) minutes.set(date, result.minutes);
    else errors[date] = result.message;
  }
  return Object.keys(errors).length > 0 ? { ok: false, values, errors } : { ok: true, minutes };
}
