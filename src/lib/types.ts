/** A course the student follows. Archived courses are kept, never deleted. */
export interface Course {
  id: number;
  name: string;
  /** ISO timestamp when the course was archived, or null while it is active. */
  archivedAt: string | null;
  /** True for the fictional demo records that "Load sample data" creates. */
  isSample: boolean;
}
