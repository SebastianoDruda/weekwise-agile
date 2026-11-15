import { redirect } from '@sveltejs/kit';
import { getDatabase } from '#lib/server/database.ts';
import { dataSummary, removeSampleData } from '#lib/server/sample-data.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
  return { summary: dataSummary(getDatabase()) };
};

export const actions: Actions = {
  remove: () => {
    removeSampleData(getDatabase());
    redirect(303, '/work?notice=sample-removed');
  }
};
