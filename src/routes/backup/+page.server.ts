import { fail, redirect } from '@sveltejs/kit';
import { MAX_BACKUP_BYTES, parseBackupText } from '#lib/domain/backup/backup.ts';
import {
  currentSummary,
  holdForConfirmation,
  restoreBackup,
  takeConfirmed
} from '#lib/server/backup/backup.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => ({
  current: currentSummary(getDatabase()),
  notice: noticeFrom(url)
});

export const actions: Actions = {
  /** Step 1: read and check the file completely. Nothing is changed yet. */
  check: async ({ request }) => {
    const file = (await request.formData()).get('file');
    if (!(file instanceof File) || file.size === 0) {
      return fail(400, { step: 'check', message: 'Choose a backup file first.' });
    }
    if (file.size > MAX_BACKUP_BYTES) {
      return fail(400, {
        step: 'check',
        message: 'This file is too large to be a Weekwise backup.'
      });
    }
    const result = parseBackupText(await file.text());
    if (!result.ok) {
      return fail(400, {
        step: 'check',
        message: `${result.message} Nothing was changed.`
      });
    }
    return {
      step: 'confirm',
      token: holdForConfirmation(result.backup),
      fileName: file.name,
      exportedAt: result.backup.exportedAt,
      summary: result.summary
    };
  },

  /** Step 2: after confirmation, replace all data with the checked backup in one transaction. */
  restore: async ({ request }) => {
    const backup = takeConfirmed((await request.formData()).get('token'));
    if (!backup) {
      return fail(400, {
        step: 'check',
        message: 'The checked file is no longer available. Choose it again. Nothing was changed.'
      });
    }
    restoreBackup(getDatabase(), backup);
    redirect(303, '/backup?notice=backup-restored');
  }
};
