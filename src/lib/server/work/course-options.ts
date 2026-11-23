import type { Course } from '#lib/domain/shared/types.ts';
import { listCourses } from './courses.ts';
import type { Database } from '#lib/server/shared/database.ts';

/**
 * Courses offered in the assignment form: active courses, plus the current course of an
 * assignment being edited even if it is archived (labeled as such).
 */
export function courseOptions(db: Database, currentCourseId?: number) {
  return listCourses(db)
    .filter((course: Course) => course.archivedAt === null || course.id === currentCourseId)
    .map((course) => ({
      value: String(course.id),
      label: course.archivedAt === null ? course.name : `${course.name} (archived)`
    }));
}
