# Sprint 3 — Demo script

A 15-minute walkthrough of `v1.0.0 — Weekwise MVP` for the Sprint Review. It follows the Sprint Goal: invite
classmates to study, keep a simple list of opportunities, and get explained suggestions for the next task.

## Before the demo

```sh
git switch main && git pull
npm ci
npm run build
WEEKWISE_DB_PATH=data/demo.db npm start   # http://localhost:3000, with a separate demo database
```

On Windows PowerShell: `$env:WEEKWISE_DB_PATH = "data/demo.db"; npm start` (clear it afterwards with
`Remove-Item Env:WEEKWISE_DB_PATH`).

`v1.0.0` upgrades the demo database to schema version 11 (backup format 2). The hardening merged afterwards
(PR #93, `dd6f331`) upgrades it to schema version 12 (backup format 3). Keep the demo database separate from
your own `data/weekwise.db`. To start again from an empty app, stop the server and delete `data/demo.db` with
its `-wal` and `-shm` files.

## Walkthrough

| # | Item | Show | Point out |
|---:|---|---|---|
| 1 | US-02, US-15 | **My Work → Load sample data.** | Sample data now includes three fictional *Sample* opportunities in Connect, next to the sample courses, assignments and tasks. |
| 2 | US-13 | Open an assignment → **Invite classmates**. Change place, date, time and message, and save. Also show **New invitation** in **Connect**, without an assignment. | The exact text classmates will read is shown first; drafts stay local and no contact details are asked for. |
| 3 | US-14 | On the invitation, try **Copy text**, **Share…** (where available) or **Open in e-mail app**. | The status says *Copied* or *Passed to your share menu*, and always states that Weekwise cannot know if a message was sent or read. |
| 4 | US-15 | **Connect → Save an opportunity.** Enter a title, a category, an optional deadline, an `https://` link, tags and notes. Try an unsafe link like `javascript:alert(1)`. | Unsafe links are rejected next to the field; only `http` and `https` links are saved, and external links name the host first. |
| 5 | US-16 | Filter the saved opportunities by category, deadline (for example *In the next 30 days*) and tag; try a combination with no results. | Filters live in the URL, so they work without JavaScript and can be bookmarked; an empty result names the active filters and offers *Clear filters*. |
| 6 | US-19 | Open an opportunity → **Add to your calendar** → **Download calendar file** (`.ics`), on its deadline or a chosen date. | A standard calendar file, with no online account and no reminder promised. |
| 7 | US-20 | Under **Saved opportunities**, enter interests (for example `ai, career, hci`). | Each opportunity says which tags match, or why it did not match (also when it has no tags). |
| 8 | US-17 | **Overview → Suggested next**, open **How this suggestion is made**. | A fixed order: overdue, due within 2 days, most remaining work per day. Unknown estimates stay *Not estimated*, and nothing changes on its own. |
| 9 | US-18 | **Planner → Set hours for the week.** Change the hours and click **Preview the effect**; **Cancel**, then repeat and click **Apply these hours**. | The preview shows the effect per day and per week without changing saved data until you confirm. |
| 10 | #39 | **My Work → Archive** a course, then **Undo** in the notice. | Archiving can be undone right away from the notice, as well as under *Archived courses*. |
| 11 | #41 | Open the same assignment's **Edit** page in two tabs; save in tab B, then submit in tab A. | Tab A does not overwrite anything silently: it keeps what you typed and shows a field-by-field comparison. |
| 12 | #40 | Show or describe the recovery page for a damaged or newer database file. | Clear recovery steps naming the file, without losing data or logging personal records. |
| 13 | `v1.0.1` (#90, #93, optional) | Mark an assignment as done and reopen it in **My Work**; filter by course; in the **Planner** use **Copy last week's hours**, remove a session and click **Undo**, and download the week `.ics`; permanently delete an assignment. | Finished assignments move to *Completed* without losing history; deletions warn clearly; `data/backups/` keeps recent automatic copies. |

## Questions for stakeholders

Write the answers in the [research log](../../agile/reviews-and-retrospectives.md#research-log), with
anonymous participants (P1, P2, P3).

1. Does *Suggested next* and its explanation match how you would choose what to do next?
2. Is *Preview the effect* in the Planner easy to understand before saving new hours?
3. Would you really use local invitation drafts and the copy and share buttons with classmates?
4. Are the opportunity filters, the calendar files and the interest matches clear without any account?
5. Did anything on the Overview, My Work, Planner or Connect pages confuse you or make you hesitate?

## Known limitations

See the [`v1.0.1` release notes](../../releases/v1.0.1.md#known-limitations). Step 13 shows `v1.0.1`, so the
[`v1.0.0` limitations](../../releases/v1.0.0.md#known-limitations) about finishing and deleting assignments
no longer apply.
