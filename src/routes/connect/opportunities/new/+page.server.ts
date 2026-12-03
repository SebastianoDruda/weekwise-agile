import { fail, redirect } from '@sveltejs/kit';
import { createOpportunity } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request }) => {
    const change = createOpportunity(getDatabase(), Object.fromEntries(await request.formData()));
    if (change.status === 'saved') redirect(303, '/connect?notice=opportunity-added#opportunities');
    if (change.status === 'invalid') {
      return fail(400, { values: change.values, errors: change.errors });
    }
    return fail(404, { values: null, errors: {} });
  }
};
