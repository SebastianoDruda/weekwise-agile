import { error, redirect } from '@sveltejs/kit';
import { getInvitation, removeInvitation } from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const invitation = getInvitation(getDatabase(), idParam(params.id, 'Invitation'));
  if (!invitation) error(404, 'Invitation not found');
  return { invitation };
};

export const actions: Actions = {
  default: ({ params }) => {
    if (!removeInvitation(getDatabase(), idParam(params.id, 'Invitation'))) {
      error(404, 'Invitation not found');
    }
    redirect(303, '/connect?notice=invitation-removed');
  }
};
