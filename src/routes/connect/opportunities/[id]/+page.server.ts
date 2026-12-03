import { error, fail, redirect } from '@sveltejs/kit';
import { calendarDateError } from '#lib/domain/connect/calendar.ts';
import { opportunityToForm } from '#lib/domain/connect/opportunities.ts';
import { getOpportunity, updateOpportunity } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, url }) => {
  const opportunity = getOpportunity(getDatabase(), idParam(params.id, 'Opportunity'));
  if (!opportunity) error(404, 'Opportunity not found');
  // US-19: a date the calendar download refused comes back here to be explained.
  const typedDate = url.searchParams.get('calendar-date');
  return {
    opportunity,
    values: opportunityToForm(opportunity),
    calendar: {
      date: typedDate ?? opportunity.deadline ?? '',
      error: typedDate === null ? null : calendarDateError(typedDate)
    }
  };
};

export const actions: Actions = {
  default: async ({ params, request }) => {
    const id = idParam(params.id, 'Opportunity');
    const change = updateOpportunity(
      getDatabase(),
      id,
      Object.fromEntries(await request.formData())
    );
    if (change.status === 'saved') redirect(303, '/connect?notice=opportunity-saved#opportunities');
    if (change.status === 'not-found') error(404, 'Opportunity not found');
    return fail(400, { values: change.values, errors: change.errors });
  }
};
