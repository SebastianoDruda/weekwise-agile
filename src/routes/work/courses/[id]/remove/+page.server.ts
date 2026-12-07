import { error, redirect } from '@sveltejs/kit';
import { countAssignmentsByCourse } from '#lib/server/work/assignments.ts';
import { getCourse, removeCourse } from '#lib/server/work/courses.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

/** Only archived courses without assignments can be deleted; anything else is not found here. */
function load_(params: { id: string }) {
  const db = getDatabase();
  const course = getCourse(db, idParam(params.id, 'Course'));
  if (!course || course.archivedAt === null || countAssignmentsByCourse(db).has(course.id)) {
    error(404, 'Course not found');
  }
  return { course };
}

export const load: PageServerLoad = ({ params }) => load_(params);

export const actions: Actions = {
  default: ({ params }) => {
    const { course } = load_(params);
    const result = removeCourse(getDatabase(), course.id);
    if (result.status !== 'removed') error(404, 'Course not found');
    redirect(303, '/work?notice=course-removed');
  }
};
