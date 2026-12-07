import { randomUUID } from 'node:crypto';
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  summarize,
  type BackupData,
  type BackupFile,
  type BackupSummary
} from '#lib/domain/backup/backup.ts';
import type { OpportunityCategory } from '#lib/domain/connect/opportunities.ts';
import { listInterests } from '#lib/server/connect/interests.ts';
import { storedTags } from '#lib/server/connect/opportunities.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

/** Every record Weekwise stores, in the backup format. */
export function exportBackup(db: Database, now: Date = new Date()): BackupFile {
  const all = (sql: string) => db.prepare(sql).all() as Record<string, unknown>[];
  // One transaction, so all collections come from the same moment (R-7).
  const data: BackupData = transaction(db, () => ({
    courses: all('SELECT id, name, archived_at, is_sample FROM courses ORDER BY id').map((r) => ({
      id: r.id as number,
      name: r.name as string,
      archivedAt: r.archived_at as string | null,
      isSample: r.is_sample === 1
    })),
    assignments: all(
      `SELECT id, course_id, title, due_date, effort_minutes, notes, completed_at, is_sample
       FROM assignments ORDER BY id`
    ).map((r) => ({
      id: r.id as number,
      courseId: r.course_id as number,
      title: r.title as string,
      dueDate: r.due_date as string,
      effortMinutes: r.effort_minutes as number | null,
      notes: r.notes as string,
      completedAt: r.completed_at as string | null,
      isSample: r.is_sample === 1
    })),
    tasks: all(
      `SELECT id, assignment_id, title, position, effort_minutes, completed_at, is_sample
       FROM tasks ORDER BY id`
    ).map((r) => ({
      id: r.id as number,
      assignmentId: r.assignment_id as number,
      title: r.title as string,
      position: r.position as number,
      effortMinutes: r.effort_minutes as number | null,
      completedAt: r.completed_at as string | null,
      isSample: r.is_sample === 1
    })),
    availability: all('SELECT date, minutes FROM availability ORDER BY date').map((r) => ({
      date: r.date as string,
      minutes: r.minutes as number
    })),
    plannedSessions: all('SELECT id, task_id, date, minutes FROM planned_sessions ORDER BY id').map(
      (r) => ({
        id: r.id as number,
        taskId: r.task_id as number,
        date: r.date as string,
        minutes: r.minutes as number
      })
    ),
    invitations: all(
      `SELECT id, assignment_id, topic, date, time, place, message, copied_at, shared_at
       FROM invitations ORDER BY id`
    ).map((r) => ({
      id: r.id as number,
      assignmentId: r.assignment_id as number | null,
      topic: r.topic as string,
      date: r.date as string | null,
      time: r.time as string | null,
      place: r.place as string,
      message: r.message as string,
      copiedAt: r.copied_at as string | null,
      sharedAt: r.shared_at as string | null
    })),
    opportunities: all(
      `SELECT id, title, category, deadline, link, tags, notes, is_sample
       FROM opportunities ORDER BY id`
    ).map((r) => ({
      id: r.id as number,
      title: r.title as string,
      category: r.category as OpportunityCategory,
      deadline: r.deadline as string | null,
      link: r.link as string,
      tags: (r.tags as string) === '' ? [] : (r.tags as string).split(','),
      notes: r.notes as string,
      isSample: r.is_sample === 1
    })),
    interests: listInterests(db)
  }));
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: now.toISOString(), data };
}

/** What is stored now, to show next to the backup's contents before restoring. */
export function currentSummary(db: Database): BackupSummary {
  return summarize(exportBackup(db).data);
}

/**
 * Replaces all stored records with a validated backup, in one transaction: if any insert
 * fails, the database is left exactly as it was. Call only with the result of validateBackup.
 */
export function restoreBackup(db: Database, backup: BackupFile): BackupSummary {
  const { data } = backup;
  transaction(db, () => {
    // Children first, so foreign keys never point to missing rows.
    for (const table of [
      'interests',
      'opportunities',
      'invitations',
      'planned_sessions',
      'tasks',
      'assignments',
      'courses',
      'availability'
    ]) {
      db.exec(`DELETE FROM ${table}`);
    }
    const course = db.prepare(
      'INSERT INTO courses (id, name, archived_at, is_sample) VALUES (?, ?, ?, ?)'
    );
    for (const c of data.courses) course.run(c.id, c.name, c.archivedAt, c.isSample ? 1 : 0);
    const assignment = db.prepare(
      `INSERT INTO assignments
         (id, course_id, title, due_date, effort_minutes, notes, completed_at, is_sample)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const a of data.assignments) {
      assignment.run(
        a.id,
        a.courseId,
        a.title,
        a.dueDate,
        a.effortMinutes,
        a.notes,
        a.completedAt,
        a.isSample ? 1 : 0
      );
    }
    const task = db.prepare(
      `INSERT INTO tasks (id, assignment_id, title, position, effort_minutes, completed_at, is_sample)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    for (const t of data.tasks) {
      task.run(
        t.id,
        t.assignmentId,
        t.title,
        t.position,
        t.effortMinutes,
        t.completedAt,
        t.isSample ? 1 : 0
      );
    }
    const day = db.prepare('INSERT INTO availability (date, minutes) VALUES (?, ?)');
    for (const d of data.availability) day.run(d.date, d.minutes);
    const session = db.prepare(
      'INSERT INTO planned_sessions (id, task_id, date, minutes) VALUES (?, ?, ?, ?)'
    );
    for (const s of data.plannedSessions) session.run(s.id, s.taskId, s.date, s.minutes);
    const invitation = db.prepare(
      `INSERT INTO invitations
         (id, assignment_id, topic, date, time, place, message, copied_at, shared_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const i of data.invitations) {
      invitation.run(
        i.id,
        i.assignmentId,
        i.topic,
        i.date,
        i.time,
        i.place,
        i.message,
        i.copiedAt,
        i.sharedAt
      );
    }
    const opportunity = db.prepare(
      `INSERT INTO opportunities (id, title, category, deadline, link, tags, notes, is_sample)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const o of data.opportunities) {
      opportunity.run(
        o.id,
        o.title,
        o.category,
        o.deadline,
        o.link,
        storedTags(o.tags),
        o.notes,
        o.isSample ? 1 : 0
      );
    }
    const interest = db.prepare('INSERT INTO interests (tag, position) VALUES (?, ?)');
    data.interests.forEach((tag, index) => interest.run(tag, index + 1));
  });
  return summarize(data);
}

/**
 * Checked backups waiting for the student's confirmation. Weekwise is a single-user local
 * app, so an in-memory store is enough; entries expire after 15 minutes and are used once.
 */
const pending = new Map<string, { backup: BackupFile; expires: number }>();
const PENDING_MS = 15 * 60 * 1000;

export function holdForConfirmation(backup: BackupFile, now = Date.now()): string {
  for (const [token, entry] of pending) if (entry.expires < now) pending.delete(token);
  const token = randomUUID();
  pending.set(token, { backup, expires: now + PENDING_MS });
  return token;
}

/** The held backup for this token, removed from the store; undefined if unknown or expired. */
export function takeConfirmed(token: unknown, now = Date.now()): BackupFile | undefined {
  if (typeof token !== 'string') return undefined;
  const entry = pending.get(token);
  pending.delete(token);
  return entry && entry.expires >= now ? entry.backup : undefined;
}
