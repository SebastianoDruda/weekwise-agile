import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  assignmentVersion,
  countAssignmentsByCourse,
  createAssignment,
  getAssignment,
  listAssignments,
  removeAssignment,
  setAssignmentDone,
  updateAssignment,
  type AssignmentChange
} from './assignments.ts';
import { addCourse, archiveCourse, type CourseChange } from './courses.ts';
import { addTask, listOpenTasks, listTasks, type TaskChange } from './tasks.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function id(change: AssignmentChange | CourseChange | TaskChange): number {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${change.status}`);
  if ('assignment' in change) return change.assignment.id;
  if ('course' in change) return change.course.id;
  return change.task.id;
}

describe('US-04 track assignments', () => {
  let db: Database;
  let courseId: number;

  const form = (overrides: Record<string, string> = {}) => ({
    title: 'Usability report',
    courseId: String(courseId),
    dueDate: '2026-11-30',
    effortHours: '',
    notes: '',
    ...overrides
  });

  beforeEach(() => {
    db = openDatabase(':memory:');
    courseId = id(addCourse(db, 'Human-Computer Interaction'));
  });

  afterEach(() => db.close());

  it('creates an assignment with title, course and due date, effort unknown', () => {
    const change = createAssignment(db, form());
    expect(change).toMatchObject({
      status: 'saved',
      assignment: {
        title: 'Usability report',
        courseId,
        courseName: 'Human-Computer Interaction',
        courseArchived: false,
        dueDate: '2026-11-30',
        effortMinutes: null,
        isSample: false
      }
    });
  });

  it('stores effort in minutes', () => {
    const change = createAssignment(db, form({ effortHours: '2,5' }));
    expect(change.status === 'saved' && change.assignment.effortMinutes).toBe(150);
  });

  it('does not save invalid input and returns all errors with the typed values', () => {
    const change = createAssignment(db, form({ title: '', dueDate: '2026-02-30' }));
    expect(change).toMatchObject({
      status: 'invalid',
      values: { title: '', dueDate: '2026-02-30' },
      errors: { title: 'Enter a title.', dueDate: expect.stringContaining('real date') }
    });
    expect(listAssignments(db)).toEqual([]);
  });

  it('does not add new assignments to an archived course', () => {
    archiveCourse(db, courseId);
    const change = createAssignment(db, form());
    expect(change.status === 'invalid' && change.errors.courseId).toBe(
      'Choose one of your active courses.'
    );
  });

  it('edits every field of an assignment', () => {
    const other = id(addCourse(db, 'Databases'));
    const assignmentId = id(createAssignment(db, form()));
    const change = updateAssignment(db, assignmentId, {
      title: 'Final report',
      courseId: String(other),
      dueDate: '2026-12-04',
      effortHours: '6',
      notes: 'Ask the tutor about the template.'
    });
    expect(change).toMatchObject({
      status: 'saved',
      assignment: {
        id: assignmentId,
        title: 'Final report',
        courseId: other,
        courseName: 'Databases',
        dueDate: '2026-12-04',
        effortMinutes: 360,
        notes: 'Ask the tutor about the template.'
      }
    });
  });

  it('can clear a known effort back to unknown', () => {
    const assignmentId = id(createAssignment(db, form({ effortHours: '3' })));
    updateAssignment(db, assignmentId, form({ effortHours: '' }));
    expect(getAssignment(db, assignmentId)?.effortMinutes).toBeNull();
  });

  it('keeps an invalid edit from changing the saved assignment', () => {
    const assignmentId = id(createAssignment(db, form()));
    expect(updateAssignment(db, assignmentId, form({ title: ' ' })).status).toBe('invalid');
    expect(getAssignment(db, assignmentId)?.title).toBe('Usability report');
  });

  it('lets an assignment of an archived course be edited without moving it', () => {
    const assignmentId = id(createAssignment(db, form()));
    archiveCourse(db, courseId);
    const change = updateAssignment(db, assignmentId, form({ title: 'Renamed' }));
    expect(change).toMatchObject({
      status: 'saved',
      assignment: { title: 'Renamed', courseArchived: true }
    });
  });

  it('keeps assignments when their course is archived (US-03)', () => {
    id(createAssignment(db, form()));
    archiveCourse(db, courseId);
    expect(listAssignments(db)).toHaveLength(1);
    expect(listAssignments(db)[0].courseArchived).toBe(true);
  });

  it('reports an unknown assignment id', () => {
    expect(updateAssignment(db, 999, form())).toEqual({ status: 'not-found' });
    expect(getAssignment(db, 999)).toBeUndefined();
  });

  it('lists by due date with stable ties and counts per course', () => {
    createAssignment(db, form({ title: 'b second', dueDate: '2026-12-01' }));
    createAssignment(db, form({ title: 'A first', dueDate: '2026-12-01' }));
    createAssignment(db, form({ title: 'Earliest', dueDate: '2026-11-20' }));
    expect(listAssignments(db).map((a) => a.title)).toEqual(['Earliest', 'A first', 'b second']);
    expect(countAssignmentsByCourse(db).get(courseId)).toBe(3);
  });

  describe('#41 concurrent edits of the same assignment', () => {
    /** Two tabs open the edit form of the same assignment, so both start from one version. */
    function openedTwice() {
      const assignmentId = id(createAssignment(db, form()));
      // Saves within one millisecond share a timestamp; start from a clearly older version.
      db.exec(`UPDATE assignments SET updated_at = '2026-01-01T00:00:00.000Z'`);
      return { assignmentId, opened: assignmentVersion(db, assignmentId)! };
    }

    it('saves normally when nobody else saved in between', () => {
      const { assignmentId, opened } = openedTwice();
      const change = updateAssignment(db, assignmentId, form({ title: 'Mine' }), opened);
      expect(change.status).toBe('saved');
      expect(assignmentVersion(db, assignmentId)).not.toBe(opened);
    });

    it('does not overwrite a save made meanwhile and reports what differs', () => {
      const { assignmentId, opened } = openedTwice();
      expect(updateAssignment(db, assignmentId, form({ title: 'Tab B' }), opened).status).toBe(
        'saved'
      );

      const change = updateAssignment(
        db,
        assignmentId,
        form({ title: 'Tab A', effortHours: '2' }),
        opened
      );
      expect(change).toMatchObject({
        status: 'conflict',
        values: { title: 'Tab A', effortHours: '2' },
        saved: { title: 'Tab B', effortMinutes: null },
        yours: { title: 'Tab A', effortMinutes: 120 },
        version: assignmentVersion(db, assignmentId)
      });
      expect(getAssignment(db, assignmentId)?.title).toBe('Tab B');
    });

    it('overwrites only after the student confirms with the version now saved', () => {
      const { assignmentId, opened } = openedTwice();
      updateAssignment(db, assignmentId, form({ title: 'Tab B' }), opened);
      const conflict = updateAssignment(db, assignmentId, form({ title: 'Tab A' }), opened);
      if (conflict.status !== 'conflict') throw new Error('Expected a conflict');

      const confirmed = updateAssignment(
        db,
        assignmentId,
        form({ title: 'Tab A' }),
        conflict.version
      );
      expect(confirmed.status).toBe('saved');
      expect(getAssignment(db, assignmentId)?.title).toBe('Tab A');
    });

    it('still reports invalid input first, and keeps the old behaviour without a version', () => {
      const { assignmentId, opened } = openedTwice();
      updateAssignment(db, assignmentId, form({ title: 'Tab B' }), opened);
      expect(updateAssignment(db, assignmentId, form({ title: ' ' }), opened).status).toBe(
        'invalid'
      );
      expect(updateAssignment(db, assignmentId, form({ title: 'Last' })).status).toBe('saved');
    });
  });
});

describe('US-04 assignments after restart', () => {
  it('keeps assignments and their details', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const first = openDatabase(filePath);
      const courseId = id(addCourse(first, 'Agile'));
      createAssignment(first, {
        title: 'Sprint report',
        courseId: String(courseId),
        dueDate: '2026-11-25',
        effortHours: '1.5',
        notes: 'Include the burndown chart.'
      });
      first.close();

      const second = openDatabase(filePath);
      expect(listAssignments(second)).toMatchObject([
        { title: 'Sprint report', effortMinutes: 90, notes: 'Include the burndown chart.' }
      ]);
      second.close();
    } finally {
      cleanup();
    }
  });
});

describe('deleting an assignment', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('removes the assignment with its tasks and keeps the course', () => {
    const courseId = id(addCourse(db, 'HCI'));
    const assignmentId = id(
      createAssignment(db, {
        title: 'Report',
        courseId: String(courseId),
        dueDate: '2026-12-20',
        effortHours: '',
        notes: ''
      })
    );
    addTask(db, assignmentId, { title: 'Outline' });

    expect(removeAssignment(db, assignmentId)).toMatchObject({ status: 'removed' });
    expect(getAssignment(db, assignmentId)).toBeUndefined();
    expect(listTasks(db, assignmentId)).toEqual([]);
    expect(countAssignmentsByCourse(db).has(courseId)).toBe(false);
    expect(removeAssignment(db, assignmentId)).toEqual({ status: 'not-found' });
  });

  it('cascade-deletes planned sessions and keeps linked invitations without the link', () => {
    const courseId = id(addCourse(db, 'HCI'));
    const assignmentId = id(
      createAssignment(db, {
        title: 'Report',
        courseId: String(courseId),
        dueDate: '2026-12-20',
        effortHours: '',
        notes: ''
      })
    );
    const taskId = id(addTask(db, assignmentId, { title: 'Outline' }));
    db.prepare(
      `INSERT INTO planned_sessions (task_id, date, minutes) VALUES (?, '2026-12-18', 60)`
    ).run(taskId);
    const { lastInsertRowid: invitationId } = db
      .prepare(`INSERT INTO invitations (assignment_id, topic) VALUES (?, 'Study Report')`)
      .run(assignmentId);

    expect(removeAssignment(db, assignmentId)).toMatchObject({ status: 'removed' });
    expect(
      db.prepare('SELECT COUNT(*) AS n FROM planned_sessions WHERE task_id = ?').get(taskId)
    ).toEqual({ n: 0 });
    expect(
      db.prepare('SELECT assignment_id, topic FROM invitations WHERE id = ?').get(invitationId)
    ).toEqual({ assignment_id: null, topic: 'Study Report' });
  });
});

describe('marking an assignment as done', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('keeps the first completion time, hides its open tasks and can be reopened', () => {
    const courseId = id(addCourse(db, 'HCI'));
    const assignmentId = id(
      createAssignment(db, {
        title: 'Report',
        courseId: String(courseId),
        dueDate: '2026-12-20',
        effortHours: '',
        notes: ''
      })
    );
    addTask(db, assignmentId, { title: 'Outline' });
    expect(listOpenTasks(db)).toHaveLength(1);

    const done = setAssignmentDone(db, assignmentId, true);
    expect(done.status === 'saved' && done.assignment.completedAt).toBeTruthy();
    const first = getAssignment(db, assignmentId)!.completedAt;
    setAssignmentDone(db, assignmentId, true);
    expect(getAssignment(db, assignmentId)!.completedAt).toBe(first);
    expect(listOpenTasks(db)).toEqual([]);

    setAssignmentDone(db, assignmentId, false);
    expect(getAssignment(db, assignmentId)!.completedAt).toBeNull();
    expect(listOpenTasks(db)).toHaveLength(1);
    expect(setAssignmentDone(db, 999, true)).toEqual({ status: 'not-found' });
  });
});
