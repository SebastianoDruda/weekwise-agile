import { validateCourseName } from '#lib/domain/work/courses.ts';
import type { Course } from '#lib/domain/shared/types.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

interface CourseRow {
  id: number;
  name: string;
  archived_at: string | null;
  is_sample: number;
}

const columns = 'id, name, archived_at, is_sample';
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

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
      `SELECT ${columns} FROM courses
       ORDER BY archived_at IS NOT NULL, name COLLATE NOCASE, id`
    )
    .all() as unknown as CourseRow[];
  return rows.map(toCourse);
}

export function getCourse(db: Database, id: number): Course | undefined {
  const row = db.prepare(`SELECT ${columns} FROM courses WHERE id = ?`).get(id) as
    CourseRow | undefined;
  return row && toCourse(row);
}

/** Result of a change: the saved course, a validation message, or an unknown course id. */
export type CourseChange =
  | { status: 'saved'; course: Course }
  | { status: 'invalid'; name: string; message: string }
  | { status: 'not-found' };

function otherActiveNames(db: Database, exceptId?: number): string[] {
  const rows = db
    .prepare(`SELECT name FROM courses WHERE archived_at IS NULL AND id IS NOT ?`)
    .all(exceptId ?? null) as { name: string }[];
  return rows.map((row) => row.name);
}

export function addCourse(db: Database, rawName: unknown): CourseChange {
  return transaction(db, () => {
    const result = validateCourseName(rawName, otherActiveNames(db));
    if (!result.ok) return { status: 'invalid', name: result.name, message: result.message };
    const { lastInsertRowid } = db
      .prepare('INSERT INTO courses (name) VALUES (?)')
      .run(result.name);
    return { status: 'saved', course: getCourse(db, Number(lastInsertRowid))! };
  });
}

export function renameCourse(db: Database, id: number, rawName: unknown): CourseChange {
  return transaction(db, () => {
    const course = getCourse(db, id);
    if (!course) return { status: 'not-found' };
    // An archived course may share its name with an active one, so only check active names
    // when the renamed course is itself active.
    const others = course.archivedAt === null ? otherActiveNames(db, id) : [];
    const result = validateCourseName(rawName, others);
    if (!result.ok) return { status: 'invalid', name: result.name, message: result.message };
    db.prepare(`UPDATE courses SET name = ?, updated_at = ${now} WHERE id = ?`).run(
      result.name,
      id
    );
    return { status: 'saved', course: getCourse(db, id)! };
  });
}

/**
 * Archives a course. Nothing is deleted: the course and everything linked to it stay in the
 * database and the course can be restored. Archiving an archived course changes nothing.
 */
export function archiveCourse(db: Database, id: number): CourseChange {
  return transaction(db, () => {
    const course = getCourse(db, id);
    if (!course) return { status: 'not-found' };
    if (course.archivedAt === null) {
      db.prepare(`UPDATE courses SET archived_at = ${now}, updated_at = ${now} WHERE id = ?`).run(
        id
      );
    }
    return { status: 'saved', course: getCourse(db, id)! };
  });
}

/** Makes an archived course active again, unless an active course already uses its name. */
export function restoreCourse(db: Database, id: number): CourseChange {
  return transaction(db, () => {
    const course = getCourse(db, id);
    if (!course) return { status: 'not-found' };
    if (course.archivedAt === null) return { status: 'saved', course };
    const result = validateCourseName(course.name, otherActiveNames(db, id));
    if (!result.ok) {
      return {
        status: 'invalid',
        name: course.name,
        message: `${result.message} Rename one of them before restoring this course.`
      };
    }
    db.prepare(`UPDATE courses SET archived_at = NULL, updated_at = ${now} WHERE id = ?`).run(id);
    return { status: 'saved', course: getCourse(db, id)! };
  });
}

/**
 * Permanently removes an archived course that has no assignments. Active courses are archived
 * first; a course with assignments is refused (the database also enforces ON DELETE RESTRICT).
 */
export function removeCourse(
  db: Database,
  id: number
): { status: 'removed'; course: Course } | { status: 'not-found' | 'active' | 'has-assignments' } {
  return transaction(db, () => {
    const course = getCourse(db, id);
    if (!course) return { status: 'not-found' };
    if (course.archivedAt === null) return { status: 'active' };
    const { n } = db
      .prepare('SELECT COUNT(*) AS n FROM assignments WHERE course_id = ?')
      .get(id) as { n: number };
    if (n > 0) return { status: 'has-assignments' };
    db.prepare('DELETE FROM courses WHERE id = ?').run(id);
    return { status: 'removed', course };
  });
}
