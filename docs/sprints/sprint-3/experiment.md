# Sprint 3 — Experiment: explained suggestions (US-17)

**Spike:** #88 · **Feature tested:** US-17 *Get an explained suggestion* (#17) · **Sprint:** 3 (3 – 16 December 2026)
**Related:** [Sprint Backlog](sprint-backlog.md) · [closure](closure.md) ·
[report, section 4](report.md#4-stakeholder-feedback) ·
[research log](../../agile/reviews-and-retrospectives.md#research-log) ·
[moderator preparation](simulated-feedback.md) (made-up examples, not real feedback)

**Result.** Three external students (P1 – P3) were tested on 8 December 2026, the minimum planned. All the
success thresholds were met, and the team chose **`Tune`**, confirmed at the Sprint 3 Review the same day. The
refinements were built in PR #97 and released in `v1.0.1`. Tom Springer moderated all three sessions, with each
participant's spoken consent.

For Lab 6 (*Continuous Experimentation*) the team looked for the riskiest product assumption that had not been
tested yet, chose US-17, wrote a Test Card and a session script, and opened spike #88. The target was three to
five external students, down from five to eight because time in Sprint 3 was short.

## 1. What we knew after three Sprints

Weekwise had two very different kinds of feedback:

- **Technical feedback, strong.** 193 unit tests, 112 SQLite integration tests and 160 end-to-end tests with
  accessibility scans pass on `main` (`dd6f331`), and ESLint enforces the three layers. The app clearly
  *works*.
- **Product feedback, almost none.** The assumptions in the
  [Product Vision](../../product/product-vision.md#hypotheses-to-validate) had no outside evidence before
  P1 – P3. The Sprint 1 student check left no written notes, Sprint 2 was tested only by the five developers,
  and `v1.0.0` was released without any student testing.

We ranked the untested assumptions by how important they are and how little evidence we had:

| Area | Assumption | Main risk | Importance | Evidence | Priority |
|---|---|---|---|---|---|
| **US-17 *Suggested next*** | **Students understand and trust the explained suggestion, including tasks without estimates, and use it instead of only the deadline list.** | **Desirability** (value) | **High**: top of the first screen, the MVP's main promise | Three students on 8 December; tests green | **Test first** (#88) |
| US-08, US-10, US-18 weekly hours, overload, preview | Students enter their hours week by week without a template and use the preview before changing them. | Desirability, habit | High | Developer testing only | Test next (task 2 of the closure session) |
| US-13, US-14 study invitations | Students write invitations in Weekwise and copy them out, instead of writing directly in a chat app. | Desirability | Medium – high | None | Test next (task 3) |
| US-15, US-16, US-19, US-20 opportunities and interests | Students collect opportunities by hand and use exact tag matches to find relevant ones. | Desirability | Medium | None | Test next (tasks 4 – 5) |
| US-01 – US-05 courses, assignments, deadlines | Students can create courses and assignments and see deadlines without help. | Usability | High | Unrecorded Sprint 1 check and internal testing | Watch for friction during onboarding |
| US-06, US-07, US-12, #39 – #41 tasks, backup, undo, conflicts, recovery | Local storage, migrations, backups and conflict checks keep student work safe. | Feasibility | High | **Strong** (305 Vitest and 160 end-to-end tests) | No separate experiment needed |

## 2. The assumption and the hypothesis

### Why US-17 is the highest-risk assumption

Reading the `v1.0.0` code showed three questions that automated tests cannot answer:

1. **Two different orders on the same screen.** *Suggested next* (`SUGGESTION_RULES` in
   `src/lib/domain/planner/suggestion.ts`) ranks assignments by: overdue, then due within 2 days, then the
   most estimated work per remaining day, then unestimated work; it suggests the first open task. Right below
   it, *Next tasks* (`PRIORITY_RULES` in `src/lib/domain/planner/priorities.ts`) orders open tasks by due date
   only. When a later assignment needs more work per day, the two disagree. We did not know whether students
   would notice why, or be confused.
2. **Assignments without tasks cannot be suggested.** `suggestionTasks()` in
   `src/lib/server/planner/suggestion.ts` starts from tasks, so an assignment with no tasks never appears. In
   the sample data, *Sprint retrospective notes* is two days overdue and *Normalization quiz* is due today,
   both without tasks, yet the suggestion is *SQL exercise sheet 3* (due tomorrow, one task). Students might
   not realise that a suggestion needs at least one open task.
3. **Work per day ignores time already planned.** `assignmentNeeds()` divides the estimated work by the days
   left without subtracting the time already planned, although the explanation does mention the planned time
   separately. It also depends on students entering optional estimates.

### Hypothesis and risk

- **Hypothesis:** university students with overlapping assignments will understand and trust the explained
  *Suggested next* (including its *Not estimated* wording) and use it to choose their next task faster and
  with clearer reasons than from a plain deadline list.
- **Main risk:** desirability, that is, whether it delivers value. Feasibility is shown by the tests, and the
  running cost is nil because Weekwise runs locally on fixed rules with no AI service.

## 3. The method, and why not an A/B test

- **Method:** a moderated, task-based test of one feature. Each participant first chooses a task without the
  suggestion, then looks at the suggestion and explains it, thinking aloud. It runs on the real app with the
  demo database (`WEEKWISE_DB_PATH=data/demo.db npm start`).
- **Participants:** three to five external university students, not team members, before 16 December 2026.
  Sessions after that date would still be valid, because the Sprint end does not decide when we have learned
  enough.
- **Why not an online A/B test:**
  1. **Too few users** to measure a difference reliably.
  2. **By design there is nothing to measure with:** Weekwise is local, with no accounts, no server and no
     tracking ([Product Vision](../../product/product-vision.md#assumptions-and-constraints)).
  3. **The question is "why", not "how many":** we need to see whether students understand the rules, the
     *Not estimated* wording, the missing assignments without tasks, and the difference between the two lists.
  4. **Classmates talk to each other:** in a small cohort, people comparing two versions of the screen would
     spoil the test.

## 4. Test Card (US-17 explained suggestions)

| Test Card | |
|---|---|
| **We believe that…** | University students with several overlapping deadlines will understand and trust the explained *Suggested next* (US-17), including tasks without estimates, and use it to choose their next task faster and more confidently than from a plain deadline list. |
| **To check this, we will…** | Run 15-minute moderated sessions with three to five external students before 16 December 2026, on a fresh local build with the demo data plus one heavy assignment due in 4 days (so the suggestion differs from the top of *Next tasks*) and one task without an estimate. Each participant first picks a task from the plain deadline list, then looks at *Suggested next* on the Overview, explains why it was picked, and decides to act on it or to choose something else. |
| **And measure…** | 1. **Understanding (main measure):** how many explain the deciding rule (overdue, close deadline, work per day, missing estimate) without help. 2. **Informed choice:** how many act on the suggestion, or choose something else for a clear reason after reading it. 3. **Other observations:** confusion between *Suggested next* and *Next tasks*; whether they notice the overdue assignment without tasks; confusion between work per day and planned time; time to decide. 4. **Ethics:** nobody left stuck; voluntary, with spoken consent; anonymous IDs; no personal records stored. |
| **We are right if…** | **At least 75 %** explain the suggestion correctly without hints (3 of 3, 3 of 4 or 4 of 5), **at least 75 %** make an informed choice without mixing up the two lists, and **at most one** participant gets stuck and needs help. |

## 5. Moderated session protocol & observation log

### 5.1 Setting up

1. Start a clean demo database before each participant:
   - macOS, Linux or Git Bash: `WEEKWISE_DB_PATH=data/demo.db npm start`
   - Windows PowerShell: `$env:WEEKWISE_DB_PATH = "data/demo.db"; npm start` (afterwards
     `Remove-Item Env:WEEKWISE_DB_PATH`)
   - Between participants, stop the server and delete `data/demo.db`, `data/demo.db-wal` and
     `data/demo.db-shm`, so every session starts the same way.
2. In *My Work*, load the **sample data**. It contains:
   - *Sprint retrospective notes*: two days overdue, no tasks (does the student notice it is missing from the
     suggestion?);
   - *Normalization quiz*: due today, no tasks;
   - *SQL exercise sheet 3*: due tomorrow, one task, *Solve exercises 1–4* (the first suggestion, by the
     close-deadline rule);
   - *Requirements document*: due in 5 days, two estimated tasks (210 minutes) and one without an estimate,
     *Review with the team* (shows the *Not estimated* note).
3. For probe 2, finish *Solve exercises 1–4* during the session and compare the suggestion with the top of
   *Next tasks*. The [moderator preparation](simulated-feedback.md#controlled-test-data) describes the extra
   test data.

### 5.2 15-minute session script

1. **Welcome and consent (2 min).** Explain that we are testing the app, not the student; ask for consent to
   anonymous notes (P1 – Pn); ask them to think aloud. Do not step in unless they are stuck for more than
   60 seconds.
2. **Without the suggestion (3 min).** Start on *My Work*. Ask: *"Looking at your courses and deadlines here,
   which task would you work on next, and why?"* Note the choice, the reason and the time.
3. **With the suggestion (6 min).** Go to the Overview. Ask task 1 from the
   [closure session](closure.md#4-student-usability-evaluation): *"Which task does Weekwise suggest next, and
   why?"* Watch whether they open *How this suggestion is made*, understand the reasons, and act on it or choose
   something else.
4. **Probes (4 min):**
   - **Probe 1, urgent work without tasks:** ask whether the overdue *Sprint retrospective notes* or the
     due-today *Normalization quiz* appear in the suggestion, and why or why not.
   - **Probe 2, the two orders:** finish *Solve exercises 1–4* and compare *Suggested next* (a heavy
     assignment due in 4 days, 300 minutes, 60 minutes a day) with the top of *Next tasks* (a light one due in
     3 days, 30 minutes); ask what each section shows and which task they would pick.
   - **Probe 3, estimates and planned time (if there is time):** show *Requirements document* and its
     *Not estimated* note and ask what the amount of work tells them and what it does not (part A); then plan
     120 minutes before its deadline and ask how the work per day and the planned time relate (part B).

### 5.3 Observation record

**How results are coded.** *Understood:* Yes / No / N/T (not tested); Yes means they stated the real deciding
rule without help. *Choice:* A (acted on the suggestion), O (chose something else for a clear reason), U
(choice based on a misunderstanding), N/T; only A and O count towards the 75 %. *Confused the two lists,
noticed the missing assignments, got stuck:* Yes / No / N/T; stuck means helped after more than 60 seconds.
*Effort questions:* Correct / Partial / Incorrect / N/T. Times are recorded only when measured, never
estimated later.

All three sessions ran on 8 December 2026 on `dd6f331` with the demo database. Decision times were not
measured.

| ID | Without the suggestion | Understood | Choice | Confused the two lists | Noticed the missing assignments | Notes |
|---|---|---|---|---|---|---|
| P1 | Overdue (*Sprint retrospective notes*) and due-today (*Normalization quiz*) first, then compared the workload and moved to tomorrow's *SQL exercise sheet 3* | Yes: understood why assignments without tasks are not eligible, and in probe 2 why the heavier assignment is better spread over the days | O: understood the suggestion but still preferred the overdue and due-today work | No | Yes: saw the missing tasks; noted that *How this suggestion is made* does not say so | Not stuck; probe 3 not tested. Found the UI, Planner, Connect, progress bars and filters clear and fully logical, and would use it professionally if adapted to their needs. Hesitated briefly between *My Work* and *Planner*; missed a dark mode. |
| P2 | Overdue and due-today first (probe 1); time not measured | Yes: understood that tasks come first, that assignments without tasks are left out, probe 2, and probe 3 part A | O: would still do the overdue and due-today work first; agreed with the heavier pick in probe 2 | No: "heavier work first lets you spread it better" | Yes: **second request (2 of 2)** to say in *How this suggestion is made* that assignments without tasks are not shown | Not stuck; probe 3 part A correct, part B not tested. Found the UI clear and adding assignments sensible. Suggested highlighting overdue items and deadlines in *My Work*, clickable *Overview* counters, and `h:mm` as well as `3.5 h`. |
| P3 | Overdue first, then due-today: deadlines first, also weighing the time each task needs; found the course, assignment and task grouping clear | Yes: said *Solve exercises 1–4* (*SQL exercise sheet 3*) is suggested because it is an open task due within 2 days; understood why assignments without tasks are not eligible; saw the two lists in probe 2 as complementary; answered both parts of probe 3 | O: saw the suggestion as advice, valued keeping control, still put the urgent assignments without tasks first; agreed with the heavier pick in probe 2 | No: the two sections complement each other | Yes: **third request (3 of 3)** for a small reminder next to the suggestion about urgent assignments not yet split into tasks | Not stuck. Probe 3 part A correct (3 h 30 min is a minimum), part B correct (still 35 min a day after planning 120 min; 2 h planned shown apart; 90 min of known work not yet planned; unknown work on top); suggested showing the effort not yet planned. Found the app clean and organised, the Overview useful, progress visible, and valued the link between assignments and the Planner; would use it in exam periods. Ideas: more visual options, recurring weekly availability. |

P4 and P5 are optional and were not held.

## 6. Learning Card & known limitations (n = 3: Tune)

| Learning Card | Result |
|---|---|
| **We believed that…** | Students would understand and trust the explained *Suggested next* (US-17), including tasks without estimates, and act on it or choose something else for a clear reason, with at least 75 % understanding and informed choices. |
| **We observed…** | Three students (P1 – P3, 8 December, `dd6f331`), the planned minimum. **Understood: 3 of 3** (100 %, threshold met), including probe 2 every time; probe 3 part A correct 2 of 2 (P2, P3), part B correct 1 of 1 (P3). **Informed choice: 3 of 3** (all O, threshold met): all three understood the suggestion and still did the urgent assignments without tasks first. **Confused the two lists: 0 of 3. Stuck: 0 of 3** (threshold met). **All three** asked, independently, that the suggestion mention or remind them about urgent assignments without tasks (**candidate B**); P3 also asked to see the effort not yet planned (**candidate C**). Other feedback: P1 hesitated between *My Work* and *Planner* and missed a dark mode; P2 asked for highlighted overdue items in *My Work*, clickable *Overview* counters and `h:mm` input; P3 found the app clean and organised, valued the link with the Planner, would use it in exam periods, and suggested more visual options and recurring weekly availability. Decision times were not measured. |
| **So we learned that…** | The main hypothesis holds: every threshold was met, the students explained the workload rule without help and saw the two lists as complementary (0 of 3 confused, so **candidate A**, renaming the two sections, is not needed), and the *Not estimated* wording was understood (**candidate D:** keep it). But the friction around urgent assignments without tasks came up in every session (3 of 3), which is the `Tune` condition in [section 7](#7-backlog-impact--decision-rules-persevere--tune--pivot). Planned time against work per day was understood, but a separate *not yet planned* figure would make it simpler (**candidate C**). |
| **So we will…** | **`Tune`** (recorded by the team and confirmed at the Sprint 3 Review on 8 December, #82): keep the ranking as it is, and **(B)** say in *How this suggestion is made* that only assignments with an open task can be suggested, and add a note on the Overview listing overdue or nearly-due assignments without open tasks, each linked to its page; **(C)** show how much known work is not yet planned, without changing the work per day or the ranking. Small changes from P2: clickable *Overview* counters, overdue and due status in *My Work*, and `h:mm` input (for example `2:30`) as well as decimal hours. All of this was built in PR #97 and released in `v1.0.1`. More visual options and recurring availability (P3) go to the Product Backlog for later; dark mode (P1) was built the same evening (PR #98) and released in `v1.0.1`. Spike #88 was closed on 8 December after PRs #96 and #97. |

### Limits of this test

- **Few people, not chosen at random.** Three to five students (reduced from five to eight) give direction,
  not statistical proof.
- **Demo data, not real use.** A 15-minute session with sample data says nothing about whether students keep
  their estimates up to date over a whole semester.
- **Being watched changes behaviour.** Thinking aloud with a moderator makes people read more carefully than
  they would alone.
- **Fixed order.** Everyone saw the plain list before the suggestion, so the first step may have influenced
  the second.
- **No timings.** Decision times were not measured, so we make no claim about speed.
- **Time limit.** Sprint 3 ends on 16 December; the minimum of three sessions was reached on 8 December. Any
  further sessions (P4 – P5) would be added honestly, not rushed or extrapolated.

## 7. Backlog impact & decision rules (Persevere / Tune / Pivot)

On 6 December 2026 the team made three backlog changes for this test (recorded in the
[backlog baseline](../../product/backlog-baseline.md#refinement-log)):

1. **Added** spike #88 (*Validate explained task suggestions (US-17) with student experiment*, 0 SP, milestone
   `v1.0.0`), so the test is visible next to the delivery work without changing the velocity (33 SP).
2. **Changed** the closure issue #82 and the [closure](closure.md), so the Review would look at the Learning
   Card, the evidence and its limits.
3. **Moved** the US-17 test ahead of further polish and features (R-2, R-3, R-5, R-7 – R-9, recurring
   availability), because an untested core assumption is a bigger risk than cosmetic or comfort changes.

| Outcome | When | What happens to the backlog |
|---|---|---|
| **Persevere** | At least 75 % understanding and informed choices, and at most one person stuck | Keep the rules as the MVP baseline, mark the hypothesis as confirmed in the Product Vision, and go on with the planned improvements. |
| **Tune** | 50 – 74 % understanding, or repeated confusion about urgent assignments without tasks, planned time, or the two lists | Add targeted refinements for `v1.0.1` or Sprint 4: (a) show urgent assignments without tasks in the suggestion or in a separate note on the Overview; (b) base the work per day on the effort not yet planned; and/or (c) make the two Overview headings clearer. |
| **Pivot** | Below 50 % understanding, or students clearly preferring the plain deadline list | Simplify *Suggested next* to the most urgent deadline, or a task the student pins, instead of work per day. |

**Decision (8 December 2026, three students):** **`Tune`** ([section
6](#6-learning-card--known-limitations-n--3-tune)). Option (a) (candidate B) became a sentence in *How this
suggestion is made* and a note on the Overview for overdue or nearly-due assignments without open tasks; the
ranking itself is unchanged. Option (b) (candidate C) became a separate *not yet planned* figure instead of a
change to the work per day. Option (c) (candidate A) was not needed (0 of 3 confused). The refinements are in
PR #97, released in `v1.0.1`. Visual options and recurring availability are in the [backlog
baseline](../../product/backlog-baseline.md#refinement-log) as future ideas; dark mode was built the same
evening (PR #98) and is also in `v1.0.1`.
