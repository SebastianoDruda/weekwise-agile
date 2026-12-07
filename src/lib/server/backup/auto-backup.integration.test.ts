import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { validateBackup } from '#lib/domain/backup/backup.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { addCourse } from '#lib/server/work/courses.ts';
import { writeAutoBackup } from './auto-backup.ts';

describe('automatic backups at start', () => {
  let db: Database;
  let dir: string;

  beforeEach(() => {
    db = openDatabase(':memory:');
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'weekwise-auto-'));
  });

  afterEach(() => {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('writes a valid backup file and keeps only the newest copies', () => {
    addCourse(db, 'Databases');
    for (let day = 1; day <= 4; day++) {
      writeAutoBackup(db, dir, new Date(`2026-12-0${day}T08:00:00Z`), 3);
    }
    const files = fs.readdirSync(dir).sort();
    expect(files).toHaveLength(3);
    expect(files[0]).toContain('2026-12-02');
    const content = JSON.parse(fs.readFileSync(path.join(dir, files[2]), 'utf8'));
    expect(validateBackup(content)).toMatchObject({ ok: true, summary: { courses: 1 } });
  });
});
