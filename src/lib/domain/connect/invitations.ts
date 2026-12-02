import {
  formatDate,
  isIsoDate,
  MAX_YEAR,
  MIN_YEAR,
  type IsoDate
} from '#lib/domain/shared/dates.ts';
import { normalizeText } from '#lib/domain/shared/text.ts';

export const TOPIC_MAX_LENGTH = 120;
export const PLACE_MAX_LENGTH = 120;
export const MESSAGE_MAX_LENGTH = 1000;

/** The assignment an invitation started from, with what the invitation text shows of it. */
export interface InvitationAssignment {
  id: number;
  title: string;
  courseName: string;
  dueDate: IsoDate;
}

/** A study invitation drafted by the student. Nothing is ever sent by Weekwise itself. */
export interface Invitation {
  id: number;
  /** The assignment it started from, or null for an invitation about a topic only. */
  assignment: InvitationAssignment | null;
  topic: string;
  date: IsoDate | null;
  /** "HH:MM" (24-hour clock), only together with a date. */
  time: string | null;
  place: string;
  message: string;
  /** ISO timestamp of the last change. */
  updatedAt: string;
  /** When the student last copied the text, or null. */
  copiedAt: string | null;
  /** When the student last handed it to the device's share menu, or null. */
  sharedAt: string | null;
}

/** What the student did with an invitation. Weekwise never knows whether it was delivered. */
export type ShareAction = 'copied' | 'shared';

export function isShareAction(value: unknown): value is ShareAction {
  return value === 'copied' || value === 'shared';
}

/** Valid, normalized invitation data ready to be saved. */
export interface InvitationInput {
  assignmentId: number | null;
  topic: string;
  date: IsoDate | null;
  time: string | null;
  place: string;
  message: string;
}

export type InvitationFormField = 'assignmentId' | 'topic' | 'date' | 'time' | 'place' | 'message';

/** The raw form values, kept as typed so the form can be shown again after an error. */
export type InvitationFormValues = Record<InvitationFormField, string>;

export type InvitationValidation =
  | { ok: true; value: InvitationInput }
  | {
      ok: false;
      values: InvitationFormValues;
      errors: Partial<Record<InvitationFormField, string>>;
    };

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw : '';
}

/**
 * Validates an invitation entered by the student. Only the topic is required: an invitation
 * can be drafted before the date or the place is known.
 * @param allowedAssignmentIds assignments the invitation may start from
 */
export function validateInvitation(
  raw: Partial<Record<InvitationFormField, unknown>>,
  allowedAssignmentIds: ReadonlySet<number>
): InvitationValidation {
  const values: InvitationFormValues = {
    assignmentId: text(raw.assignmentId),
    topic: text(raw.topic),
    date: text(raw.date).trim(),
    time: text(raw.time).trim(),
    place: text(raw.place),
    message: text(raw.message)
  };
  const errors: Partial<Record<InvitationFormField, string>> = {};

  let assignmentId: number | null = null;
  if (values.assignmentId !== '') {
    assignmentId = Number(values.assignmentId);
    if (!Number.isInteger(assignmentId) || !allowedAssignmentIds.has(assignmentId)) {
      errors.assignmentId = 'Choose one of your assignments, or “No assignment”.';
    }
  }

  const topic = normalizeText(values.topic);
  if (topic === '') errors.topic = 'Enter what you want to study together.';
  else if (topic.length > TOPIC_MAX_LENGTH) {
    errors.topic = `Use at most ${TOPIC_MAX_LENGTH} characters (this topic has ${topic.length}).`;
  }

  if (values.date !== '') {
    if (!isIsoDate(values.date)) {
      errors.date = 'Enter a real date in the format YYYY-MM-DD, for example 2026-12-10.';
    } else {
      const year = Number(values.date.slice(0, 4));
      if (year < MIN_YEAR || year > MAX_YEAR) {
        errors.date = `Enter a date between the years ${MIN_YEAR} and ${MAX_YEAR}.`;
      }
    }
  }

  if (values.time !== '') {
    if (!timePattern.test(values.time)) {
      errors.time = 'Enter a time in the format HH:MM, for example 14:30.';
    } else if (values.date === '') {
      errors.time = 'Add a date as well, or leave the time empty.';
    }
  }

  const place = normalizeText(values.place);
  if (place.length > PLACE_MAX_LENGTH) {
    errors.place = `Use at most ${PLACE_MAX_LENGTH} characters (this place has ${place.length}).`;
  }

  const message = values.message.trim();
  if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Use at most ${MESSAGE_MAX_LENGTH} characters (this message has ${message.length}).`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, values, errors };
  return {
    ok: true,
    value: {
      assignmentId,
      topic,
      date: values.date === '' ? null : values.date,
      time: values.time === '' ? null : values.time,
      place,
      message
    }
  };
}

/** Form values for a new invitation, prefilled from an assignment when it starts from one. */
export function draftFromAssignment(assignment: InvitationAssignment | null): InvitationFormValues {
  if (!assignment) {
    return { assignmentId: '', topic: '', date: '', time: '', place: '', message: '' };
  }
  return {
    assignmentId: String(assignment.id),
    topic: assignment.title.slice(0, TOPIC_MAX_LENGTH),
    date: '',
    time: '',
    place: '',
    message: `Hi! I am working on “${assignment.title}” for ${assignment.courseName}. Would you like to study together?`
  };
}

/** Form values to edit a saved invitation. */
export function invitationToForm(invitation: Invitation): InvitationFormValues {
  return {
    assignmentId: invitation.assignment ? String(invitation.assignment.id) : '',
    topic: invitation.topic,
    date: invitation.date ?? '',
    time: invitation.time ?? '',
    place: invitation.place,
    message: invitation.message
  };
}

/** "Thursday, 10 December 2026 at 14:30", or null when no date is set. */
export function formatWhen(invitation: Pick<Invitation, 'date' | 'time'>): string | null {
  if (!invitation.date) return null;
  const day = formatDate(invitation.date);
  return invitation.time ? `${day} at ${invitation.time}` : day;
}

/** "2 Dec 2026, 15:20" in the computer's own time zone. */
export function formatMoment(timestamp: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(timestamp)
  );
}

/**
 * The invitation's state in words: a draft, or the last thing the student did with it.
 * The wording never claims that a message was sent, delivered or read.
 */
export function shareStatus(invitation: Pick<Invitation, 'copiedAt' | 'sharedAt' | 'updatedAt'>): {
  label: string;
  detail: string;
  changedSince: boolean;
} {
  const { copiedAt, sharedAt, updatedAt } = invitation;
  if (!copiedAt && !sharedAt) {
    return { label: 'Draft', detail: 'Not copied or shared yet.', changedSince: false };
  }
  const shared = sharedAt !== null && (copiedAt === null || sharedAt >= copiedAt);
  const last = shared ? sharedAt! : copiedAt!;
  const changedSince = updatedAt > last;
  return shared
    ? {
        label: 'Passed to your share menu',
        detail: `On ${formatMoment(last)} you passed it to your device’s share menu. Weekwise cannot know whether it was sent or read.`,
        changedSince
      }
    : {
        label: 'Copied',
        detail: `On ${formatMoment(last)} you copied the text. Weekwise cannot know whether you sent it.`,
        changedSince
      };
}

/** A mailto: address that opens the student's e-mail app with the text filled in (no recipient). */
export function mailtoHref(
  invitation: Omit<Invitation, 'id' | 'updatedAt' | 'copiedAt' | 'sharedAt'>
): string {
  const subject = encodeURIComponent(`Study session: ${invitation.topic}`);
  const body = encodeURIComponent(invitationText(invitation));
  return `mailto:?subject=${subject}&body=${body}`;
}

/**
 * The plain text the student shares through a channel of their choice. Lines that would be
 * empty (no date, no place) are left out instead of showing placeholders.
 */
export function invitationText(
  invitation: Omit<Invitation, 'id' | 'updatedAt' | 'copiedAt' | 'sharedAt'>
): string {
  const lines = [`Study session: ${invitation.topic}`];
  if (invitation.assignment) {
    lines.push(
      `For: ${invitation.assignment.title} (${invitation.assignment.courseName}), due ${formatDate(invitation.assignment.dueDate)}`
    );
  }
  const when = formatWhen(invitation);
  if (when) lines.push(`When: ${when}`);
  if (invitation.place) lines.push(`Where: ${invitation.place}`);
  if (invitation.message) lines.push('', invitation.message);
  return lines.join('\n');
}
