import type { IsoDate } from './domain/dates.ts';
import type { EffortMinutes } from './domain/effort.ts';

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
  isSample: boolean;
}
