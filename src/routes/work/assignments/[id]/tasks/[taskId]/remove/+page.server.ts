import { error, redirect } from '@sveltejs/kit';
import { listSessionsOfAssignment } from '#lib/server/planner/planning.ts';
import { getAssignment } from '#lib/server/work/assignments.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { getTask, removeTask } from '#lib/server/work/tasks.ts';
import type { Actions, PageServerLoad } from './$types';

function load_(params: { id: string; taskId: string }) {
  const db = getDatabase();
  const assignment = getAssignment(db, idParam(params.id, 'Assignment'));
  const task = getTask(db, idParam(params.taskId, 'Task'));
  if (!assignment || !task || task.assignmentId !== assignment.id) error(404, 'Task not found');
  const plannedSessions = listSessionsOfAssignment(db, assignment.id).filter(
    (session) => session.taskId === task.id
  );
  return { assignment, task, plannedSessions };
}

export const load: PageServerLoad = ({ params }) => load_(params);

export const actions: Actions = {
  default: ({ params }) => {
    const { assignment, task } = load_(params);
    removeTask(getDatabase(), task.id);
    redirect(303, `/work/assignments/${assignment.id}?notice=task-removed#tasks`);
  }
};
