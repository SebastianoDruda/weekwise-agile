import { redirect } from '@sveltejs/kit';
import { getDatabase } from '#lib/server/database.ts';
import { listCourses } from '#lib/server/courses.ts';
import { dataSummary, loadSampleData } from '#lib/server/sample-data.ts';
import { noticeFrom } from '#lib/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  return {
    courses: listCourses(db),
    summary: dataSummary(db),
    notice: noticeFrom(url)
  };
};

export const actions: Actions = {
  loadSample: () => {
    const result = loadSampleData(getDatabase());
    const notice = result.status === 'loaded' ? 'sample-loaded' : 'sample-refused';
    redirect(303, `/work?notice=${notice}`);
  }
};
