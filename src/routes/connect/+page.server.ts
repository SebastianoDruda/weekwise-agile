import { listInvitations } from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  return { invitations: listInvitations(getDatabase()), notice: noticeFrom(url) };
};
