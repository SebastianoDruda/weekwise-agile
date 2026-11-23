import { todayIso } from '#lib/domain/shared/dates.ts';
import { groupDeadlines } from '#lib/domain/work/deadlines.ts';
import { listAssignments } from '#lib/server/work/assignments.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { dataSummary } from '#lib/server/work/sample-data.ts';
import { rankTasks } from '#lib/domain/planner/priorities.ts';
import { listOpenTasks } from '#lib/server/work/tasks.ts';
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
    nextTasks: rankTasks(listOpenTasks(db), today),
    hasCourses: summary.courses > 0,
    hasSampleData: summary.sampleCourses > 0
  };
};
