import { error, fail, redirect } from '@sveltejs/kit';
import { assignmentDifferences } from '#lib/domain/work/assignments.ts';
import { effortToInput } from '#lib/domain/shared/effort.ts';
import {
  assignmentVersion,
  getAssignment,
  updateAssignment
} from '#lib/server/work/assignments.ts';
import { courseOptions } from '#lib/server/work/course-options.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const db = getDatabase();
  const id = idParam(params.id, 'Assignment');
  const assignment = getAssignment(db, id);
  if (!assignment) error(404, 'Assignment not found');
  return {
    assignment,
    courseOptions: courseOptions(db, assignment.courseId),
    // The version the form is opened with, to notice a save made meanwhile elsewhere (#41).
    version: assignmentVersion(db, id)!,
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
    const version = typeof form.version === 'string' ? form.version : undefined;
    const db = getDatabase();
    const change = updateAssignment(db, id, form, version);
    if (change.status === 'saved') redirect(303, `/work/assignments/${id}?notice=assignment-saved`);
    if (change.status === 'not-found') error(404, 'Assignment not found');
    if (change.status === 'conflict') {
      const names = new Map(
        courseOptions(db, change.saved.courseId).map((o) => [Number(o.value), o.label])
      );
      return fail(409, {
        values: change.values,
        errors: {},
        conflict: {
          version: change.version,
          differences: assignmentDifferences(
            change.saved,
            change.yours,
            (courseId) => names.get(courseId) ?? 'Unknown course'
          )
        }
      });
    }
    return fail(400, { values: change.values, errors: change.errors });
  }
};
