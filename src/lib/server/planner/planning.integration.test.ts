import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createAssignment, setAssignmentDone } from '#lib/server/work/assignments.ts';
import { addCourse, archiveCourse } from '#lib/server/work/courses.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import {
  getSession,
  listSessions,
  listSessionsOfAssignment,
  plannableTasks,
  planSession,
  removeSession,
  updateSession,
  type SessionChange
} from './planning.ts';
import { addTask, removeTask, setTaskDone } from '#lib/server/work/tasks.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function savedId(change: SessionChange): number {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${JSON.stringify(change)}`);
  return change.session.id;
}

function setup(db: Database) {
  const course = addCourse(db, 'Databases');
  if (course.status !== 'saved') throw new Error('course');
  const assignment = createAssignment(db, {
    title: 'SQL exercise sheet',
    courseId: String(course.course.id),
    dueDate: '2026-12-04',
    effortHours: '',
    notes: ''
  });
  if (assignment.status !== 'saved') throw new Error('assignment');
  const task = (title: string) => {
    const change = addTask(db, assignment.assignment.id, { title });
    if (change.status !== 'saved') throw new Error('task');
    return change.task.id;
  };
  return {
    courseId: course.course.id,
    assignmentId: assignment.assignment.id,
    first: task('Exercises 1–3'),
    second: task('Exercises 4–6')
  };
}

describe('US-09 plan tasks for the week', () => {
  let db: Database;
  let ids: ReturnType<typeof setup>;

  beforeEach(() => {
    db = openDatabase(':memory:');
    ids = setup(db);
  });

  afterEach(() => db.close());

  it('plans a task on a date for a duration, with its assignment details', () => {
    const change = planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '1.5' });
    expect(change).toMatchObject({
      status: 'saved',
      session: {
        taskTitle: 'Exercises 1–3',
        assignmentTitle: 'SQL exercise sheet',
        courseName: 'Databases',
        date: '2026-12-01',
        minutes: 90,
        taskDone: false
      }
    });
  });

  it('lists the sessions of a week by date and lets a task be planned on several days', () => {
    planSession(db, { taskId: String(ids.second), date: '2026-12-02', hours: '1' });
    planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '2' });
    planSession(db, { taskId: String(ids.first), date: '2026-12-03', hours: '1' });
    planSession(db, { taskId: String(ids.first), date: '2026-12-08', hours: '1' });
    expect(listSessions(db, '2026-11-30', '2026-12-06').map((s) => [s.date, s.taskTitle])).toEqual([
      ['2026-12-01', 'Exercises 1–3'],
      ['2026-12-02', 'Exercises 4–6'],
      ['2026-12-03', 'Exercises 1–3']
    ]);
    expect(listSessionsOfAssignment(db, ids.assignmentId)).toHaveLength(4);
  });

  it('validates the input and never lets a day exceed 24 planned hours', () => {
    expect(planSession(db, { taskId: '', date: '', hours: '' })).toMatchObject({
      status: 'invalid'
    });
    savedId(planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '20' }));
    expect(
      planSession(db, { taskId: String(ids.second), date: '2026-12-01', hours: '5' })
    ).toMatchObject({
      status: 'invalid',
      errors: { hours: 'This day already has 20 h planned; at most 4 h more fit into 24 hours.' }
    });
    expect(listSessions(db, '2026-12-01', '2026-12-01')).toHaveLength(1);
  });

  it('offers only open tasks of active courses for planning', () => {
    setTaskDone(db, ids.first, true);
    expect(plannableTasks(db).map((t) => t.title)).toEqual(['Exercises 4–6']);
    expect(
      planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '1' })
    ).toMatchObject({
      errors: { taskId: 'Choose one of your open tasks.' }
    });
    archiveCourse(db, ids.courseId);
    expect(plannableTasks(db)).toEqual([]);
  });

  it('does not offer tasks of an assignment marked as done', () => {
    setAssignmentDone(db, ids.assignmentId, true);
    expect(plannableTasks(db)).toEqual([]);
    setAssignmentDone(db, ids.assignmentId, false);
    expect(plannableTasks(db)).toHaveLength(2);
  });

  it('moves a session to another day and changes its duration', () => {
    const id = savedId(
      planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '2' })
    );
    // Its own hours do not count against the limit when it is changed.
    expect(updateSession(db, id, { date: '2026-12-01', hours: '24' })).toMatchObject({
      status: 'saved'
    });
    expect(updateSession(db, id, { date: '2026-12-04', hours: '0,5' })).toMatchObject({
      status: 'saved',
      session: { date: '2026-12-04', minutes: 30 }
    });
    expect(updateSession(db, id, { date: 'tomorrow', hours: '1' })).toMatchObject({
      status: 'invalid'
    });
    expect(updateSession(db, 9999, { date: '2026-12-04', hours: '1' })).toEqual({
      status: 'not-found'
    });
  });

  it('keeps a session when its task is done, so the plan stays honest', () => {
    const id = savedId(
      planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '2' })
    );
    setTaskDone(db, ids.first, true);
    expect(getSession(db, id)).toMatchObject({ taskDone: true });
    expect(updateSession(db, id, { date: '2026-12-02', hours: '2' })).toMatchObject({
      status: 'saved'
    });
  });

  it('removes a session without touching the task, and removes sessions with their task', () => {
    const a = savedId(
      planSession(db, { taskId: String(ids.first), date: '2026-12-01', hours: '2' })
    );
    savedId(planSession(db, { taskId: String(ids.second), date: '2026-12-01', hours: '1' }));
    expect(removeSession(db, a)).toMatchObject({ status: 'removed' });
    expect(plannableTasks(db)).toHaveLength(2);
    removeTask(db, ids.second);
    expect(listSessions(db, '2026-12-01', '2026-12-01')).toEqual([]);
    expect(removeSession(db, a)).toEqual({ status: 'not-found' });
  });

  it('keeps the plan after a restart', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      let file = openDatabase(filePath);
      const fileIds = setup(file);
      planSession(file, { taskId: String(fileIds.first), date: '2026-12-01', hours: '2' });
      file.close();
      file = openDatabase(filePath);
      expect(listSessions(file, '2026-12-01', '2026-12-01').map((s) => s.minutes)).toEqual([120]);
      file.close();
    } finally {
      cleanup();
    }
  });
});
