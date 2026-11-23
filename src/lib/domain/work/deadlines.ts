import { daysBetween, type IsoDate } from '#lib/domain/shared/dates.ts';

export type DeadlineStatus = 'overdue' | 'due-today' | 'upcoming';

/** Whether a due date has passed, is today or is still ahead, relative to `today`. */
export function deadlineStatus(dueDate: IsoDate, today: IsoDate): DeadlineStatus {
  const days = daysBetween(today, dueDate);
  if (days < 0) return 'overdue';
  return days === 0 ? 'due-today' : 'upcoming';
}

/** Short status in words, e.g. "Due today", "Due in 3 days", "2 days overdue". */
export function relativeDueText(dueDate: IsoDate, today: IsoDate): string {
  const days = daysBetween(today, dueDate);
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days > 1) return `Due in ${days} days`;
  return days === -1 ? '1 day overdue' : `${-days} days overdue`;
}

interface Dated {
  id: number;
  title: string;
  dueDate: IsoDate;
}

/**
 * Date order: earliest due date first. Items due on the same day are ordered by title
 * (ignoring case), then by id, so the order is always the same for the same data.
 */
export function compareByDueDate(a: Dated, b: Dated): number {
  if (a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
  const byTitle = a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });
  return byTitle !== 0 ? byTitle : a.id - b.id;
}

/**
 * Splits deadlines into overdue items and items due today or later, each in date order.
 * Overdue work comes first in its own group so it cannot be missed; nothing is changed or
 * hidden automatically.
 */
export function groupDeadlines<T extends Dated>(
  items: readonly T[],
  today: IsoDate
): { overdue: T[]; upcoming: T[] } {
  const sorted = [...items].sort(compareByDueDate);
  return {
    overdue: sorted.filter((item) => deadlineStatus(item.dueDate, today) === 'overdue'),
    upcoming: sorted.filter((item) => deadlineStatus(item.dueDate, today) !== 'overdue')
  };
}
