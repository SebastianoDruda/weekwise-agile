# Sprint 1 — Demo script

A 10-minute walkthrough of `v0.1.0 — Usable Foundation` for the Sprint Review and the short student
observations. It follows the Sprint Goal: open Weekwise, create courses and assignments, and find the
upcoming deadlines in a clear interface that works on any screen.

## Before the demo

```sh
git switch main && git pull
npm ci
npm run build
WEEKWISE_DB_PATH=data/demo.db npm start   # http://localhost:3000, with a separate demo database
```

The demo uses its own database file, `data/demo.db`, so your own `data/weekwise.db` is never touched. To
start the next demo from an empty app, stop the server and delete `data/demo.db` together with the
`demo.db-wal` and `demo.db-shm` files next to it.

Have a phone ready, or the browser's responsive mode at about 390 px wide.

## Walkthrough

| # | Story | Show | Point out |
|---:|---|---|---|
| 1 | US-01 | Open the Overview and press **Tab**: first *Skip to main content*, then the navigation. | Three sections; the current one is marked by weight and underline, not colour alone. |
| 2 | US-01 | Open **Planner**. | A clear empty state: weekly planning comes in Sprint 2. |
| 3 | US-02 | In **My Work**, choose **Load sample data**. | Only offered in an empty app; every sample record is labelled "Sample". |
| 4 | US-05 | Go back to the **Overview**. | Overdue first, then upcoming by date; the status is in words ("Due tomorrow", "2 days overdue"). |
| 5 | US-05 | Select an item. | The details open: course, due date with weekday, effort, notes. |
| 6 | US-03 | In My Work, add a course with an empty name, then with a real name. Rename it. | The error appears next to the field and focus moves there; what you typed is kept. |
| 7 | US-04 | **Add assignment** with an empty form, then fill in title and due date and leave effort empty. | The error summary lists every problem; empty effort becomes "Not estimated", never 0. |
| 8 | US-04 | Edit the assignment and set effort to `2,5`. | Shown as "2 h 30 min"; a decimal comma is accepted. |
| 9 | US-03 | **Archive** the course. | Nothing is deleted: the course moves to *Archived courses* with "1 assignment kept", and **Restore** brings it back. |
| 10 | US-02 | Stop the server (Ctrl+C), start it again and reload. | Everything is still there; startup never resets data. |
| 11 | US-01 | Switch to the narrow screen. Open **Menu**, pick a section; open it again and press **Escape**. | The sidebar becomes a drawer; focus moves in and back; no sideways scrolling. |
| 12 | US-02 | **Remove sample data…**, read the confirmation, **Cancel**, then confirm. | The page says exactly what will be removed; your own records stay. |

## Questions for stakeholders

Write the answers in the [research log](../../agile/reviews-and-retrospectives.md#research-log), with
anonymous participants (P1, P2, …).

1. How do you track assignments today? What would make you switch?
2. Could you add a course and an assignment without help? Where did you hesitate?
3. Is "overdue first, then upcoming" the order you expect? Is anything missing on the Overview?
4. Is entering effort in hours natural, or would you prefer another unit?
5. What should Weekwise help you with next?

## Known limitations

- Assignments cannot be marked as finished or deleted yet; an overdue item stays listed until its due date
  changes. Task progress comes with US-06 and US-07 in Sprint 2.
- The Planner is a placeholder; availability, weekly planning and overload warnings come in Sprint 2.
- There is no backup and restore yet (US-12).
