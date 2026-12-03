import { describe, expect, it } from 'vitest';
import {
  assignmentNeeds,
  explainNeed,
  rankNeeds,
  suggestNext,
  SUGGESTION_RULES,
  type SuggestionTask
} from './suggestion.ts';

const today = '2026-12-02';
let nextId = 1;

function task(
  assignmentId: number,
  dueDate: string,
  effortMinutes: number | null,
  extra: Partial<SuggestionTask> = {}
): SuggestionTask {
  const id = nextId++;
  return {
    taskId: id,
    title: `Task ${id}`,
    position: 1,
    effortMinutes,
    plannedMinutes: 0,
    assignmentId,
    assignmentTitle: `Assignment ${assignmentId}`,
    dueDate,
    ...extra
  };
}

const order = (tasks: SuggestionTask[]) =>
  rankNeeds(assignmentNeeds(tasks, today)).map((need) => need.assignmentId);

describe('US-17 explained suggestion: ranking', () => {
  it('suggests nothing when no task is open', () => {
    expect(suggestNext([], today)).toBeNull();
  });

  it('puts overdue work first, then very close deadlines, then the heaviest daily workload', () => {
    const tasks = [
      task(1, '2026-12-20', 600), // 600 / 19 days ≈ 32 min per day
      task(2, '2026-12-06', 300), // 300 / 5 days = 60 min per day
      task(3, '2026-12-03', 30), // due tomorrow: close deadline
      task(4, '2026-11-30', 60) // overdue
    ];
    expect(order(tasks)).toEqual([4, 3, 2, 1]);
  });

  it('prefers a far deadline with much more work over a near one with little work', () => {
    const tasks = [task(1, '2026-12-08', 60), task(2, '2026-12-12', 1200)];
    expect(order(tasks)).toEqual([2, 1]);
    // US-11 would put assignment 1 first (earlier due date); the suggestion weighs the work.
  });

  it('never treats a missing estimate as zero: unestimated assignments are ranked separately', () => {
    const tasks = [task(1, '2026-12-05', null), task(2, '2026-12-30', 30)];
    const needs = rankNeeds(assignmentNeeds(tasks, today));
    expect(needs.map((n) => [n.assignmentId, n.rule])).toEqual([
      [2, 'workload'],
      [1, 'unestimated']
    ]);
    expect(needs[1].minutesPerDay).toBeNull();
    expect(explainNeed(needs[1], today)).toContain(
      'The remaining work is unknown: the open task has no estimate.'
    );
    const two = assignmentNeeds([task(9, '2026-12-09', null), task(9, '2026-12-09', null)], today);
    expect(explainNeed(two[0], today)).toContain(
      'The remaining work is unknown: none of the 2 open tasks has an estimate.'
    );
  });

  it('counts only the estimated part and says that some tasks are not estimated', () => {
    const tasks = [
      task(1, '2026-12-11', 120, { position: 1 }),
      task(1, '2026-12-11', null, { position: 2 }),
      task(1, '2026-12-11', null, { position: 3 })
    ];
    const [need] = assignmentNeeds(tasks, today);
    expect(need).toMatchObject({ estimatedMinutes: 120, unestimatedTasks: 2, openTasks: 3 });
    expect(explainNeed(need, today)).toContain(
      'At least 2 h of work is left in 3 open tasks; 2 tasks are not estimated, so the real amount may be more.'
    );
  });

  it('suggests the first open task in the student’s order and is deterministic on ties', () => {
    const tasks = [
      task(7, '2026-12-10', 60, { position: 2, title: 'Second' }),
      task(7, '2026-12-10', 60, { position: 1, title: 'First' }),
      task(5, '2026-12-10', 120, { assignmentTitle: 'Same load B' }),
      task(6, '2026-12-10', 120, { assignmentTitle: 'Same load A' })
    ];
    // All three need 120 min over the same days: the tie is broken by assignment title.
    const ranked = rankNeeds(assignmentNeeds(tasks, today)).map((n) => n.assignmentTitle);
    expect(ranked).toEqual(['Assignment 7', 'Same load A', 'Same load B']);
    expect(suggestNext(tasks, today)?.need.nextTask.title).toBe('First');
    expect(suggestNext([...tasks].reverse(), today)?.need.nextTask.title).toBe('First');
  });
});

describe('US-17 explained suggestion: reasons', () => {
  it('explains the deadline, the work, the daily amount and the plan', () => {
    const suggestion = suggestNext(
      [
        task(1, '2026-12-06', 180, { plannedMinutes: 60, assignmentTitle: 'Sprint report' }),
        task(1, '2026-12-06', 120, { position: 2, assignmentTitle: 'Sprint report' })
      ],
      today
    );
    expect(suggestion?.decidedBy).toBe(
      'It needs the most estimated work per day until its deadline.'
    );
    expect(suggestion?.reasons).toEqual([
      '“Sprint report” is due in 4 days.',
      'About 5 h of estimated work is left in 2 open tasks.',
      'That is about 1 h per day over the 5 days left, today included.',
      '1 h of it is planned in the Planner before the deadline.'
    ]);
  });

  it('says when nothing is planned yet, and keeps overdue reasons short', () => {
    expect(suggestNext([task(1, '2026-12-10', 90)], today)?.reasons).toContain(
      'None of it is planned in the Planner yet.'
    );
    const overdue = suggestNext([task(2, '2026-11-29', 60)], today)!;
    expect(overdue.decidedBy).toBe('Its deadline has already passed.');
    expect(overdue.reasons).toEqual([
      '“Assignment 2” is 3 days overdue.',
      'About 1 h of estimated work is left in 1 open task.'
    ]);
  });

  it('states every rule in words', () => {
    expect(SUGGESTION_RULES).toHaveLength(5);
    expect(SUGGESTION_RULES.join(' ')).toContain('unknown, not zero');
  });
});
