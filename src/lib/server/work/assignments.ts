import {
  assignmentFormValues,
  validateAssignment,
  type AssignmentFormField,
  type AssignmentFormValues,
  type AssignmentInput
} from '#lib/domain/work/assignments.ts';
import type { Assignment } from '#lib/domain/shared/types.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

interface AssignmentRow {
  id: number;
  course_id: number;
  course_name: string;
  course_archived: number;
  title: string;
  due_date: string;
  effort_minutes: number | null;
  notes: string;
  completed_at: string | null;
  is_sample: number;
}

const select = `
  SELECT a.id, a.course_id, c.name AS course_name, c.archived_at IS NOT NULL AS course_archived,
         a.title, a.due_date, a.effort_minutes, a.notes, a.completed_at, a.is_sample
  FROM assignments a JOIN courses c ON c.id = a.course_id`;
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

function toAssignment(row: AssignmentRow): Assignment {
  return {
    id: row.id,
    courseId: row.course_id,
    courseName: row.course_name,
    courseArchived: row.course_archived === 1,
    title: row.title,
    dueDate: row.due_date,
    effortMinutes: row.effort_minutes,
    notes: row.notes,
    completedAt: row.completed_at,
    isSample: row.is_sample === 1
  };
}

/** All assignments by due date; same-day items by title, then by creation, so ties are stable. */
export function listAssignments(db: Database): Assignment[] {
  const rows = db
    .prepare(`${select} ORDER BY a.due_date, a.title COLLATE NOCASE, a.id`)
    .all() as unknown as AssignmentRow[];
  return rows.map(toAssignment);
}

export function getAssignment(db: Database, id: number): Assignment | undefined {
  const row = db.prepare(`${select} WHERE a.id = ?`).get(id) as AssignmentRow | undefined;
  return row && toAssignment(row);
}

/** Number of assignments per course id (courses without assignments are absent). */
export function countAssignmentsByCourse(db: Database): Map<number, number> {
  const rows = db
    .prepare('SELECT course_id, COUNT(*) AS n FROM assignments GROUP BY course_id')
    .all() as { course_id: number; n: number }[];
  return new Map(rows.map((row) => [row.course_id, row.n]));
}

/**
 * Courses an assignment may be linked to: every active course, plus the assignment's
 * current course even if it has been archived meanwhile (so editing never forces a move).
 */
function allowedCourseIds(db: Database, currentCourseId?: number): Set<number> {
  const rows = db.prepare('SELECT id FROM courses WHERE archived_at IS NULL').all() as {
    id: number;
  }[];
  const ids = new Set(rows.map((row) => row.id));
  if (currentCourseId !== undefined) ids.add(currentCourseId);
  return ids;
}

export type AssignmentChange =
  | { status: 'saved'; assignment: Assignment }
  | {
      status: 'invalid';
      values: AssignmentFormValues;
      errors: Partial<Record<AssignmentFormField, string>>;
    }
  | {
      /** Saved meanwhile by someone else (another tab); nothing was changed (#41). */
      status: 'conflict';
      values: AssignmentFormValues;
      saved: Assignment;
      yours: AssignmentInput;
      /** The version now saved; sending it back confirms overwriting it. */
      version: string;
    }
  | { status: 'not-found' };

type RawAssignment = Partial<Record<AssignmentFormField, unknown>>;

function insert(db: Database, value: AssignmentInput, isSample = false): number {
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO assignments (course_id, title, due_date, effort_minutes, notes, is_sample)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      value.courseId,
      value.title,
      value.dueDate,
      value.effortMinutes,
      value.notes,
      isSample ? 1 : 0
    );
  return Number(lastInsertRowid);
}

export function createAssignment(db: Database, raw: RawAssignment): AssignmentChange {
  return transaction(db, () => {
    const result = validateAssignment(raw, allowedCourseIds(db));
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    return { status: 'saved', assignment: getAssignment(db, insert(db, result.value))! };
  });
}

/** Inserts already validated sample data (used by the sample data loader only). */
export function insertSampleAssignment(db: Database, value: AssignmentInput): number {
  return insert(db, value, true);
}

/** When the assignment was last saved: a version that changes with every save (#41). */
export function assignmentVersion(db: Database, id: number): string | undefined {
  const row = db.prepare('SELECT updated_at FROM assignments WHERE id = ?').get(id) as
    { updated_at: string } | undefined;
  return row?.updated_at;
}

/**
 * Saves an edit. With `expectedVersion` (the version the form was opened with), an assignment
 * saved meanwhile elsewhere is not overwritten: the result is a conflict that names the
 * differences, and the student decides. Without it, the last save wins as before.
 */
export function updateAssignment(
  db: Database,
  id: number,
  raw: RawAssignment,
  expectedVersion?: string
): AssignmentChange {
  return transaction(db, () => {
    const current = getAssignment(db, id);
    if (!current) return { status: 'not-found' };
    const result = validateAssignment(raw, allowedCourseIds(db, current.courseId));
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const version = assignmentVersion(db, id)!;
    if (expectedVersion !== undefined && expectedVersion !== version) {
      return {
        status: 'conflict',
        values: assignmentFormValues(raw),
        saved: current,
        yours: result.value,
        version
      };
    }
    const { courseId, title, dueDate, effortMinutes, notes } = result.value;
    db.prepare(
      `UPDATE assignments
       SET course_id = ?, title = ?, due_date = ?, effort_minutes = ?, notes = ?, updated_at = ${now}
       WHERE id = ?`
    ).run(courseId, title, dueDate, effortMinutes, notes, id);
    return { status: 'saved', assignment: getAssignment(db, id)! };
  });
}

/**
 * Permanently removes an assignment. Its tasks and planned sessions go with it (ON DELETE
 * CASCADE); invitations about it are kept and simply lose the link (ON DELETE SET NULL).
 * The caller asks the student for confirmation first.
 */
export function removeAssignment(
  db: Database,
  id: number
): { status: 'removed'; assignment: Assignment } | { status: 'not-found' } {
  return transaction(db, () => {
    const assignment = getAssignment(db, id);
    if (!assignment) return { status: 'not-found' };
    db.prepare('DELETE FROM assignments WHERE id = ?').run(id);
    return { status: 'removed', assignment };
  });
}

/** Marks an assignment as done (keeping the first completion time) or reopens it. */
export function setAssignmentDone(
  db: Database,
  id: number,
  done: boolean
): { status: 'saved'; assignment: Assignment } | { status: 'not-found' } {
  return transaction(db, () => {
    if (!getAssignment(db, id)) return { status: 'not-found' };
    db.prepare(
      done
        ? `UPDATE assignments SET completed_at = COALESCE(completed_at, ${now}), updated_at = ${now} WHERE id = ?`
        : `UPDATE assignments SET completed_at = NULL, updated_at = ${now} WHERE id = ?`
    ).run(id);
    return { status: 'saved', assignment: getAssignment(db, id)! };
  });
}
