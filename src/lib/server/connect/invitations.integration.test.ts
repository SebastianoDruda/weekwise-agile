import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  assignmentOptions,
  createInvitation,
  getInvitation,
  invitationAssignment,
  listInvitations,
  recordShare,
  removeInvitation,
  updateInvitation,
  type InvitationChange
} from './invitations.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function saved(change: InvitationChange) {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${change.status}`);
  return change.invitation;
}

const form = (overrides: Record<string, string> = {}) => ({
  assignmentId: '',
  topic: 'Exam revision',
  date: '',
  time: '',
  place: '',
  message: '',
  ...overrides
});

describe('US-13 draft a study invitation', () => {
  let db: Database;

  beforeEach(() => {
    db = openDatabase(':memory:');
    db.exec(`
      INSERT INTO courses (id, name) VALUES (1, 'Agile'), (2, 'Old course');
      UPDATE courses SET archived_at = '2026-11-01T00:00:00.000Z' WHERE id = 2;
      INSERT INTO assignments (id, course_id, title, due_date) VALUES
        (10, 1, 'Sprint report', '2026-12-16'),
        (11, 2, 'Archived essay', '2026-11-20');
    `);
  });

  afterEach(() => db.close());

  it('saves an invitation about a topic only', () => {
    const invitation = saved(createInvitation(db, form()));
    expect(invitation).toMatchObject({
      assignment: null,
      topic: 'Exam revision',
      date: null,
      time: null,
      place: '',
      message: ''
    });
    expect(listInvitations(db)).toHaveLength(1);
  });

  it('saves an invitation that starts from an assignment, with date, time and place', () => {
    const invitation = saved(
      createInvitation(
        db,
        form({
          assignmentId: '10',
          topic: 'Sprint report',
          date: '2026-12-10',
          time: '14:30',
          place: 'Library',
          message: 'Bring notes.'
        })
      )
    );
    expect(invitation.assignment).toEqual({
      id: 10,
      title: 'Sprint report',
      courseName: 'Agile',
      dueDate: '2026-12-16'
    });
    expect(getInvitation(db, invitation.id)).toEqual(invitation);
  });

  it('offers assignments of active courses only, plus the current one when editing', () => {
    expect(assignmentOptions(db)).toEqual([{ value: '10', label: 'Sprint report — Agile' }]);
    expect(assignmentOptions(db, 11).map((o) => o.label)).toEqual([
      'Archived essay — Old course (archived)',
      'Sprint report — Agile'
    ]);
    expect(createInvitation(db, form({ assignmentId: '11' }))).toMatchObject({
      status: 'invalid',
      errors: { assignmentId: expect.any(String) }
    });
    expect(invitationAssignment(db, 10)?.title).toBe('Sprint report');
    expect(invitationAssignment(db, 999)).toBeUndefined();
  });

  it('edits date, place and message, and keeps the typed values when invalid', () => {
    const { id } = saved(createInvitation(db, form()));
    const edited = saved(
      updateInvitation(db, id, form({ date: '2026-12-11', place: 'Room 2', message: 'Hi!' }))
    );
    expect(edited).toMatchObject({ date: '2026-12-11', place: 'Room 2', message: 'Hi!' });

    const invalid = updateInvitation(db, id, form({ topic: '', time: '10:00' }));
    expect(invalid).toMatchObject({ status: 'invalid', values: { topic: '', time: '10:00' } });
    expect(getInvitation(db, id)).toMatchObject({ topic: 'Exam revision', place: 'Room 2' });
    expect(updateInvitation(db, 999, form())).toEqual({ status: 'not-found' });
  });

  it('keeps the invitation as a topic if its assignment is removed', () => {
    const { id } = saved(createInvitation(db, form({ assignmentId: '10' })));
    db.exec('DELETE FROM assignments WHERE id = 10');
    expect(getInvitation(db, id)).toMatchObject({ assignment: null, topic: 'Exam revision' });
  });

  it('removes one invitation only', () => {
    const first = saved(createInvitation(db, form({ topic: 'First' })));
    const second = saved(createInvitation(db, form({ topic: 'Second' })));
    expect(removeInvitation(db, first.id)).toBe(true);
    expect(removeInvitation(db, first.id)).toBe(false);
    expect(listInvitations(db).map((i) => i.id)).toEqual([second.id]);
  });

  it('keeps saved invitations after the app is closed and opened again', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const first = openDatabase(filePath);
      saved(createInvitation(first, form({ topic: 'Persisted', date: '2026-12-12' })));
      first.close();
      const again = openDatabase(filePath);
      expect(listInvitations(again)).toMatchObject([{ topic: 'Persisted', date: '2026-12-12' }]);
      again.close();
    } finally {
      cleanup();
    }
  });
});

describe('US-14 share an invitation', () => {
  let db: Database;
  beforeEach(() => (db = openDatabase(':memory:')));
  afterEach(() => db.close());

  it('records copying and sharing without changing the invitation', () => {
    const invitation = saved(createInvitation(db, form({ topic: 'Share me' })));
    expect(invitation).toMatchObject({ copiedAt: null, sharedAt: null });

    expect(recordShare(db, invitation.id, 'copied')).toBe(true);
    const copied = getInvitation(db, invitation.id)!;
    expect(copied.copiedAt).not.toBeNull();
    expect(copied.sharedAt).toBeNull();
    expect(copied.updatedAt).toBe(invitation.updatedAt);
    expect(copied.topic).toBe('Share me');

    expect(recordShare(db, invitation.id, 'shared')).toBe(true);
    expect(getInvitation(db, invitation.id)!.sharedAt).not.toBeNull();
    expect(recordShare(db, 999, 'copied')).toBe(false);
  });
});
