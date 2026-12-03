import {
  validateOpportunity,
  type Opportunity,
  type OpportunityCategory,
  type OpportunityFormField,
  type OpportunityFormValues,
  type OpportunityInput
} from '#lib/domain/connect/opportunities.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

interface OpportunityRow {
  id: number;
  title: string;
  category: string;
  deadline: string | null;
  link: string;
  tags: string;
  notes: string;
  is_sample: number;
}

const columns = 'id, title, category, deadline, link, tags, notes, is_sample';
const now = `strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`;

function toOpportunity(row: OpportunityRow): Opportunity {
  return {
    id: row.id,
    title: row.title,
    category: row.category as OpportunityCategory,
    deadline: row.deadline,
    link: row.link,
    tags: row.tags === '' ? [] : row.tags.split(','),
    notes: row.notes,
    isSample: row.is_sample === 1
  };
}

/** Tags are stored as one comma-separated text; they never contain commas themselves. */
export function storedTags(tags: readonly string[]): string {
  return tags.join(',');
}

/**
 * All saved opportunities: those with a deadline first, the earliest first; then those
 * without a deadline, by title. Ties are broken by id, so the order is stable.
 */
export function listOpportunities(db: Database): Opportunity[] {
  const rows = db
    .prepare(
      `SELECT ${columns} FROM opportunities
       ORDER BY deadline IS NULL, deadline, title COLLATE NOCASE, id`
    )
    .all() as unknown as OpportunityRow[];
  return rows.map(toOpportunity);
}

export function getOpportunity(db: Database, id: number): Opportunity | undefined {
  const row = db.prepare(`SELECT ${columns} FROM opportunities WHERE id = ?`).get(id) as
    OpportunityRow | undefined;
  return row && toOpportunity(row);
}

export type OpportunityChange =
  | { status: 'saved'; opportunity: Opportunity }
  | {
      status: 'invalid';
      values: OpportunityFormValues;
      errors: Partial<Record<OpportunityFormField, string>>;
    }
  | { status: 'not-found' };

type RawOpportunity = Partial<Record<OpportunityFormField, unknown>>;

function insert(db: Database, value: OpportunityInput, isSample = false): number {
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO opportunities (title, category, deadline, link, tags, notes, is_sample)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      value.title,
      value.category,
      value.deadline,
      value.link,
      storedTags(value.tags),
      value.notes,
      isSample ? 1 : 0
    );
  return Number(lastInsertRowid);
}

export function createOpportunity(db: Database, raw: RawOpportunity): OpportunityChange {
  return transaction(db, () => {
    const result = validateOpportunity(raw);
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    return { status: 'saved', opportunity: getOpportunity(db, insert(db, result.value))! };
  });
}

/** Inserts already validated sample data (used by the sample data loader only). */
export function insertSampleOpportunity(db: Database, value: OpportunityInput): number {
  return insert(db, value, true);
}

export function updateOpportunity(
  db: Database,
  id: number,
  raw: RawOpportunity
): OpportunityChange {
  return transaction(db, () => {
    if (!getOpportunity(db, id)) return { status: 'not-found' };
    const result = validateOpportunity(raw);
    if (!result.ok) return { status: 'invalid', values: result.values, errors: result.errors };
    const v = result.value;
    db.prepare(
      `UPDATE opportunities
       SET title = ?, category = ?, deadline = ?, link = ?, tags = ?, notes = ?, updated_at = ${now}
       WHERE id = ?`
    ).run(v.title, v.category, v.deadline, v.link, storedTags(v.tags), v.notes, id);
    return { status: 'saved', opportunity: getOpportunity(db, id)! };
  });
}

/** Deletes one opportunity; nothing else is affected. Returns false if it did not exist. */
export function removeOpportunity(db: Database, id: number): boolean {
  return Number(db.prepare('DELETE FROM opportunities WHERE id = ?').run(id).changes) > 0;
}
