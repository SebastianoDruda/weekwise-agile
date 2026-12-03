import { describe, expect, it } from 'vitest';
import { dayLoad, describeDayLoad, describeWeekLoad, previewWeek, weekLoad } from './workload.ts';

const h = (hours: number) => hours * 60;

describe('dayLoad', () => {
  it('shows 8 hours over when 20 hours are planned and 12 are available', () => {
    const load = dayLoad(h(20), h(12));
    expect(load).toEqual({ status: 'over', planned: h(20), available: h(12), overBy: h(8) });
    expect(describeDayLoad(load)).toBe('8 h over: 20 h planned, 12 h available.');
  });

  it('accepts a plan that fits exactly or leaves time', () => {
    expect(dayLoad(h(3), h(3))).toMatchObject({ status: 'within', left: 0 });
    expect(describeDayLoad(dayLoad(h(3), h(3)))).toBe('Fully planned: 3 h of 3 h.');
    expect(describeDayLoad(dayLoad(90, h(3)))).toBe('Fits: 1 h 30 min planned, 1 h 30 min left.');
  });

  it('treats planned work on a day with no study time as overload', () => {
    expect(dayLoad(h(1), 0)).toMatchObject({ status: 'over', overBy: h(1) });
  });

  it('does not guess when the available time is not set', () => {
    const load = dayLoad(h(2), null);
    expect(load.status).toBe('no-availability');
    expect(describeDayLoad(load)).toBe('2 h planned; set your available time to check this day.');
  });

  it('reports days without planned work, whatever the availability', () => {
    expect(dayLoad(0, null).status).toBe('nothing-planned');
    expect(dayLoad(0, h(4)).status).toBe('nothing-planned');
  });
});

describe('weekLoad', () => {
  it('sums the week but decides overload per day', () => {
    expect(
      weekLoad([
        { date: 'mon', planned: 0, available: h(6) },
        { date: 'tue', planned: h(5), available: h(3) },
        { date: 'wed', planned: h(1), available: null },
        { date: 'thu', planned: h(2), available: h(2) },
        { date: 'fri', planned: h(1), available: 0 }
      ])
    ).toEqual({
      planned: h(9),
      available: h(11),
      daysWithAvailability: 4,
      overDays: ['tue', 'fri'],
      overBy: h(3),
      uncheckedDays: ['wed']
    });
  });

  it('recalculates when the plan changes', () => {
    const before = weekLoad([{ date: 'mon', planned: h(4), available: h(3) }]);
    const after = weekLoad([{ date: 'mon', planned: h(3), available: h(3) }]);
    expect([before.overDays, after.overDays]).toEqual([['mon'], []]);
  });
});

describe('US-18 preview a different plan', () => {
  const days = [
    { date: '2026-12-07', planned: 180, available: 120 },
    { date: '2026-12-08', planned: 60, available: null },
    { date: '2026-12-09', planned: 0, available: 60 }
  ];

  it('shows the effect of other hours on each changed day and on the week', () => {
    const preview = previewWeek(days, {
      '2026-12-07': 240,
      '2026-12-08': 60,
      '2026-12-09': 60
    });
    expect(preview.changes.map((c) => c.date)).toEqual(['2026-12-07', '2026-12-08']);
    expect(preview.changes[0]).toMatchObject({
      availableBefore: 120,
      availableAfter: 240,
      before: { status: 'over', overBy: 60 },
      after: { status: 'within', left: 60 }
    });
    expect(preview.changes[1].after).toMatchObject({ status: 'within', left: 0 });
    expect(describeWeekLoad(preview.before)).toBe(
      'Over on 1 day (1 h in total); 1 day with planned work cannot be checked.'
    );
    expect(describeWeekLoad(preview.after)).toBe('No day is over.');
  });

  it('never changes the days it is given', () => {
    const copy = structuredClone(days);
    previewWeek(days, { '2026-12-07': 0 });
    expect(days).toEqual(copy);
  });

  it('keeps "not set" different from zero', () => {
    const preview = previewWeek(days, { '2026-12-07': null, '2026-12-09': 0 });
    expect(preview.changes[0].after).toMatchObject({ status: 'no-availability' });
    expect(preview.changes[1]).toMatchObject({
      availableAfter: 0,
      after: { status: 'nothing-planned' }
    });
    expect(describeWeekLoad(preview.after)).toBe(
      'No day is over; 2 days with planned work cannot be checked.'
    );
  });

  it('reports no change when the hours are the same', () => {
    expect(previewWeek(days, { '2026-12-07': 120 }).changes).toEqual([]);
  });
});
