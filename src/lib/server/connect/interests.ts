import { transaction, type Database } from '#lib/server/shared/database.ts';

/** The student's interests in the order they were entered (US-20). */
export function listInterests(db: Database): string[] {
  const rows = db.prepare('SELECT tag FROM interests ORDER BY position').all() as {
    tag: string;
  }[];
  return rows.map((row) => row.tag);
}

/** Replaces the interests with an already validated list, in one step. */
export function saveInterests(db: Database, interests: readonly string[]): void {
  transaction(db, () => {
    db.exec('DELETE FROM interests');
    const insert = db.prepare('INSERT INTO interests (tag, position) VALUES (?, ?)');
    interests.forEach((tag, index) => insert.run(tag, index + 1));
  });
}
