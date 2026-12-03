import { error, fail } from '@sveltejs/kit';
import { isShareAction } from '#lib/domain/connect/invitations.ts';
import { getInvitation, recordShare } from '#lib/server/connect/invitations.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, url }) => {
  const invitation = getInvitation(getDatabase(), idParam(params.id, 'Invitation'));
  if (!invitation) error(404, 'Invitation not found');
  return { invitation, notice: noticeFrom(url) };
};

export const actions: Actions = {
  /**
   * Records that the student copied the text or passed it to the share menu (US-14). Called by
   * the page's script after the browser confirmed the action; it answers without a redirect.
   */
  share: async ({ params, request }) => {
    const action = (await request.formData()).get('action');
    if (!isShareAction(action)) return fail(400, { recorded: null });
    if (!recordShare(getDatabase(), idParam(params.id, 'Invitation'), action)) {
      error(404, 'Invitation not found');
    }
    return { recorded: action };
  }
};
