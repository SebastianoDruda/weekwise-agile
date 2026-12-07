import { error, fail, redirect } from '@sveltejs/kit';
import { todayIso } from '#lib/domain/shared/dates.ts';
import { isMoveDirection } from '#lib/domain/work/tasks.ts';
import { getAssignment, setAssignmentDone } from '#lib/server/work/assignments.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import { listSessionsOfAssignment } from '#lib/server/planner/planning.ts';
import { formatProgress, taskProgress } from '#lib/domain/work/progress.ts';
import {
  addTask,
  getTask,
  listTasks,
  moveTask,
  setTaskDone,
  updateTask
} from '#lib/server/work/tasks.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, url }) => {
  const db = getDatabase();
  const assignment = getAssignment(db, idParam(params.id, 'Assignment'));
  if (!assignment) error(404, 'Assignment not found');
  return {
    assignment,
    tasks: listTasks(db, assignment.id),
    sessions: listSessionsOfAssignment(db, assignment.id),
    today: todayIso(),
    notice: noticeFrom(url)
  };
};

const taskGoneMessage = 'This task no longer exists. The list below is up to date.';

/** Reads the hidden task id of a row form; returns null if it is not a positive integer. */
function taskIdFrom(form: FormData): number | null {
  const id = Number(form.get('taskId'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** The task with this id, but only if it belongs to the assignment of the page. */
function ownTask(assignmentId: number, taskId: number | null) {
  if (taskId === null) return undefined;
  const task = getTask(getDatabase(), taskId);
  return task?.assignmentId === assignmentId ? task : undefined;
}

export const actions: Actions = {
  setDone: async ({ params, request }) => {
    const assignmentId = idParam(params.id, 'Assignment');
    const done = (await request.formData()).get('done') === 'true';
    const change = setAssignmentDone(getDatabase(), assignmentId, done);
    if (change.status === 'not-found') error(404, 'Assignment not found');
    redirect(
      303,
      `/work/assignments/${assignmentId}?notice=${done ? 'assignment-done' : 'assignment-reopened'}`
    );
  },

  addTask: async ({ params, request }) => {
    const assignmentId = idParam(params.id, 'Assignment');
    const form = Object.fromEntries(await request.formData());
    const change = addTask(getDatabase(), assignmentId, form);
    if (change.status === 'saved') {
      redirect(303, `/work/assignments/${assignmentId}?notice=task-added#tasks`);
    }
    if (change.status === 'not-found') error(404, 'Assignment not found');
    if (change.status === 'limit') {
      return fail(400, { action: 'add', taskId: null, message: change.message });
    }
    return fail(400, { action: 'add', taskId: null, values: change.values, errors: change.errors });
  },

  updateTask: async ({ params, request }) => {
    const assignmentId = idParam(params.id, 'Assignment');
    const form = await request.formData();
    const task = ownTask(assignmentId, taskIdFrom(form));
    if (!task) return fail(404, { action: 'update', taskId: null, message: taskGoneMessage });
    const change = updateTask(getDatabase(), task.id, Object.fromEntries(form));
    if (change.status === 'saved') {
      redirect(303, `/work/assignments/${assignmentId}?notice=task-saved#tasks`);
    }
    if (change.status === 'invalid') {
      return fail(400, {
        action: 'update',
        taskId: task.id,
        values: change.values,
        errors: change.errors
      });
    }
    return fail(404, { action: 'update', taskId: null, message: taskGoneMessage });
  },

  /** Answers without a redirect, so keyboard focus can stay on the moved task's button. */
  moveTask: async ({ params, request }) => {
    const assignmentId = idParam(params.id, 'Assignment');
    const form = await request.formData();
    const direction = form.get('direction');
    const task = ownTask(assignmentId, taskIdFrom(form));
    if (!task || !isMoveDirection(direction)) {
      return fail(404, { action: 'move', taskId: null, message: taskGoneMessage });
    }
    const result = moveTask(getDatabase(), task.id, direction);
    if (result.status === 'not-found') {
      return fail(404, { action: 'move', taskId: null, message: taskGoneMessage });
    }
    const where = `It is now task ${result.task.position} of ${result.total}.`;
    return {
      action: 'move',
      taskId: task.id,
      direction,
      moved: `${result.status === 'moved' ? 'Moved' : 'Not moved:'} “${task.title}”. ${where}`
    };
  },

  /** Marks a task as done or reopens it; answers without a redirect to keep keyboard focus. */
  toggleTask: async ({ params, request }) => {
    const assignmentId = idParam(params.id, 'Assignment');
    const form = await request.formData();
    const task = ownTask(assignmentId, taskIdFrom(form));
    const done = form.get('done') === 'true';
    if (!task || setTaskDone(getDatabase(), task.id, done).status !== 'saved') {
      return fail(404, { action: 'toggle', taskId: null, message: taskGoneMessage });
    }
    const progress = formatProgress(taskProgress(listTasks(getDatabase(), assignmentId)));
    return {
      action: 'toggle',
      taskId: task.id,
      moved: `${done ? 'Done' : 'Reopened'}: “${task.title}”. ${progress}.`
    };
  }
};
