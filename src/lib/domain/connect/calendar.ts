import { addDays, isIsoDate, MAX_YEAR, MIN_YEAR, type IsoDate } from '#lib/domain/shared/dates.ts';
import { categoryLabel, type Opportunity } from './opportunities.ts';

/**
 * Calendar files for saved opportunities (US-19), in the iCalendar format (RFC 5545) that every
 * calendar app can import, so no online account is needed. The file has one all-day event on
 * the date the student chose and deliberately no alarm: Weekwise never promises a reminder.
 */

/** Checks the date chosen for the calendar entry; returns an error message or null. */
export function calendarDateError(date: string): string | null {
  if (date === '') return 'Choose the date to put in your calendar.';
  if (!isIsoDate(date))
    return 'Enter a real date in the format YYYY-MM-DD, for example 2027-01-15.';
  const year = Number(date.slice(0, 4));
  if (year < MIN_YEAR || year > MAX_YEAR) {
    return `Enter a date between the years ${MIN_YEAR} and ${MAX_YEAR}.`;
  }
  return null;
}

/** Escapes text for an iCalendar property value (RFC 5545, 3.3.11). */
export function escapeText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/**
 * Folds a content line so no line is longer than 75 bytes (RFC 5545, 3.1). Continuation lines
 * start with one space. Multi-byte characters are never split.
 */
export function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + size > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
    }
    current += char;
    bytes += size;
  }
  parts.push(current);
  return parts.join('\r\n ');
}

const compactDate = (date: IsoDate) => date.replaceAll('-', '');

/** A UTC timestamp such as 20261203T101500Z. */
function stamp(now: Date): string {
  return now
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

/** A file name for the download: the title in safe characters and the date. */
export function calendarFileName(title: string, date: IsoDate): string {
  const slug = title
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50)
    .replace(/-+$/, '');
  return `${slug || 'opportunity'}-${date}.ics`;
}

/** The calendar file for one opportunity on the chosen date. */
export function opportunityCalendar(
  opportunity: Pick<Opportunity, 'id' | 'title' | 'category' | 'deadline' | 'link' | 'notes'>,
  date: IsoDate,
  now: Date
): string {
  const description = [
    `${categoryLabel(opportunity.category)} saved in Weekwise.`,
    opportunity.deadline ? `Deadline: ${opportunity.deadline}.` : 'No deadline saved.',
    opportunity.link ? `Link: ${opportunity.link}` : '',
    opportunity.notes
  ]
    .filter((part) => part !== '')
    .join('\n');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Weekwise//Weekwise//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    // Stable per opportunity and date: importing the file again updates the same entry.
    `UID:weekwise-opportunity-${opportunity.id}-${compactDate(date)}@weekwise.local`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART;VALUE=DATE:${compactDate(date)}`,
    `DTEND;VALUE=DATE:${compactDate(addDays(date, 1))}`,
    `SUMMARY:${escapeText(opportunity.title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    ...(opportunity.link ? [`URL:${opportunity.link}`] : []),
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

export interface WeekCalendarSession {
  id: number;
  date: IsoDate;
  minutes: number;
  taskTitle: string;
  assignmentTitle: string;
  courseName: string;
}

export interface WeekCalendarDeadline {
  id: number;
  title: string;
  courseName: string;
  dueDate: IsoDate;
}

/**
 * One calendar file with a week's planned sessions and the deadlines due that week. Sessions
 * have a day but no clock time, so every entry is an all-day entry; there are no alarms, as in
 * US-19. UIDs are stable, so importing the file again updates the same entries.
 */
export function weekCalendar(
  sessions: readonly WeekCalendarSession[],
  deadlines: readonly WeekCalendarDeadline[],
  now: Date
): string {
  const event = (uid: string, date: IsoDate, summary: string, description: string) => [
    'BEGIN:VEVENT',
    `UID:${uid}@weekwise.local`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART;VALUE=DATE:${compactDate(date)}`,
    `DTEND;VALUE=DATE:${compactDate(addDays(date, 1))}`,
    `SUMMARY:${escapeText(summary)}`,
    `DESCRIPTION:${escapeText(description)}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT'
  ];
  const hours = (minutes: number) =>
    minutes % 60 === 0 ? `${minutes / 60} h` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Weekwise//Weekwise//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...sessions.flatMap((s) =>
      event(
        `weekwise-session-${s.id}`,
        s.date,
        `Study: ${s.taskTitle} (${hours(s.minutes)})`,
        `Planned in Weekwise for ${s.assignmentTitle} · ${s.courseName}.`
      )
    ),
    ...deadlines.flatMap((d) =>
      event(
        `weekwise-deadline-${d.id}`,
        d.dueDate,
        `Due: ${d.title}`,
        `Deadline saved in Weekwise for ${d.courseName}.`
      )
    ),
    'END:VCALENDAR'
  ];
  return lines.map(foldLine).join('\r\n') + '\r\n';
}
