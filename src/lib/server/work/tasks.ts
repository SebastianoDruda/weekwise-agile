import {
  MAX_TASKS_PER_ASSIGNMENT,
  validateTask,
  type MoveDirection,
  type TaskFormField,
  type TaskFormValues,
  type TaskInput
} from '#lib/domain/work/tasks.ts';
import type { OpenTask } from '#lib/domain/planner/priorities.ts';
import type { Task } from '#lib/domain/shared/types.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

interface TaskRow {
  id: number;
  assignment_id: number;
  title: string;
  position: number;
  effort_minutes: number | null;
  completed_at: string | null;
  is_sample: number;
}

const columns = 'id, assignment_id, title, position, effort_minutes, completed_at, is_sample';
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

function toTask(row: TaskRow, place: number): Task {
  return {
    id: row.id,
    assignmentId: row.assignment_id,
    title: row.title,
    position: place,
    effortMinutes: row.effort_minutes,
    completedAt: row.completed_at,
    isSample: row.is_sample === 1
  };
}

/** The tasks of an assignment in the student's order (position, then creation). */
export function listTasks(db: Database, assignmentId: number): Task[] {
  const rows = db
    .prepare(`SELECT ${columns} FROM tasks WHERE assignment_id = ? ORDER BY position, id`)
    .all(assignmentId) as unknown as TaskRow[];
  return rows.map((row, index) => toTask(row, index + 1));
}

export function getTask(db: Database, id: number): Task | undefined {
  const row = db.prepare(`SELECT ${columns} FROM tasks WHERE id = ?`).get(id) as
    TaskRow | undefined;
  if (!row) return undefined;
  return listTasks(db, row.assignment_id).find((task) => task.id === id);
}

export type TaskChange =
  | { status: 'saved'; task: Task }
  | { status: 'invalid'; values: TaskFormValues; errors: Partial<Record<TaskFormField, string>> }
  | { status: 'limit'; message: string }
  | { status: 'not-found' };

type RawTask = Partial<Record<TaskFormField, unknown>>;

function assignmentExists(db: Database, assignmentId: number): boolean {
  return db.prepare('SELECT 1 FROM assignments WHERE id = ?').get(assignmentId) !== undefined;
}

function insert(db: Database, assignmentId: number, value: TaskInput, isSample = false): number {
  const { next } = db
    .prepare('SELECT COALESCE(MAX(position), 0) + 1 AS next FROM tasks WHERE assignment_id = ?')
    .get(assignmentId) as { next: number };
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO tasks (assignment_id, title, position, effort_minutes, is_sample)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(assignmentId, value.title, next, value.effortMinutes, isSample ? 1 : 0);
  return Number(lastInsertRowid);
}

/** Adds a task at the end of the assignment's list. */
export function addTask(db: Database, assignmentId: number, raw: RawTask): TaskChange {
  return transaction(db, () => {
    if (!assignmentExists(db, assignmentId)) return { status: 'not-found' };
    const result = validateTask(raw);
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const { n } = db
      .prepare('SELECT COUNT(*) AS n FROM tasks WHERE assignment_id = ?')
      .get(assignmentId) as { n: number };
    if (n >= MAX_TASKS_PER_ASSIGNMENT) {
      return {
        status: 'limit',
        message: `An assignment can have at most ${MAX_TASKS_PER_ASSIGNMENT} tasks. Split the work into another assignment.`
      };
    }
    return { status: 'saved', task: getTask(db, insert(db, assignmentId, result.value))! };
  });
}

/** Inserts an already validated sample task (used by the sample data loader only). */
export function insertSampleTask(db: Database, assignmentId: number, value: TaskInput): number {
  return insert(db, assignmentId, value, true);
}

/** Changes the title and effort of a task; its place in the list stays the same. */
export function updateTask(db: Database, id: number, raw: RawTask): TaskChange {
  return transaction(db, () => {
    if (!getTask(db, id)) return { status: 'not-found' };
    const result = validateTask(raw);
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    db.prepare(
      `UPDATE tasks SET title = ?, effort_minutes = ?, updated_at = ${now} WHERE id = ?`
    ).run(result.value.title, result.value.effortMinutes, id);
    return { status: 'saved', task: getTask(db, id)! };
  });
}

export type MoveResult =
  | { status: 'moved'; task: Task; total: number }
  | { status: 'unchanged'; task: Task; total: number }
  | { status: 'not-found' };

/**
 * Moves a task one place up or down by swapping it with its neighbour. Moving the first task
 * up or the last task down changes nothing. Positions are renumbered 1…n in the same
 * transaction, so the order is always unambiguous.
 */
export function moveTask(db: Database, id: number, direction: MoveDirection): MoveResult {
  return transaction(db, () => {
    const task = getTask(db, id);
    if (!task) return { status: 'not-found' };
    const tasks = listTasks(db, task.assignmentId);
    const from = task.position - 1;
    const to = direction === 'up' ? from - 1 : from + 1;
    if (to < 0 || to >= tasks.length) return { status: 'unchanged', task, total: tasks.length };

    const reordered = [...tasks];
    [reordered[from], reordered[to]] = [reordered[to], reordered[from]];
    const setPosition = db.prepare(
      `UPDATE tasks SET position = ?, updated_at = ${now} WHERE id = ?`
    );
    reordered.forEach((item, index) => setPosition.run(index + 1, item.id));
    return { status: 'moved', task: getTask(db, id)!, total: tasks.length };
  });
}

/** Permanently removes a task. The caller asks the student for confirmation first. */
export function removeTask(
  db: Database,
  id: number
):
  | { status: 'removed'; task: Task }
  | {
      status: 'not-found';
    } {
  return transaction(db, () => {
    const task = getTask(db, id);
    if (!task) return { status: 'not-found' };
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    return { status: 'removed', task };
  });
}

/** Number of tasks per assignment id (assignments without tasks are absent). */
export function countTasksByAssignment(db: Database): Map<number, number> {
  const rows = db
    .prepare('SELECT assignment_id, COUNT(*) AS n FROM tasks GROUP BY assignment_id')
    .all() as { assignment_id: number; n: number }[];
  return new Map(rows.map((row) => [row.assignment_id, row.n]));
}

/** Marks a task as done (keeping the first completion time) or reopens it. */
export function setTaskDone(
  db: Database,
  id: number,
  done: boolean
): { status: 'saved'; task: Task } | { status: 'not-found' } {
  return transaction(db, () => {
    if (!getTask(db, id)) return { status: 'not-found' };
    db.prepare(
      done
        ? `UPDATE tasks SET completed_at = COALESCE(completed_at, ${now}), updated_at = ${now} WHERE id = ?`
        : `UPDATE tasks SET completed_at = NULL, updated_at = ${now} WHERE id = ?`
    ).run(id);
    return { status: 'saved', task: getTask(db, id)! };
  });
}

/** Number of tasks and of done tasks per assignment id (assignments without tasks are absent). */
export function taskCountsByAssignment(db: Database): Map<number, { total: number; done: number }> {
  const rows = db
    .prepare(
      `SELECT assignment_id, COUNT(*) AS total, COUNT(completed_at) AS done
       FROM tasks GROUP BY assignment_id`
    )
    .all() as { assignment_id: number; total: number; done: number }[];
  return new Map(rows.map((row) => [row.assignment_id, { total: row.total, done: row.done }]));
}

/** Unfinished tasks of assignments whose course is active, with their assignment details. */
export function listOpenTasks(db: Database): OpenTask[] {
  const rows = db
    .prepare(
      `SELECT t.id AS taskId, t.title, a.id AS assignmentId, a.title AS assignmentTitle,
              a.due_date AS dueDate,
              (SELECT COUNT(*) FROM tasks o WHERE o.assignment_id = t.assignment_id
                 AND (o.position < t.position OR (o.position = t.position AND o.id <= t.id))) AS position
       FROM tasks t JOIN assignments a ON a.id = t.assignment_id
       JOIN courses c ON c.id = a.course_id
       WHERE t.completed_at IS NULL AND c.archived_at IS NULL`
    )
    .all() as unknown as OpenTask[];
  return rows.map((row) => ({ ...row }));
}
