import type { AssignmentWithoutOpenTasks, SuggestionTask } from '#lib/domain/planner/suggestion.ts';
import type { IsoDate } from '#lib/domain/shared/dates.ts';
import type { Database } from '#lib/server/shared/database.ts';

/**
 * Every unfinished task of an active course with its estimate and the minutes planned for it
 * from today up to its assignment's due date (US-17). Archived courses are left out, as on
 * the Overview.
 */
export function suggestionTasks(db: Database, today: IsoDate): SuggestionTask[] {
  const rows = db
    .prepare(
      `SELECT t.id AS taskId, t.title, t.effort_minutes AS effortMinutes,
              a.id AS assignmentId, a.title AS assignmentTitle, a.due_date AS dueDate,
              (SELECT COUNT(*) FROM tasks o WHERE o.assignment_id = t.assignment_id
                 AND (o.position < t.position OR (o.position = t.position AND o.id <= t.id)))
                AS position,
              (SELECT COALESCE(SUM(s.minutes), 0) FROM planned_sessions s
                 WHERE s.task_id = t.id AND s.date >= ? AND s.date <= a.due_date)
                AS plannedMinutes
       FROM tasks t
       JOIN assignments a ON a.id = t.assignment_id
       JOIN courses c ON c.id = a.course_id
       WHERE t.completed_at IS NULL AND c.archived_at IS NULL AND a.completed_at IS NULL`
    )
    .all(today) as unknown as SuggestionTask[];
  return rows.map((row) => ({ ...row }));
}

/**
 * Unfinished assignments of active courses without any open task: they cannot be suggested
 * (US-17), so the Overview names the urgent ones next to the suggestion.
 */
export function assignmentsWithoutOpenTasks(db: Database): AssignmentWithoutOpenTasks[] {
  const rows = db
    .prepare(
      `SELECT a.id AS assignmentId, a.title AS assignmentTitle, a.due_date AS dueDate,
              (SELECT COUNT(*) FROM tasks t WHERE t.assignment_id = a.id) AS totalTasks
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       WHERE c.archived_at IS NULL AND a.completed_at IS NULL
         AND NOT EXISTS (SELECT 1 FROM tasks t
                         WHERE t.assignment_id = a.id AND t.completed_at IS NULL)`
    )
    .all() as unknown as AssignmentWithoutOpenTasks[];
  return rows.map((row) => ({ ...row }));
}
