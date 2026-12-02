import { error, fail, redirect } from '@sveltejs/kit';
import { invitationToForm } from '#lib/domain/connect/invitations.ts';
import {
  assignmentOptions,
  getInvitation,
  updateInvitation
} from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const db = getDatabase();
  const invitation = getInvitation(db, idParam(params.id, 'Invitation'));
  if (!invitation) error(404, 'Invitation not found');
  return {
    invitation,
    values: invitationToForm(invitation),
    assignmentOptions: assignmentOptions(db, invitation.assignment?.id ?? null)
  };
};

export const actions: Actions = {
  default: async ({ params, request }) => {
    const id = idParam(params.id, 'Invitation');
    const change = updateInvitation(
      getDatabase(),
      id,
      Object.fromEntries(await request.formData())
    );
    if (change.status === 'saved')
      redirect(303, `/connect/invitations/${id}?notice=invitation-saved`);
    if (change.status === 'not-found') error(404, 'Invitation not found');
    return fail(400, { values: change.values, errors: change.errors });
  }
};
