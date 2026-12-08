import { describe, expect, it } from 'vitest';
import {
  availabilityToInput,
  formatAvailability,
  parseAvailability,
  parseAvailabilityDays
} from './availability.ts';

describe('parseAvailability', () => {
  it('treats an empty field as not set and 0 as no study time', () => {
    expect(parseAvailability('')).toEqual({ ok: true, minutes: null });
    expect(parseAvailability('  ')).toEqual({ ok: true, minutes: null });
    expect(parseAvailability('0')).toEqual({ ok: true, minutes: 0 });
  });

  it('accepts hours with a decimal point or comma, stored as whole minutes', () => {
    expect(parseAvailability('2')).toEqual({ ok: true, minutes: 120 });
    expect(parseAvailability('1,5')).toEqual({ ok: true, minutes: 90 });
    expect(parseAvailability('24')).toEqual({ ok: true, minutes: 1440 });
    expect(parseAvailability('1:30')).toEqual({ ok: true, minutes: 90 });
  });

  it('rejects negative values, text and more than 24 hours with an explanation', () => {
    expect(parseAvailability('-2')).toEqual({
      ok: false,
      message: 'Hours cannot be negative. Enter 0 if you have no time.'
    });
    expect(parseAvailability('two')).toMatchObject({ ok: false });
    expect(parseAvailability('24.5')).toEqual({
      ok: false,
      message: 'A day has at most 24 hours.'
    });
  });
});

describe('formatAvailability', () => {
  it('distinguishes not set, zero and a number of hours', () => {
    expect(formatAvailability(null)).toBe('Not set');
    expect(formatAvailability(0)).toBe('No study time');
    expect(formatAvailability(150)).toBe('2 h 30 min');
  });

  it('round-trips to the form input', () => {
    expect([availabilityToInput(null), availabilityToInput(0), availabilityToInput(90)]).toEqual([
      '',
      '0',
      '1.5'
    ]);
  });
});

describe('parseAvailabilityDays', () => {
  it('parses every day or reports each invalid one with the typed values', () => {
    expect(
      parseAvailabilityDays(
        new Map([
          ['2026-12-07', '2'],
          ['2026-12-08', '']
        ])
      )
    ).toEqual({
      ok: true,
      minutes: new Map([
        ['2026-12-07', 120],
        ['2026-12-08', null]
      ])
    });
    expect(
      parseAvailabilityDays(
        new Map([
          ['2026-12-07', '2'],
          ['2026-12-08', '-1']
        ])
      )
    ).toEqual({
      ok: false,
      values: { '2026-12-07': '2', '2026-12-08': '-1' },
      errors: { '2026-12-08': 'Hours cannot be negative. Enter 0 if you have no time.' }
    });
  });
});
