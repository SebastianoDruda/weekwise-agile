import { error, redirect } from '@sveltejs/kit';
import { listInvitations } from '#lib/server/connect/invitations.ts';
import { listSessionsOfAssignment } from '#lib/server/planner/planning.ts';
import { getAssignment, removeAssignment } from '#lib/server/work/assignments.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { listTasks } from '#lib/server/work/tasks.ts';
import type { Actions, PageServerLoad } from './$types';

function load_(params: { id: string }) {
  const db = getDatabase();
  const assignment = getAssignment(db, idParam(params.id, 'Assignment'));
  if (!assignment) error(404, 'Assignment not found');
  return {
    assignment,
    tasks: listTasks(db, assignment.id).length,
    sessions: listSessionsOfAssignment(db, assignment.id).length,
    invitations: listInvitations(db).filter((i) => i.assignment?.id === assignment.id).length
  };
}

export const load: PageServerLoad = ({ params }) => load_(params);

export const actions: Actions = {
  default: ({ params }) => {
    const { assignment } = load_(params);
    removeAssignment(getDatabase(), assignment.id);
    redirect(303, '/work?notice=assignment-removed');
  }
};
