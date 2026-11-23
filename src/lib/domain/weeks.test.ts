import { describe, expect, it } from 'vitest';
import {
  formatDayLong,
  formatDayShort,
  formatWeekRange,
  startOfWeek,
  weekDates,
  weekdayIndex,
  weekFromParam
} from './weeks.ts';

describe('weeks', () => {
  it('numbers the days Monday = 0 to Sunday = 6, also before 2024', () => {
    expect(weekdayIndex('2026-11-23')).toBe(0);
    expect(weekdayIndex('2026-11-29')).toBe(6);
    expect(weekdayIndex('2023-12-31')).toBe(6);
  });

  it('starts weeks on Monday, across month and year boundaries', () => {
    expect(startOfWeek('2026-11-29')).toBe('2026-11-23');
    expect(startOfWeek('2026-12-02')).toBe('2026-11-30');
    expect(startOfWeek('2027-01-01')).toBe('2026-12-28');
  });

  it('lists the seven dates of a week', () => {
    expect(weekDates('2026-11-30')).toEqual([
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06'
    ]);
  });

  it('falls back to the current week for missing, invalid or out-of-range values', () => {
    const today = '2026-11-25';
    expect(weekFromParam('2026-12-03', today)).toBe('2026-11-30');
    expect(weekFromParam(null, today)).toBe('2026-11-23');
    expect(weekFromParam('2026-02-30', today)).toBe('2026-11-23');
    expect(weekFromParam('1999-12-01', today)).toBe('2026-11-23');
  });

  it('formats days and week ranges in plain English', () => {
    expect(formatDayLong('2026-11-30')).toBe('Monday, 30 November');
    expect(formatDayShort('2026-11-30')).toBe('Mon 30 Nov');
    expect(formatWeekRange('2026-11-23')).toBe('23 – 29 November 2026');
    expect(formatWeekRange('2026-11-30')).toBe('30 November – 6 December 2026');
    expect(formatWeekRange('2026-12-28')).toBe('28 December 2026 – 3 January 2027');
  });
});
