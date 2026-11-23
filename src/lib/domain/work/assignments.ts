import { isIsoDate, MAX_YEAR, MIN_YEAR, type IsoDate } from '#lib/domain/shared/dates.ts';
import { parseEffort, type EffortMinutes } from '#lib/domain/shared/effort.ts';
import { normalizeText } from '#lib/domain/shared/text.ts';

export const TITLE_MAX_LENGTH = 120;
export const NOTES_MAX_LENGTH = 1000;

/** Valid, normalized assignment data ready to be saved. */
export interface AssignmentInput {
  title: string;
  courseId: number;
  dueDate: IsoDate;
  /** Estimated effort in whole minutes, or null when unknown. */
  effortMinutes: EffortMinutes;
  notes: string;
}

/** Names of the form fields. Effort is entered in hours and stored in minutes. */
export type AssignmentFormField = 'title' | 'courseId' | 'dueDate' | 'effortHours' | 'notes';

/** The raw form values, kept as typed so the form can be shown again after an error. */
export type AssignmentFormValues = Record<AssignmentFormField, string>;

export type AssignmentValidation =
  | { ok: true; value: AssignmentInput }
  | {
      ok: false;
      values: AssignmentFormValues;
      errors: Partial<Record<AssignmentFormField, string>>;
    };

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw : '';
}

/**
 * Validates an assignment entered by the student.
 * @param allowedCourseIds courses the assignment may belong to (active courses, plus the
 *   current course when editing an assignment of an archived course)
 */
export function validateAssignment(
  raw: Partial<Record<AssignmentFormField, unknown>>,
  allowedCourseIds: ReadonlySet<number>
): AssignmentValidation {
  const values: AssignmentFormValues = {
    title: text(raw.title),
    courseId: text(raw.courseId),
    dueDate: text(raw.dueDate).trim(),
    effortHours: text(raw.effortHours),
    notes: text(raw.notes)
  };
  const errors: Partial<Record<AssignmentFormField, string>> = {};

  const title = normalizeText(values.title);
  if (title === '') errors.title = 'Enter a title.';
  else if (title.length > TITLE_MAX_LENGTH) {
    errors.title = `Use at most ${TITLE_MAX_LENGTH} characters (this title has ${title.length}).`;
  }

  const courseId = Number(values.courseId);
  if (values.courseId === '') errors.courseId = 'Choose a course.';
  else if (!Number.isInteger(courseId) || !allowedCourseIds.has(courseId)) {
    errors.courseId = 'Choose one of your active courses.';
  }

  if (values.dueDate === '') errors.dueDate = 'Enter a due date.';
  else if (!isIsoDate(values.dueDate)) {
    errors.dueDate = 'Enter a real date in the format YYYY-MM-DD, for example 2026-11-30.';
  } else {
    const year = Number(values.dueDate.slice(0, 4));
    if (year < MIN_YEAR || year > MAX_YEAR) {
      errors.dueDate = `Enter a date between the years ${MIN_YEAR} and ${MAX_YEAR}.`;
    }
  }

  const effort = parseEffort(values.effortHours);
  if (!effort.ok) errors.effortHours = effort.message;

  const notes = values.notes.trim();
  if (notes.length > NOTES_MAX_LENGTH) {
    errors.notes = `Use at most ${NOTES_MAX_LENGTH} characters (these notes have ${notes.length}).`;
  }

  if (Object.keys(errors).length > 0 || !effort.ok) return { ok: false, values, errors };
  return {
    ok: true,
    value: { title, courseId, dueDate: values.dueDate, effortMinutes: effort.minutes, notes }
  };
}
