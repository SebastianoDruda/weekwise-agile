import { todayIso } from '#lib/domain/shared/dates.ts';
import { groupDeadlines } from '#lib/domain/work/deadlines.ts';
import { listAssignments } from '#lib/server/work/assignments.ts';
import { listCourses } from '#lib/server/work/courses.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { dataSummary } from '#lib/server/work/sample-data.ts';
import { rankTasks } from '#lib/domain/planner/priorities.ts';
import { listOpenTasks } from '#lib/server/work/tasks.ts';
import { suggestNext, urgentWithoutOpenTasks } from '#lib/domain/planner/suggestion.ts';
import { assignmentsWithoutOpenTasks, suggestionTasks } from '#lib/server/planner/suggestion.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
  const db = getDatabase();
  const today = todayIso();
  const assignments = listAssignments(db);
  // Assignments of archived courses are kept (see My Work) but are not current deadlines.
  // Done assignments are finished work, not deadlines.
  const current = assignments.filter(
    (assignment) => !assignment.courseArchived && assignment.completedAt === null
  );
  const summary = dataSummary(db);
  return {
    today,
    ...groupDeadlines(current, today),
    hiddenArchived: assignments.filter((assignment) => assignment.courseArchived).length,
    nextTasks: rankTasks(listOpenTasks(db), today),
    // US-17: one explained suggestion. It is only shown; nothing is planned or changed.
    suggestion: suggestNext(suggestionTasks(db, today), today),
    // Urgent assignments the suggestion cannot see because they have no open task.
    notSuggested: urgentWithoutOpenTasks(assignmentsWithoutOpenTasks(db), today),
    hasCourses: summary.courses > 0,
    // Every new assignment needs an active course; archived ones are not offered.
    hasActiveCourses: listCourses(db).some((course) => course.archivedAt === null),
    hasSampleData: summary.sampleCourses > 0
  };
};
