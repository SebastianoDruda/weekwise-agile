import { describe, expect, it } from 'vitest';
import { COURSE_NAME_MAX_LENGTH, validateCourseName } from './courses.ts';

describe('validateCourseName', () => {
  it('accepts a normal name and tidies whitespace', () => {
    expect(validateCourseName('  Agile   Practices ', [])).toEqual({
      ok: true,
      name: 'Agile Practices'
    });
  });

  it.each([[''], ['   '], ['\n\t'], [undefined], [null], [42]])(
    'rejects a blank or missing name (%j)',
    (raw) => {
      const result = validateCourseName(raw, []);
      expect(result.ok).toBe(false);
      expect(result.ok === false && result.message).toBe('Enter a course name.');
    }
  );

  it('accepts a name of exactly the maximum length and rejects a longer one', () => {
    expect(validateCourseName('a'.repeat(COURSE_NAME_MAX_LENGTH), []).ok).toBe(true);
    const result = validateCourseName('a'.repeat(COURSE_NAME_MAX_LENGTH + 1), []);
    expect(result).toEqual({
      ok: false,
      name: 'a'.repeat(COURSE_NAME_MAX_LENGTH + 1),
      message: `Use at most ${COURSE_NAME_MAX_LENGTH} characters (this name has ${COURSE_NAME_MAX_LENGTH + 1}).`
    });
  });

  it('rejects a duplicate of another active course, ignoring case and spacing', () => {
    const result = validateCourseName('databases ', ['Databases', 'Algorithms']);
    expect(result.ok).toBe(false);
    expect(result.ok === false && result.message).toBe(
      'You already have an active course called “databases”.'
    );
  });

  it('allows a name that only appears among the excluded (e.g. its own or archived) names', () => {
    expect(validateCourseName('Databases', ['Algorithms']).ok).toBe(true);
  });
});
