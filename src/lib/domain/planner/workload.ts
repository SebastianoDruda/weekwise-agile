import type { AvailabilityMinutes } from './availability.ts';
import { formatEffort } from '#lib/domain/shared/effort.ts';

/**
 * How full a day is:
 * - `nothing-planned`: no work planned;
 * - `within`: planned work fits into the available time;
 * - `over`: more is planned than is available (including days with 0 available);
 * - `no-availability`: work is planned, but the available time is not set, so it cannot be
 *   compared (never treated as 0).
 */
export type DayLoad =
  | { status: 'nothing-planned'; planned: 0; available: AvailabilityMinutes }
  | { status: 'within'; planned: number; available: number; left: number }
  | { status: 'over'; planned: number; available: number; overBy: number }
  | { status: 'no-availability'; planned: number; available: null };

/** Compares the minutes planned on one day with the minutes available on that day. */
export function dayLoad(planned: number, available: AvailabilityMinutes): DayLoad {
  if (planned <= 0) return { status: 'nothing-planned', planned: 0, available };
  if (available === null) return { status: 'no-availability', planned, available: null };
  if (planned > available)
    return { status: 'over', planned, available, overBy: planned - available };
  return { status: 'within', planned, available, left: available - planned };
}

/** One sentence with the exact quantities, e.g. "8 h over: 20 h planned, 12 h available." */
export function describeDayLoad(load: DayLoad): string {
  switch (load.status) {
    case 'nothing-planned':
      return 'Nothing planned.';
    case 'no-availability':
      return `${formatEffort(load.planned)} planned; set your available time to check this day.`;
    case 'over':
      return `${formatEffort(load.overBy)} over: ${formatEffort(load.planned)} planned, ${formatEffort(load.available)} available.`;
    case 'within':
      return load.left === 0
        ? `Fully planned: ${formatEffort(load.planned)} of ${formatEffort(load.available)}.`
        : `Fits: ${formatEffort(load.planned)} planned, ${formatEffort(load.left)} left.`;
  }
}

export interface WeekLoad {
  planned: number;
  /** Sum of the days whose availability is set. */
  available: number;
  /** Days whose availability is set. */
  daysWithAvailability: number;
  /** Dates of overloaded days, in order. */
  overDays: string[];
  /** Sum of the overload of all overloaded days. */
  overBy: number;
  /** Dates with planned work but no availability set. */
  uncheckedDays: string[];
}

/**
 * Week summary. Overload is decided per day (the acceptance criterion compares daily totals):
 * free time on Monday does not cancel out an overloaded Tuesday.
 */
export function weekLoad(
  days: readonly { date: string; planned: number; available: AvailabilityMinutes }[]
): WeekLoad {
  const result: WeekLoad = {
    planned: 0,
    available: 0,
    daysWithAvailability: 0,
    overDays: [],
    overBy: 0,
    uncheckedDays: []
  };
  for (const day of days) {
    result.planned += day.planned;
    if (day.available !== null) {
      result.available += day.available;
      result.daysWithAvailability += 1;
    }
    const load = dayLoad(day.planned, day.available);
    if (load.status === 'over') {
      result.overDays.push(day.date);
      result.overBy += load.overBy;
    }
    if (load.status === 'no-availability') result.uncheckedDays.push(day.date);
  }
  return result;
}

/** The week in one sentence: which days are over, and which cannot be checked. */
export function describeWeekLoad(load: WeekLoad): string {
  const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;
  const parts = [
    load.overDays.length === 0
      ? 'No day is over'
      : `Over on ${days(load.overDays.length)} (${formatEffort(load.overBy)} in total)`
  ];
  if (load.uncheckedDays.length > 0) {
    parts.push(`${days(load.uncheckedDays.length)} with planned work cannot be checked`);
  }
  return `${parts.join('; ')}.`;
}

/** One day whose available time would change in a preview (US-18). */
export interface DayChange {
  date: string;
  availableBefore: AvailabilityMinutes;
  availableAfter: AvailabilityMinutes;
  before: DayLoad;
  after: DayLoad;
}

export interface WeekPreview {
  /** Only the days whose available time would change, in order. */
  changes: DayChange[];
  before: WeekLoad;
  after: WeekLoad;
}

/**
 * The effect of other available hours on the week, computed without saving anything (US-18).
 * Planned work stays as it is; only the available time is replaced where a value is proposed.
 */
export function previewWeek(
  days: readonly { date: string; planned: number; available: AvailabilityMinutes }[],
  proposed: Readonly<Record<string, AvailabilityMinutes>>
): WeekPreview {
  const after = days.map((day) => ({
    ...day,
    available: Object.hasOwn(proposed, day.date) ? proposed[day.date] : day.available
  }));
  const changes = days
    .map((day, index) => ({
      date: day.date,
      availableBefore: day.available,
      availableAfter: after[index].available,
      before: dayLoad(day.planned, day.available),
      after: dayLoad(day.planned, after[index].available)
    }))
    .filter((change) => change.availableBefore !== change.availableAfter);
  return { changes, before: weekLoad(days), after: weekLoad(after) };
}
