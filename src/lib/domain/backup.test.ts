import { describe, expect, it } from 'vitest';
import { describeSummary, parseBackupText, validateBackup } from './backup.ts';

function backup(data: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) {
  return {
    format: 'weekwise-backup',
    version: 1,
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
      summary: { courses: 1, assignments: 1, tasks: 1, availabilityDays: 1, plannedSessions: 1 }
    });
  });

  it('refuses files that are not Weekwise backups or come from a newer version', () => {
    expect(validateBackup({ hello: 'world' })).toEqual({
      ok: false,
      message: 'This is not a Weekwise backup file.'
    });
    expect(validateBackup(backup({}, { version: 2 }))).toMatchObject({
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
        plannedSessions: 3
      })
    ).toBe('1 course, 2 assignments, 0 tasks, 1 day of available time, 3 planned sessions');
  });
});
