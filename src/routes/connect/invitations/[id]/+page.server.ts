import { error } from '@sveltejs/kit';
import { getInvitation } from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, url }) => {
  const invitation = getInvitation(getDatabase(), idParam(params.id, 'Invitation'));
  if (!invitation) error(404, 'Invitation not found');
  return { invitation, notice: noticeFrom(url) };
};
