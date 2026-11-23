import type { IsoDate } from '#lib/domain/shared/dates.ts';
import { deadlineStatus, relativeDueText } from '#lib/domain/work/deadlines.ts';

/** An unfinished task with the assignment details the ranking needs. */
export interface OpenTask {
  taskId: number;
  title: string;
  /** 1-based place of the task within its assignment. */
  position: number;
  assignmentId: number;
  assignmentTitle: string;
  dueDate: IsoDate;
}

export interface RankedTask extends OpenTask {
  rank: number;
  overdue: boolean;
  /** Why the task is in this place, e.g. "Assignment 2 days overdue · task 1 of the assignment". */
  reason: string;
}

/** The ranking rules, in the words shown to the student. */
export const PRIORITY_RULES = [
  'Tasks of overdue assignments come first.',
  'Then tasks whose assignment is due earliest.',
  'Within one assignment, tasks keep the order you gave them.'
] as const;

/**
 * Orders unfinished tasks by visible, deterministic rules (PRIORITY_RULES). Ties between
 * assignments due on the same day are broken by assignment title, then by id, so the order
 * is always the same for the same data. Nothing is changed or completed automatically.
 */
export function rankTasks(tasks: readonly OpenTask[], today: IsoDate): RankedTask[] {
  const sorted = [...tasks].sort((a, b) => {
    if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
    if (a.assignmentId !== b.assignmentId) {
      const byTitle = a.assignmentTitle.localeCompare(b.assignmentTitle, 'en', {
        sensitivity: 'base'
      });
      return byTitle !== 0 ? byTitle : a.assignmentId - b.assignmentId;
    }
    return a.position !== b.position ? a.position - b.position : a.taskId - b.taskId;
  });
  // Overdue first is already implied by the date order (an overdue date is always earlier
  // than today); it is stated separately because students read it as its own rule.
  return sorted.map((task, index) => {
    const overdue = deadlineStatus(task.dueDate, today) === 'overdue';
    const due = relativeDueText(task.dueDate, today);
    return {
      ...task,
      rank: index + 1,
      overdue,
      reason: `Assignment ${due.charAt(0).toLowerCase()}${due.slice(1)} · task ${task.position} of the assignment`
    };
  });
}
