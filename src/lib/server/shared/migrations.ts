import type { DatabaseSync } from 'node:sqlite';

/**
 * One schema change. Migrations are append-only: never edit or reorder a migration that
 * has been merged, because existing local databases have already applied it.
 */
export interface Migration {
  version: number;
  description: string;
  sql: string;
}

const timestampNow = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

export const migrations: readonly Migration[] = [
  {
    version: 1,
    description: 'Create courses',
    sql: `
      CREATE TABLE courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL CHECK (length(trim(name)) > 0),
        archived_at TEXT,
        is_sample INTEGER NOT NULL DEFAULT 0 CHECK (is_sample IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
    `
  },
  {
    version: 2,
    description: 'Enforce unique names among active courses',
    // Defense in depth: the application already rejects duplicates (ignoring case with full
    // Unicode rules); the index also blocks them at the database level (ASCII case folding).
    sql: `
      CREATE UNIQUE INDEX courses_active_name_unique
        ON courses (lower(trim(name)))
        WHERE archived_at IS NULL;
    `
  },
  {
    version: 3,
    description: 'Create assignments',
    sql: `
      CREATE TABLE assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        course_id INTEGER NOT NULL REFERENCES courses (id) ON DELETE RESTRICT,
        title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 120),
        -- Date only (YYYY-MM-DD); date() normalizes impossible dates, so they fail this check.
        due_date TEXT NOT NULL CHECK (date(due_date) IS due_date),
        -- Whole minutes; NULL means "not estimated", which is different from zero.
        effort_minutes INTEGER CHECK (
          effort_minutes IS NULL
          OR (typeof(effort_minutes) = 'integer' AND effort_minutes BETWEEN 1 AND 30000)
        ),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 1000),
        is_sample INTEGER NOT NULL DEFAULT 0 CHECK (is_sample IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
      CREATE INDEX assignments_due_date ON assignments (due_date);
      CREATE INDEX assignments_course_id ON assignments (course_id);
    `
  },
  {
    version: 4,
    description: 'Create tasks',
    // Tasks belong to exactly one assignment and disappear with it (only sample data removal
    // deletes assignments). `position` orders the tasks of one assignment; gaps are allowed.
    sql: `
      CREATE TABLE tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        assignment_id INTEGER NOT NULL REFERENCES assignments (id) ON DELETE CASCADE,
        title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 120),
        position INTEGER NOT NULL CHECK (typeof(position) = 'integer' AND position >= 1),
        -- Whole minutes; NULL means "not estimated", which is different from zero.
        effort_minutes INTEGER CHECK (
          effort_minutes IS NULL
          OR (typeof(effort_minutes) = 'integer' AND effort_minutes BETWEEN 1 AND 30000)
        ),
        is_sample INTEGER NOT NULL DEFAULT 0 CHECK (is_sample IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
      CREATE INDEX tasks_assignment_position ON tasks (assignment_id, position);
    `
  },
  {
    version: 5,
    description: 'Record when a task was completed',
    // NULL while the task is open; reopening a task sets it back to NULL.
    sql: `ALTER TABLE tasks ADD COLUMN completed_at TEXT;`
  },
  {
    version: 6,
    description: 'Create availability',
    // One row per calendar date with the minutes available for studying. A missing row means
    // "not set"; a row with 0 means "no study time". The two are never treated as equal.
    sql: `
      CREATE TABLE availability (
        date TEXT PRIMARY KEY CHECK (date(date) IS date),
        minutes INTEGER NOT NULL CHECK (
          typeof(minutes) = 'integer' AND minutes BETWEEN 0 AND 1440
        ),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
    `
  },
  {
    version: 7,
    description: 'Create planned sessions',
    // A task planned on a date for a duration. A task can have several sessions; they
    // disappear with the task. The 24-hour limit per day is checked by the application.
    sql: `
      CREATE TABLE planned_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task_id INTEGER NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
        date TEXT NOT NULL CHECK (date(date) IS date),
        minutes INTEGER NOT NULL CHECK (
          typeof(minutes) = 'integer' AND minutes BETWEEN 1 AND 1440
        ),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
      CREATE INDEX planned_sessions_date ON planned_sessions (date);
      CREATE INDEX planned_sessions_task ON planned_sessions (task_id);
    `
  },
  {
    version: 8,
    description: 'Create study invitations',
    // A study invitation the student drafts for classmates. It can start from an assignment
    // (kept as a link; if that assignment is ever removed, the invitation stays as a topic) or
    // from a topic alone. Date, time and place are optional; time needs a date.
    sql: `
      CREATE TABLE invitations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        assignment_id INTEGER REFERENCES assignments (id) ON DELETE SET NULL,
        topic TEXT NOT NULL CHECK (length(trim(topic)) BETWEEN 1 AND 120),
        date TEXT CHECK (date IS NULL OR date(date) IS date),
        time TEXT CHECK (
          time IS NULL OR (time GLOB '[0-2][0-9]:[0-5][0-9]' AND time <= '23:59' AND date IS NOT NULL)
        ),
        place TEXT NOT NULL DEFAULT '' CHECK (length(place) <= 120),
        message TEXT NOT NULL DEFAULT '' CHECK (length(message) <= 1000),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
      CREATE INDEX invitations_assignment ON invitations (assignment_id);
    `
  },
  {
    version: 9,
    description: 'Record when an invitation was copied or shared',
    // What the student did with an invitation, never whether it arrived: copied_at is set when
    // the text was copied to the clipboard, shared_at when it was handed to the device's share
    // menu. NULL means it did not happen; a draft has both NULL.
    sql: `
      ALTER TABLE invitations ADD COLUMN copied_at TEXT;
      ALTER TABLE invitations ADD COLUMN shared_at TEXT;
    `
  },
  {
    version: 10,
    description: 'Create saved opportunities',
    // Workshops, internships, events and similar offers the student saves by hand. Title and
    // category are required; deadline, link (http or https only), tags and notes are optional.
    // Tags are stored lower case, separated by commas. Sample entries are marked like the
    // other sample records.
    sql: `
      CREATE TABLE opportunities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 120),
        category TEXT NOT NULL CHECK (
          category IN ('workshop', 'internship', 'event', 'scholarship', 'competition', 'other')
        ),
        deadline TEXT CHECK (deadline IS NULL OR date(deadline) IS deadline),
        link TEXT NOT NULL DEFAULT '' CHECK (
          link = '' OR ((link LIKE 'https://%' OR link LIKE 'http://%') AND length(link) <= 500)
        ),
        tags TEXT NOT NULL DEFAULT '' CHECK (length(tags) <= 300),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 1000),
        is_sample INTEGER NOT NULL DEFAULT 0 CHECK (is_sample IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (${timestampNow}),
        updated_at TEXT NOT NULL DEFAULT (${timestampNow})
      );
      CREATE INDEX opportunities_deadline ON opportunities (deadline);
    `
  },
  {
    version: 11,
    description: 'Create interests',
    // The student's interests, compared with the tags of saved opportunities (US-20). Stored
    // like tags: trimmed and lower case, in the order they were entered.
    sql: `
      CREATE TABLE interests (
        tag TEXT PRIMARY KEY CHECK (length(tag) BETWEEN 1 AND 30 AND tag = lower(trim(tag))),
        position INTEGER NOT NULL CHECK (typeof(position) = 'integer' AND position >= 1)
      );
    `
  },
  {
    version: 12,
    description: 'Add completed_at to assignments',
    // An assignment the student marked as done; NULL while it is open. Done assignments
    // leave the Overview deadlines, suggestions and the Planner's task list.
    sql: `
      ALTER TABLE assignments ADD COLUMN completed_at TEXT
        CHECK (completed_at IS NULL OR julianday(completed_at) IS NOT NULL);
    `
  }
];

export class NewerDatabaseError extends Error {
  constructor(found: number, supported: number) {
    super(
      `The local database has schema version ${found}, but this version of Weekwise only knows ` +
        `version ${supported}. It was probably created by a newer Weekwise. Nothing was changed.`
    );
    this.name = 'NewerDatabaseError';
  }
}

export interface MigrationResult {
  from: number;
  to: number;
  applied: number[];
}

export function schemaVersion(db: DatabaseSync): number {
  const row = db.prepare('PRAGMA user_version').get() as { user_version: number };
  return row.user_version;
}

/**
 * Brings the database schema up to date. Each pending migration runs in its own
 * transaction together with the version bump, so a failure leaves the database exactly
 * as it was before that migration. Existing data is never dropped or reset.
 */
export function migrate(
  db: DatabaseSync,
  list: readonly Migration[] = migrations
): MigrationResult {
  assertOrdered(list);
  const from = schemaVersion(db);
  const latest = list.at(-1)?.version ?? 0;
  if (from > latest) throw new NewerDatabaseError(from, latest);

  const applied: number[] = [];
  for (const migration of list) {
    if (migration.version <= from) continue;
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(migration.sql);
      db.exec(`PRAGMA user_version = ${migration.version}`);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw new Error(`Migration ${migration.version} (${migration.description}) failed`, {
        cause: error
      });
    }
    applied.push(migration.version);
  }
  return { from, to: schemaVersion(db), applied };
}

function assertOrdered(list: readonly Migration[]): void {
  list.forEach((migration, index) => {
    if (migration.version !== index + 1) {
      throw new Error(`Migrations must be numbered 1, 2, 3, …; found ${migration.version}`);
    }
  });
}
