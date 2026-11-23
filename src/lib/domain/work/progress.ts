import type { EffortMinutes } from '#lib/domain/shared/effort.ts';

interface ProgressItem {
  completedAt: string | null;
  effortMinutes: EffortMinutes;
}

export interface TaskProgress {
  total: number;
  done: number;
  /** Sum of the estimates of open tasks, in minutes (tasks without an estimate add nothing). */
  remainingMinutes: number;
  /** Open tasks without an estimate, so "remaining" is known to be incomplete. */
  openWithoutEstimate: number;
  /** Whole percent of tasks done, 0 when there are no tasks. */
  percent: number;
}

/** Progress of an assignment, counted in tasks (not in effort, which is often unknown). */
export function taskProgress(tasks: readonly ProgressItem[]): TaskProgress {
  const open = tasks.filter((task) => task.completedAt === null);
  const done = tasks.length - open.length;
  return {
    total: tasks.length,
    done,
    remainingMinutes: open.reduce((sum, task) => sum + (task.effortMinutes ?? 0), 0),
    openWithoutEstimate: open.filter((task) => task.effortMinutes === null).length,
    percent: tasks.length === 0 ? 0 : Math.floor((done / tasks.length) * 100)
  };
}

/** "No tasks yet", "0 of 3 tasks done", "1 of 1 task done", "All 4 tasks done". */
export function formatProgress({ total, done }: Pick<TaskProgress, 'total' | 'done'>): string {
  if (total === 0) return 'No tasks yet';
  if (done === total) return total === 1 ? 'The task is done' : `All ${total} tasks done`;
  return `${done} of ${total} ${total === 1 ? 'task' : 'tasks'} done`;
}
