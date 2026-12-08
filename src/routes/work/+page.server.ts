import { fail, redirect } from '@sveltejs/kit';
import { countAssignmentsByCourse, listAssignments } from '#lib/server/work/assignments.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { todayIso } from '#lib/domain/shared/dates.ts';
import {
  addCourse,
  archiveCourse,
  listCourses,
  renameCourse,
  restoreCourse,
  type CourseChange
} from '#lib/server/work/courses.ts';
import { dataSummary, loadSampleData } from '#lib/server/work/sample-data.ts';
import { taskCountsByAssignment } from '#lib/server/work/tasks.ts';
import { noticeFrom, type NoticeKey } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const courses = listCourses(db);
  // ?course=<id> shows only that course's assignments; an unknown id shows everything.
  const courseFilter =
    courses.find((c) => c.id === Number(url.searchParams.get('course')))?.id ?? null;
  const assignments = listAssignments(db);
  return {
    today: todayIso(),
    courseFilter,
    activeCourses: courses.filter((course) => course.archivedAt === null),
    archivedCourses: courses.filter((course) => course.archivedAt !== null),
    assignments:
      courseFilter === null ? assignments : assignments.filter((a) => a.courseId === courseFilter),
    assignmentCounts: Object.fromEntries(countAssignmentsByCourse(db)) as Record<number, number>,
    taskCounts: Object.fromEntries(taskCountsByAssignment(db)) as Record<
      number,
      { total: number; done: number }
    >,
    summary: dataSummary(db),
    notice: noticeFrom(url),
    undoCourse: undoCourseFrom(url, courses)
  };
};

/**
 * Right after archiving, the confirmation offers Undo for that course (#39). It is offered
 * only while the course is still archived, so an old or edited address never shows it wrongly.
 */
function undoCourseFrom(
  url: URL,
  courses: { id: number; name: string; archivedAt: string | null }[]
): { id: number; name: string } | null {
  if (url.searchParams.get('notice') !== 'course-archived') return null;
  const id = Number(url.searchParams.get('undo'));
  const course = courses.find((c) => c.id === id && c.archivedAt !== null);
  return course ? { id: course.id, name: course.name } : null;
}

const notFoundMessage = 'This course no longer exists. The list below is up to date.';

function done(notice: NoticeKey): never {
  redirect(303, `/work?notice=${notice}`);
}

/** Reads the hidden course id of a row form; returns null if it is not a positive integer. */
function courseIdFrom(form: FormData): number | null {
  const id = Number(form.get('courseId'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

function respond(
  change: CourseChange,
  action: 'add' | 'rename' | 'restore',
  courseId: number | null,
  notice: NoticeKey
) {
  if (change.status === 'saved') done(notice);
  if (change.status === 'not-found') {
    return fail(404, { action, courseId, name: '', message: notFoundMessage });
  }
  return fail(400, { action, courseId, name: change.name, message: change.message });
}

export const actions: Actions = {
  loadSample: () => {
    const result = loadSampleData(getDatabase());
    done(result.status === 'loaded' ? 'sample-loaded' : 'sample-refused');
  },

  addCourse: async ({ request }) => {
    const form = await request.formData();
    return respond(addCourse(getDatabase(), form.get('name')), 'add', null, 'course-added');
  },

  renameCourse: async ({ request }) => {
    const form = await request.formData();
    const id = courseIdFrom(form);
    if (id === null)
      return fail(404, { action: 'rename', courseId: null, name: '', message: notFoundMessage });
    return respond(
      renameCourse(getDatabase(), id, form.get('name')),
      'rename',
      id,
      'course-renamed'
    );
  },

  archiveCourse: async ({ request }) => {
    const id = courseIdFrom(await request.formData());
    const change =
      id === null ? ({ status: 'not-found' } as const) : archiveCourse(getDatabase(), id);
    if (change.status === 'saved') redirect(303, `/work?notice=course-archived&undo=${id}`);
    return fail(404, { action: 'archive', courseId: id, name: '', message: notFoundMessage });
  },

  restoreCourse: async ({ request }) => {
    const id = courseIdFrom(await request.formData());
    if (id === null)
      return fail(404, { action: 'restore', courseId: null, name: '', message: notFoundMessage });
    return respond(restoreCourse(getDatabase(), id), 'restore', id, 'course-restored');
  }
};
