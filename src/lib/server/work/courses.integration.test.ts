import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  addCourse,
  archiveCourse,
  getCourse,
  listCourses,
  removeCourse,
  renameCourse,
  restoreCourse,
  type CourseChange
} from './courses.ts';
import { createAssignment } from './assignments.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function savedId(change: CourseChange): number {
  if (change.status !== 'saved') throw new Error(`Expected a saved course, got ${change.status}`);
  return change.course.id;
}

describe('US-03 organize courses', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('adds a course with a tidied name', () => {
    const change = addCourse(db, '  Agile   Practices ');
    expect(change).toMatchObject({
      status: 'saved',
      course: { name: 'Agile Practices', archivedAt: null, isSample: false }
    });
  });

  it('does not save a blank name and explains why', () => {
    expect(addCourse(db, '   ')).toEqual({
      status: 'invalid',
      name: '',
      message: 'Enter a course name.'
    });
    expect(listCourses(db)).toEqual([]);
  });

  it('does not save a second active course with the same name', () => {
    addCourse(db, 'Databases');
    expect(addCourse(db, 'DATABASES').status).toBe('invalid');
    expect(listCourses(db)).toHaveLength(1);
  });

  it('renames a course', () => {
    const id = savedId(addCourse(db, 'Agile'));
    expect(renameCourse(db, id, 'Agile Practices and Processes')).toMatchObject({
      status: 'saved',
      course: { id, name: 'Agile Practices and Processes' }
    });
  });

  it('allows changing only the capitalization of a name', () => {
    const id = savedId(addCourse(db, 'databases'));
    expect(renameCourse(db, id, 'Databases').status).toBe('saved');
  });

  it('keeps the old name when a rename is invalid', () => {
    const id = savedId(addCourse(db, 'Agile'));
    addCourse(db, 'Databases');
    expect(renameCourse(db, id, 'databases').status).toBe('invalid');
    expect(renameCourse(db, id, '').status).toBe('invalid');
    expect(getCourse(db, id)?.name).toBe('Agile');
  });

  it('archives a course without deleting it, and can restore it', () => {
    const id = savedId(addCourse(db, 'Algorithms'));

    const archived = archiveCourse(db, id);
    expect(archived).toMatchObject({ status: 'saved', course: { id, name: 'Algorithms' } });
    expect(archived.status === 'saved' && archived.course.archivedAt).toMatch(
      /^\d{4}-\d{2}-\d{2}T/
    );
    expect(listCourses(db)).toHaveLength(1);

    expect(restoreCourse(db, id)).toMatchObject({ status: 'saved', course: { archivedAt: null } });
  });

  it('keeps the original archive time when archiving twice', () => {
    const id = savedId(addCourse(db, 'Algorithms'));
    const first = archiveCourse(db, id);
    const second = archiveCourse(db, id);
    expect(second.status === 'saved' && second.course.archivedAt).toBe(
      first.status === 'saved' && first.course.archivedAt
    );
  });

  it('lets an archived name be reused, but not restored while the name is taken', () => {
    const oldId = savedId(addCourse(db, 'Statistics'));
    archiveCourse(db, oldId);
    expect(addCourse(db, 'Statistics').status).toBe('saved');

    const restore = restoreCourse(db, oldId);
    expect(restore.status).toBe('invalid');
    expect(restore.status === 'invalid' && restore.message).toContain('Rename one of them');
    expect(getCourse(db, oldId)?.archivedAt).not.toBeNull();
  });

  it('reports unknown course ids instead of failing', () => {
    expect(renameCourse(db, 999, 'X')).toEqual({ status: 'not-found' });
    expect(archiveCourse(db, 999)).toEqual({ status: 'not-found' });
    expect(restoreCourse(db, 999)).toEqual({ status: 'not-found' });
  });
});

describe('US-03 courses after restart', () => {
  it('keeps added, renamed and archived courses', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const first = openDatabase(filePath);
      const id = savedId(addCourse(first, 'HCI'));
      renameCourse(first, id, 'Human-Computer Interaction');
      archiveCourse(first, savedId(addCourse(first, 'Old course')));
      first.close();

      const second = openDatabase(filePath);
      expect(listCourses(second).map((c) => [c.name, c.archivedAt !== null])).toEqual([
        ['Human-Computer Interaction', false],
        ['Old course', true]
      ]);
      second.close();
    } finally {
      cleanup();
    }
  });
});

describe('deleting a course', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('deletes only archived courses without assignments', () => {
    const empty = savedId(addCourse(db, 'Typo course'));
    const used = savedId(addCourse(db, 'HCI'));
    createAssignment(db, {
      title: 'Report',
      courseId: String(used),
      dueDate: '2026-12-20',
      effortHours: '',
      notes: ''
    });

    expect(removeCourse(db, empty)).toEqual({ status: 'active' });
    archiveCourse(db, empty);
    archiveCourse(db, used);
    expect(removeCourse(db, used)).toEqual({ status: 'has-assignments' });
    expect(getCourse(db, used)).toBeDefined();

    expect(removeCourse(db, empty)).toMatchObject({ status: 'removed' });
    expect(getCourse(db, empty)).toBeUndefined();
    expect(removeCourse(db, empty)).toEqual({ status: 'not-found' });
  });
});
