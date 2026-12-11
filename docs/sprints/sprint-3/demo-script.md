# Sprint 3 — Demo script (Sprint Review)

A 15-minute walkthrough of the Sprint 3 increment (`v1.0.0 — Weekwise MVP`), following the Sprint
Goal: *invite classmates to study, keep a simple list of opportunities, and receive explained
suggestions for the next task.*

## Before the demo

```sh
git switch main && git pull
npm ci
npm run build
WEEKWISE_DB_PATH=data/demo.db npm start   # http://localhost:3000, with a separate demo database
```

On Windows PowerShell: `$env:WEEKWISE_DB_PATH = "data/demo.db"; npm start` (clear afterwards with `Remove-Item Env:WEEKWISE_DB_PATH`).

In `v1.0.0`, the demo database is upgraded to schema version 11 (backup format version 2); `v1.0.1`
(8 December, including PRs `#90`, `#93`, `#97`, `#98`) and current `main` (additionally including
`#109` and `#110`) upgrade it to schema version 12 (`assignments.completed_at`, backup format version
3). Keep it separate from your own `data/weekwise.db`. To start again from an empty app, stop the
server and delete `data/demo.db` with its `-wal` and `-shm` files.

## Walkthrough

| # | Item | Show | Say / ask |
|---:|---|---|---|
| 1 | US-02, US-15 | **My Work → Load sample data.** | Sample data now includes three fictional *Sample* opportunities in Connect alongside sample courses, assignments and tasks. |
| 2 | US-13 | Open an assignment → **Invite classmates**. Adjust place/date/time/message and save; also show **New invitation** in **Connect** without an assignment. | The exact text classmates will read is previewed before use; drafts stay local and no contact details are asked. |
| 3 | US-14 | On the invitation page, test **Copy text**, **Share…** (where supported) or **Open in e-mail app**. | Status updates honestly to *Copied* or *Passed to your share menu*, and always states that Weekwise cannot know whether a message was sent or read. |
| 4 | US-15 | **Connect → Add opportunity.** Enter title and category, optional deadline, `https://` link, tags and notes. Try an invalid link like `javascript:alert(1)`. | Unsafe links are rejected with an inline error; only `http`/`https` links save, and external links name the host first. |
| 5 | US-16 | Filter saved opportunities by category, deadline (e.g. *Next 30 days*) and tag; open a filter combination with no matches. | Filters live in the URL (work without JavaScript and are bookmarkable); empty results name active filters and offer *Clear filters*. |
| 6 | US-19 | Open an opportunity → **Add to calendar (`.ics`)**, download on its deadline or a picked date. | Standard `.ics` calendar file with no online account and no alarm/reminder promised. |
| 7 | US-20 | Under **Saved opportunities**, enter interests (e.g. `ai, career, hci`). | Each opportunity explicitly states which tags match or why it did not match (including when an opportunity has no tags). |
| 8 | US-17 | **Overview → Suggested next**, expand **How this suggestion is made**. | Deterministic ranking (overdue, due within 2 days, highest remaining work per day); unknown estimates stay *Not estimated* and nothing changes automatically. |
| 9 | US-18 | **Planner → Set hours for the week.** Change hours and click **Preview the effect**; click **Cancel**, then repeat and click **Apply these hours**. | Preview shows day-by-day and week impact without mutating saved data until explicit confirmation. |
| 10 | `#39` | **My Work → Archive** a course → click **Undo** in the confirmation banner. | Archiving is immediately reversible from the notice as well as under *Archived courses*. |
| 11 | `#41` | Open an assignment's **Edit** page in two tabs, save in Tab B, then submit in Tab A. | Tab A does not overwrite silently; it keeps typed values and shows a field-by-field comparison table. |
| 12 | `#40` | Show or describe a corrupted/newer `WEEKWISE_DB_PATH` recovery screen (`src/routes/+error.svelte`). | Generic errors are replaced with clear recovery steps naming the file path without losing data or logging personal records. |
| 13 | `v1.0.1` & `main` (`#90`, `#93`, `#97`, `#98`, `#109`, `#110`, optional) | Mark an assignment as done and reopen it in **My Work**; filter by course; use **Planner → Copy last week**, remove a session and click **Undo**, and download the week `.ics` export; permanently delete an assignment; check the **Overview** zero-task urgent note and *not yet planned* effort (`#97`), switch themes via the sun/moon sidebar button (`#98`/`#110`), and Tab through *Change* → *Remove* → editor fields on a task row (`#109`). | Completed assignments move to *Completed* without losing history; destructive deletions warn clearly; `data/backups/` keeps recent automatic copies; `US-17` explains missing-task exclusions and unscheduled effort; dark mode persists and task keyboard order matches visual order. |

## Questions for stakeholders

Record answers in the [research log](../../agile/reviews-and-retrospectives.md#research-log),
anonymized (`P1`, `P2`, `P3`).

1. On the Overview, does *Suggested next* and its explanation match how you would choose what to do next?
2. Is *Preview the effect* in the Planner easy to understand before saving new hours?
3. Would you actually use local study invitation drafts and copy/share buttons with classmates?
4. Are the opportunity filters, `.ics` export and interest matches clear without external accounts?
5. Did anything on the Overview, My Work, Planner or Connect pages confuse you or make you hesitate?

## Known limitations

See the [v1.0.0 release notes](../../releases/v1.0.0.md#known-limitations) and [v1.0.1 release notes](../../releases/v1.0.1.md).
