/**
 * Confirmation messages shown after an action redirects back to a page
 * (Post/Redirect/Get, so refreshing the page never repeats the action).
 * Only known keys are displayed; anything else in the URL is ignored.
 */
export const notices = {
  'sample-loaded':
    'Sample data loaded. These courses, assignments and opportunities are fictional examples marked "Sample".',
  'sample-refused':
    'Sample data was not loaded because you already have saved information. Nothing was changed.',
  'sample-removed': 'Sample data removed. Your own information was not changed.',
  'course-added': 'Course added.',
  'course-renamed': 'Course renamed.',
  'course-archived':
    'Course archived. Nothing was deleted: you can find it under “Archived courses” and restore it.',
  'course-restored': 'Course restored.',
  'assignment-added': 'Assignment added.',
  'assignment-saved': 'Changes saved.',
  'task-added': 'Task added.',
  'task-saved': 'Task saved.',
  'backup-restored': 'Backup restored. Your data now matches the backup file.',
  'availability-saved': 'Available study time saved.',
  'availability-copied':
    'Available time copied from last week into the days that had none. Days you had already set were not changed.',
  'availability-not-copied':
    'Nothing was copied: last week has no available time for the days that are still empty.',
  'session-planned': 'Task planned.',
  'session-saved': 'Plan changed.',
  'session-removed': 'Removed from the plan. The task itself was not changed.',
  'task-removed': 'Task removed. The assignment and its other tasks were not changed.',
  'assignment-done':
    'Assignment marked as done. It no longer appears in deadlines, suggestions or the Planner.',
  'assignment-reopened': 'Assignment reopened.',
  'assignment-removed': 'Assignment deleted. Your courses and other assignments were not changed.',
  'course-removed': 'Course deleted. It had no assignments, so nothing else was changed.',
  'invitation-added': 'Invitation saved as a draft on this device. Nothing has been sent.',
  'invitation-saved': 'Invitation saved. Nothing has been sent.',
  'invitation-removed': 'Invitation deleted. Your assignments were not changed.',
  'opportunity-added': 'Opportunity saved.',
  'opportunity-saved': 'Changes saved.',
  'opportunity-removed': 'Opportunity deleted.',
  'interests-saved':
    'Interests saved. They stay on this device and are only compared with your tags.'
} as const;

export type NoticeKey = keyof typeof notices;

export function noticeFrom(url: URL): string | null {
  const key = url.searchParams.get('notice');
  return key !== null && Object.hasOwn(notices, key) ? notices[key as NoticeKey] : null;
}
