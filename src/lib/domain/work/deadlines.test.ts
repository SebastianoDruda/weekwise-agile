import { describe, expect, it } from 'vitest';
import { deadlineStatus, groupDeadlines, relativeDueText } from './deadlines.ts';

const today = '2026-11-18';

describe('deadlineStatus', () => {
  it('classifies past, current and future due dates', () => {
    expect(deadlineStatus('2026-11-17', today)).toBe('overdue');
    expect(deadlineStatus('2026-11-18', today)).toBe('due-today');
    expect(deadlineStatus('2026-11-19', today)).toBe('upcoming');
  });

  it('works across the end of the year', () => {
    expect(deadlineStatus('2026-12-31', '2027-01-01')).toBe('overdue');
    expect(deadlineStatus('2027-01-01', '2026-12-31')).toBe('upcoming');
  });
});

describe('relativeDueText', () => {
  it.each([
    ['2026-11-18', 'Due today'],
    ['2026-11-19', 'Due tomorrow'],
    ['2026-11-25', 'Due in 7 days'],
    ['2026-11-17', '1 day overdue'],
    ['2026-11-08', '10 days overdue']
  ])('describes %s as "%s"', (dueDate, text) => {
    expect(relativeDueText(dueDate, today)).toBe(text);
  });
});

describe('groupDeadlines', () => {
  const item = (id: number, title: string, dueDate: string) => ({ id, title, dueDate });

  it('puts overdue items first and keeps both groups in date order', () => {
    const groups = groupDeadlines(
      [
        item(1, 'Report', '2026-11-30'),
        item(2, 'Quiz', '2026-11-18'),
        item(3, 'Old essay', '2026-11-01'),
        item(4, 'Notes', '2026-11-16')
      ],
      today
    );
    expect(groups.overdue.map((i) => i.id)).toEqual([3, 4]);
    expect(groups.upcoming.map((i) => i.id)).toEqual([2, 1]);
  });

  it('orders items due on the same day by title ignoring case, then by id', () => {
    const groups = groupDeadlines(
      [
        item(5, 'beta', '2026-11-20'),
        item(2, 'Alpha', '2026-11-20'),
        item(9, 'alpha', '2026-11-20'),
        item(1, 'Alpha', '2026-11-20')
      ],
      today
    );
    expect(groups.upcoming.map((i) => i.id)).toEqual([1, 2, 9, 5]);
  });

  it('gives the same order regardless of the input order', () => {
    const items = [
      item(1, 'A', '2026-11-20'),
      item(2, 'A', '2026-11-20'),
      item(3, 'B', '2026-11-19')
    ];
    const forward = groupDeadlines(items, today).upcoming.map((i) => i.id);
    const backward = groupDeadlines([...items].reverse(), today).upcoming.map((i) => i.id);
    expect(forward).toEqual(backward);
  });

  it('does not modify the input and handles an empty list', () => {
    const items = [item(1, 'B', '2026-11-30'), item(2, 'A', '2026-11-19')];
    groupDeadlines(items, today);
    expect(items.map((i) => i.id)).toEqual([1, 2]);
    expect(groupDeadlines([], today)).toEqual({ overdue: [], upcoming: [] });
  });
});
