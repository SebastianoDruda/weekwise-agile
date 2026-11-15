import { error } from '@sveltejs/kit';
import { getAssignment } from '#lib/server/assignments.ts';
import { getDatabase } from '#lib/server/database.ts';
import { idParam } from '#lib/server/params.ts';
import { noticeFrom } from '#lib/notices.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, url }) => {
  const assignment = getAssignment(getDatabase(), idParam(params.id, 'Assignment'));
  if (!assignment) error(404, 'Assignment not found');
  return { assignment, notice: noticeFrom(url) };
};
