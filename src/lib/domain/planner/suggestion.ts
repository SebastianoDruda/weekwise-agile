import { daysBetween, type IsoDate } from '#lib/domain/shared/dates.ts';
import { formatEffort } from '#lib/domain/shared/effort.ts';
import { relativeDueText } from '#lib/domain/work/deadlines.ts';

/** An unfinished task with what the suggestion needs to know about it and its assignment. */
export interface SuggestionTask {
  taskId: number;
  title: string;
  /** 1-based place of the task within its assignment. */
  position: number;
  /** Estimated effort in minutes, or null when not estimated. */
  effortMinutes: number | null;
  /** Minutes of this task planned in the Planner from today up to the assignment's due date. */
  plannedMinutes: number;
  assignmentId: number;
  assignmentTitle: string;
  dueDate: IsoDate;
}

/** Days within which a deadline counts as "very close", whatever the remaining work. */
export const CLOSE_DEADLINE_DAYS = 2;

/** The rules, in the words shown to the student, in the order they are applied. */
export const SUGGESTION_RULES = [
  'Overdue assignments come first, the most overdue first.',
  `Then assignments due within ${CLOSE_DEADLINE_DAYS} days, the earliest first.`,
  'Then the assignment that needs the most estimated work per day until its deadline.',
  'Assignments whose open tasks are all unestimated come after those with estimates, by due date: their work is unknown, not zero.',
  'Within the chosen assignment, the first open task in your order is suggested.',
  'Only assignments with at least one open task can be suggested. Overdue or soon-due assignments without open tasks are listed below the suggestion so they are not missed.'
] as const;

export type SuggestionRule = 'overdue' | 'close' | 'workload' | 'unestimated';

/** One assignment with open tasks, summarized for comparison. */
export interface AssignmentNeed {
  assignmentId: number;
  assignmentTitle: string;
  dueDate: IsoDate;
  /** Days from today to the due date (negative when overdue). */
  daysLeft: number;
  rule: SuggestionRule;
  openTasks: number;
  /** Sum of the estimates of the open tasks that have one. */
  estimatedMinutes: number;
  /** Open tasks without an estimate; their work is unknown. */
  unestimatedTasks: number;
  /** Estimated minutes per day until the due date, today included; null when not meaningful. */
  minutesPerDay: number | null;
  plannedMinutes: number;
  /** The task to do next: the first open task in the student's order. */
  nextTask: { taskId: number; title: string; position: number };
}

export interface Suggestion {
  need: AssignmentNeed;
  /** Why this task, as short sentences in the order they should be read. */
  reasons: string[];
  /** The rule that decided, in words. */
  decidedBy: string;
}

const ruleOrder: Record<SuggestionRule, number> = {
  overdue: 0,
  close: 1,
  workload: 2,
  unestimated: 3
};

/** Groups open tasks by assignment and works out what each assignment still needs. */
export function assignmentNeeds(
  tasks: readonly SuggestionTask[],
  today: IsoDate
): AssignmentNeed[] {
  const byAssignment = new Map<number, SuggestionTask[]>();
  for (const task of tasks) {
    const list = byAssignment.get(task.assignmentId) ?? [];
    list.push(task);
    byAssignment.set(task.assignmentId, list);
  }
  return [...byAssignment.values()].map((open) => {
    const sorted = [...open].sort((a, b) => a.position - b.position || a.taskId - b.taskId);
    const first = sorted[0];
    const daysLeft = daysBetween(today, first.dueDate);
    const estimated = sorted.filter((t) => t.effortMinutes !== null);
    const estimatedMinutes = estimated.reduce((sum, t) => sum + t.effortMinutes!, 0);
    const unestimatedTasks = sorted.length - estimated.length;
    const rule: SuggestionRule =
      daysLeft < 0
        ? 'overdue'
        : daysLeft <= CLOSE_DEADLINE_DAYS
          ? 'close'
          : estimated.length > 0
            ? 'workload'
            : 'unestimated';
    return {
      assignmentId: first.assignmentId,
      assignmentTitle: first.assignmentTitle,
      dueDate: first.dueDate,
      daysLeft,
      rule,
      openTasks: sorted.length,
      estimatedMinutes,
      unestimatedTasks,
      // Today counts as a day to work, so "due tomorrow" spreads the work over two days.
      minutesPerDay:
        daysLeft >= 0 && estimated.length > 0
          ? Math.round(estimatedMinutes / (daysLeft + 1))
          : null,
      plannedMinutes: sorted.reduce((sum, t) => sum + t.plannedMinutes, 0),
      nextTask: { taskId: first.taskId, title: first.title, position: first.position }
    };
  });
}

/**
 * Orders the assignments by SUGGESTION_RULES. The order is deterministic: remaining ties are
 * broken by due date, then assignment title, then id.
 */
export function rankNeeds(needs: readonly AssignmentNeed[]): AssignmentNeed[] {
  return [...needs].sort((a, b) => {
    if (a.rule !== b.rule) return ruleOrder[a.rule] - ruleOrder[b.rule];
    if (a.rule === 'workload' && a.minutesPerDay !== b.minutesPerDay) {
      return b.minutesPerDay! - a.minutesPerDay!;
    }
    if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
    const byTitle = a.assignmentTitle.localeCompare(b.assignmentTitle, 'en', {
      sensitivity: 'base'
    });
    return byTitle !== 0 ? byTitle : a.assignmentId - b.assignmentId;
  });
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** The reasons for one assignment, in plain words. Unknown estimates are always named. */
export function explainNeed(need: AssignmentNeed, today: IsoDate): string[] {
  const reasons = [
    `“${need.assignmentTitle}” is ${lowerFirst(relativeDueText(need.dueDate, today))}.`
  ];

  const open = plural(need.openTasks, 'open task', 'open tasks');
  if (need.estimatedMinutes > 0 && need.unestimatedTasks === 0) {
    reasons.push(
      `About ${formatEffort(need.estimatedMinutes)} of estimated work is left in ${open}.`
    );
  } else if (need.estimatedMinutes > 0) {
    reasons.push(
      `At least ${formatEffort(need.estimatedMinutes)} of work is left in ${open}; ${plural(need.unestimatedTasks, 'task is', 'tasks are')} not estimated, so the real amount may be more.`
    );
  } else {
    reasons.push(
      need.openTasks === 1
        ? 'The remaining work is unknown: the open task has no estimate.'
        : `The remaining work is unknown: none of the ${need.openTasks} open tasks has an estimate.`
    );
  }

  if (need.minutesPerDay !== null && need.minutesPerDay > 0) {
    const days = need.daysLeft + 1;
    reasons.push(
      `That is about ${formatEffort(need.minutesPerDay)} per day over the ${plural(days, 'day', 'days')} left, today included.`
    );
  }

  if (need.plannedMinutes > 0 && need.estimatedMinutes > 0) {
    // Planning is not doing: the daily amount above stays the same, but the student sees how
    // much known work still has no time set aside (US-17 experiment, Candidate C).
    const unplanned = Math.max(0, need.estimatedMinutes - need.plannedMinutes);
    const rest =
      unplanned > 0
        ? `about ${formatEffort(unplanned)} of the estimated work is not planned yet`
        : 'all of the estimated work has time planned';
    const unknown = need.unestimatedTasks > 0 ? ', plus the tasks without an estimate' : '';
    reasons.push(
      `${formatEffort(need.plannedMinutes)} of it is planned in the Planner before the deadline; ${rest}${unknown}.`
    );
  } else if (need.plannedMinutes > 0) {
    reasons.push(
      `${formatEffort(need.plannedMinutes)} of it is planned in the Planner before the deadline.`
    );
  } else if (need.daysLeft >= 0) {
    reasons.push('None of it is planned in the Planner yet.');
  }
  return reasons;
}

const decidedBy: Record<SuggestionRule, string> = {
  overdue: 'Its deadline has already passed.',
  close: `Its deadline is within ${CLOSE_DEADLINE_DAYS} days.`,
  workload: 'It needs the most estimated work per day until its deadline.',
  unestimated: 'No assignment with estimates needs work, and this one is due first.'
};

/**
 * Suggests one task to do next, with the reasons, or null when nothing is open. The
 * suggestion is only shown: it never moves, plans, completes or sends anything.
 */
export function suggestNext(tasks: readonly SuggestionTask[], today: IsoDate): Suggestion | null {
  const [first] = rankNeeds(assignmentNeeds(tasks, today));
  if (!first) return null;
  return { need: first, reasons: explainNeed(first, today), decidedBy: decidedBy[first.rule] };
}

/** An unfinished assignment that has no open task, so it can never be suggested. */
export interface AssignmentWithoutOpenTasks {
  assignmentId: number;
  assignmentTitle: string;
  dueDate: IsoDate;
  /** All of its tasks, done ones included (0 when it was never broken into tasks). */
  totalTasks: number;
}

/**
 * The assignments the suggestion cannot see but the student should not miss: overdue or due
 * within CLOSE_DEADLINE_DAYS, without an open task. Earliest due date first, then by title.
 * (US-17 experiment, Candidate B: 3 of 3 students asked for this to be stated.)
 */
export function urgentWithoutOpenTasks(
  assignments: readonly AssignmentWithoutOpenTasks[],
  today: IsoDate
): AssignmentWithoutOpenTasks[] {
  return assignments
    .filter((assignment) => daysBetween(today, assignment.dueDate) <= CLOSE_DEADLINE_DAYS)
    .sort(
      (a, b) =>
        (a.dueDate < b.dueDate ? -1 : a.dueDate > b.dueDate ? 1 : 0) ||
        a.assignmentTitle.localeCompare(b.assignmentTitle, 'en', { sensitivity: 'base' }) ||
        a.assignmentId - b.assignmentId
    );
}
