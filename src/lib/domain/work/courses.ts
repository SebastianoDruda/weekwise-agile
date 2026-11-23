import { comparisonKey, normalizeText } from '#lib/domain/shared/text.ts';

export const COURSE_NAME_MAX_LENGTH = 80;

export type CourseNameResult =
  { ok: true; name: string } | { ok: false; name: string; message: string };

/**
 * Validates a course name entered by the student.
 * - Surrounding and repeated whitespace is removed.
 * - The name is required and at most COURSE_NAME_MAX_LENGTH characters long.
 * - Two *active* courses cannot share a name (ignoring case); archived courses do not count,
 *   so a course can be taken again in a later semester.
 *
 * @param otherActiveNames names of the other active courses (exclude the course being renamed)
 */
export function validateCourseName(raw: unknown, otherActiveNames: string[]): CourseNameResult {
  const name = normalizeText(raw);
  if (name === '') {
    return { ok: false, name, message: 'Enter a course name.' };
  }
  if (name.length > COURSE_NAME_MAX_LENGTH) {
    return {
      ok: false,
      name,
      message: `Use at most ${COURSE_NAME_MAX_LENGTH} characters (this name has ${name.length}).`
    };
  }
  const key = comparisonKey(name);
  if (otherActiveNames.some((other) => comparisonKey(other) === key)) {
    return { ok: false, name, message: `You already have an active course called “${name}”.` };
  }
  return { ok: true, name };
}
