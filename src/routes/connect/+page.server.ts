import {
  allTags,
  filterFromParams,
  filterOpportunities
} from '#lib/domain/connect/opportunities.ts';
import { todayIso } from '#lib/domain/shared/dates.ts';
import { listInvitations } from '#lib/server/connect/invitations.ts';
import { listOpportunities } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const today = todayIso();
  const opportunities = listOpportunities(db);
  // US-16: the filter lives in the address (a GET form), so it works without JavaScript and a
  // filtered list can be bookmarked or reloaded.
  const filter = filterFromParams(url.searchParams);
  return {
    today,
    invitations: listInvitations(db),
    opportunityCount: opportunities.length,
    opportunities: filterOpportunities(opportunities, filter, today),
    tags: allTags(opportunities),
    filter,
    notice: noticeFrom(url)
  };
};
