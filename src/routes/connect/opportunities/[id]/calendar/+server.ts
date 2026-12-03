import { error, redirect } from '@sveltejs/kit';
import {
  calendarDateError,
  calendarFileName,
  opportunityCalendar
} from '#lib/domain/connect/calendar.ts';
import { getOpportunity } from '#lib/server/connect/opportunities.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import { idParam } from '#lib/server/shared/params.ts';
import type { RequestHandler } from './$types';

/**
 * Downloads a calendar file (.ics) with the opportunity on the chosen date (US-19). A plain GET
 * form leads here, so it works without JavaScript and without any online account. An invalid
 * date goes back to the opportunity page, which explains the problem.
 */
export const GET: RequestHandler = ({ params, url }) => {
  const id = idParam(params.id, 'Opportunity');
  const opportunity = getOpportunity(getDatabase(), id);
  if (!opportunity) error(404, 'Opportunity not found');

  const date = (url.searchParams.get('date') ?? '').trim();
  if (calendarDateError(date) !== null) {
    redirect(
      303,
      `/connect/opportunities/${id}?calendar-date=${encodeURIComponent(date)}#calendar`
    );
  }
  return new Response(opportunityCalendar(opportunity, date, new Date()), {
    headers: {
      'content-type': 'text/calendar; charset=utf-8',
      'content-disposition': `attachment; filename="${calendarFileName(opportunity.title, date)}"`,
      'cache-control': 'no-store'
    }
  });
};
