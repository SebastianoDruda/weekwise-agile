import { NOTES_MAX_LENGTH, TITLE_MAX_LENGTH } from '#lib/domain/work/assignments.ts';
import { COURSE_NAME_MAX_LENGTH } from '#lib/domain/work/courses.ts';
import { isIsoDate, MAX_YEAR, MIN_YEAR } from '#lib/domain/shared/dates.ts';
import { MAX_EFFORT_MINUTES } from '#lib/domain/shared/effort.ts';
import { TASK_TITLE_MAX_LENGTH } from '#lib/domain/work/tasks.ts';
import { comparisonKey, normalizeText } from '#lib/domain/shared/text.ts';
import {
  MESSAGE_MAX_LENGTH,
  PLACE_MAX_LENGTH,
  TOPIC_MAX_LENGTH
} from '#lib/domain/connect/invitations.ts';
import {
  isOpportunityCategory,
  MAX_TAGS,
  normalizeLink,
  NOTES_MAX_LENGTH as OPPORTUNITY_NOTES_MAX_LENGTH,
  OPPORTUNITY_TITLE_MAX_LENGTH,
  parseTags,
  TAG_MAX_LENGTH,
  type OpportunityCategory
} from '#lib/domain/connect/opportunities.ts';
import { MAX_INTERESTS } from '#lib/domain/connect/interests.ts';

/**
 * Backup file format (see docs/architecture/adr/0004-backup-format.md). A backup is one JSON
 * document; `format` and `version` identify it. Version 2 holds every record Weekwise stores;
 * version 1 files (made before study invitations and saved opportunities existed) are still
 * accepted and restored with empty lists of both. Interests (US-20) were added to version 2
 * before its release; a file without them restores an empty list. Version 3 adds
 * `completedAt` to assignments; older files restore every assignment as open.
 */
export const BACKUP_FORMAT = 'weekwise-backup';
export const BACKUP_VERSION = 3;
/** Versions that can still be restored. */
const READABLE_VERSIONS = new Set([1, 2, 3]);
/** Larger files are refused before they are read. A year of a student's data is far smaller. */
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

export interface BackupCourse {
  id: number;
  name: string;
  archivedAt: string | null;
  isSample: boolean;
}

export interface BackupAssignment {
  id: number;
  courseId: number;
  title: string;
  dueDate: string;
  effortMinutes: number | null;
  notes: string;
  completedAt: string | null;
  isSample: boolean;
}

export interface BackupTask {
  id: number;
  assignmentId: number;
  title: string;
  position: number;
  effortMinutes: number | null;
  completedAt: string | null;
  isSample: boolean;
}

export interface BackupAvailability {
  date: string;
  minutes: number;
}

export interface BackupSession {
  id: number;
  taskId: number;
  date: string;
  minutes: number;
}

export interface BackupInvitation {
  id: number;
  assignmentId: number | null;
  topic: string;
  date: string | null;
  time: string | null;
  place: string;
  message: string;
  copiedAt: string | null;
  sharedAt: string | null;
}

export interface BackupOpportunity {
  id: number;
  title: string;
  category: OpportunityCategory;
  deadline: string | null;
  link: string;
  tags: string[];
  notes: string;
  isSample: boolean;
}

export interface BackupData {
  courses: BackupCourse[];
  assignments: BackupAssignment[];
  tasks: BackupTask[];
  availability: BackupAvailability[];
  plannedSessions: BackupSession[];
  invitations: BackupInvitation[];
  opportunities: BackupOpportunity[];
  /** The student's interests (US-20), lower case, in their order. */
  interests: string[];
}

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  data: BackupData;
}

export interface BackupSummary {
  courses: number;
  assignments: number;
  tasks: number;
  availabilityDays: number;
  plannedSessions: number;
  invitations: number;
  opportunities: number;
  interests: number;
}

export function summarize(data: BackupData): BackupSummary {
  return {
    courses: data.courses.length,
    assignments: data.assignments.length,
    tasks: data.tasks.length,
    availabilityDays: data.availability.length,
    plannedSessions: data.plannedSessions.length,
    invitations: data.invitations.length,
    opportunities: data.opportunities.length,
    interests: data.interests.length
  };
}

export type BackupValidation =
  { ok: true; backup: BackupFile; summary: BackupSummary } | { ok: false; message: string };

class Invalid extends Error {}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function list(
  data: Record<string, unknown>,
  key: keyof BackupData,
  missingAllowed = false
): Record<string, unknown>[] {
  const value = data[key];
  if (value === undefined && missingAllowed) return [];
  if (!Array.isArray(value)) throw new Invalid(`The file has no list of ${key}.`);
  return value.map((item, index) => {
    if (!isObject(item)) throw new Invalid(`Entry ${index + 1} of ${key} is not a record.`);
    return item;
  });
}

function where(key: string, index: number): string {
  return `${key}, entry ${index + 1}`;
}

function id(item: Record<string, unknown>, field: string, at: string): number {
  const value = item[field];
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
    throw new Invalid(`${at}: “${field}” must be a positive whole number.`);
  }
  return value;
}

function text(item: Record<string, unknown>, field: string, at: string, max: number): string {
  const value = item[field];
  if (typeof value !== 'string') throw new Invalid(`${at}: “${field}” must be text.`);
  if (value.length > max) throw new Invalid(`${at}: “${field}” is longer than ${max} characters.`);
  return value;
}

function title(item: Record<string, unknown>, field: string, at: string, max: number): string {
  const value = normalizeText(text(item, field, at, max * 4));
  if (value === '' || value.length > max) {
    throw new Invalid(`${at}: “${field}” must have 1 to ${max} characters.`);
  }
  return value;
}

function bool(item: Record<string, unknown>, field: string, at: string): boolean {
  if (typeof item[field] !== 'boolean')
    throw new Invalid(`${at}: “${field}” must be true or false.`);
  return item[field] as boolean;
}

function date(item: Record<string, unknown>, field: string, at: string): string {
  const value = item[field];
  if (typeof value !== 'string' || !isIsoDate(value)) {
    throw new Invalid(`${at}: “${field}” must be a real date (YYYY-MM-DD).`);
  }
  const year = Number(value.slice(0, 4));
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw new Invalid(`${at}: “${field}” must be between the years ${MIN_YEAR} and ${MAX_YEAR}.`);
  }
  return value;
}

function timestamp(item: Record<string, unknown>, field: string, at: string): string | null {
  const value = item[field];
  if (value === null) return null;
  if (typeof value !== 'string' || Number.isNaN(Date.parse(value)) || value.length > 40) {
    throw new Invalid(`${at}: “${field}” must be a date and time or null.`);
  }
  return value;
}

function minutes(
  item: Record<string, unknown>,
  field: string,
  at: string,
  range: [number, number],
  nullable: boolean
): number | null {
  const value = item[field];
  if (value === null && nullable) return null;
  if (
    typeof value !== 'number' ||
    !Number.isInteger(value) ||
    value < range[0] ||
    value > range[1]
  ) {
    throw new Invalid(
      `${at}: “${field}” must be a whole number of minutes from ${range[0]} to ${range[1]}${nullable ? ' or null' : ''}.`
    );
  }
  return value;
}

function optionalDate(item: Record<string, unknown>, field: string, at: string): string | null {
  return item[field] === null ? null : date(item, field, at);
}

function optionalTime(item: Record<string, unknown>, field: string, at: string): string | null {
  const value = item[field];
  if (value === null) return null;
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    throw new Invalid(`${at}: “${field}” must be a time (HH:MM) or null.`);
  }
  return value;
}

function unique<T>(values: T[], what: string): void {
  if (new Set(values).size !== values.length)
    throw new Invalid(`The file contains the same ${what} twice.`);
}

/**
 * Checks a parsed backup completely: format and version, every field of every record, and
 * every reference between records. Nothing is saved here; restore uses the returned data only
 * when the whole file is valid, so an invalid file can never overwrite current records.
 */
export function validateBackup(raw: unknown): BackupValidation {
  try {
    if (!isObject(raw) || raw.format !== BACKUP_FORMAT) {
      throw new Invalid('This is not a Weekwise backup file.');
    }
    if (typeof raw.version !== 'number' || raw.version > BACKUP_VERSION) {
      throw new Invalid(
        'This backup was made by a newer version of Weekwise and cannot be restored here. Update Weekwise first.'
      );
    }
    if (!READABLE_VERSIONS.has(raw.version)) {
      throw new Invalid('This backup version is not supported.');
    }
    if (!isObject(raw.data)) throw new Invalid('The backup file contains no data.');
    const exportedAt = typeof raw.exportedAt === 'string' ? raw.exportedAt : '';

    const courses: BackupCourse[] = list(raw.data, 'courses').map((item, index) => {
      const at = where('courses', index);
      return {
        id: id(item, 'id', at),
        name: title(item, 'name', at, COURSE_NAME_MAX_LENGTH),
        archivedAt: timestamp(item, 'archivedAt', at),
        isSample: bool(item, 'isSample', at)
      };
    });
    unique(
      courses.map((c) => c.id),
      'course id'
    );
    unique(
      courses.filter((c) => c.archivedAt === null).map((c) => comparisonKey(c.name)),
      'active course name'
    );
    const courseIds = new Set(courses.map((c) => c.id));

    const assignments: BackupAssignment[] = list(raw.data, 'assignments').map((item, index) => {
      const at = where('assignments', index);
      const value = {
        id: id(item, 'id', at),
        courseId: id(item, 'courseId', at),
        title: title(item, 'title', at, TITLE_MAX_LENGTH),
        dueDate: date(item, 'dueDate', at),
        effortMinutes: minutes(item, 'effortMinutes', at, [1, MAX_EFFORT_MINUTES], true),
        notes: text(item, 'notes', at, NOTES_MAX_LENGTH).trim(),
        completedAt: (raw.version as number) >= 3 ? timestamp(item, 'completedAt', at) : null,
        isSample: bool(item, 'isSample', at)
      };
      if (!courseIds.has(value.courseId)) throw new Invalid(`${at}: its course is missing.`);
      return value;
    });
    unique(
      assignments.map((a) => a.id),
      'assignment id'
    );
    const assignmentIds = new Set(assignments.map((a) => a.id));

    const tasks: BackupTask[] = list(raw.data, 'tasks').map((item, index) => {
      const at = where('tasks', index);
      const value = {
        id: id(item, 'id', at),
        assignmentId: id(item, 'assignmentId', at),
        title: title(item, 'title', at, TASK_TITLE_MAX_LENGTH),
        position: id(item, 'position', at),
        effortMinutes: minutes(item, 'effortMinutes', at, [1, MAX_EFFORT_MINUTES], true),
        completedAt: timestamp(item, 'completedAt', at),
        isSample: bool(item, 'isSample', at)
      };
      if (!assignmentIds.has(value.assignmentId))
        throw new Invalid(`${at}: its assignment is missing.`);
      return value;
    });
    unique(
      tasks.map((t) => t.id),
      'task id'
    );
    const taskIds = new Set(tasks.map((t) => t.id));

    const availability: BackupAvailability[] = list(raw.data, 'availability').map((item, index) => {
      const at = where('availability', index);
      return {
        date: date(item, 'date', at),
        minutes: minutes(item, 'minutes', at, [0, 1440], false)!
      };
    });
    unique(
      availability.map((a) => a.date),
      'availability date'
    );

    const plannedSessions: BackupSession[] = list(raw.data, 'plannedSessions').map(
      (item, index) => {
        const at = where('plannedSessions', index);
        const value = {
          id: id(item, 'id', at),
          taskId: id(item, 'taskId', at),
          date: date(item, 'date', at),
          minutes: minutes(item, 'minutes', at, [1, 1440], false)!
        };
        if (!taskIds.has(value.taskId)) throw new Invalid(`${at}: its task is missing.`);
        return value;
      }
    );
    unique(
      plannedSessions.map((s) => s.id),
      'planned session id'
    );

    // Version 1 files have no invitations; an empty list is the faithful reading.
    const invitations: BackupInvitation[] = list(raw.data, 'invitations', raw.version === 1).map(
      (item, index) => {
        const at = where('invitations', index);
        const value = {
          id: id(item, 'id', at),
          assignmentId: item.assignmentId === null ? null : id(item, 'assignmentId', at),
          topic: title(item, 'topic', at, TOPIC_MAX_LENGTH),
          date: optionalDate(item, 'date', at),
          time: optionalTime(item, 'time', at),
          place: normalizeText(text(item, 'place', at, PLACE_MAX_LENGTH)),
          message: text(item, 'message', at, MESSAGE_MAX_LENGTH).trim(),
          copiedAt: timestamp(item, 'copiedAt', at),
          sharedAt: timestamp(item, 'sharedAt', at)
        };
        if (value.assignmentId !== null && !assignmentIds.has(value.assignmentId)) {
          throw new Invalid(`${at}: its assignment is missing.`);
        }
        if (value.time !== null && value.date === null) {
          throw new Invalid(`${at}: a time needs a date.`);
        }
        return value;
      }
    );
    unique(
      invitations.map((i) => i.id),
      'invitation id'
    );

    // Version 1 files have no saved opportunities either.
    const opportunities: BackupOpportunity[] = list(
      raw.data,
      'opportunities',
      raw.version === 1
    ).map((item, index) => {
      const at = where('opportunities', index);
      const category = item.category;
      if (!isOpportunityCategory(category)) {
        throw new Invalid(`${at}: “category” must be one of the listed categories.`);
      }
      const rawLink = text(item, 'link', at, 500);
      const link = rawLink === '' ? '' : normalizeLink(rawLink);
      if (link === null || link !== rawLink) {
        throw new Invalid(`${at}: “link” must be an http or https address.`);
      }
      if (!Array.isArray(item.tags) || !item.tags.every((tag) => typeof tag === 'string')) {
        throw new Invalid(`${at}: “tags” must be a list of words.`);
      }
      const tags = parseTags(item.tags.join(','));
      if (tags.length > MAX_TAGS || tags.some((tag) => tag.length > TAG_MAX_LENGTH)) {
        throw new Invalid(
          `${at}: “tags” must be at most ${MAX_TAGS} tags of ${TAG_MAX_LENGTH} characters.`
        );
      }
      return {
        id: id(item, 'id', at),
        title: title(item, 'title', at, OPPORTUNITY_TITLE_MAX_LENGTH),
        category,
        deadline: optionalDate(item, 'deadline', at),
        link,
        tags,
        notes: text(item, 'notes', at, OPPORTUNITY_NOTES_MAX_LENGTH).trim(),
        isSample: bool(item, 'isSample', at)
      };
    });
    unique(
      opportunities.map((o) => o.id),
      'opportunity id'
    );

    // Interests: a list of words, missing in version 1 files and in early version 2 files.
    const rawInterests = raw.data.interests ?? [];
    if (!Array.isArray(rawInterests) || !rawInterests.every((i) => typeof i === 'string')) {
      throw new Invalid('“interests” must be a list of words.');
    }
    const interests = parseTags(rawInterests.join(','));
    if (
      interests.length !== rawInterests.length ||
      interests.length > MAX_INTERESTS ||
      interests.some((interest, index) => interest !== rawInterests[index]) ||
      interests.some((interest) => interest.length > TAG_MAX_LENGTH)
    ) {
      throw new Invalid(
        `“interests” must be at most ${MAX_INTERESTS} different lower-case words of ${TAG_MAX_LENGTH} characters.`
      );
    }

    const data = {
      courses,
      assignments,
      tasks,
      availability,
      plannedSessions,
      invitations,
      opportunities,
      interests
    };
    return {
      ok: true,
      backup: { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt, data },
      summary: summarize(data)
    };
  } catch (error) {
    if (error instanceof Invalid) return { ok: false, message: error.message };
    throw error;
  }
}

/** Parses the text of an uploaded file; reports unreadable JSON in plain words. */
export function parseBackupText(content: string): BackupValidation {
  let raw: unknown;
  try {
    raw = JSON.parse(content);
  } catch {
    return {
      ok: false,
      message: 'The file could not be read: it is not a valid backup (JSON) file.'
    };
  }
  return validateBackup(raw);
}

/**
 * "3 courses, 5 assignments, 12 tasks, 7 days of available time, 4 planned sessions,
 * 2 study invitations, 1 saved opportunity, 3 interests".
 */
export function describeSummary(summary: BackupSummary): string {
  const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
  return [
    n(summary.courses, 'course', 'courses'),
    n(summary.assignments, 'assignment', 'assignments'),
    n(summary.tasks, 'task', 'tasks'),
    n(summary.availabilityDays, 'day of available time', 'days of available time'),
    n(summary.plannedSessions, 'planned session', 'planned sessions'),
    n(summary.invitations, 'study invitation', 'study invitations'),
    n(summary.opportunities, 'saved opportunity', 'saved opportunities'),
    n(summary.interests, 'interest', 'interests')
  ].join(', ');
}
