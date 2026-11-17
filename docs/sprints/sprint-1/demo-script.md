# Sprint 1 — Demo script (Sprint Review)

A 10-minute walkthrough of the Sprint 1 increment (`v0.1.0 — Usable Foundation`). It follows the Sprint
Goal: *open Weekwise, create courses and assignments, and reliably find upcoming deadlines in a clear
responsive interface.* Use it for the Sprint Review and for the short student observations (S4).

## Before the demo

```sh
git switch main && git pull
npm ci
npm run build
WEEKWISE_DB_PATH=data/demo.db npm start   # http://localhost:3000, with a separate demo database
```

The demo uses its own database file, `data/demo.db`, so your own `data/weekwise.db` is never touched.
To start the next demo from an empty app, stop the server and delete only `data/demo.db` and the
`demo.db-wal` and `demo.db-shm` files next to it.

Have a phone or the browser's responsive mode ready (about 390 px wide). Screenshots or a recording, if
you capture them, go in `docs/sprints/sprint-1/evidence/`.

## Walkthrough

| # | Story | Show | Say / ask |
|---:|---|---|---|
| 1 | US-01 | Open the Overview. Use **Tab**: the first stop is *Skip to main content*; then the main navigation. | Three sections; the current one is marked by weight and underline, not only color. |
| 2 | US-01 | Open **Planner**. | Honest empty state: weekly planning is Sprint 2. |
| 3 | US-02 | In **My Work**, choose **Load sample data**. | Only offered on an empty app; every sample record is labeled “Sample”. |
| 4 | US-05 | Back to the **Overview**. | Overdue first, then upcoming in date order; status in words (“Due tomorrow”, “2 days overdue”). |
| 5 | US-05 | Select an item. | Details open: course, due date with weekday, effort, notes. |
| 6 | US-03 | In My Work, add a course with an empty name, then with a real name. Rename it. | Error next to the field, focus moves there; input is kept. |
| 7 | US-04 | **Add assignment** for the new course with an empty form, then fill title, due date and leave effort empty. | Error summary lists all problems; empty effort becomes “Not estimated”, never 0. |
| 8 | US-04 | Edit the assignment: set effort to `2,5`. | Shown as “2 h 30 min”; decimal comma accepted. |
| 9 | US-03 | **Archive** the course. | Nothing is deleted: the course appears under *Archived courses* with “1 assignment kept”; **Restore** brings it back. |
| 10 | US-02 | Stop the server (Ctrl+C), run the same start command again, reload. | Everything is still there; startup never resets data. |
| 11 | US-01 | Switch to the narrow screen. Open **Menu**, choose a section; open it again and press **Escape**. | The sidebar becomes a drawer behind the Menu button; focus moves into it and back; no sideways scrolling. |
| 12 | US-02 | **Remove sample data…** → read the confirmation → **Cancel**, then confirm. | The page says exactly what will be removed; own records stay. |

## Questions for stakeholders

Record the answers in the [research log](../../agile/reviews-and-retrospectives.md#research-log) and the
Sprint Review record, with anonymized participants (P1, P2, …).

1. How do you track assignments today? What would make you switch?
2. Could you add a course and an assignment without help? Where did you hesitate?
3. Is “Overdue first, then upcoming” the order you expect? Is anything missing on the Overview?
4. Is entering effort in hours natural, or would you prefer another unit?
5. What should Weekwise help you with next?

## Known limitations of this increment

- Assignments cannot be marked as finished or deleted yet; overdue items stay listed until their due
  date is changed (task progress is planned with US-06/US-07 in Sprint 2).
- The Planner is a placeholder; weekly planning, availability and overload warnings are Sprint 2.
- No backup and restore yet (US-12).
