import { fail, redirect } from '@sveltejs/kit';
import { addDays, isIsoDate, todayIso } from '#lib/domain/dates.ts';
import { startOfWeek, weekDates, weekFromParam } from '#lib/domain/weeks.ts';
import { getAvailability, saveAvailability } from '#lib/server/availability.ts';
import { getDatabase } from '#lib/server/database.ts';
import { listSessions, plannableTasks, planSession, removeSession } from '#lib/server/planning.ts';
import { formatDayShort } from '#lib/domain/weeks.ts';
import { noticeFrom } from '#lib/ui/notices.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const db = getDatabase();
  const today = todayIso();
  const week = weekFromParam(url.searchParams.get('week'), today);
  const dates = weekDates(week);
  return {
    today,
    week,
    dates,
    isCurrentWeek: week === startOfWeek(today),
    previousWeek: addDays(week, -7),
    nextWeek: addDays(week, 7),
    availability: Object.fromEntries(getAvailability(db, dates)),
    sessions: listSessions(db, dates[0], dates[6]),
    taskOptions: plannableTasks(db).map((task) => ({
      value: String(task.id),
      label: `${task.title} — ${task.assignmentTitle} (due ${formatDayShort(task.dueDate)})`
    })),
    notice: noticeFrom(url)
  };
};

/** The week a form belongs to (hidden field), checked again on the server. */
function weekFrom(form: FormData): string | null {
  const value = form.get('week');
  return typeof value === 'string' && isIsoDate(value) && startOfWeek(value) === value
    ? value
    : null;
}

export const actions: Actions = {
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
    redirect(303, `/planner?week=${week}&notice=availability-saved`);
  },

  planSession: async ({ request }) => {
    const form = await request.formData();
    const week = weekFrom(form);
    const change = planSession(getDatabase(), Object.fromEntries(form));
    if (change.status === 'saved') {
      // Show the week of the planned day, which is the selected week unless the date was typed.
      redirect(303, `/planner?week=${startOfWeek(change.session.date)}&notice=session-planned`);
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
    if (Number.isInteger(id) && id > 0) removeSession(getDatabase(), id);
    // Removing something that is already gone is not an error: the plan below is up to date.
    redirect(303, `/planner?week=${week}&notice=session-removed`);
  }
};
