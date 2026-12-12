# Sprint 2 — Demo script

A 12-minute walkthrough of `v0.2.2 — Academic Planning` for the Sprint Review. It follows the Sprint Goal:
break assignments into smaller tasks, place work in the week, and see when the plan is too full.

## Before the demo

```sh
git switch main && git pull
npm ci
npm run build
WEEKWISE_DB_PATH=data/demo.db npm start   # http://localhost:3000, with a separate demo database
```

The demo database is upgraded to schema version 7. Keep it separate from your own `data/weekwise.db`. To
start again from an empty app, stop the server and delete `data/demo.db` with its `-wal` and `-shm` files.

## Walkthrough

| # | Story | Show | Point out |
|---:|---|---|---|
| 1 | US-02 | **My Work → Load sample data.** | Sample assignments now come with tasks. |
| 2 | US-06 | Open *Requirements document*. Add a task and move it up with the keyboard (**Tab** to ↑, **Enter**). | Focus stays on the task; its new place is announced. |
| 3 | US-06 | **Remove** a task, read the confirmation, **Cancel**, then remove it. | Removing always asks first. |
| 4 | US-07 | Mark a task as done and reload. | "1 of 3 tasks done" and the remaining effort, kept after reload and also shown in My Work. |
| 5 | US-08 | **Planner.** Enter 2 h for today and 0 for tomorrow, leave the rest empty; try `-1` once. | Error summary; *Not set* is different from *No study time*. |
| 6 | US-09 | **Plan a task** for today, 3 h. | The task appears on its day with its assignment and course. |
| 7 | US-10 | Read today's card and the week summary. | "1 h over: 3 h planned, 2 h available." A warning, not a block. |
| 8 | US-09 | **Change** the session to 1.5 h, or move it to another day. | The warning goes away and the week is recalculated. |
| 9 | US-11 | **Overview → Next tasks**, open *How this order is made*. | The rules are visible; a finished task leaves the list. |
| 10 | US-12 | **Backup and restore → Download backup.** Add a course, then restore the file: read the summary, then **Replace my data**. | The file is checked first and restoring needs confirmation; the course added afterwards is gone. |
| 11 | US-12 | Try to restore any other `.json` file. | "This is not a Weekwise backup file. Nothing was changed." |
| 12 | — | Stop and restart the server, then reload. | Tasks, plan and availability are still there. |

## Questions for stakeholders

Write the answers in the [research log](../../agile/reviews-and-retrospectives.md#research-log), with
anonymous participants.

1. Is breaking an assignment into tasks worth the effort? Where would you start?
2. Do you know your available hours per day, or would a weekly template help?
3. Is the overload warning clear and useful? Would you act on it?
4. Does the *Next tasks* order match what you would do next?
5. Would you make backups regularly? Where would you keep them?

## Known limitations

See the [release notes](../../releases/v0.2.2.md#known-limitations).
