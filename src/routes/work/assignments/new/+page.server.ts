import { fail, redirect } from '@sveltejs/kit';
import { createAssignment } from '#lib/server/work/assignments.ts';
import { courseOptions } from '#lib/server/work/course-options.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const options = courseOptions(getDatabase());
  // "Add assignment" on a course row preselects that course (?course=<id>).
  const requested = url.searchParams.get('course') ?? '';
  const preselected = options.some((option) => option.value === requested) ? requested : '';
  return { courseOptions: options, preselectedCourseId: preselected };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const form = Object.fromEntries(await request.formData());
    const change = createAssignment(getDatabase(), form);
    if (change.status === 'saved') {
      redirect(303, `/work/assignments/${change.assignment.id}?notice=assignment-added`);
    }
    if (change.status === 'invalid')
      return fail(400, { values: change.values, errors: change.errors });
    return fail(404, { values: null, errors: {} });
  }
};
