import { describe, expect, it } from 'vitest';
import {
  effortToInput,
  formatEffort,
  hoursTextToMinutes,
  MAX_EFFORT_MINUTES,
  parseEffort
} from './effort.ts';

describe('parseEffort', () => {
  it('treats an empty field as unknown, not as zero', () => {
    expect(parseEffort('')).toEqual({ ok: true, minutes: null });
    expect(parseEffort('   ')).toEqual({ ok: true, minutes: null });
    expect(parseEffort(undefined)).toEqual({ ok: true, minutes: null });
  });

  it.each([
    ['3', 180],
    ['2.5', 150],
    ['2,5', 150],
    ['0.25', 15],
    ['1.33', 80],
    ['500', MAX_EFFORT_MINUTES],
    ['2:30', 150],
    ['0:45', 45],
    ['10:05', 605]
  ])('converts %s hours to %i minutes', (input, minutes) => {
    expect(parseEffort(input)).toEqual({ ok: true, minutes });
  });

  it.each(['0', '0.00', '0,0', '0:00'])(
    'rejects zero effort (%s) and suggests leaving it empty',
    (input) => {
      const result = parseEffort(input);
      expect(result.ok).toBe(false);
      expect(!result.ok && result.message).toContain('Leave it empty');
    }
  );

  it.each(['-1', 'two', '2h', '1.234', '1e3', '.5', '2:60', '2:5', ':30', '1:30:00'])(
    'rejects %s',
    (input) => {
      expect(parseEffort(input).ok).toBe(false);
    }
  );

  it('rejects more than 500 hours', () => {
    expect(parseEffort('500.01').ok).toBe(false);
    expect(parseEffort('500:01').ok).toBe(false);
  });
});

describe('hoursTextToMinutes', () => {
  it('reads decimal hours and hours:minutes the same way', () => {
    expect(hoursTextToMinutes('3.5')).toBe(210);
    expect(hoursTextToMinutes('3:30')).toBe(210);
    expect(hoursTextToMinutes('3h30')).toBeNull();
  });
});

describe('formatEffort', () => {
  it.each([
    [null, 'Not estimated'],
    [45, '45 min'],
    [60, '1 h'],
    [150, '2 h 30 min'],
    [MAX_EFFORT_MINUTES, '500 h']
  ])('formats %j as "%s"', (minutes, text) => {
    expect(formatEffort(minutes)).toBe(text);
  });
});

describe('effortToInput', () => {
  it('shows minutes as hours for editing and keeps unknown empty', () => {
    expect(effortToInput(150)).toBe('2.5');
    expect(effortToInput(80)).toBe('1.33');
    expect(effortToInput(null)).toBe('');
  });
});
