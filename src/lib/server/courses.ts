import type { Course } from '../types.ts';
import type { Database } from './database.ts';

interface CourseRow {
  id: number;
  name: string;
  archived_at: string | null;
  is_sample: number;
}

export function toCourse(row: CourseRow): Course {
  return {
    id: row.id,
    name: row.name,
    archivedAt: row.archived_at,
    isSample: row.is_sample === 1
  };
}

/** All courses, active ones first, each group in alphabetical order. */
export function listCourses(db: Database): Course[] {
  const rows = db
    .prepare(
      `SELECT id, name, archived_at, is_sample FROM courses
       ORDER BY archived_at IS NOT NULL, name COLLATE NOCASE, id`
    )
    .all() as unknown as CourseRow[];
  return rows.map(toCourse);
}
