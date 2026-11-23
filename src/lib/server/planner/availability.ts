import { parseAvailability, type AvailabilityMinutes } from '#lib/domain/planner/availability.ts';
import type { IsoDate } from '#lib/domain/shared/dates.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';

/** Availability for each of the given dates; dates without a saved value map to null. */
export function getAvailability(
  db: Database,
  dates: readonly IsoDate[]
): Map<IsoDate, AvailabilityMinutes> {
  const result = new Map<IsoDate, AvailabilityMinutes>(dates.map((date) => [date, null]));
  if (dates.length === 0) return result;
  const rows = db
    .prepare(
      `SELECT date, minutes FROM availability WHERE date IN (${dates.map(() => '?').join(', ')})`
    )
    .all(...dates) as { date: string; minutes: number }[];
  for (const row of rows) result.set(row.date, row.minutes);
  return result;
}

export type AvailabilityChange =
  | { status: 'saved' }
  | {
      status: 'invalid';
      values: Record<IsoDate, string>;
      errors: Partial<Record<IsoDate, string>>;
    };

/**
 * Saves the hours entered for several days at once. Either every day is valid and all are
 * saved in one transaction, or nothing changes and each invalid day gets its message.
 * An empty field clears the day back to "not set".
 */
export function saveAvailability(
  db: Database,
  raw: ReadonlyMap<IsoDate, unknown>
): AvailabilityChange {
  const values: Record<IsoDate, string> = {};
  const errors: Partial<Record<IsoDate, string>> = {};
  const parsed = new Map<IsoDate, AvailabilityMinutes>();
  for (const [date, input] of raw) {
    values[date] = typeof input === 'string' ? input : '';
    const result = parseAvailability(input);
    if (result.ok) parsed.set(date, result.minutes);
    else errors[date] = result.message;
  }
  if (Object.keys(errors).length > 0) return { status: 'invalid', values, errors };

  transaction(db, () => {
    const clear = db.prepare('DELETE FROM availability WHERE date = ?');
    const upsert = db.prepare(
      `INSERT INTO availability (date, minutes) VALUES (?, ?)
       ON CONFLICT (date) DO UPDATE SET minutes = excluded.minutes,
         updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`
    );
    for (const [date, minutes] of parsed) {
      if (minutes === null) clear.run(date);
      else upsert.run(date, minutes);
    }
  });
  return { status: 'saved' };
}
