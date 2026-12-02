import { todayIso } from '#lib/domain/shared/dates.ts';
import { listInvitations } from '#lib/server/connect/invitations.ts';
import { listOpportunities } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  return {
    today: todayIso(),
    invitations: listInvitations(db),
    opportunities: listOpportunities(db),
    notice: noticeFrom(url)
  };
};
