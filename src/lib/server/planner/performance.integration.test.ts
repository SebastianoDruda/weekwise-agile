import { describe, expect, it } from 'vitest';
import { openDatabase, transaction } from '#lib/server/shared/database.ts';
import { listAssignments } from '#lib/server/work/assignments.ts';
import { listOpenTasks, taskCountsByAssignment } from '#lib/server/work/tasks.ts';
import { listSessions, plannableTasks } from './planning.ts';
import { suggestionTasks } from './suggestion.ts';

/**
 * R-8 / NFR-3: a heavy but realistic amount of data (100 courses, 1,000 assignments, 5,000
 * tasks, a week of sessions) must not make Overview, My Work or the Planner slow. The limit
 * is generous so slower CI machines do not fail by chance; a missing index would exceed it.
 */
describe('performance with a large amount of data', () => {
  it('loads what Overview, My Work and the Planner need in well under a second', () => {
    const db = openDatabase(':memory:');
    transaction(db, () => {
      const course = db.prepare('INSERT INTO courses (name) VALUES (?)');
      const assignment = db.prepare(
        'INSERT INTO assignments (course_id, title, due_date) VALUES (?, ?, ?)'
      );
      const task = db.prepare(
        'INSERT INTO tasks (assignment_id, title, position) VALUES (?, ?, ?)'
      );
      const session = db.prepare(
        'INSERT INTO planned_sessions (task_id, date, minutes) VALUES (?, ?, 60)'
      );
      for (let c = 1; c <= 100; c++) course.run(`Course ${c}`);
      for (let a = 1; a <= 1000; a++) {
        const day = String((a % 28) + 1).padStart(2, '0');
        assignment.run((a % 100) + 1, `Assignment ${a}`, `2027-02-${day}`);
        for (let t = 1; t <= 5; t++) task.run(a, `Task ${t}`, t);
      }
      for (let s = 1; s <= 50; s++) session.run(s * 7, `2027-02-0${(s % 7) + 1}`);
    });

    const started = performance.now();
    expect(listAssignments(db)).toHaveLength(1000);
    expect(taskCountsByAssignment(db).size).toBe(1000);
    expect(listOpenTasks(db)).toHaveLength(5000);
    expect(plannableTasks(db)).toHaveLength(5000);
    expect(suggestionTasks(db, '2027-02-01').length).toBeGreaterThan(0);
    expect(listSessions(db, '2027-02-01', '2027-02-07')).toHaveLength(50);
    expect(performance.now() - started).toBeLessThan(1000);
    db.close();
  });
});
