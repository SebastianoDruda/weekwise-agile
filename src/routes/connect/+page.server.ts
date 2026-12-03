import { fail, redirect } from '@sveltejs/kit';
import {
  describeMatches,
  matchInterests,
  validateInterests
} from '#lib/domain/connect/interests.ts';
import {
  allTags,
  filterFromParams,
  filterOpportunities
} from '#lib/domain/connect/opportunities.ts';
import { todayIso } from '#lib/domain/shared/dates.ts';
import { listInterests, saveInterests } from '#lib/server/connect/interests.ts';
import { listInvitations } from '#lib/server/connect/invitations.ts';
import { listOpportunities } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const today = todayIso();
  const opportunities = listOpportunities(db);
  // US-16: the filter lives in the address (a GET form), so it works without JavaScript and a
  // filtered list can be bookmarked or reloaded.
  const filter = filterFromParams(url.searchParams);
  // US-20: every opportunity is compared with the interests on this device; each match names
  // the shared tags, and a missing match says why.
  const interests = listInterests(db);
  const withMatch = filterOpportunities(opportunities, filter, today).map((opportunity) => ({
    ...opportunity,
    match: matchInterests(opportunity.tags, interests)
  }));
  const matched = opportunities.filter(
    (o) => (matchInterests(o.tags, interests)?.shared.length ?? 0) > 0
  ).length;
  return {
    today,
    invitations: listInvitations(db),
    opportunityCount: opportunities.length,
    opportunities: withMatch,
    tags: allTags(opportunities),
    filter,
    interests,
    matchSummary:
      interests.length > 0 && opportunities.length > 0
        ? describeMatches(matched, opportunities.length)
        : null,
    notice: noticeFrom(url)
  };
};

export const actions: Actions = {
  saveInterests: async ({ request }) => {
    const result = validateInterests((await request.formData()).get('interests'));
    if (!result.ok) return fail(400, { interests: result.value, error: result.error });
    saveInterests(getDatabase(), result.interests);
    redirect(303, '/connect?notice=interests-saved#interests');
  }
};
