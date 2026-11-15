import { todayIso } from '#lib/domain/dates.ts';
import { groupDeadlines } from '#lib/domain/deadlines.ts';
import { listAssignments } from '#lib/server/assignments.ts';
import { getDatabase } from '#lib/server/database.ts';
import { dataSummary } from '#lib/server/sample-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
  const db = getDatabase();
  const today = todayIso();
  const assignments = listAssignments(db);
  // Assignments of archived courses are kept (see My Work) but are not current deadlines.
  const current = assignments.filter((assignment) => !assignment.courseArchived);
  const summary = dataSummary(db);
  return {
    today,
    ...groupDeadlines(current, today),
    hiddenArchived: assignments.length - current.length,
    hasCourses: summary.courses > 0,
    hasSampleData: summary.sampleCourses > 0
  };
};
