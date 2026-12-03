import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { listAssignments } from './assignments.ts';
import { listCourses } from './courses.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import {
  dataSummary,
  hasSampleData,
  loadSampleData,
  removeSampleData,
  sampleCourseNames,
  sampleOpportunities
} from './sample-data.ts';
import { addDays } from '#lib/domain/shared/dates.ts';

const TODAY = '2026-11-18';

describe('US-02 sample data', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('is never added automatically when storage is prepared', () => {
    expect(dataSummary(db)).toEqual({
      courses: 0,
      sampleCourses: 0,
      assignments: 0,
      removableAssignments: 0,
      ownAssignmentsInSampleCourses: 0,
      removableTasks: 0,
      sampleOpportunities: 0
    });
  });

  it('loads into an empty database and every record is labeled as sample', () => {
    expect(loadSampleData(db, TODAY)).toEqual({
      status: 'loaded',
      courses: sampleCourseNames.length,
      assignments: 5
    });

    const courses = listCourses(db);
    expect(courses).toHaveLength(sampleCourseNames.length);
    expect(courses.every((course) => course.isSample)).toBe(true);
    const assignments = listAssignments(db);
    expect(assignments.every((assignment) => assignment.isSample)).toBe(true);
    expect(hasSampleData(db)).toBe(true);
  });

  it('uses due dates relative to today, so the demo shows overdue, today and upcoming work', () => {
    loadSampleData(db, TODAY);
    const dueDates = listAssignments(db).map((assignment) => assignment.dueDate);
    expect(dueDates).toEqual([
      '2026-11-16',
      '2026-11-18',
      '2026-11-19',
      '2026-11-23',
      '2026-11-30'
    ]);
  });

  it('includes an assignment without an effort estimate', () => {
    loadSampleData(db, TODAY);
    expect(listAssignments(db).some((assignment) => assignment.effortMinutes === null)).toBe(true);
  });

  it('is refused when the student already saved information, which stays unchanged', () => {
    db.prepare('INSERT INTO courses (name) VALUES (?)').run('My real course');

    expect(loadSampleData(db)).toEqual({ status: 'refused', reason: 'existing-data' });
    expect(listCourses(db).map((course) => [course.name, course.isSample])).toEqual([
      ['My real course', false]
    ]);
  });

  it('is not loaded twice', () => {
    loadSampleData(db);
    expect(loadSampleData(db).status).toBe('refused');
    expect(dataSummary(db).courses).toBe(sampleCourseNames.length);
  });

  it('adds fictional sample opportunities with deadlines relative to today', () => {
    loadSampleData(db, TODAY);
    expect(dataSummary(db).sampleOpportunities).toBe(sampleOpportunities.length);
    const rows = db
      .prepare('SELECT title, deadline, is_sample FROM opportunities ORDER BY id')
      .all() as { title: string; deadline: string | null; is_sample: number }[];
    expect(rows.every((row) => row.is_sample === 1)).toBe(true);
    expect(rows[0].deadline).toBe(addDays(TODAY, 10));
    expect(rows[2].deadline).toBeNull();
  });

  it('can be removed without touching records the student added', () => {
    loadSampleData(db);
    db.prepare('INSERT INTO courses (name) VALUES (?)').run('My real course');

    const realCourseId = listCourses(db).find((course) => !course.isSample)!.id;
    db.prepare(
      `INSERT INTO assignments (course_id, title, due_date) VALUES (?, 'My essay', '2026-12-01')`
    ).run(realCourseId);

    db.prepare(
      `INSERT INTO opportunities (title, category) VALUES ('My own workshop', 'workshop')`
    ).run();

    expect(removeSampleData(db)).toEqual({
      courses: sampleCourseNames.length,
      assignments: 5,
      opportunities: sampleOpportunities.length
    });
    expect(listCourses(db).map((course) => course.name)).toEqual(['My real course']);
    expect(db.prepare('SELECT title, is_sample FROM opportunities').all()).toEqual([
      { title: 'My own workshop', is_sample: 0 }
    ]);
    expect(listAssignments(db).map((assignment) => assignment.title)).toEqual(['My essay']);
    expect(hasSampleData(db)).toBe(false);
  });

  it('counts, then removes, assignments the student added to a sample course', () => {
    loadSampleData(db, TODAY);
    const sampleCourseId = listCourses(db)[0].id;
    db.prepare(
      `INSERT INTO assignments (course_id, title, due_date) VALUES (?, 'Added by me', '2026-12-01')`
    ).run(sampleCourseId);

    expect(dataSummary(db)).toMatchObject({
      removableAssignments: 6,
      ownAssignmentsInSampleCourses: 1,
      removableTasks: 6
    });
    expect(removeSampleData(db)).toEqual({ courses: 3, assignments: 6, opportunities: 3 });
    expect(dataSummary(db).assignments).toBe(0);
  });

  it('reports zero when there is no sample data to remove', () => {
    expect(removeSampleData(db)).toEqual({ courses: 0, assignments: 0, opportunities: 0 });
  });
});

describe('listCourses', () => {
  it('lists active courses alphabetically before archived ones', () => {
    const db = openDatabase(':memory:');
    const insert = db.prepare('INSERT INTO courses (name, archived_at) VALUES (?, ?)');
    insert.run('databases', null);
    insert.run('Algorithms', '2026-11-01T10:00:00.000Z');
    insert.run('Agile', null);

    expect(listCourses(db).map((course) => course.name)).toEqual([
      'Agile',
      'databases',
      'Algorithms'
    ]);
    db.close();
  });
});
