import { describe, expect, it } from 'vitest';
import { isMoveDirection, TASK_TITLE_MAX_LENGTH, validateTask } from './tasks.ts';

describe('validateTask', () => {
  it('normalizes the title and keeps an empty effort as unknown', () => {
    expect(validateTask({ title: '  Read   chapter 3 ', effortHours: '' })).toEqual({
      ok: true,
      value: { title: 'Read chapter 3', effortMinutes: null }
    });
  });

  it('stores a given effort in whole minutes', () => {
    const result = validateTask({ title: 'Draft', effortHours: '1,25' });
    expect(result.ok && result.value.effortMinutes).toBe(75);
  });

  it('requires a title and reports an invalid effort at the same time, keeping the input', () => {
    expect(validateTask({ title: '   ', effortHours: '-1' })).toEqual({
      ok: false,
      values: { title: '   ', effortHours: '-1' },
      errors: {
        title: 'Enter a task.',
        effortHours: 'Enter the effort in hours, for example 3, 2.5 or 2:30, or leave it empty.'
      }
    });
  });

  it('rejects titles that are too long and says how long they are', () => {
    const result = validateTask({ title: 'x'.repeat(TASK_TITLE_MAX_LENGTH + 1) });
    expect(result).toMatchObject({
      ok: false,
      errors: { title: `Use at most 120 characters (this task has 121).` }
    });
  });

  it('treats missing fields as empty', () => {
    expect(validateTask({})).toMatchObject({ ok: false, errors: { title: 'Enter a task.' } });
  });
});

describe('isMoveDirection', () => {
  it('accepts only up and down', () => {
    expect([isMoveDirection('up'), isMoveDirection('down'), isMoveDirection('left')]).toEqual([
      true,
      true,
      false
    ]);
  });
});
