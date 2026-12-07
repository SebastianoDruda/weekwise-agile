import type { IsoDate } from './dates.ts';
import type { EffortMinutes } from './effort.ts';

/** A course the student follows. Archived courses are kept, never deleted. */
export interface Course {
  id: number;
  name: string;
  /** ISO timestamp when the course was archived, or null while it is active. */
  archivedAt: string | null;
  /** True for the fictional demo records that "Load sample data" creates. */
  isSample: boolean;
}

/** An assignment of a course, with the course details needed to display it. */
export interface Assignment {
  id: number;
  courseId: number;
  courseName: string;
  /** True when the assignment's course is archived; the assignment itself is kept. */
  courseArchived: boolean;
  title: string;
  dueDate: IsoDate;
  effortMinutes: EffortMinutes;
  notes: string;
  /** When the student marked the assignment as done, or null while it is open. */
  completedAt: string | null;
  isSample: boolean;
}

/** A step of an assignment. Tasks of one assignment are kept in the order the student chose. */
export interface Task {
  id: number;
  assignmentId: number;
  title: string;
  /** 1-based place within the assignment's task list (after ordering, not the stored value). */
  position: number;
  effortMinutes: EffortMinutes;
  /** ISO timestamp when the task was marked as done, or null while it is open. */
  completedAt: string | null;
  isSample: boolean;
}
