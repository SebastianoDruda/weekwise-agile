import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  createOpportunity,
  getOpportunity,
  listOpportunities,
  removeOpportunity,
  updateOpportunity,
  type OpportunityChange
} from './opportunities.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

function saved(change: OpportunityChange) {
  if (change.status !== 'saved') throw new Error(`Expected saved, got ${change.status}`);
  return change.opportunity;
}

const form = (overrides: Record<string, string> = {}) => ({
  title: 'Research workshop',
  category: 'workshop',
  deadline: '',
  link: '',
  tags: '',
  notes: '',
  ...overrides
});

describe('US-15 save useful opportunities', () => {
  let db: Database;
  beforeEach(() => (db = openDatabase(':memory:')));
  afterEach(() => db.close());

  it('saves an opportunity with title and category only', () => {
    expect(saved(createOpportunity(db, form()))).toMatchObject({
      title: 'Research workshop',
      category: 'workshop',
      deadline: null,
      link: '',
      tags: [],
      isSample: false
    });
  });

  it('stores an optional deadline, link and tags, and edits them', () => {
    const { id } = saved(
      createOpportunity(
        db,
        form({ deadline: '2027-01-10', link: 'https://example.org/x', tags: 'AI, HCI' })
      )
    );
    expect(getOpportunity(db, id)).toMatchObject({
      deadline: '2027-01-10',
      link: 'https://example.org/x',
      tags: ['ai', 'hci']
    });
    expect(saved(updateOpportunity(db, id, form({ title: 'Renamed', tags: '' })))).toMatchObject({
      title: 'Renamed',
      deadline: null,
      link: '',
      tags: []
    });
    expect(updateOpportunity(db, id, form({ title: '' }))).toMatchObject({ status: 'invalid' });
    expect(getOpportunity(db, id)?.title).toBe('Renamed');
    expect(updateOpportunity(db, 999, form())).toEqual({ status: 'not-found' });
  });

  it('refuses unsafe links even if they reach the database directly', () => {
    expect(() =>
      db
        .prepare(
          `INSERT INTO opportunities (title, category, link) VALUES ('x', 'other', 'javascript:alert(1)')`
        )
        .run()
    ).toThrow(/CHECK/);
  });

  it('lists dated opportunities first, the earliest first, then undated ones by title', () => {
    saved(createOpportunity(db, form({ title: 'No date B' })));
    saved(createOpportunity(db, form({ title: 'Later', deadline: '2027-03-01' })));
    saved(createOpportunity(db, form({ title: 'No date A' })));
    saved(createOpportunity(db, form({ title: 'Sooner', deadline: '2027-01-01' })));
    expect(listOpportunities(db).map((o) => o.title)).toEqual([
      'Sooner',
      'Later',
      'No date A',
      'No date B'
    ]);
  });

  it('removes one opportunity, and keeps the others after a restart', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const first = openDatabase(filePath);
      const a = saved(createOpportunity(first, form({ title: 'Keep me' })));
      const b = saved(createOpportunity(first, form({ title: 'Remove me' })));
      expect(removeOpportunity(first, b.id)).toBe(true);
      expect(removeOpportunity(first, b.id)).toBe(false);
      first.close();
      const again = openDatabase(filePath);
      expect(listOpportunities(again).map((o) => o.id)).toEqual([a.id]);
      again.close();
    } finally {
      cleanup();
    }
  });
});
