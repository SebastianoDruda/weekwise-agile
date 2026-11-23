import {
  addDays,
  daysBetween,
  formatDate,
  isIsoDate,
  MAX_YEAR,
  MIN_YEAR,
  type IsoDate
} from './dates.ts';

/** Day of the week of a date, 0 = Monday … 6 = Sunday (ISO order, independent of time zones). */
export function weekdayIndex(date: IsoDate): number {
  // 2024-01-01 was a Monday.
  return (((daysBetween('2024-01-01', date) % 7) + 7) % 7) as number;
}

/** The Monday of the week that contains `date`. Weeks run Monday to Sunday. */
export function startOfWeek(date: IsoDate): IsoDate {
  return addDays(date, -weekdayIndex(date));
}

/** The seven dates of the week starting on `monday`. */
export function weekDates(monday: IsoDate): IsoDate[] {
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/**
 * The week to show for a `?week=` value: any real date selects the week that contains it;
 * a missing or invalid value falls back to the current week, so a bad link never fails.
 */
export function weekFromParam(value: string | null, today: IsoDate): IsoDate {
  if (value && isIsoDate(value)) {
    const year = Number(value.slice(0, 4));
    if (year >= MIN_YEAR && year <= MAX_YEAR) return startOfWeek(value);
  }
  return startOfWeek(today);
}

const dayFormat = (options: Intl.DateTimeFormatOptions) => (date: IsoDate) => {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day))
  );
};

/** "Monday, 30 November". */
export function formatDayLong(date: IsoDate): string {
  // Same wording as everywhere else in Weekwise, without the year.
  return formatDate(date).replace(/ \d{4}$/, '');
}
/** "Mon 30 Nov". */
export const formatDayShort = dayFormat({ weekday: 'short', day: 'numeric', month: 'short' });

/** "30 November – 6 December 2026", or "23 – 29 November 2026" within one month. */
export function formatWeekRange(monday: IsoDate): string {
  const sunday = addDays(monday, 6);
  const full = dayFormat({ day: 'numeric', month: 'long', year: 'numeric' });
  const dayMonth = dayFormat({ day: 'numeric', month: 'long' });
  if (monday.slice(0, 7) === sunday.slice(0, 7)) {
    return `${Number(monday.slice(8))} – ${full(sunday)}`;
  }
  if (monday.slice(0, 4) === sunday.slice(0, 4)) return `${dayMonth(monday)} – ${full(sunday)}`;
  return `${full(monday)} – ${full(sunday)}`;
}
