import { describe, expect, it } from 'vitest';
import { formatProgress, taskProgress } from './progress.ts';

const open = (effortMinutes: number | null = null) => ({ completedAt: null, effortMinutes });
const done = (effortMinutes: number | null = null) => ({
  completedAt: '2026-11-23T10:00:00.000Z',
  effortMinutes
});

describe('taskProgress', () => {
  it('is empty for an assignment without tasks', () => {
    expect(taskProgress([])).toEqual({
      total: 0,
      done: 0,
      remainingMinutes: 0,
      openWithoutEstimate: 0,
      percent: 0
    });
  });

  it('counts done tasks and sums the estimates of the open ones only', () => {
    expect(taskProgress([done(60), open(90), open(30), open()])).toEqual({
      total: 4,
      done: 1,
      remainingMinutes: 120,
      openWithoutEstimate: 1,
      percent: 25
    });
  });

  it('rounds the percentage down, so 100 % means really everything is done', () => {
    expect(taskProgress([done(), done(), open()]).percent).toBe(66);
    expect(taskProgress([done(), done()]).percent).toBe(100);
  });
});

describe('formatProgress', () => {
  it('describes progress in words', () => {
    expect(formatProgress({ total: 0, done: 0 })).toBe('No tasks yet');
    expect(formatProgress({ total: 3, done: 0 })).toBe('0 of 3 tasks done');
    expect(formatProgress({ total: 1, done: 0 })).toBe('0 of 1 task done');
    expect(formatProgress({ total: 1, done: 1 })).toBe('The task is done');
    expect(formatProgress({ total: 4, done: 4 })).toBe('All 4 tasks done');
  });
});
