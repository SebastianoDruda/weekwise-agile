import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, formatDate, isIsoDate, toIsoDate } from './dates.ts';

describe('isIsoDate', () => {
  it.each(['2026-11-30', '2028-02-29', '2000-01-01'])('accepts the real date %s', (value) => {
    expect(isIsoDate(value)).toBe(true);
  });

  it.each(['2026-02-29', '2026-02-30', '2026-13-01', '2026-00-10', '2026-11-31'])(
    'rejects the impossible date %s',
    (value) => {
      expect(isIsoDate(value)).toBe(false);
    }
  );

  it.each(['30/11/2026', '2026-1-5', '2026-11-30T10:00', ' 2026-11-30', ''])(
    'rejects other formats (%j)',
    (value) => {
      expect(isIsoDate(value)).toBe(false);
    }
  );
});

describe('toIsoDate', () => {
  it('uses the local calendar date with zero padding', () => {
    expect(toIsoDate(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('daysBetween and addDays', () => {
  it('count whole days across month and year boundaries', () => {
    expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3);
    expect(daysBetween('2026-11-20', '2026-11-18')).toBe(-2);
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-03-01', -1)).toBe('2028-02-29');
  });

  it('are not affected by daylight saving time changes', () => {
    // Europe switches to winter time on 25 October 2026.
    expect(daysBetween('2026-10-24', '2026-10-26')).toBe(2);
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
  });
});

describe('formatDate', () => {
  it('writes the weekday and month in words, so the date cannot be misread', () => {
    expect(formatDate('2026-11-30')).toBe('Monday, 30 November 2026');
  });
});
