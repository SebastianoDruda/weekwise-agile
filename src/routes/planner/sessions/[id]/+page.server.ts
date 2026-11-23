import { error, fail, redirect } from '@sveltejs/kit';
import { startOfWeek } from '#lib/domain/shared/weeks.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { getSession, updateSession } from '#lib/server/planner/planning.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const session = getSession(getDatabase(), idParam(params.id, 'Planned session'));
  if (!session) error(404, 'Planned session not found');
  return { session, week: startOfWeek(session.date) };
};

export const actions: Actions = {
  default: async ({ params, request }) => {
    const id = idParam(params.id, 'Planned session');
    const form = Object.fromEntries(await request.formData());
    const change = updateSession(getDatabase(), id, { date: form.date, hours: form.hours });
    if (change.status === 'saved') {
      redirect(303, `/planner?week=${startOfWeek(change.session.date)}&notice=session-saved`);
    }
    if (change.status === 'not-found') error(404, 'Planned session not found');
    return fail(400, { values: change.values, errors: change.errors });
  }
};
