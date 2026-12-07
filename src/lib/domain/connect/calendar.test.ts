import { describe, expect, it } from 'vitest';
import {
  calendarDateError,
  calendarFileName,
  escapeText,
  foldLine,
  opportunityCalendar,
  weekCalendar
} from './calendar.ts';

const opportunity = {
  id: 7,
  title: 'Career fair; Bolzano, hall A',
  category: 'event' as const,
  deadline: '2026-12-20',
  link: 'https://example.org/fair',
  notes: 'Bring CVs\nand a pen'
};
const now = new Date('2026-12-03T10:15:30.123Z');

/** The file with folded lines joined again, as a calendar app reads it. */
const unfold = (ics: string) => ics.replace(/\r\n /g, '');

describe('US-19 save an opportunity to my calendar', () => {
  it('puts the selected date in the file as one all-day event', () => {
    const ics = unfold(opportunityCalendar(opportunity, '2026-12-18', now));
    expect(ics).toContain('DTSTART;VALUE=DATE:20261218\r\n');
    expect(ics).toContain('DTEND;VALUE=DATE:20261219\r\n');
    expect(ics).toContain('DTSTAMP:20261203T101530Z\r\n');
    expect(ics).toContain('UID:weekwise-opportunity-7-20261218@weekwise.local\r\n');
  });

  it('is a complete iCalendar file with CRLF line endings', () => {
    const ics = opportunityCalendar(opportunity, '2026-12-18', now);
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true);
    expect(ics.endsWith('END:VEVENT\r\nEND:VCALENDAR\r\n')).toBe(true);
    expect(ics.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
  });

  it('promises no notification: the file has no alarm', () => {
    const ics = opportunityCalendar(opportunity, '2026-12-18', now);
    expect(ics).not.toContain('VALARM');
    expect(ics).not.toMatch(/remind/i);
  });

  it('escapes text and keeps the details', () => {
    const ics = unfold(opportunityCalendar(opportunity, '2026-12-18', now));
    expect(ics).toContain('SUMMARY:Career fair\\; Bolzano\\, hall A\r\n');
    expect(ics).toContain(
      'DESCRIPTION:Event saved in Weekwise.\\nDeadline: 2026-12-20.\\nLink: https://example.org/fair\\nBring CVs\\nand a pen\r\n'
    );
    expect(ics).toContain('URL:https://example.org/fair\r\n');
    expect(escapeText('a\\b')).toBe('a\\\\b');
  });

  it('works for an opportunity without deadline, link or notes', () => {
    const ics = unfold(
      opportunityCalendar(
        { ...opportunity, deadline: null, link: '', notes: '' },
        '2027-01-15',
        now
      )
    );
    expect(ics).toContain('DESCRIPTION:Event saved in Weekwise.\\nNo deadline saved.\r\n');
    expect(ics).not.toContain('URL:');
  });

  it('folds long lines at 75 bytes without splitting characters', () => {
    const line = `SUMMARY:${'è'.repeat(60)}`;
    const folded = foldLine(line);
    for (const part of folded.split('\r\n')) {
      expect(new TextEncoder().encode(part).length).toBeLessThanOrEqual(75);
    }
    expect(folded.replace(/\r\n /g, '')).toBe(line);
    expect(foldLine('SHORT:line')).toBe('SHORT:line');
  });

  it('checks the chosen date and names the file safely', () => {
    expect(calendarDateError('')).toBe('Choose the date to put in your calendar.');
    expect(calendarDateError('2026-02-30')).toContain('real date');
    expect(calendarDateError('1999-01-01')).toContain('between the years');
    expect(calendarDateError('2026-12-18')).toBeNull();
    expect(calendarFileName('Career fair; Bolzano — Città!', '2026-12-18')).toBe(
      'career-fair-bolzano-citta-2026-12-18.ics'
    );
    expect(calendarFileName('🎉', '2026-12-18')).toBe('opportunity-2026-12-18.ics');
  });
});

describe('weekCalendar', () => {
  it('lists planned sessions and deadlines as all-day entries without alarms', () => {
    const text = weekCalendar(
      [
        {
          id: 7,
          date: '2026-12-15',
          minutes: 90,
          taskTitle: 'Read chapter 3',
          assignmentTitle: 'Essay',
          courseName: 'HCI'
        }
      ],
      [{ id: 2, title: 'Essay', courseName: 'HCI', dueDate: '2026-12-18' }],
      new Date('2026-12-07T10:00:00Z')
    );
    expect(text).toContain('UID:weekwise-session-7@weekwise.local');
    expect(text).toContain('SUMMARY:Study: Read chapter 3 (1 h 30 min)');
    expect(text).toContain('DTSTART;VALUE=DATE:20261215');
    expect(text).toContain('UID:weekwise-deadline-2@weekwise.local');
    expect(text).toContain('SUMMARY:Due: Essay');
    expect(text).not.toContain('VALARM');
    expect(text.endsWith('END:VCALENDAR\r\n')).toBe(true);
  });
});
