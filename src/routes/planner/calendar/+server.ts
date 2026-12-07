import { weekCalendar } from '#lib/domain/connect/calendar.ts';
import { todayIso } from '#lib/domain/shared/dates.ts';
import { weekDates, weekFromParam } from '#lib/domain/shared/weeks.ts';
import { listSessions } from '#lib/server/planner/planning.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { listAssignments } from '#lib/server/work/assignments.ts';
import type { RequestHandler } from './$types';

/**
 * Downloads one calendar file (.ics) with the week's planned sessions and the open deadlines
 * due that week, so they can be added to any calendar app without an online account.
 */
export const GET: RequestHandler = ({ url }) => {
  const db = getDatabase();
  const week = weekFromParam(url.searchParams.get('week'), todayIso());
  const dates = weekDates(week);
  const deadlines = listAssignments(db).filter(
    (a) =>
      !a.courseArchived && a.completedAt === null && a.dueDate >= dates[0] && a.dueDate <= dates[6]
  );
  const body = weekCalendar(listSessions(db, dates[0], dates[6]), deadlines, new Date());
  return new Response(body, {
    headers: {
      'content-type': 'text/calendar; charset=utf-8',
      'content-disposition': `attachment; filename="weekwise-week-${week}.ics"`,
      'cache-control': 'no-store'
    }
  });
};
