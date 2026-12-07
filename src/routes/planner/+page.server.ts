import { fail, redirect } from '@sveltejs/kit';
import { parseAvailabilityDays } from '#lib/domain/planner/availability.ts';
import { addDays, isIsoDate, todayIso } from '#lib/domain/shared/dates.ts';
import { formatDayShort, startOfWeek, weekDates, weekFromParam } from '#lib/domain/shared/weeks.ts';
import {
  copyPreviousWeek,
  getAvailability,
  saveAvailability
} from '#lib/server/planner/availability.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import {
  listSessions,
  plannableTasks,
  planSession,
  removeSession
} from '#lib/server/planner/planning.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

/** Which popup is open: one day of the week, or the hours of the whole week. */
type Panel = { kind: 'day'; date: string } | { kind: 'hours' } | null;

function panelFrom(url: URL, dates: readonly string[]): Panel {
  const day = url.searchParams.get('day');
  if (day && dates.includes(day)) return { kind: 'day', date: day };
  if (url.searchParams.get('panel') === 'hours') return { kind: 'hours' };
  return null;
}

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const today = todayIso();
  const week = weekFromParam(url.searchParams.get('week'), today);
  const dates = weekDates(week);
  return {
    today,
    week,
    dates,
    panel: panelFrom(url, dates),
    isCurrentWeek: week === startOfWeek(today),
    previousWeek: addDays(week, -7),
    nextWeek: addDays(week, 7),
    availability: Object.fromEntries(getAvailability(db, dates)),
    sessions: listSessions(db, dates[0], dates[6]),
    taskOptions: plannableTasks(db).map((task) => ({
      value: String(task.id),
      label: `${task.title} — ${task.assignmentTitle} (due ${formatDayShort(task.dueDate)})`
    })),
    notice: noticeFrom(url),
    undoSession: undoSessionFrom(url, plannableTasks(db))
  };
};

/** The week a form belongs to (hidden field), checked again on the server. */
function weekFrom(form: FormData): string | null {
  const value = form.get('week');
  return typeof value === 'string' && isIsoDate(value) && startOfWeek(value) === value
    ? value
    : null;
}

/** The day popup to return to after an action started in it, if any. */
function dayFrom(form: FormData): string | null {
  const value = form.get('returnDay');
  return typeof value === 'string' && isIsoDate(value) ? value : null;
}

function back(week: string, notice: string, day: string | null, extra = ''): never {
  redirect(303, `/planner?week=${week}${day ? `&day=${day}` : ''}&notice=${notice}${extra}`);
}

/**
 * Right after a planned session is removed, the notice offers Undo. The address carries what
 * is needed to plan it again (task, day, minutes); it is shown only while that task can still
 * be planned, so an old or edited address never offers something impossible.
 */
function undoSessionFrom(
  url: URL,
  tasks: { id: number; title: string }[]
): { taskId: number; date: string; hours: string; title: string } | null {
  if (url.searchParams.get('notice') !== 'session-removed') return null;
  const [taskId, date, minutes] = (url.searchParams.get('undo') ?? '').split('_');
  const task = tasks.find((t) => t.id === Number(taskId));
  const m = Number(minutes);
  if (!task || !isIsoDate(date ?? '') || !Number.isInteger(m) || m <= 0) return null;
  return { taskId: task.id, date: date!, hours: String(m / 60), title: task.title };
}

export const actions: Actions = {
  /** Fills the empty days of this week from the same weekdays of last week. */
  copyLastWeek: async ({ request }) => {
    const week = weekFrom(await request.formData());
    if (week === null) return fail(400, { action: 'availability', message: 'Unknown week.' });
    const filled = copyPreviousWeek(getDatabase(), weekDates(week));
    back(week, filled > 0 ? 'availability-copied' : 'availability-not-copied', null);
  },

  /** All seven days of a week at once ("Set hours for the week"). */
  saveAvailability: async ({ request }) => {
    const form = await request.formData();
    const week = weekFrom(form);
    if (week === null) return fail(400, { action: 'availability', message: 'Unknown week.' });
    const raw = new Map(weekDates(week).map((date) => [date, form.get(`hours-${date}`)]));
    const change = saveAvailability(getDatabase(), raw);
    if (change.status === 'invalid') {
      return fail(400, {
        action: 'availability',
        dayValues: change.values,
        dayErrors: change.errors
      });
    }
    back(week, 'availability-saved', null);
  },

  /**
   * US-18: the effect of other hours on the week, without saving anything. The page compares
   * the proposed hours with what is saved; "Apply these hours" then saves them explicitly.
   */
  previewAvailability: async ({ request }) => {
    const form = await request.formData();
    const week = weekFrom(form);
    if (week === null) return fail(400, { action: 'availability', message: 'Unknown week.' });
    const result = parseAvailabilityDays(
      new Map(weekDates(week).map((date) => [date, form.get(`hours-${date}`)]))
    );
    if (!result.ok) {
      return fail(400, {
        action: 'availability',
        dayValues: result.values,
        dayErrors: result.errors
      });
    }
    const values: Record<string, string> = {};
    for (const date of weekDates(week)) {
      const typed = form.get(`hours-${date}`);
      values[date] = typeof typed === 'string' ? typed : '';
    }
    return {
      action: 'preview',
      week,
      dayValues: values,
      proposed: Object.fromEntries(result.minutes)
    };
  },

  /** One day, from the day popup. Empty clears the day back to "not set". */
  saveDay: async ({ request }) => {
    const form = await request.formData();
    const date = dayFrom(form);
    if (date === null) return fail(400, { action: 'day', message: 'Unknown day.' });
    const change = saveAvailability(getDatabase(), new Map([[date, form.get('hours')]]));
    if (change.status === 'invalid') {
      return fail(400, {
        action: 'day',
        dayValue: change.values[date] ?? '',
        dayError: change.errors[date] ?? ''
      });
    }
    back(startOfWeek(date), 'availability-saved', date);
  },

  planSession: async ({ request }) => {
    const form = await request.formData();
    const week = weekFrom(form);
    const change = planSession(getDatabase(), Object.fromEntries(form));
    if (change.status === 'saved') {
      // Show the week of the planned day, and its popup again when planning started there.
      const date = change.session.date;
      back(startOfWeek(date), 'session-planned', dayFrom(form) ? date : null);
    }
    if (change.status === 'invalid') {
      return fail(400, { action: 'plan', week, values: change.values, errors: change.errors });
    }
    return fail(404, { action: 'plan', message: 'Unknown task.' });
  },

  removeSession: async ({ request }) => {
    const form = await request.formData();
    const week = weekFrom(form) ?? '';
    const id = Number(form.get('sessionId'));
    const result =
      Number.isInteger(id) && id > 0
        ? removeSession(getDatabase(), id)
        : ({ status: 'not-found' } as const);
    // Removing something that is already gone is not an error: the plan is up to date.
    const undo =
      result.status === 'removed'
        ? `&undo=${result.session.taskId}_${result.session.date}_${result.session.minutes}`
        : '';
    back(week, 'session-removed', dayFrom(form), undo);
  }
};
