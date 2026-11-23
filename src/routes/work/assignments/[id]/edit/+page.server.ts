import { error, fail, redirect } from '@sveltejs/kit';
import { effortToInput } from '#lib/domain/shared/effort.ts';
import { getAssignment, updateAssignment } from '#lib/server/work/assignments.ts';
import { courseOptions } from '#lib/server/work/course-options.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const db = getDatabase();
  const assignment = getAssignment(db, idParam(params.id, 'Assignment'));
  if (!assignment) error(404, 'Assignment not found');
  return {
    assignment,
    courseOptions: courseOptions(db, assignment.courseId),
    values: {
      title: assignment.title,
      courseId: String(assignment.courseId),
      dueDate: assignment.dueDate,
      effortHours: effortToInput(assignment.effortMinutes),
      notes: assignment.notes
    }
  };
};

export const actions: Actions = {
  default: async ({ params, request }) => {
    const id = idParam(params.id, 'Assignment');
    const form = Object.fromEntries(await request.formData());
    const change = updateAssignment(getDatabase(), id, form);
    if (change.status === 'saved') redirect(303, `/work/assignments/${id}?notice=assignment-saved`);
    if (change.status === 'not-found') error(404, 'Assignment not found');
    return fail(400, { values: change.values, errors: change.errors });
  }
};
