import { transaction, type Database } from './database.ts';

/**
 * Fictional demo records for the classroom demo. They are stored with is_sample = 1,
 * shown with a "Sample" label and can be removed again without touching real data.
 */
export const sampleCourseNames = [
  'Software Engineering',
  'Human-Computer Interaction',
  'Databases'
] as const;

export interface DataSummary {
  courses: number;
  sampleCourses: number;
}

export function dataSummary(db: Database): DataSummary {
  const row = db
    .prepare(
      `SELECT COUNT(*) AS courses, COALESCE(SUM(is_sample), 0) AS sample_courses FROM courses`
    )
    .get() as { courses: number; sample_courses: number };
  return { courses: row.courses, sampleCourses: row.sample_courses };
}

export function hasSampleData(db: Database): boolean {
  return dataSummary(db).sampleCourses > 0;
}

export type LoadSampleResult =
  { status: 'loaded'; courses: number } | { status: 'refused'; reason: 'existing-data' };

/**
 * Adds the sample records, but only to an empty database: sample data must never be
 * mixed into, or replace, information the student has entered.
 */
export function loadSampleData(db: Database): LoadSampleResult {
  return transaction(db, () => {
    if (dataSummary(db).courses > 0) return { status: 'refused', reason: 'existing-data' };
    const insert = db.prepare('INSERT INTO courses (name, is_sample) VALUES (?, 1)');
    for (const name of sampleCourseNames) insert.run(name);
    return { status: 'loaded', courses: sampleCourseNames.length };
  });
}

/** Removes every sample record and nothing else. Returns how many courses were removed. */
export function removeSampleData(db: Database): { courses: number } {
  return transaction(db, () => {
    const result = db.prepare('DELETE FROM courses WHERE is_sample = 1').run();
    return { courses: Number(result.changes) };
  });
}
