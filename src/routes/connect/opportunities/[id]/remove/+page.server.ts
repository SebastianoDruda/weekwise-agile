import { error, redirect } from '@sveltejs/kit';
import { getOpportunity, removeOpportunity } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const opportunity = getOpportunity(getDatabase(), idParam(params.id, 'Opportunity'));
  if (!opportunity) error(404, 'Opportunity not found');
  return { opportunity };
};

export const actions: Actions = {
  default: ({ params }) => {
    if (!removeOpportunity(getDatabase(), idParam(params.id, 'Opportunity'))) {
      error(404, 'Opportunity not found');
    }
    redirect(303, '/connect?notice=opportunity-removed#opportunities');
  }
};
