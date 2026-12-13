# 0004 — Backup format and restore

- Status: accepted (the US-12 pull request #64 was approved and merged on 2026-11-23)
- Date: 2026-11-23
- Deciders: Sebastiano Druda (Scrum Master), reviewed by Tom Springer

## Context

Weekwise keeps everything in one local SQLite file. US-12 asks for a backup that can be downloaded and
restored, where restoring needs a confirmation and invalid or incompatible data never replaces the
current records.

## Decision

- **One JSON file** (`weekwise-backup-YYYY-MM-DD.json`) with `format: "weekwise-backup"`, a format
  `version` (1), `exportedAt` and `data` with five lists: `courses`, `assignments`, `tasks`,
  `availability`, `plannedSessions`. Records keep their ids, so references stay intact. Creation and
  change timestamps are not part of the format.
- **Format version, not schema version.** The file format has its own version number, so changes to the
  database schema do not break existing backups. A file with a higher version is refused with a message
  to update Weekwise.
- **Check everything first.** The whole file is validated before anything is written: format, version,
  every field (the same limits as the database), unique ids and active course names, and every
  reference (assignment → course, task → assignment, session → task).
- **Confirm, then replace in one transaction.** After the check the student sees what the file contains
  and what will be replaced, with a link to download the current data first. Only then are all records
  replaced inside one transaction; any error rolls everything back. The checked file is held in memory
  for 15 minutes and used once.
- **Replace, not merge.** Restoring makes the data the same as the backup; merging would need rules for
  conflicts that no story asks for.

## Consequences

- Backups are readable, and students can open or keep them.
- Uploads are limited (5 MB accepted by the app, 10 MB by the local server), far above a student's data.
- A later Sprint that stores new kinds of records will need format version 2, and version 1 files must
  then still be accepted.

## Update: format version 2 (Sprint 3, 2026-12-02)

Study invitations (US-13) are a new kind of record, so the format moved to **version 2**: `data` gains an
`invitations` list (topic, optional assignment, date, time, place, message, and when it was last copied or
shared, US-14) and an `opportunities` list (title, category, deadline, link, tags, notes, sample flag, US-15).
Links in a file must already be safe `http` or `https` addresses. Version 1 files are still accepted and
restored with no invitations and no opportunities; the exported file is always version 2. Each invitation's
assignment reference is checked like the other references, and a time is only valid together with a date.
Later Sprint 3 records join version 2 as long as it has not been released.

Interests (US-20, 2026-12-03) joined version 2 before its release as an `interests` list of
lower-case words in the student's order (at most 12, each up to 30 characters, no repeats). A file
without the list, a version 1 file or a version 2 file exported earlier in Sprint 3, restores with
no interests.

## Update: format version 3 (after v1.0.0, 2026-12-07)

Assignments can be marked as done, so each assignment in `data.assignments` gains `completedAt` (a
date and time, or `null` while it is open). Version 2 was already released in `v1.0.0`, so the format
moved to **version 3** instead of adding an optional field. An older Weekwise therefore refuses a
version 3 file with the "newer version" message instead of silently dropping the done state.
Version 1 and 2 files are still accepted; their assignments restore as open.
