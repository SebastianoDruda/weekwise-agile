import { describe, expect, it } from 'vitest';
import { dayLoad, describeDayLoad, weekLoad } from './workload.ts';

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
