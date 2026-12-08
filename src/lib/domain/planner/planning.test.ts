import { describe, expect, it } from 'vitest';
import { parseDuration, validateSession } from './planning.ts';

const tasks = new Set([7, 8]);
const nothingPlanned = () => 0;

describe('parseDuration', () => {
  it('accepts positive hours up to 24, with a decimal point or comma', () => {
    expect(parseDuration('2')).toEqual({ ok: true, minutes: 120 });
    expect(parseDuration('0,75')).toEqual({ ok: true, minutes: 45 });
    expect(parseDuration('24')).toEqual({ ok: true, minutes: 1440 });
  });

  it('accepts hours and minutes such as 1:30', () => {
    expect(parseDuration('1:30')).toEqual({ ok: true, minutes: 90 });
    expect(parseDuration('0:00')).toEqual({ ok: false, message: 'Plan more than 0 hours.' });
    expect(parseDuration('24:01')).toEqual({ ok: false, message: 'A day has at most 24 hours.' });
  });

  it('requires a value above 0 and at most 24 hours', () => {
    expect(parseDuration('')).toMatchObject({ ok: false });
    expect(parseDuration('0')).toEqual({ ok: false, message: 'Plan more than 0 hours.' });
    expect(parseDuration('-1')).toMatchObject({ ok: false });
    expect(parseDuration('25')).toEqual({ ok: false, message: 'A day has at most 24 hours.' });
  });
});

describe('validateSession', () => {
  it('returns the task, date and minutes for valid input', () => {
    expect(
      validateSession({ taskId: '7', date: '2026-12-01', hours: '1.5' }, tasks, nothingPlanned)
    ).toEqual({
      ok: true,
      value: { taskId: 7, date: '2026-12-01', minutes: 90 }
    });
  });

  it('reports every missing field at once and keeps the input', () => {
    expect(validateSession({}, tasks, nothingPlanned)).toEqual({
      ok: false,
      values: { taskId: '', date: '', hours: '' },
      errors: {
        taskId: 'Choose a task.',
        date: 'Choose a day.',
        hours: 'Enter how many hours you plan, for example 1.5.'
      }
    });
  });

  it('refuses tasks that are not open and impossible dates', () => {
    expect(
      validateSession({ taskId: '99', date: '2026-02-30', hours: '1' }, tasks, nothingPlanned)
    ).toMatchObject({
      ok: false,
      errors: {
        taskId: 'Choose one of your open tasks.',
        date: 'Enter a real date in the format YYYY-MM-DD.'
      }
    });
  });

  it('keeps every day at or below 24 planned hours', () => {
    const twentyHours = () => 20 * 60;
    expect(
      validateSession({ taskId: '7', date: '2026-12-01', hours: '4' }, tasks, twentyHours).ok
    ).toBe(true);
    expect(
      validateSession({ taskId: '7', date: '2026-12-01', hours: '5' }, tasks, twentyHours)
    ).toMatchObject({
      ok: false,
      errors: { hours: 'This day already has 20 h planned; at most 4 h more fit into 24 hours.' }
    });
    expect(
      validateSession({ taskId: '7', date: '2026-12-01', hours: '1' }, tasks, () => 1440)
    ).toMatchObject({
      errors: { hours: 'This day already has 24 hours planned. Choose another day.' }
    });
  });
});
