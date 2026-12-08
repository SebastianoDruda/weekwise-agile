import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { suggestNext } from '#lib/domain/planner/suggestion.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { assignmentsWithoutOpenTasks, suggestionTasks } from './suggestion.ts';

const today = '2026-12-02';

describe('US-17 suggestion data', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
    db.exec(`
      INSERT INTO courses (id, name) VALUES (1, 'Agile'), (2, 'Archived');
      UPDATE courses SET archived_at = '2026-11-01T00:00:00.000Z' WHERE id = 2;
      INSERT INTO assignments (id, course_id, title, due_date) VALUES
        (10, 1, 'Sprint report', '2026-12-06'),
        (11, 1, 'Essay', '2026-12-20'),
        (12, 2, 'Old work', '2026-12-03');
      INSERT INTO tasks (id, assignment_id, title, position, effort_minutes, completed_at) VALUES
        (100, 10, 'Draft', 1, 180, NULL),
        (101, 10, 'Review', 2, NULL, NULL),
        (102, 10, 'Collect notes', 1, 60, '2026-12-01T10:00:00.000Z'),
        (103, 11, 'Outline', 1, 600, NULL),
        (104, 12, 'Hidden', 1, 60, NULL);
      INSERT INTO planned_sessions (task_id, date, minutes) VALUES
        (100, '2026-12-01', 60),
        (100, '2026-12-03', 90),
        (100, '2026-12-07', 30);
    `);
  });

  afterEach(() => db.close());

  it('reads open tasks of active courses with estimates and the time planned before the deadline', () => {
    const tasks = suggestionTasks(db, today).sort((a, b) => a.taskId - b.taskId);
    expect(tasks.map((t) => t.taskId)).toEqual([100, 101, 103]);
    // Only the session from today up to the due date counts (not yesterday's, not after).
    expect(tasks[0]).toMatchObject({ effortMinutes: 180, plannedMinutes: 90 });
    expect(tasks[1]).toMatchObject({ effortMinutes: null, plannedMinutes: 0 });
    // Positions are those shown on the assignment page, where the completed task is still listed.
    expect(tasks.map((t) => t.position)).toEqual([1, 3, 1]);
  });

  it('suggests a task and changes nothing in the database', () => {
    const before = db.prepare('SELECT * FROM tasks ORDER BY id').all();
    const suggestion = suggestNext(suggestionTasks(db, today), today);
    expect(suggestion?.need.assignmentTitle).toBe('Sprint report');
    expect(suggestion?.reasons).toContain(
      'At least 3 h of work is left in 2 open tasks; 1 task is not estimated, so the real amount may be more.'
    );
    expect(db.prepare('SELECT * FROM tasks ORDER BY id').all()).toEqual(before);
  });

  it('finds unfinished assignments of active courses that have no open task', () => {
    db.exec(`
      INSERT INTO assignments (id, course_id, title, due_date, completed_at) VALUES
        (13, 1, 'Quiz', '2026-12-02', NULL),
        (14, 1, 'Notes', '2026-11-30', NULL),
        (15, 1, 'Handed in', '2026-11-29', '2026-11-29T10:00:00.000Z'),
        (16, 2, 'Archived quiz', '2026-12-02', NULL);
      INSERT INTO tasks (id, assignment_id, title, position, effort_minutes, completed_at) VALUES
        (105, 14, 'Write', 1, 30, '2026-12-01T10:00:00.000Z');
    `);
    const found = assignmentsWithoutOpenTasks(db).sort((a, b) => a.assignmentId - b.assignmentId);
    expect(found).toEqual([
      { assignmentId: 13, assignmentTitle: 'Quiz', dueDate: '2026-12-02', totalTasks: 0 },
      { assignmentId: 14, assignmentTitle: 'Notes', dueDate: '2026-11-30', totalTasks: 1 }
    ]);
  });
});
