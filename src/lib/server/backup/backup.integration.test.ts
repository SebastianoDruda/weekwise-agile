import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { validateBackup, type BackupFile } from '#lib/domain/backup/backup.ts';
import { saveAvailability } from '#lib/server/planner/availability.ts';
import { createAssignment } from '#lib/server/work/assignments.ts';
import {
  currentSummary,
  exportBackup,
  holdForConfirmation,
  restoreBackup,
  takeConfirmed
} from './backup.ts';
import { addCourse, archiveCourse } from '#lib/server/work/courses.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { planSession } from '#lib/server/planner/planning.ts';
import { addTask, setTaskDone } from '#lib/server/work/tasks.ts';
import { createInvitation, recordShare } from '#lib/server/connect/invitations.ts';
import { listInterests, saveInterests } from '#lib/server/connect/interests.ts';
import { createOpportunity } from '#lib/server/connect/opportunities.ts';

function fill(db: Database, name: string) {
  const course = addCourse(db, name);
  if (course.status !== 'saved') throw new Error('course');
  const assignment = createAssignment(db, {
    title: `${name} report`,
    courseId: String(course.course.id),
    dueDate: '2026-12-04',
    effortHours: '2,5',
    notes: 'Line one\nLine two'
  });
  if (assignment.status !== 'saved') throw new Error('assignment');
  const task = addTask(db, assignment.assignment.id, { title: 'Draft', effortHours: '1' });
  if (task.status !== 'saved') throw new Error('task');
  planSession(db, { taskId: String(task.task.id), date: '2026-12-02', hours: '1' });
  setTaskDone(db, task.task.id, true);
  addTask(db, assignment.assignment.id, { title: 'Polish' });
  createInvitation(db, {
    assignmentId: String(assignment.assignment.id),
    topic: `${name} study group`,
    date: '2026-12-03',
    time: '10:00',
    place: 'Library',
    message: 'Join?'
  });
  recordShare(db, 1, 'copied');
  createOpportunity(db, {
    title: `${name} summer school`,
    category: 'event',
    deadline: '2027-03-01',
    link: 'https://example.org/',
    tags: 'AI, HCI',
    notes: ''
  });
  saveAvailability(
    db,
    new Map([
      ['2026-12-01', '0'],
      ['2026-12-02', '3']
    ])
  );
  saveInterests(db, [`${name.toLowerCase().replace(/\s+/g, '-')}`, 'ai']);
  return course.course.id;
}

function valid(file: unknown): BackupFile {
  const result = validateBackup(JSON.parse(JSON.stringify(file)));
  if (!result.ok) throw new Error(result.message);
  return result.backup;
}

describe('US-12 protect my saved work', () => {
  let db: Database;
  beforeEach(() => (db = openDatabase(':memory:')));
  afterEach(() => db.close());

  it('exports every record, and the export passes validation', () => {
    const courseId = fill(db, 'Databases');
    archiveCourse(db, courseId);
    const file = exportBackup(db, new Date('2026-11-23T12:00:00Z'));
    expect(file).toMatchObject({
      format: 'weekwise-backup',
      version: 3,
      exportedAt: '2026-11-23T12:00:00.000Z'
    });
    expect(validateBackup(JSON.parse(JSON.stringify(file)))).toMatchObject({
      ok: true,
      summary: {
        courses: 1,
        assignments: 1,
        tasks: 2,
        availabilityDays: 2,
        plannedSessions: 1,
        invitations: 1,
        opportunities: 1,
        interests: 2
      }
    });
    expect(file.data.courses[0].archivedAt).not.toBeNull();
    expect(file.data.interests).toEqual(['databases', 'ai']);
  });

  it('restores a backup into another database exactly (round trip)', () => {
    fill(db, 'Databases');
    const file = valid(exportBackup(db));
    const other = openDatabase(':memory:');
    fill(other, 'Something else');
    fill(other, 'Second course');
    expect(restoreBackup(other, file)).toEqual(currentSummary(db));
    expect(exportBackup(other).data).toEqual(exportBackup(db).data);
    expect(listInterests(other)).toEqual(['databases', 'ai']);
    // New records continue after the restored ids.
    expect(addCourse(other, 'New after restore')).toMatchObject({ status: 'saved' });
    other.close();
  });

  it('changes nothing if inserting fails half-way', () => {
    fill(db, 'Databases');
    const before = exportBackup(db).data;
    const file = valid(exportBackup(db));
    // A file that passed validation but breaks a database rule (forged after the check).
    file.data.tasks[0].assignmentId = 999;
    expect(() => restoreBackup(db, file)).toThrow();
    expect(exportBackup(db).data).toEqual(before);
  });

  it('holds a checked backup for one confirmation only, and lets it expire', () => {
    const file = valid(exportBackup(db));
    const token = holdForConfirmation(file, 1_000);
    expect(takeConfirmed(token, 2_000)).toBe(file);
    expect(takeConfirmed(token, 2_000)).toBeUndefined();
    const expired = holdForConfirmation(file, 1_000);
    expect(takeConfirmed(expired, 1_000 + 16 * 60 * 1000)).toBeUndefined();
    expect(takeConfirmed(undefined)).toBeUndefined();
  });
});
