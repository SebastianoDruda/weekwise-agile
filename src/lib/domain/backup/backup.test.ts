import { describe, expect, it } from 'vitest';
import { describeSummary, parseBackupText, validateBackup } from './backup.ts';

function backup(data: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) {
  return {
    format: 'weekwise-backup',
    version: 2,
    exportedAt: '2026-11-23T10:00:00.000Z',
    data: {
      courses: [{ id: 1, name: 'Databases', archivedAt: null, isSample: false }],
      assignments: [
        {
          id: 2,
          courseId: 1,
          title: 'SQL sheet',
          dueDate: '2026-12-01',
          effortMinutes: null,
          notes: '',
          isSample: false
        }
      ],
      tasks: [
        {
          id: 3,
          assignmentId: 2,
          title: 'Exercises',
          position: 1,
          effortMinutes: 60,
          completedAt: null,
          isSample: false
        }
      ],
      availability: [{ date: '2026-12-01', minutes: 0 }],
      plannedSessions: [{ id: 4, taskId: 3, date: '2026-12-01', minutes: 90 }],
      invitations: [
        {
          id: 5,
          assignmentId: 2,
          topic: 'SQL practice',
          date: '2026-12-03',
          time: '14:00',
          place: 'Library',
          message: 'Join me?',
          copiedAt: '2026-12-02T10:00:00.000Z',
          sharedAt: null
        }
      ],
      opportunities: [
        {
          id: 6,
          title: 'Summer school',
          category: 'event',
          deadline: '2027-03-01',
          link: 'https://example.org/',
          tags: ['ai', 'hci'],
          notes: '',
          isSample: false
        }
      ],
      interests: ['ai', 'career'],
      ...data
    },
    ...extra
  };
}

describe('validateBackup', () => {
  it('accepts a complete backup and summarizes it', () => {
    const result = validateBackup(backup());
    expect(result).toMatchObject({
      ok: true,
      summary: {
        courses: 1,
        assignments: 1,
        tasks: 1,
        availabilityDays: 1,
        plannedSessions: 1,
        invitations: 1,
        opportunities: 1
      }
    });
  });

  it('still accepts version 1 files, made before study invitations existed', () => {
    const old = backup({}, { version: 1 });
    delete (old.data as Record<string, unknown>).invitations;
    delete (old.data as Record<string, unknown>).opportunities;
    const result = validateBackup(old);
    expect(result).toMatchObject({
      ok: true,
      summary: { courses: 1, invitations: 0, opportunities: 0 }
    });
    expect(result.ok && result.backup.version).toBe(3);
  });

  it('reads completedAt of assignments from version 3 files and treats older ones as open', () => {
    const v2 = validateBackup(backup());
    expect(v2.ok && v2.backup.data.assignments[0].completedAt).toBeNull();

    const v3 = backup({}, { version: 3 });
    (v3.data.assignments[0] as Record<string, unknown>).completedAt = '2026-12-07T10:00:00.000Z';
    const result = validateBackup(v3);
    expect(result.ok && result.backup.data.assignments[0].completedAt).toBe(
      '2026-12-07T10:00:00.000Z'
    );

    (v3.data.assignments[0] as Record<string, unknown>).completedAt = 'yesterday';
    expect(validateBackup(v3)).toMatchObject({ ok: false });
  });

  it('checks the invitations of a version 2 file', () => {
    const invitation = backup().data.invitations[0];
    expect(validateBackup(backup({ invitations: undefined }))).toMatchObject({
      ok: false,
      message: 'The file has no list of invitations.'
    });
    expect(
      validateBackup(backup({ invitations: [{ ...invitation, assignmentId: 99 }] }))
    ).toMatchObject({ ok: false, message: 'invitations, entry 1: its assignment is missing.' });
    expect(validateBackup(backup({ invitations: [{ ...invitation, date: null }] }))).toMatchObject({
      ok: false,
      message: 'invitations, entry 1: a time needs a date.'
    });
    expect(
      validateBackup(backup({ invitations: [{ ...invitation, time: '25:00' }] }))
    ).toMatchObject({ ok: false, message: expect.stringContaining('must be a time (HH:MM)') });
    expect(
      validateBackup(
        backup({ invitations: [{ ...invitation, assignmentId: null, date: null, time: null }] })
      )
    ).toMatchObject({ ok: true });
  });

  it('checks the saved opportunities of a version 2 file', () => {
    const opportunity = backup().data.opportunities[0];
    const check = (changes: Record<string, unknown>) =>
      validateBackup(backup({ opportunities: [{ ...opportunity, ...changes }] }));
    expect(check({ link: 'javascript:alert(1)' })).toMatchObject({
      ok: false,
      message: 'opportunities, entry 1: “link” must be an http or https address.'
    });
    expect(check({ category: 'party' })).toMatchObject({
      ok: false,
      message: expect.stringContaining('listed categories')
    });
    expect(check({ tags: 'ai' })).toMatchObject({
      ok: false,
      message: expect.stringContaining('list of words')
    });
    expect(check({ link: '', deadline: null, tags: [] })).toMatchObject({ ok: true });
  });

  it('checks the interests and accepts files made before interests existed (US-20)', () => {
    expect(validateBackup(backup())).toMatchObject({ ok: true, summary: { interests: 2 } });
    const early = backup();
    delete (early.data as Record<string, unknown>).interests;
    const result = validateBackup(early);
    expect(result).toMatchObject({ ok: true, summary: { interests: 0 } });
    expect(result.ok && result.backup.data.interests).toEqual([]);
    expect(validateBackup(backup({ interests: 'ai' }))).toMatchObject({
      ok: false,
      message: '“interests” must be a list of words.'
    });
    for (const interests of [['AI'], ['ai', 'ai'], [' ai'], ['x'.repeat(31)]]) {
      expect(validateBackup(backup({ interests }))).toMatchObject({
        ok: false,
        message: expect.stringContaining('different lower-case words')
      });
    }
  });

  it('refuses files that are not Weekwise backups or come from a newer version', () => {
    expect(validateBackup({ hello: 'world' })).toEqual({
      ok: false,
      message: 'This is not a Weekwise backup file.'
    });
    expect(validateBackup(backup({}, { version: 4 }))).toMatchObject({
      ok: false,
      message: expect.stringContaining('newer version of Weekwise')
    });
  });

  it('names the first invalid field and where it is', () => {
    const bad = backup({
      assignments: [
        {
          id: 2,
          courseId: 1,
          title: 'SQL',
          dueDate: '2026-02-30',
          effortMinutes: null,
          notes: '',
          isSample: false
        }
      ]
    });
    expect(validateBackup(bad)).toEqual({
      ok: false,
      message: 'assignments, entry 1: “dueDate” must be a real date (YYYY-MM-DD).'
    });
  });

  it('refuses broken references, duplicate ids and impossible values', () => {
    expect(
      validateBackup(
        backup({ plannedSessions: [{ id: 4, taskId: 99, date: '2026-12-01', minutes: 30 }] })
      )
    ).toMatchObject({ ok: false, message: 'plannedSessions, entry 1: its task is missing.' });
    expect(
      validateBackup(
        backup({
          courses: [
            { id: 1, name: 'Databases', archivedAt: null, isSample: false },
            { id: 1, name: 'Other', archivedAt: null, isSample: false }
          ]
        })
      )
    ).toMatchObject({ ok: false, message: 'The file contains the same course id twice.' });
    expect(
      validateBackup(backup({ availability: [{ date: '2026-12-01', minutes: -5 }] }))
    ).toMatchObject({ ok: false });
    expect(
      validateBackup(
        backup({
          courses: [
            { id: 1, name: 'Databases', archivedAt: null, isSample: false },
            { id: 5, name: 'databases', archivedAt: null, isSample: false }
          ]
        })
      )
    ).toMatchObject({ ok: false, message: 'The file contains the same active course name twice.' });
  });

  it('requires every list, even when empty', () => {
    const { data } = backup();
    const withoutTasks = { ...data } as Record<string, unknown>;
    delete withoutTasks.tasks;
    expect(validateBackup({ ...backup(), data: withoutTasks })).toEqual({
      ok: false,
      message: 'The file has no list of tasks.'
    });
  });
});

describe('parseBackupText', () => {
  it('explains unreadable files in plain words', () => {
    expect(parseBackupText('{ not json')).toEqual({
      ok: false,
      message: 'The file could not be read: it is not a valid backup (JSON) file.'
    });
    expect(parseBackupText(JSON.stringify(backup())).ok).toBe(true);
  });
});

describe('describeSummary', () => {
  it('lists the contents in words', () => {
    expect(
      describeSummary({
        courses: 1,
        assignments: 2,
        tasks: 0,
        availabilityDays: 1,
        plannedSessions: 3,
        invitations: 1,
        opportunities: 2,
        interests: 1
      })
    ).toBe(
      '1 course, 2 assignments, 0 tasks, 1 day of available time, 3 planned sessions, 1 study invitation, 2 saved opportunities, 1 interest'
    );
  });
});
