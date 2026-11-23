import { describe, expect, it } from 'vitest';
import { rankTasks, type OpenTask } from './priorities.ts';

const today = '2026-11-25';
let nextId = 1;
const task = (overrides: Partial<OpenTask>): OpenTask => ({
  taskId: nextId++,
  title: 'Task',
  position: 1,
  assignmentId: 1,
  assignmentTitle: 'Assignment',
  dueDate: '2026-11-30',
  ...overrides
});

describe('rankTasks', () => {
  it('puts overdue work first, then the earliest due date, then the task order', () => {
    const ranked = rankTasks(
      [
        task({ title: 'Later 2', assignmentId: 3, dueDate: '2026-12-10', position: 2 }),
        task({ title: 'Soon', assignmentId: 2, dueDate: '2026-11-26' }),
        task({ title: 'Later 1', assignmentId: 3, dueDate: '2026-12-10', position: 1 }),
        task({ title: 'Overdue', assignmentId: 4, dueDate: '2026-11-23' })
      ],
      today
    );
    expect(ranked.map((t) => [t.rank, t.title, t.overdue])).toEqual([
      [1, 'Overdue', true],
      [2, 'Soon', false],
      [3, 'Later 1', false],
      [4, 'Later 2', false]
    ]);
  });

  it('explains each position in words', () => {
    const [first, second] = rankTasks(
      [
        task({ assignmentId: 1, dueDate: '2026-11-23', position: 1 }),
        task({ assignmentId: 2, dueDate: '2026-11-25', position: 3 })
      ],
      today
    );
    expect(first.reason).toBe('Assignment 2 days overdue · task 1 of the assignment');
    expect(second.reason).toBe('Assignment due today · task 3 of the assignment');
  });

  it('breaks ties between assignments due the same day consistently', () => {
    const input = [
      task({ title: 'b', assignmentId: 9, assignmentTitle: 'beta' }),
      task({ title: 'a', assignmentId: 5, assignmentTitle: 'Alpha' }),
      task({ title: 'a2', assignmentId: 7, assignmentTitle: 'alpha' })
    ];
    const order = rankTasks(input, today).map((t) => t.title);
    expect(order).toEqual(['a', 'a2', 'b']);
    expect(rankTasks([...input].reverse(), today).map((t) => t.title)).toEqual(order);
  });

  it('does not change the tasks it ranks', () => {
    const input = [task({ title: 'x' })];
    const copy = structuredClone(input);
    rankTasks(input, today);
    expect(input).toEqual(copy);
  });
});
