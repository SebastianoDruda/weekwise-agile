/**
 * Estimated effort, stored as whole minutes so sums are exact (no floating-point hours).
 * `null` means "not estimated yet" and is never treated as 0.
 */
export type EffortMinutes = number | null;

export const MAX_EFFORT_HOURS = 500;
export const MAX_EFFORT_MINUTES = MAX_EFFORT_HOURS * 60;

export type EffortResult = { ok: true; minutes: EffortMinutes } | { ok: false; message: string };

/**
 * Reads a number of hours typed by the student as whole minutes: decimal hours with a point
 * or a comma and at most two decimals ("2", "2.5", "2,5"), or hours and minutes ("2:30").
 * Returns null when the text is neither.
 */
export function hoursTextToMinutes(text: string): number | null {
  if (/^\d+([.,]\d{1,2})?$/.test(text)) return Math.round(Number(text.replace(',', '.')) * 60);
  const hoursAndMinutes = /^(\d+):([0-5]\d)$/.exec(text);
  return hoursAndMinutes ? Number(hoursAndMinutes[1]) * 60 + Number(hoursAndMinutes[2]) : null;
}

/**
 * Parses the optional effort field, entered in hours. Empty means unknown. Accepts decimal
 * hours ("2.5" or "2,5", at most two decimals) or hours and minutes ("2:30"); the value is
 * rounded to whole minutes and must be more than 0 and at most 500 hours.
 */
export function parseEffort(raw: unknown): EffortResult {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (text === '') return { ok: true, minutes: null };

  const minutes = hoursTextToMinutes(text);
  if (minutes === null) {
    return {
      ok: false,
      message: 'Enter the effort in hours, for example 3, 2.5 or 2:30, or leave it empty.'
    };
  }
  if (minutes <= 0) {
    return {
      ok: false,
      message: 'Effort must be more than 0 hours. Leave it empty if you do not know yet.'
    };
  }
  if (minutes > MAX_EFFORT_MINUTES) {
    return { ok: false, message: `Effort can be at most ${MAX_EFFORT_HOURS} hours.` };
  }
  return { ok: true, minutes };
}

/** One consistent format everywhere: "Not estimated", "45 min", "2 h", "2 h 30 min". */
export function formatEffort(minutes: EffortMinutes): string {
  if (minutes === null) return 'Not estimated';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** The value to show in the hours input when editing, e.g. 150 → "2.5". */
export function effortToInput(minutes: EffortMinutes): string {
  if (minutes === null) return '';
  return String(Math.round((minutes / 60) * 100) / 100);
}
