import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  countAssignmentsByCourse,
  createAssignment,
  getAssignment,
  listAssignments,
  updateAssignment,
  type AssignmentChange
} from './assignments.ts';
import { addCourse, archiveCourse, type CourseChange } from './courses.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function id(change: AssignmentChange | CourseChange): number {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${change.status}`);
  return 'assignment' in change ? change.assignment.id : change.course.id;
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
