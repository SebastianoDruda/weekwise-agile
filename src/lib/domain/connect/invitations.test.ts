import { describe, expect, it } from 'vitest';
import {
  draftFromAssignment,
  formatWhen,
  invitationText,
  invitationToForm,
  MESSAGE_MAX_LENGTH,
  TOPIC_MAX_LENGTH,
  validateInvitation,
  type Invitation
} from './invitations.ts';

const assignments = new Set([3, 7]);
const empty = { assignmentId: '', topic: '', date: '', time: '', place: '', message: '' };

describe('validateInvitation', () => {
  it('accepts an invitation with a topic only', () => {
    expect(validateInvitation({ ...empty, topic: '  Exam   revision ' }, assignments)).toEqual({
      ok: true,
      value: {
        assignmentId: null,
        topic: 'Exam revision',
        date: null,
        time: null,
        place: '',
        message: ''
      }
    });
  });

  it('keeps the assignment, date, time, place and message', () => {
    const result = validateInvitation(
      {
        assignmentId: '7',
        topic: 'Sprint report',
        date: '2026-12-10',
        time: '14:30',
        place: ' Library,  room 2 ',
        message: '  Bring your notes.\nSee you there!  '
      },
      assignments
    );
    expect(result).toEqual({
      ok: true,
      value: {
        assignmentId: 7,
        topic: 'Sprint report',
        date: '2026-12-10',
        time: '14:30',
        place: 'Library, room 2',
        message: 'Bring your notes.\nSee you there!'
      }
    });
  });

  it('requires a topic', () => {
    expect(validateInvitation({ ...empty, topic: '   ' }, assignments)).toMatchObject({
      ok: false,
      errors: { topic: 'Enter what you want to study together.' }
    });
  });

  it('rejects an assignment that is not offered', () => {
    expect(
      validateInvitation({ ...empty, topic: 'x', assignmentId: '99' }, assignments)
    ).toMatchObject({
      ok: false,
      errors: { assignmentId: 'Choose one of your assignments, or “No assignment”.' }
    });
  });

  it('rejects impossible dates and times and a time without a date', () => {
    expect(
      validateInvitation({ ...empty, topic: 'x', date: '2026-02-30', time: '25:00' }, assignments)
    ).toMatchObject({
      ok: false,
      errors: {
        date: 'Enter a real date in the format YYYY-MM-DD, for example 2026-12-10.',
        time: 'Enter a time in the format HH:MM, for example 14:30.'
      }
    });
    expect(validateInvitation({ ...empty, topic: 'x', time: '10:00' }, assignments)).toMatchObject({
      ok: false,
      errors: { time: 'Add a date as well, or leave the time empty.' }
    });
    expect(
      validateInvitation({ ...empty, topic: 'x', date: '1999-12-31' }, assignments)
    ).toMatchObject({
      ok: false,
      errors: { date: 'Enter a date between the years 2000 and 2100.' }
    });
  });

  it('enforces the length limits and keeps what was typed', () => {
    const result = validateInvitation(
      {
        ...empty,
        topic: 'a'.repeat(TOPIC_MAX_LENGTH + 1),
        message: 'm'.repeat(MESSAGE_MAX_LENGTH + 1)
      },
      assignments
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.topic).toContain(`at most ${TOPIC_MAX_LENGTH} characters`);
    expect(result.errors.message).toContain(`at most ${MESSAGE_MAX_LENGTH} characters`);
    expect(result.values.topic).toHaveLength(TOPIC_MAX_LENGTH + 1);
  });
});

const assignment = { id: 7, title: 'Sprint report', courseName: 'Agile', dueDate: '2026-12-16' };

describe('draftFromAssignment', () => {
  it('starts empty without an assignment', () => {
    expect(draftFromAssignment(null)).toEqual(empty);
  });

  it('prefills topic and an editable message from the assignment', () => {
    expect(draftFromAssignment(assignment)).toEqual({
      ...empty,
      assignmentId: '7',
      topic: 'Sprint report',
      message: 'Hi! I am working on “Sprint report” for Agile. Would you like to study together?'
    });
  });
});

const invitation: Invitation = {
  id: 1,
  assignment,
  topic: 'Sprint report',
  date: '2026-12-10',
  time: '14:30',
  place: 'Library',
  message: 'Bring your notes.',
  updatedAt: '2026-12-02T10:00:00.000Z'
};

describe('invitation text', () => {
  it('formats the date with or without a time', () => {
    expect(formatWhen(invitation)).toBe('Thursday, 10 December 2026 at 14:30');
    expect(formatWhen({ date: '2026-12-10', time: null })).toBe('Thursday, 10 December 2026');
    expect(formatWhen({ date: null, time: null })).toBeNull();
  });

  it('contains every filled-in detail', () => {
    expect(invitationText(invitation)).toBe(
      [
        'Study session: Sprint report',
        'For: Sprint report (Agile), due Wednesday, 16 December 2026',
        'When: Thursday, 10 December 2026 at 14:30',
        'Where: Library',
        '',
        'Bring your notes.'
      ].join('\n')
    );
  });

  it('leaves out lines that have nothing to show', () => {
    expect(
      invitationText({
        ...invitation,
        assignment: null,
        date: null,
        time: null,
        place: '',
        message: ''
      })
    ).toBe('Study session: Sprint report');
  });

  it('turns a saved invitation back into form values', () => {
    expect(invitationToForm({ ...invitation, time: null, assignment: null })).toEqual({
      assignmentId: '',
      topic: 'Sprint report',
      date: '2026-12-10',
      time: '',
      place: 'Library',
      message: 'Bring your notes.'
    });
  });
});
