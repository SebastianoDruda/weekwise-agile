import { MAX_DAY_MINUTES } from './availability.ts';
import { isIsoDate, MAX_YEAR, MIN_YEAR, type IsoDate } from '#lib/domain/shared/dates.ts';
import { formatEffort, hoursTextToMinutes } from '#lib/domain/shared/effort.ts';

// A day has 24 hours: planned work on one day can never add up to more (MAX_DAY_MINUTES).

/** Valid, normalized data of a planned session ready to be saved. */
export interface SessionInput {
  taskId: number;
  date: IsoDate;
  minutes: number;
}

export type SessionFormField = 'taskId' | 'date' | 'hours';
export type SessionFormValues = Record<SessionFormField, string>;

export type SessionValidation =
  | { ok: true; value: SessionInput }
  | {
      ok: false;
      values: SessionFormValues;
      errors: Partial<Record<SessionFormField, string>>;
    };

export type DurationResult = { ok: true; minutes: number } | { ok: false; message: string };

/**
 * Parses a required duration in hours ("1.5", up to two decimals, or "1:30"): more than 0,
 * at most 24.
 */
export function parseDuration(raw: unknown): DurationResult {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (text === '') return { ok: false, message: 'Enter how many hours you plan, for example 1.5.' };
  const minutes = hoursTextToMinutes(text);
  if (minutes === null) {
    return {
      ok: false,
      message: 'Enter the hours as a positive number, for example 2, 1.5 or 1:30.'
    };
  }
  if (minutes <= 0) return { ok: false, message: 'Plan more than 0 hours.' };
  if (minutes > MAX_DAY_MINUTES) return { ok: false, message: 'A day has at most 24 hours.' };
  return { ok: true, minutes };
}

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : '';
}

/**
 * Validates a planned session.
 * @param allowedTaskIds tasks that may be planned (open tasks, plus the current task when
 *   changing an existing session)
 * @param plannedThatDay minutes already planned on a date, not counting the session being
 *   changed; used to keep every day at or below 24 hours
 */
export function validateSession(
  raw: Partial<Record<SessionFormField, unknown>>,
  allowedTaskIds: ReadonlySet<number>,
  plannedThatDay: (date: IsoDate) => number
): SessionValidation {
  const values: SessionFormValues = {
    taskId: text(raw.taskId),
    date: text(raw.date),
    hours: text(raw.hours)
  };
  const errors: Partial<Record<SessionFormField, string>> = {};

  const taskId = Number(values.taskId);
  if (values.taskId === '') errors.taskId = 'Choose a task.';
  else if (!Number.isInteger(taskId) || !allowedTaskIds.has(taskId)) {
    errors.taskId = 'Choose one of your open tasks.';
  }

  const dateOk = isIsoDate(values.date);
  if (values.date === '') errors.date = 'Choose a day.';
  else if (!dateOk) errors.date = 'Enter a real date in the format YYYY-MM-DD.';
  else {
    const year = Number(values.date.slice(0, 4));
    if (year < MIN_YEAR || year > MAX_YEAR) {
      errors.date = `Choose a date between the years ${MIN_YEAR} and ${MAX_YEAR}.`;
    }
  }

  const duration = parseDuration(values.hours);
  if (!duration.ok) errors.hours = duration.message;
  else if (!errors.date) {
    const already = plannedThatDay(values.date);
    if (already + duration.minutes > MAX_DAY_MINUTES) {
      const left = MAX_DAY_MINUTES - already;
      errors.hours =
        left <= 0
          ? `This day already has 24 hours planned. Choose another day.`
          : `This day already has ${formatEffort(already)} planned; at most ${formatEffort(left)} more fit into 24 hours.`;
    }
  }

  if (Object.keys(errors).length > 0 || !duration.ok) return { ok: false, values, errors };
  return { ok: true, value: { taskId, date: values.date, minutes: duration.minutes } };
}
