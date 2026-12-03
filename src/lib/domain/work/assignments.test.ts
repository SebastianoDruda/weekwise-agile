import { describe, expect, it } from 'vitest';
import {
  assignmentDifferences,
  NOTES_MAX_LENGTH,
  TITLE_MAX_LENGTH,
  validateAssignment
} from './assignments.ts';

const courses = new Set([1, 2]);
const valid = {
  title: '  Usability   test report ',
  courseId: '2',
  dueDate: '2026-11-30',
  effortHours: '',
  notes: '  Interview three students.  '
};

describe('validateAssignment', () => {
  it('returns normalized values for valid input', () => {
    expect(validateAssignment(valid, courses)).toEqual({
      ok: true,
      value: {
        title: 'Usability test report',
        courseId: 2,
        dueDate: '2026-11-30',
        effortMinutes: null,
        notes: 'Interview three students.'
      }
    });
  });

  it('stores a given effort in minutes', () => {
    const result = validateAssignment({ ...valid, effortHours: '1,5' }, courses);
    expect(result.ok && result.value.effortMinutes).toBe(90);
  });

  it('requires a title, a course and a due date, reporting every problem at once', () => {
    const result = validateAssignment({ title: ' ', courseId: '', dueDate: '' }, courses);
    expect(result).toMatchObject({
      ok: false,
      errors: {
        title: 'Enter a title.',
        courseId: 'Choose a course.',
        dueDate: 'Enter a due date.'
      }
    });
  });

  it('keeps the raw input so the form can be shown again unchanged', () => {
    const result = validateAssignment({ ...valid, dueDate: '2026-02-30' }, courses);
    expect(result.ok).toBe(false);
    expect(!result.ok && result.values).toEqual({ ...valid, dueDate: '2026-02-30' });
  });

  it.each([
    ['2026-02-30', /real date/],
    ['30.11.2026', /real date/],
    ['1999-12-31', /between the years 2000 and 2100/],
    ['2101-01-01', /between the years 2000 and 2100/]
  ])('rejects the due date %s', (dueDate, message) => {
    const result = validateAssignment({ ...valid, dueDate }, courses);
    expect(!result.ok && result.errors.dueDate).toMatch(message);
  });

  it('allows a due date in the past, so overdue work can be recorded', () => {
    expect(validateAssignment({ ...valid, dueDate: '2026-01-10' }, courses).ok).toBe(true);
  });

  it.each([['3'], ['abc'], ['1.5'], ['-1']])('rejects a course that is not allowed (%s)', (id) => {
    const result = validateAssignment({ ...valid, courseId: id }, courses);
    expect(!result.ok && result.errors.courseId).toBe('Choose one of your active courses.');
  });

  it('limits title and notes length', () => {
    const result = validateAssignment(
      {
        ...valid,
        title: 'x'.repeat(TITLE_MAX_LENGTH + 1),
        notes: 'y'.repeat(NOTES_MAX_LENGTH + 1)
      },
      courses
    );
    expect(!result.ok && Object.keys(result.errors).sort()).toEqual(['notes', 'title']);
  });

  it('reports an invalid effort', () => {
    const result = validateAssignment({ ...valid, effortHours: '0' }, courses);
    expect(!result.ok && result.errors.effortHours).toMatch(/more than 0 hours/);
  });
});

describe('#41 differences between the saved assignment and an unsaved edit', () => {
  const saved = {
    title: 'Report',
    courseId: 1,
    dueDate: '2026-12-10',
    effortMinutes: null,
    notes: ''
  };
  const names = (id: number) => (id === 1 ? 'Agile' : 'Databases');

  it('lists only the fields that differ, in form order and in words', () => {
    const yours = { ...saved, courseId: 2, effortMinutes: 90, notes: 'Ask the tutor' };
    expect(assignmentDifferences(saved, yours, names)).toEqual([
      { label: 'Course', saved: 'Agile', yours: 'Databases' },
      { label: 'Effort', saved: 'Not estimated', yours: '1 h 30 min' },
      { label: 'Notes', saved: 'No notes', yours: 'Ask the tutor' }
    ]);
  });

  it('is empty when both versions are the same', () => {
    expect(assignmentDifferences(saved, { ...saved }, names)).toEqual([]);
  });
});
