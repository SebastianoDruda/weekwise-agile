# Sprint 3 — Moderator preparation for the US-17 test

**Spike:** #88 · **Feature:** US-17 *Get an explained suggestion* (#17) · **Prepared for:** Tom Springer, the
moderator · **Date:** 7 December 2026 · **Effort:** 0 SP (Sprint 3 velocity stays 33 SP)

This document helped the moderator prepare the [US-17 experiment](experiment.md). The real sessions with
three students (P1 – P3) took place on 8 December 2026; their results and the decision `Tune` are in the
[experiment](experiment.md#53-observation-record).

> **These examples are made up.** The eight entries SIM-01 – SIM-08 below are invented reactions, based on
> how the code really behaves, to help the moderator know what to look for. They are not real interviews,
> quotes, scores or evidence. They are never counted in the Test Card and never used to close #88. Real
> observations are only those of P1 – Pn.

## 1. What the suggestion does (checked in the code)

These points were checked by reading the code at `dd6f331`, not by running the app.

| Area | Behaviour | Code |
|---|---|---|
| **Suggested next** | Orders assignments that have open tasks: (1) overdue, most overdue first; (2) due within 2 days, earliest first; (3) the most estimated work per remaining day; (4) assignments with no estimates, by due date. Suggests the first open task, with *Why this one*, the reasons, and an expandable *How this suggestion is made*. | `src/lib/domain/planner/suggestion.ts`, `src/routes/+page.svelte` |
| **Next tasks** | Orders all open tasks by the assignment's due date (overdue first), keeping the student's task order inside each assignment, with *How this order is made*. It differs from *Suggested next* when a later assignment needs more work per day. | `src/lib/domain/planner/priorities.ts` |
| **Assignments without open tasks** | Still listed under *Deadlines*, but they cannot be suggested, even when overdue or due today. | `src/lib/server/planner/suggestion.ts` |
| **Work per day and planned time** | Work per day is the estimated work divided by the days left, including today; time already planned is not subtracted and is reported separately, because planned is not done. | `suggestion.ts` (domain and server) |
| **Missing estimates** | With some estimates: "At least … of work is left in … open tasks; … not estimated, so the real amount may be more." With none: "The remaining work is unknown…". Unknown work never counts as zero. | `src/lib/domain/planner/suggestion.ts` |
| **Student in control** | Only advice: Weekwise never plans, moves or finishes tasks by itself. | `suggestion.ts`, `+page.svelte` |

## 2. Eight made-up reactions (SIM-01 – SIM-08)

Each entry imagines how a student might react to one situation in the app, what the moderator should check,
and a neutral follow-up question.

**SIM-01 — A clear suggestion when a deadline is close.** With fresh sample data the Overview suggests *Solve
exercises 1–4* (*SQL exercise sheet 3*, due tomorrow) and says "Its deadline is within 2 days."

> I like that it tells me what I could start with straight away. It says the SQL exercise is due tomorrow, so
> I understand why.

Check whether the student names the task and the close-deadline rule before any hint, and whether they open or
plan it, or choose something else for a reason. *Ask:* "What made you choose that task?" Possible outcome:
keep the short reason as it is (candidate E).

**SIM-02 — The two lists seem to disagree.** In the controlled test data (section 5), *Suggested next* picks
the heavy assignment due in 4 days, while *Next tasks* puts the light one due in 3 days first.

> The top section tells me one task, but the list underneath puts a different one first. I'm not sure which
> one to follow.

Check whether the student notices the difference, looks at *Why this one* or the rules without prompting, and
still decides knowingly. *Ask:* "What do you think each of these sections is showing?" Possible outcome:
clearer headings for the two lists (candidate A).

**SIM-03 — An overdue assignment is missing from the suggestion.** *Sprint retrospective notes* is two days
overdue and has no tasks; the suggestion is something due tomorrow.

> I'd start with the retrospective notes because they're already overdue. I didn't realise I had to add a task
> first.

Check whether the student sees the overdue item, understands why it was skipped without being told, and knows
how to make it count. Choosing the overdue item is not a failure. *Ask:* "Is there any other work you would
consider before starting this task?" Possible outcome: a note on the Overview for overdue assignments without
tasks, linked to each assignment (candidate B).

**SIM-04 — A quiz due today should show up even without tasks.** *Normalization quiz* is due today, with an
estimate of 90 minutes on the assignment but no tasks, so it cannot be suggested.

> For something small like a quiz I wouldn't create a list of tasks. I'd still expect the app to remind me it's
> today.

Find out how students normally record small assignments, and whether the *Deadlines* list is enough for them.
*Ask:* "How would you normally record a quiz like this in your own planner?" Possible outcome: extend the note
of candidate B to items due today.

**SIM-05 — Planned time and work per day seem to overlap.** *Requirements document* needs 210 minutes over
6 days, so 35 minutes a day. After planning 120 minutes, it still says 35 minutes a day, with "2 h planned" on
a separate line.

> If I've already put two hours in my planner, do I still need another 35 minutes every day?

Ask the student to explain both numbers, and see whether they would plan too much because of the doubt.
*Ask:* "How would you use these two numbers to decide what to plan next?" Possible outcome: also show the work
not yet planned (candidate C).

**SIM-06 — Unknown estimates are clear but could be easier to act on.** *Requirements document* says "At least
3 h 30 min of work is left in 3 open tasks; 1 task is not estimated, so the real amount may be more."

> That's fine, I don't always know how long things take. It would help to find the task that still needs an
> estimate.

Check whether the student sees 3 h 30 min as a minimum and can find *Review with the team* alone. *Ask:* "What
does this amount of work tell you, and what does it not tell you?" Possible outcome: keep the wording
(candidate D); a link to the unestimated task only if students struggle to find it.

**SIM-07 — A student prefers the deadlines.** In the controlled test data the suggestion picks the heavy
assignment due in 4 days.

> I see why it wants me to start the bigger one early, but I'd still finish the small one first. I don't want
> it to decide everything for me.

Choosing something else is fine when the student understands the rule and has a reason; only a general
rejection of the workload idea would point to a Pivot. *Ask:* "Which task would you actually work on, and why?"
Possible outcome: keep the advice-only behaviour (candidate E).

**SIM-08 — The explanation helps when the suggestion is unexpected.** *Why this one* is visible; *How this
suggestion is made* is closed.

> I didn't read the rules at first. When the suggestion wasn't the closest deadline, I wanted to know why.

Check whether the student reads *Why this one* by themselves and opens the rules when surprised. *Ask:* "Where
would you look if you wanted to understand why this task was suggested?" Possible outcome: make *Why this one*
stand out more if students miss it (candidates A and E).

## 3. What the made-up reactions cover

These themes describe what the invented examples cover. They say nothing about how often anything happens.

| Theme | Examples | To keep, if real students agree | To test with real students |
|---|---|---|---|
| Understanding | SIM-01, SIM-06, SIM-08 | Plain reasons, honest "at least" wording, rules that open on demand | Whether *Why this one* is noticed when a rule other than the deadline decides |
| Trust and the two lists | SIM-02, SIM-07, SIM-08 | Students accepting advice without feeling forced | Whether the two lists look contradictory |
| Work and estimates | SIM-05, SIM-06 | Optional estimates | Whether work per day includes planned time; finding the task without an estimate |
| Urgent work | SIM-03, SIM-04 | — | Whether students expect urgent assignments without tasks near the suggestion |
| Control | SIM-01, SIM-07 | Acting at once or choosing differently, without automatic changes | Telling an informed choice apart from a confused one |

## 4. Candidate refinements

Five possible changes, to be decided only with evidence from real students. None changes the Sprint 3 scope,
and none adds AI, cloud sync, notifications or automatic planning.

| Candidate | From | Goal | How to check it, if built |
|---|---|---|---|
| **A — Make the two Overview lists clearly different** | SIM-02, SIM-07, SIM-08 | Students should not read *Suggested next* and *Next tasks* as two versions of the same rule. | Each section has a short, different subtitle; *Why this one* stands out; both stay fixed and advice-only. |
| **B — Show urgent assignments without tasks** | SIM-03, SIM-04 | Overdue and due-today assignments without open tasks should be visible near the suggestion. | A calm note on the Overview lists them, each linked to its assignment; finished assignments and archived courses are left out; nothing is created or finished automatically. |
| **C — Separate total work from work not yet planned** | SIM-05 | Make clear how much is left in total and how much is not planned yet. | With 210 minutes left and 120 planned, the page shows both 210 and 90; planned time is never called done; missing estimates stay unknown. |
| **D — Help find missing estimates** | SIM-06 | Let students find the tasks without an estimate quickly, without making estimates required. | From the suggestion, the student reaches the assignment and sees which tasks have no estimate. |
| **E — Keep the explanation and the student's control** | SIM-01, SIM-07, SIM-08 | Protect the clear, fixed, advice-only design. | *Why this one* and *How this suggestion is made* stay; choosing differently needs no confirmation and changes nothing. |

## 5. Preparing the sessions

Follow the [session script](experiment.md#52-15-minute-session-script). Use the made-up examples only to
prepare: **never read them to participants or hint at the expected problems.**

### Clean demo database

1. Agree which build to test before starting, and write the tag or commit on every participant's row. All
   three real sessions used `dd6f331`.
2. With Node 24 or newer, prepare and start a separate, disposable demo database, never a real one:

   ```bash
   npm ci
   npm run build
   WEEKWISE_DB_PATH=data/demo.db npm start
   ```

   On Windows PowerShell:

   ```powershell
   npm ci
   npm run build
   $env:WEEKWISE_DB_PATH = "data/demo.db"
   npm start
   ```

   Back on your own database in the same PowerShell window, clear the variable with
   `Remove-Item Env:WEEKWISE_DB_PATH`.

3. Between participants, stop the server, delete `data/demo.db` (and the `-wal` and `-shm` files if present),
   start it again and load the sample data from *My Work*. On Windows PowerShell:

   ```powershell
   Remove-Item -Force -ErrorAction SilentlyContinue data/demo.db, data/demo.db-wal, data/demo.db-shm
   $env:WEEKWISE_DB_PATH = "data/demo.db"; npm start
   ```

### Sample data

The due dates are counted from the day the sample data is loaded.

| Assignment | Due | Open tasks and estimates | What the suggestion does |
|---|---|---|---|
| Sprint retrospective notes | 2 days ago | None | Cannot be suggested (tests the missing assignments) |
| Normalization quiz | Today | None; 90 min on the assignment | Cannot be suggested (tests the missing assignments) |
| SQL exercise sheet 3 | Tomorrow | *Solve exercises 1–4* (60 min) | **The first suggestion** (close deadline) |
| Requirements document | In 5 days | *Collect user stories* (90 min), *Write acceptance criteria* (120 min), *Review with the team* (no estimate) | 210 min over 6 days = 35 min a day; shows the *Not estimated* note |
| Usability test report | In 12 days | *Recruit three participants* (60 min), *Run the test sessions* (180 min) | 240 min over 13 days, about 18 min a day |

### Controlled test data

The sample data alone does not make the two lists disagree: while *SQL exercise sheet 3* is open it wins by
the close-deadline rule, and after that *Requirements document* is both earlier and heavier per day than
*Usability test report*. To test probe 2, prepare this before the session (these are inputs, not results):

1. Finish *Solve exercises 1–4*.
2. Add a light assignment due in 3 days with one 30-minute task (about 8 minutes a day).
3. Add a heavy assignment due in 4 days with one 300-minute task (60 minutes a day).
4. Leave *Requirements document* open (35 minutes a day) and check that nothing else is overdue or due within
   2 days.

From the code, *Suggested next* should then pick the heavy assignment (60 > 35 > 8 minutes a day), while
*Next tasks* puts the light one first, by due date. Check this on the running build before the sessions.

Keep the other probes separate, so the results stay clean. For probe 3, use a state where *Requirements
document* is the suggestion: ask about the *Not estimated* note first, then plan 120 minutes before its
deadline and ask about the two numbers. Test the fourth rule (no estimates at all) only in a state where
nothing is overdue, close or estimated; do not guess it from the partial-estimate note.

### Moderator rules

- Never show or hint at SIM-01 – SIM-08.
- Help only after more than 60 seconds stuck, and never count a helped answer as understood.
- Write N/T for any probe that was not tested, and do not claim the broader five-task evaluation in the
  [closure](closure.md#4-student-usability-evaluation) was run unless those tasks were really done.
- Write down measured times only, never estimates afterwards, and keep observations apart from your own
  interpretation. No personal details in the repository.

## 6. What happened

- The test data and the running build (`dd6f331`, demo database) were checked live during the first sessions
  on 8 December.
- Three real sessions (P1 – P3) took place on 8 December, nobody was blocked, and the results were recorded
  in the [experiment](experiment.md#53-observation-record) and the
  [research log](../../agile/reviews-and-retrospectives.md#research-log).
- The evidence supported candidates B and C, not A, and D was kept as it is. The team chose `Tune`,
  confirmed at the Sprint 3 Review; the records were merged in PR #96 and the refinements in PR #97, and #88
  was closed on 8 December. Optional sessions P4 – P5 were not held.
