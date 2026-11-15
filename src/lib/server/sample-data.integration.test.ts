import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { listCourses } from './courses.ts';
import { openDatabase, type Database } from './database.ts';
import {
  dataSummary,
  hasSampleData,
  loadSampleData,
  removeSampleData,
  sampleCourseNames
} from './sample-data.ts';

describe('US-02 sample data', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
  });

  afterEach(() => {
    db.close();
  });

  it('is never added automatically when storage is prepared', () => {
    expect(dataSummary(db)).toEqual({ courses: 0, sampleCourses: 0 });
  });

  it('loads into an empty database and every record is labeled as sample', () => {
    expect(loadSampleData(db)).toEqual({ status: 'loaded', courses: sampleCourseNames.length });

    const courses = listCourses(db);
    expect(courses).toHaveLength(sampleCourseNames.length);
    expect(courses.every((course) => course.isSample)).toBe(true);
    expect(hasSampleData(db)).toBe(true);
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

  it('can be removed without touching records the student added', () => {
    loadSampleData(db);
    db.prepare('INSERT INTO courses (name) VALUES (?)').run('My real course');

    expect(removeSampleData(db)).toEqual({ courses: sampleCourseNames.length });
    expect(listCourses(db).map((course) => course.name)).toEqual(['My real course']);
    expect(hasSampleData(db)).toBe(false);
  });

  it('reports zero when there is no sample data to remove', () => {
    expect(removeSampleData(db)).toEqual({ courses: 0 });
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
