import { parseEffort, type EffortMinutes } from '#lib/domain/shared/effort.ts';
import { normalizeText } from '#lib/domain/shared/text.ts';

export const TASK_TITLE_MAX_LENGTH = 120;
/** Keeps a single assignment manageable; a longer list should be split into assignments. */
export const MAX_TASKS_PER_ASSIGNMENT = 50;

/** Valid, normalized task data ready to be saved. */
export interface TaskInput {
  title: string;
  /** Estimated effort in whole minutes, or null when unknown. */
  effortMinutes: EffortMinutes;
}

export type TaskFormField = 'title' | 'effortHours';
export type TaskFormValues = Record<TaskFormField, string>;

export type TaskValidation =
  | { ok: true; value: TaskInput }
  | { ok: false; values: TaskFormValues; errors: Partial<Record<TaskFormField, string>> };

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw : '';
}

/** Validates a task entered by the student: a title and an optional effort in hours. */
export function validateTask(raw: Partial<Record<TaskFormField, unknown>>): TaskValidation {
  const values: TaskFormValues = { title: text(raw.title), effortHours: text(raw.effortHours) };
  const errors: Partial<Record<TaskFormField, string>> = {};

  const title = normalizeText(values.title);
  if (title === '') errors.title = 'Enter a task.';
  else if (title.length > TASK_TITLE_MAX_LENGTH) {
    errors.title = `Use at most ${TASK_TITLE_MAX_LENGTH} characters (this task has ${title.length}).`;
  }

  const effort = parseEffort(values.effortHours);
  if (!effort.ok) errors.effortHours = effort.message;

  if (Object.keys(errors).length > 0 || !effort.ok) return { ok: false, values, errors };
  return { ok: true, value: { title, effortMinutes: effort.minutes } };
}

export type MoveDirection = 'up' | 'down';

export function isMoveDirection(value: unknown): value is MoveDirection {
  return value === 'up' || value === 'down';
}
