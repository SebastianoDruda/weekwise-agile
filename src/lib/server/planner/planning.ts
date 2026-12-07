import type { IsoDate } from '#lib/domain/shared/dates.ts';
import {
  validateSession,
  type SessionFormField,
  type SessionFormValues
} from '#lib/domain/planner/planning.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

/** A planned session with the task and assignment details needed to show it. */
export interface PlannedSession {
  id: number;
  taskId: number;
  taskTitle: string;
  taskDone: boolean;
  assignmentId: number;
  assignmentTitle: string;
  courseName: string;
  date: IsoDate;
  minutes: number;
}

interface SessionRow {
  id: number;
  task_id: number;
  task_title: string;
  task_done: number;
  assignment_id: number;
  assignment_title: string;
  course_name: string;
  date: string;
  minutes: number;
}

const select = `
  SELECT s.id, s.task_id, t.title AS task_title, t.completed_at IS NOT NULL AS task_done,
         a.id AS assignment_id, a.title AS assignment_title, c.name AS course_name,
         s.date, s.minutes
  FROM planned_sessions s
  JOIN tasks t ON t.id = s.task_id
  JOIN assignments a ON a.id = t.assignment_id
  JOIN courses c ON c.id = a.course_id`;
const order = 'ORDER BY s.date, a.due_date, a.id, t.position, t.id, s.id';
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

function toSession(row: SessionRow): PlannedSession {
  return {
    id: row.id,
    taskId: row.task_id,
    taskTitle: row.task_title,
    taskDone: row.task_done === 1,
    assignmentId: row.assignment_id,
    assignmentTitle: row.assignment_title,
    courseName: row.course_name,
    date: row.date,
    minutes: row.minutes
  };
}

/** Sessions planned between two dates (inclusive), by date and then by due date. */
export function listSessions(db: Database, from: IsoDate, to: IsoDate): PlannedSession[] {
  const rows = db
    .prepare(`${select} WHERE s.date BETWEEN ? AND ? ${order}`)
    .all(from, to) as unknown as SessionRow[];
  return rows.map(toSession);
}

/** Sessions of the tasks of one assignment, by date. */
export function listSessionsOfAssignment(db: Database, assignmentId: number): PlannedSession[] {
  const rows = db
    .prepare(`${select} WHERE a.id = ? ${order}`)
    .all(assignmentId) as unknown as SessionRow[];
  return rows.map(toSession);
}

export function getSession(db: Database, id: number): PlannedSession | undefined {
  const row = db.prepare(`${select} WHERE s.id = ?`).get(id) as SessionRow | undefined;
  return row && toSession(row);
}

export interface PlannableTask {
  id: number;
  title: string;
  assignmentTitle: string;
  dueDate: IsoDate;
}

/**
 * Tasks that can be planned: open tasks of assignments whose course is active, ordered by
 * the assignment's due date and the task order.
 */
export function plannableTasks(db: Database): PlannableTask[] {
  return db
    .prepare(
      `SELECT t.id, t.title, a.title AS assignmentTitle, a.due_date AS dueDate
       FROM tasks t JOIN assignments a ON a.id = t.assignment_id
       JOIN courses c ON c.id = a.course_id
       WHERE t.completed_at IS NULL AND c.archived_at IS NULL AND a.completed_at IS NULL
       ORDER BY a.due_date, a.id, t.position, t.id`
    )
    .all() as unknown as PlannableTask[];
}

function plannedMinutes(db: Database, date: IsoDate, exceptSessionId?: number): number {
  const row = db
    .prepare(
      'SELECT COALESCE(SUM(minutes), 0) AS total FROM planned_sessions WHERE date = ? AND id IS NOT ?'
    )
    .get(date, exceptSessionId ?? null) as { total: number };
  return row.total;
}

export type SessionChange =
  | { status: 'saved'; session: PlannedSession }
  | {
      status: 'invalid';
      values: SessionFormValues;
      errors: Partial<Record<SessionFormField, string>>;
    }
  | { status: 'not-found' };

type RawSession = Partial<Record<SessionFormField, unknown>>;

/** Plans an open task on a date for a duration. */
export function planSession(db: Database, raw: RawSession): SessionChange {
  return transaction(db, () => {
    const allowed = new Set(plannableTasks(db).map((task) => task.id));
    const result = validateSession(raw, allowed, (date) => plannedMinutes(db, date));
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const { taskId, date, minutes } = result.value;
    const { lastInsertRowid } = db
      .prepare('INSERT INTO planned_sessions (task_id, date, minutes) VALUES (?, ?, ?)')
      .run(taskId, date, minutes);
    return { status: 'saved', session: getSession(db, Number(lastInsertRowid))! };
  });
}

/** Moves a session to another date and/or changes its duration; the task stays the same. */
export function updateSession(
  db: Database,
  id: number,
  raw: Omit<RawSession, 'taskId'>
): SessionChange {
  return transaction(db, () => {
    const current = getSession(db, id);
    if (!current) return { status: 'not-found' };
    const result = validateSession(
      { ...raw, taskId: String(current.taskId) },
      new Set([current.taskId]),
      (date) => plannedMinutes(db, date, id)
    );
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    db.prepare(
      `UPDATE planned_sessions SET date = ?, minutes = ?, updated_at = ${now} WHERE id = ?`
    ).run(result.value.date, result.value.minutes, id);
    return { status: 'saved', session: getSession(db, id)! };
  });
}

/** Removes a session from the plan. The task itself is not changed. */
export function removeSession(
  db: Database,
  id: number
): { status: 'removed'; session: PlannedSession } | { status: 'not-found' } {
  return transaction(db, () => {
    const session = getSession(db, id);
    if (!session) return { status: 'not-found' };
    db.prepare('DELETE FROM planned_sessions WHERE id = ?').run(id);
    return { status: 'removed', session };
  });
}
