import {
  validateInvitation,
  type ShareAction,
  type Invitation,
  type InvitationAssignment,
  type InvitationFormField,
  type InvitationFormValues,
  type InvitationInput
} from '#lib/domain/connect/invitations.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

interface InvitationRow {
  id: number;
  assignment_id: number | null;
  assignment_title: string | null;
  course_name: string | null;
  due_date: string | null;
  topic: string;
  date: string | null;
  time: string | null;
  place: string;
  message: string;
  updated_at: string;
  copied_at: string | null;
  shared_at: string | null;
}

const select = `
  SELECT i.id, i.assignment_id, a.title AS assignment_title, c.name AS course_name,
         a.due_date, i.topic, i.date, i.time, i.place, i.message, i.updated_at,
         i.copied_at, i.shared_at
  FROM invitations i
  LEFT JOIN assignments a ON a.id = i.assignment_id
  LEFT JOIN courses c ON c.id = a.course_id`;
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

function toInvitation(row: InvitationRow): Invitation {
  return {
    id: row.id,
    assignment:
      row.assignment_id === null
        ? null
        : {
            id: row.assignment_id,
            title: row.assignment_title!,
            courseName: row.course_name!,
            dueDate: row.due_date!
          },
    topic: row.topic,
    date: row.date,
    time: row.time,
    place: row.place,
    message: row.message,
    updatedAt: row.updated_at,
    copiedAt: row.copied_at,
    sharedAt: row.shared_at
  };
}

/** All invitations, the most recently changed first. */
export function listInvitations(db: Database): Invitation[] {
  const rows = db
    .prepare(`${select} ORDER BY i.updated_at DESC, i.id DESC`)
    .all() as unknown as InvitationRow[];
  return rows.map(toInvitation);
}

export function getInvitation(db: Database, id: number): Invitation | undefined {
  const row = db.prepare(`${select} WHERE i.id = ?`).get(id) as InvitationRow | undefined;
  return row && toInvitation(row);
}

/** The assignment an invitation can start from, or undefined if it does not exist. */
export function invitationAssignment(db: Database, id: number): InvitationAssignment | undefined {
  const row = db
    .prepare(
      `SELECT a.id, a.title, c.name AS course_name, a.due_date
       FROM assignments a JOIN courses c ON c.id = a.course_id WHERE a.id = ?`
    )
    .get(id) as { id: number; title: string; course_name: string; due_date: string } | undefined;
  return (
    row && { id: row.id, title: row.title, courseName: row.course_name, dueDate: row.due_date }
  );
}

/**
 * Assignments an invitation may start from: those of active courses, by due date, plus the
 * invitation's current assignment even if its course was archived meanwhile.
 */
export function assignmentOptions(
  db: Database,
  currentAssignmentId: number | null = null
): { value: string; label: string }[] {
  const rows = db
    .prepare(
      `SELECT a.id, a.title, c.name AS course_name, c.archived_at IS NOT NULL AS archived
       FROM assignments a JOIN courses c ON c.id = a.course_id
       WHERE c.archived_at IS NULL OR a.id = ?
       ORDER BY a.due_date, a.title COLLATE NOCASE, a.id`
    )
    .all(currentAssignmentId) as {
    id: number;
    title: string;
    course_name: string;
    archived: number;
  }[];
  return rows.map((row) => ({
    value: String(row.id),
    label: `${row.title} — ${row.course_name}${row.archived ? ' (archived)' : ''}`
  }));
}

export type InvitationChange =
  | { status: 'saved'; invitation: Invitation }
  | {
      status: 'invalid';
      values: InvitationFormValues;
      errors: Partial<Record<InvitationFormField, string>>;
    }
  | { status: 'not-found' };

type RawInvitation = Partial<Record<InvitationFormField, unknown>>;

function allowedIds(db: Database, current: number | null): Set<number> {
  return new Set(assignmentOptions(db, current).map((option) => Number(option.value)));
}

export function createInvitation(db: Database, raw: RawInvitation): InvitationChange {
  return transaction(db, () => {
    const result = validateInvitation(raw, allowedIds(db, null));
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const v: InvitationInput = result.value;
    const { lastInsertRowid } = db
      .prepare(
        `INSERT INTO invitations (assignment_id, topic, date, time, place, message)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(v.assignmentId, v.topic, v.date, v.time, v.place, v.message);
    return { status: 'saved', invitation: getInvitation(db, Number(lastInsertRowid))! };
  });
}

export function updateInvitation(db: Database, id: number, raw: RawInvitation): InvitationChange {
  return transaction(db, () => {
    const current = getInvitation(db, id);
    if (!current) return { status: 'not-found' };
    const result = validateInvitation(raw, allowedIds(db, current.assignment?.id ?? null));
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const v = result.value;
    db.prepare(
      `UPDATE invitations
       SET assignment_id = ?, topic = ?, date = ?, time = ?, place = ?, message = ?,
           updated_at = ${now}
       WHERE id = ?`
    ).run(v.assignmentId, v.topic, v.date, v.time, v.place, v.message, id);
    return { status: 'saved', invitation: getInvitation(db, id)! };
  });
}

/**
 * Records what the student did with an invitation (copied the text, or passed it to the
 * device's share menu). The content and the "last changed" time are not touched.
 * Returns false if the invitation does not exist.
 */
export function recordShare(db: Database, id: number, action: ShareAction): boolean {
  const column = action === 'copied' ? 'copied_at' : 'shared_at';
  const result = db.prepare(`UPDATE invitations SET ${column} = ${now} WHERE id = ?`).run(id);
  return Number(result.changes) > 0;
}

/** Deletes one invitation; nothing else is affected. Returns false if it did not exist. */
export function removeInvitation(db: Database, id: number): boolean {
  return Number(db.prepare('DELETE FROM invitations WHERE id = ?').run(id).changes) > 0;
}
