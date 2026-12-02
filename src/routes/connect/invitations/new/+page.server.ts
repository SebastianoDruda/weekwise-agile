import { fail, redirect } from '@sveltejs/kit';
import { draftFromAssignment } from '#lib/domain/connect/invitations.ts';
import {
  assignmentOptions,
  createInvitation,
  invitationAssignment
} from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const options = assignmentOptions(db);
  // "Invite classmates" on an assignment page starts from that assignment (?assignment=<id>).
  const requested = url.searchParams.get('assignment') ?? '';
  const offered = options.some((option) => option.value === requested);
  const assignment = offered ? invitationAssignment(db, Number(requested)) : undefined;
  return { assignmentOptions: options, draft: draftFromAssignment(assignment ?? null) };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const form = Object.fromEntries(await request.formData());
    const change = createInvitation(getDatabase(), form);
    if (change.status === 'saved') {
      redirect(303, `/connect/invitations/${change.invitation.id}?notice=invitation-added`);
    }
    if (change.status === 'invalid') {
      return fail(400, { values: change.values, errors: change.errors });
    }
    return fail(404, { values: null, errors: {} });
  }
};
