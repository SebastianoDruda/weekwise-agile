import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MAX_TASKS_PER_ASSIGNMENT } from '#lib/domain/work/tasks.ts';
import { createAssignment } from './assignments.ts';
import { addCourse } from './courses.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { loadSampleData, removeSampleData } from './sample-data.ts';
import {
  addTask,
  getTask,
  listOpenTasks,
  listTasks,
  moveTask,
  removeTask,
  setTaskDone,
  taskCountsByAssignment,
  updateTask,
  type TaskChange
} from './tasks.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function savedId(change: TaskChange): number {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${change.status}`);
  return change.task.id;
}

function createTestAssignment(db: Database, title = 'Usability report'): number {
  const course = addCourse(db, `Course for ${title}`);
  if (course.status !== 'saved') throw new Error('course not saved');
  const change = createAssignment(db, {
    title,
    courseId: String(course.course.id),
    dueDate: '2026-12-04',
    effortHours: '',
    notes: ''
  });
  if (change.status !== 'saved') throw new Error('assignment not saved');
  return change.assignment.id;
}

const titles = (db: Database, assignmentId: number) =>
  listTasks(db, assignmentId).map((task) => task.title);

describe('US-06 break down an assignment', () => {
  let db: Database;
  let assignmentId: number;

  beforeEach(() => {
    db = openDatabase(':memory:');
    assignmentId = createTestAssignment(db);
  });

  afterEach(() => db.close());

  it('adds tasks at the end of the list, linked to their assignment', () => {
    savedId(addTask(db, assignmentId, { title: 'Recruit participants' }));
    const change = addTask(db, assignmentId, { title: ' Run  sessions ', effortHours: '3' });
    expect(change).toMatchObject({
      status: 'saved',
      task: { assignmentId, title: 'Run sessions', position: 2, effortMinutes: 180 }
    });
    expect(titles(db, assignmentId)).toEqual(['Recruit participants', 'Run sessions']);
  });

  it('keeps the tasks of different assignments apart', () => {
    const other = createTestAssignment(db, 'Exercise sheet');
    addTask(db, assignmentId, { title: 'A' });
    addTask(db, other, { title: 'B' });
    expect(titles(db, assignmentId)).toEqual(['A']);
    expect(titles(db, other)).toEqual(['B']);
    expect(taskCountsByAssignment(db)).toEqual(
      new Map([
        [assignmentId, { total: 1, done: 0 }],
        [other, { total: 1, done: 0 }]
      ])
    );
  });

  it('rejects invalid input without saving and refuses unknown assignments', () => {
    expect(addTask(db, assignmentId, { title: '' })).toMatchObject({ status: 'invalid' });
    expect(addTask(db, 9999, { title: 'Orphan' })).toEqual({ status: 'not-found' });
    expect(listTasks(db, assignmentId)).toEqual([]);
  });

  it('limits the number of tasks per assignment', () => {
    for (let i = 1; i <= MAX_TASKS_PER_ASSIGNMENT; i += 1)
      addTask(db, assignmentId, { title: `T${i}` });
    expect(addTask(db, assignmentId, { title: 'One too many' })).toMatchObject({ status: 'limit' });
  });

  it('changes a task without moving it', () => {
    addTask(db, assignmentId, { title: 'First' });
    const id = savedId(addTask(db, assignmentId, { title: 'Second', effortHours: '1' }));
    expect(updateTask(db, id, { title: 'Second, renamed', effortHours: '' })).toMatchObject({
      status: 'saved',
      task: { title: 'Second, renamed', position: 2, effortMinutes: null }
    });
    expect(updateTask(db, id, { title: ' ' })).toMatchObject({ status: 'invalid' });
    expect(updateTask(db, 9999, { title: 'x' })).toEqual({ status: 'not-found' });
  });

  it('reorders tasks one place at a time and ignores moves past the ends', () => {
    const a = savedId(addTask(db, assignmentId, { title: 'A' }));
    savedId(addTask(db, assignmentId, { title: 'B' }));
    const c = savedId(addTask(db, assignmentId, { title: 'C' }));

    expect(moveTask(db, c, 'up')).toMatchObject({
      status: 'moved',
      task: { position: 2 },
      total: 3
    });
    expect(titles(db, assignmentId)).toEqual(['A', 'C', 'B']);
    expect(moveTask(db, a, 'down')).toMatchObject({ status: 'moved' });
    expect(titles(db, assignmentId)).toEqual(['C', 'A', 'B']);
    expect(moveTask(db, c, 'up')).toMatchObject({ status: 'unchanged', task: { position: 1 } });
    expect(moveTask(db, 9999, 'up')).toEqual({ status: 'not-found' });
  });

  it('keeps a consistent order after a task in the middle is removed', () => {
    const a = savedId(addTask(db, assignmentId, { title: 'A' }));
    const b = savedId(addTask(db, assignmentId, { title: 'B' }));
    savedId(addTask(db, assignmentId, { title: 'C' }));
    expect(removeTask(db, b)).toMatchObject({ status: 'removed', task: { title: 'B' } });
    expect(listTasks(db, assignmentId).map((t) => [t.title, t.position])).toEqual([
      ['A', 1],
      ['C', 2]
    ]);
    expect(moveTask(db, a, 'down')).toMatchObject({ status: 'moved' });
    expect(titles(db, assignmentId)).toEqual(['C', 'A']);
    expect(removeTask(db, b)).toEqual({ status: 'not-found' });
    expect(getTask(db, b)).toBeUndefined();
  });

  it('enforces the link to an existing assignment in the database', () => {
    expect(() =>
      db.prepare("INSERT INTO tasks (assignment_id, title, position) VALUES (9999, 'x', 1)").run()
    ).toThrow(/FOREIGN KEY/);
  });

  it('removes the tasks of sample assignments together with the sample data', () => {
    db.close();
    db = openDatabase(':memory:');
    loadSampleData(db, '2026-11-23');
    expect(db.prepare('SELECT COUNT(*) AS n FROM tasks WHERE is_sample = 1').get()).toMatchObject({
      n: expect.any(Number)
    });
    removeSampleData(db);
    expect(db.prepare('SELECT COUNT(*) AS n FROM tasks').get()).toEqual({ n: 0 });
  });
});

describe('tasks survive a restart', () => {
  it('keeps titles, effort and order in the database file', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      let db = openDatabase(filePath);
      const assignmentId = createTestAssignment(db);
      addTask(db, assignmentId, { title: 'A' });
      const b = savedId(addTask(db, assignmentId, { title: 'B', effortHours: '0.5' }));
      moveTask(db, b, 'up');
      db.close();

      db = openDatabase(filePath);
      expect(listTasks(db, assignmentId).map((t) => [t.title, t.effortMinutes])).toEqual([
        ['B', 30],
        ['A', null]
      ]);
      db.close();
    } finally {
      cleanup();
    }
  });
});

describe('US-07 see task progress', () => {
  it('completes and reopens tasks, and the status survives a restart', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      let db = openDatabase(filePath);
      const assignmentId = createTestAssignment(db);
      const a = savedId(addTask(db, assignmentId, { title: 'A' }));
      const b = savedId(addTask(db, assignmentId, { title: 'B' }));
      savedId(addTask(db, assignmentId, { title: 'C' }));

      const first = setTaskDone(db, a, true);
      expect(first).toMatchObject({ status: 'saved', task: { completedAt: expect.any(String) } });
      setTaskDone(db, b, true);
      setTaskDone(db, b, false);
      expect(taskCountsByAssignment(db).get(assignmentId)).toEqual({ total: 3, done: 1 });
      db.close();

      db = openDatabase(filePath);
      expect(listTasks(db, assignmentId).map((t) => [t.title, t.completedAt !== null])).toEqual([
        ['A', true],
        ['B', false],
        ['C', false]
      ]);
      // Marking an already done task again keeps its original completion time.
      const completedAt = getTask(db, a)!.completedAt;
      expect(setTaskDone(db, a, true)).toMatchObject({ task: { completedAt } });
      expect(setTaskDone(db, 9999, true)).toEqual({ status: 'not-found' });
      db.close();
    } finally {
      cleanup();
    }
  });
});

describe('US-11 open tasks for the priority list', () => {
  it('lists only unfinished tasks of active courses, with their place in the assignment', () => {
    const db = openDatabase(':memory:');
    const assignmentId = createTestAssignment(db);
    const a = savedId(addTask(db, assignmentId, { title: 'A' }));
    savedId(addTask(db, assignmentId, { title: 'B' }));
    const c = savedId(addTask(db, assignmentId, { title: 'C' }));
    moveTask(db, c, 'up');
    setTaskDone(db, a, true);
    expect(
      listOpenTasks(db)
        .map((t) => [t.title, t.position, t.dueDate])
        .sort()
    ).toEqual([
      ['B', 3, '2026-12-04'],
      ['C', 2, '2026-12-04']
    ]);
    db.close();
  });
});
