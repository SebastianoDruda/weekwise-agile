# Sprint 3 — US-17 Simulated Feedback & Experiment Preparation

**Spike issue:** [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) · **Target feature:** [US-17 (#17)](https://github.com/SebastianoDruda/weekwise-agile/issues/17) (*Get an explained suggestion*) · **Sprint:** 3 (**3–16 December 2026**)  
**Prepared for:** Tom Springer · **Date prepared:** 7 December 2026 · **Experiment effort:** `0 SP` (Sprint 3 product velocity remains `33 SP`)  
**Status:** Synthetic preparation examples (`SIM-01`–`SIM-08`, unchanged) paired with live observation log (**3 of 3–5 external sessions completed: `P1`–`P3` on 8 December 2026; minimum `n = 3` reached; Learning Card decision `Tune`**)

> **Evidence boundary notice (strict separation between synthetic prep and live log):**
> The eight `SIM-01`–`SIM-08` entries below are **deliberately simulated** moderator-preparation examples grounded in Weekwise's actual source code. They are **not** real student interviews, participant quotations, usability scores, or empirical evidence, and they must never be counted in any Test Card denominator or cited to close Issue [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88). Real observations belong under `P1`–`Pn` only after external sessions are held.

## 1. Purpose, verified product context, and evidence status

US-17 gives students a deterministic, explained *Suggested next* recommendation on the Overview rather than relying on AI or automatic scheduling. Technical verification is already strong across unit, SQLite integration, and Playwright E2E tests. External desirability and comprehension validation for US-17 is tracked under [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) (3 of 3–5 sessions completed: `P1`–`P3` recorded on 8 December 2026; minimum `n = 3` reached and Learning Card completed with the decision `Tune`).

The goal of [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) is to run moderated sessions with **3–5 external university students** (non-team members) before the Sprint 3 Review on **16 December 2026** (reduced from the original 5–8 target due to Sprint 3 time constraints). If fewer than three sessions are completed by the Review, findings must be labeled **preliminary** and additional sessions may continue after the Sprint window.

This preparation document organizes eight synthetic student feedback examples (`SIM-01`–`SIM-08`), maps them to the known behavioral risks in [experiment.md](experiment.md), proposes candidate refinements pending real evidence, and provides the moderator script, controlled test fixture, live `P1`–`P5` observation log (`P1`–`P3` populated, `P4`–`P5` optional) for the actual 3–5 participant cohort, and fillable Learning Card template.

### Verified product behavior

The statements below were verified directly by inspecting the local repository source at commit `517f937` on branch `docs/88-user-test-experiment` (not from running a live interactive application session):

| Area | Verified behavior in local source | Source reference |
|---|---|---|
| **Suggested next** | Orders assignments with open tasks by: (1) `overdue` (most overdue first), (2) due within `CLOSE_DEADLINE_DAYS = 2` (earliest first), (3) highest `Math.round(estimatedMinutes / (daysLeft + 1))`, (4) fully `unestimated` assignments by due date. Suggests the first open task by `position`. Displays `Why this one:` (`decidedBy`), bulleted `reasons`, and expandable `How this suggestion is made`. | [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts), [`+page.svelte`](../../../src/routes/+page.svelte) |
| **Next tasks** | Ranks all open tasks by assignment `dueDate` (overdue dates naturally sort first), keeping student task `position` order within each assignment, with expandable `How this order is made`. Intentionally diverges from *Suggested next* whenever the daily workload rule selects a heavier assignment due later. | [`priorities.ts`](../../../src/lib/domain/planner/priorities.ts), [`+page.svelte`](../../../src/routes/+page.svelte) |
| **Assignments without open tasks** | `suggestionTasks()` queries `FROM tasks t JOIN assignments a ... JOIN courses c ... WHERE t.completed_at IS NULL AND c.archived_at IS NULL AND a.completed_at IS NULL`. Unfinished assignments with zero open tasks still appear under `Deadlines`, but cannot generate a task suggestion—even if overdue or due today. | [`server/planner/suggestion.ts`](../../../src/lib/server/planner/suggestion.ts) |
| **Daily effort vs. planned time** | `assignmentNeeds()` divides the sum of estimated open task minutes by `daysLeft + 1` (including today) and does **not** subtract `plannedMinutes`. `explainNeed()` reports future `plannedMinutes` (from today through `dueDate`) separately because planned time is not yet completed work. | [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts), [`server/planner/suggestion.ts`](../../../src/lib/server/planner/suggestion.ts) |
| **Missing estimates** | Partial estimates report `"At least <effort> of work is left in <N> open tasks; <M> task(s) not estimated, so the real amount may be more."` Fully unestimated assignments state `"The remaining work is unknown..."`. Unknown effort is never treated as zero. | [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts) |
| **User control** | Advisory only. `suggestNext()` and the expandable rules state that Weekwise never plans, moves, or completes tasks automatically. | [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts), [`+page.svelte`](../../../src/routes/+page.svelte) |

### Verification notes and flagged assumptions

- **Local inspection vs. live app run:** Product rules, sample data (`sample-data.ts`), and UI copy were verified by static inspection of the repository at commit `517f937`. The controlled divergence fixture in Section 5 must still be preflighted in a running build before student sessions start.
- **GitHub Issue `#88` inspection:** Initially verified live via GitHub CLI on 7 December 2026 (`OPEN`, zero comments prior to PR `#96`); updated with `P1`–`P3` observations on 8 December 2026 (minimum `n = 3` reached). The Sprint 3 Review on 8 December 2026 confirmed `Tune`, and `#88` was closed the same day.
- **Minor state and label notes in existing docs:** Commit `517f937` already reflects the merge of PR `#93`, and earlier post-`#93` review wording discrepancies in [closure.md](closure.md) and [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) were aligned on 8 December 2026. In addition, [experiment.md](experiment.md#52-15-minute-session-script) aligns with [`+page.svelte`](../../../src/routes/+page.svelte) by using the expandable summary label `How this suggestion is made`.

## 2. Eight simulated user feedback entries (`SIM-01`–`SIM-08`)

Each `SIM-xx` entry represents a hypothetical student reaction to a concrete UI condition. Identifiers `SIM-01`–`SIM-08` are kept strictly separate from `P1`–`Pn` (reserved for real external participants). Student voice is isolated in blockquotes; interpretations, moderator questions, and provisional priorities are listed separately.

### SIM-01 — Clear recommendation when deadlines are close

- **Scenario:** Fresh sample data loaded (`sample-data.ts`). Overview recommends `Solve exercises 1–4` from `SQL exercise sheet 3` (`dueInDays: 1`, 60 min).
- **Relevant product behavior:** Triggers the `close` rule (`daysLeft <= 2`) in [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts). `Why this one:` displays *"Its deadline is within 2 days."* alongside the due date, remaining effort, daily effort, and Planner status.

> I like that it tells me what I could start with straight away. It says the SQL exercise is due tomorrow, so I understand why it is suggesting that one. Normally I would just look through all my deadlines first.

- **Interpretation (hypothetical):** A concise task title paired with an explicit close-deadline reason may lower the effort needed to pick an actionable starting task. This is a plausible positive signal, not empirical proof of faster or better decisions.
- **What to verify & neutral moderator question:** Verify whether the participant identifies the suggested task and explains the close-deadline rule before any hint is given, and whether they open the task, plan time, or state a reasoned alternative.  
  *Neutral follow-up:* "What made you choose that task?"
- **Candidate improvement:** Preserve the short deciding reason and advisory card if confirmed. No backlog change proposed.
- **Provisional priority:** Preserve / positive signal · **Traceability:** US-17 comprehension and informed action.

### SIM-02 — Two rankings appear to contradict each other

- **Scenario:** After completing `Solve exercises 1–4`, the session uses the controlled divergence fixture (Section 5). `Suggested next` recommends the heavier assignment due in 4 days, while `Next tasks` places the lighter assignment due in 3 days at rank `1`.
- **Relevant product behavior:** `Suggested next` applies `SUGGESTION_RULES` (`workload` tier: highest `minutesPerDay`), whereas `Next tasks` applies `PRIORITY_RULES` (`dueDate` order) directly below on [`+page.svelte`](../../../src/routes/+page.svelte).

> The top section tells me to work on one task, but the list underneath puts a different one first. I thought they were both showing the most important task. I am not sure which one I should follow.

- **Interpretation (hypothetical):** Two individually valid, deterministic rankings can look contradictory when the UI does not clearly signal how their purposes differ, risking confusion or reduced trust in the recommendation.
- **What to verify & neutral moderator question:** Observe whether the participant notices the disagreement spontaneously, inspects `Why this one:` or the expandable rule summaries without prompting, and still makes an informed decision.  
  *Neutral follow-up:* "What do you think each of these sections is showing?"
- **Candidate improvement:** Distinguish workload-aware guidance from deadline-ordered tasks with explicit subtitles or short labels (for example, clarifying *workload-based recommendation* vs. *tasks ordered by deadline*) while keeping both views unless real data favors consolidation.
- **Provisional priority:** High if confirmed · **Traceability:** Risk 1 in [experiment.md](experiment.md#why-us-17-is-the-highest-risk-assumption); Candidate A.

### SIM-03 — An overdue assignment is missing from the recommendation

- **Scenario:** Fresh sample data includes `Sprint retrospective notes` (`dueInDays: -2`, `tasks: []`). `Suggested next` instead recommends `Solve exercises 1–4` (`SQL exercise sheet 3`, `dueInDays: 1`).
- **Relevant product behavior:** `suggestionTasks()` joins `tasks` to `assignments` in [`server/planner/suggestion.ts`](../../../src/lib/server/planner/suggestion.ts), so an assignment with zero open tasks cannot be suggested even though it appears under `Deadlines` (`Overdue`).

> I would probably start with the retrospective notes because they are already overdue. I can see them in my assignments, but the suggestion is showing something due tomorrow. I didn't realize I needed to add a task first.

- **Interpretation (hypothetical):** Students may reasonably expect overdue unfinished work to appear in or near the recommendation even before they break it down into tasks. The task-eligibility boundary is sensible technically, but may be invisible on first sight.
- **What to verify & neutral moderator question:** Check whether the participant notices that `Sprint retrospective notes` is overdue, understands why it was skipped without moderator explanation, and knows how to make it actionable. Do not treat choosing the overdue assignment over the suggestion as a failure.  
  *Neutral follow-up:* "Is there any other work you would consider before starting this task?"
- **Candidate improvement:** Surface a dedicated Overview callout for unfinished overdue assignments with zero open tasks, linking directly to the assignment page so the student can add a task or mark it done. Do not invent synthetic tasks or auto-complete assignments.
- **Provisional priority:** High if confirmed · **Traceability:** Risk 2 in [experiment.md](experiment.md#why-us-17-is-the-highest-risk-assumption); Candidate B.

### SIM-04 — A due-today quiz should be visible even without subtasks

- **Scenario:** Fresh sample data includes `Normalization quiz` (`dueInDays: 0`, assignment-level `effortMinutes: 90`, `tasks: []`), which is ineligible for `Suggested next`.
- **Relevant product behavior:** `suggestionTasks()` requires at least one open row in `tasks`; an assignment-level effort estimate without tasks does not enter `assignmentNeeds()`.

> For something small like preparing for a quiz, I probably wouldn't create a separate list of tasks. I would just add the quiz and its deadline. I would still expect the app to remind me that I need to do it today.

- **Interpretation (hypothetical):** Small single-step deliverables (such as quizzes) may not naturally be broken into subtasks by students. Requiring subtasks for any suggestion visibility may hide due-today work behind `Deadlines`.
- **What to verify & neutral moderator question:** Explore how participants normally represent small assignments and whether the `Deadlines` column alone feels sufficient or whether they expect a prompt on `Suggested next`.  
  *Neutral follow-up:* "How would you normally record a quiz like this in your own planner?"
- **Candidate improvement:** Extend the zero-open-task Overview callout from Candidate B to cover due-today assignments (or offer a direct prompt to add a first task), preserving existing task-level eligibility unless the team decides otherwise.
- **Provisional priority:** Medium–high if confirmed (group with `SIM-03`) · **Traceability:** Risk 2; [`sample-data.ts`](../../../src/lib/server/work/sample-data.ts); Candidate B.

### SIM-05 — Planned time and daily workload seem to overlap

- **Scenario:** Separate workload probe on `Requirements document` (`dueInDays: 5`, 2 estimated tasks totaling 210 min plus 1 unestimated task). With 6 days left including today, displayed daily work is `35 min` per day. After planning 120 minutes in the Planner before the deadline, the daily workload figure remains `35 min` per day while planned time (`2 h`) appears on a separate line.
- **Relevant product behavior:** `assignmentNeeds()` computes `minutesPerDay = Math.round(estimatedMinutes / (daysLeft + 1))` without deducting `plannedMinutes`; `explainNeed()` appends `"<effort> of it is planned in the Planner before the deadline."`

> I can see how much time I need per day, which is useful. But if I've already put two hours in my planner, do I still need to find another 35 minutes every day? I'm not sure whether the planned time is included or not.

- **Interpretation (hypothetical):** Students may interpret `minutesPerDay` as *additional unplanned time still to schedule* rather than *total remaining estimated work per calendar day*. Because planned time is not completed work, both total remaining effort and unscheduled effort matter—but their wording must avoid double-counting confusion.
- **What to verify & neutral moderator question:** Ask the participant to explain both numbers in their own words and check whether they would over-schedule extra sessions because of ambiguity. If 120 minutes cannot be planned cleanly with the probe state, record the actual planned minutes or mark the probe `N/T`.  
  *Neutral follow-up:* "How would you use these two numbers to decide what to plan next?"
- **Candidate improvement:** Clarify total remaining estimated effort versus unplanned remaining effort (`Math.max(0, estimatedMinutes - plannedMinutes)` shown explicitly for the *not yet planned* metric only). If ranking ever shifts toward unplanned effort, verify that urgent scheduled-but-unfinished assignments are not hidden.
- **Provisional priority:** High if confirmed · **Traceability:** Risk 3 in [experiment.md](experiment.md#why-us-17-is-the-highest-risk-assumption); Candidate C.

### SIM-06 — Unknown estimates are understandable, but could be more actionable

- **Scenario:** `Requirements document` selected in `Suggested next`, showing *"At least 3 h 30 min of work is left in 3 open tasks; 1 task is not estimated, so the real amount may be more."* (`Review with the team` has `effortMinutes: null`).
- **Relevant product behavior:** `explainNeed()` in [`suggestion.ts`](../../../src/lib/domain/planner/suggestion.ts) treats partial estimates as a known lower bound and explicitly names the unestimated count instead of defaulting missing estimates to zero.

> I understand that the time is only an estimate and that one task is missing a duration. That's fine, because I don't always know how long something will take. It would help if I could quickly find the task that still needs an estimate.

- **Interpretation (hypothetical):** Honest uncertainty wording is likely to be understood and preferred over false precision. Friction, if any, lies in locating which task lacks an estimate rather than in allowing optional estimates.
- **What to verify & neutral moderator question:** Confirm whether the participant understands that `3 h 30 min` is a minimum rather than the full workload, whether they can locate `Review with the team` unassisted, and whether they actually want to estimate it.  
  *Neutral follow-up:* "What does this amount of work tell you, and what does it not tell you?"
- **Candidate improvement:** Retain optional estimates and current lower-bound wording. Consider a subtle cue or link to unestimated tasks on the assignment page only if real sessions show navigation friction.
- **Provisional priority:** Medium / preserve existing warning · **Traceability:** Risk 3; Candidate D.

### SIM-07 — A student prefers deadlines for quick decisions

- **Scenario:** Controlled divergence fixture where `Suggested next` picks the heavy `+4 days` assignment and `Next tasks` lists the lighter `+3 days` assignment first.
- **Relevant product behavior:** `Suggested next` provides an advisory recommendation with no automatic scheduling or locking (`"It is only a suggestion: you decide what to do."`).

> I can see why it wants me to start the bigger assignment earlier. I think I would still finish the smaller one first because I could get it out of the way today. Having the recommendation is useful, but I don't want it to decide everything for me.

- **Interpretation (hypothetical):** Choosing a different task is **not** a feature failure when the student accurately understands the rule and makes a deliberate, reasoned override—that satisfies the Test Card's informed-action/override criterion. Only a widespread pattern of rejecting workload guidance in favor of plain deadlines would indicate a Pivot signal.
- **What to verify & neutral moderator question:** Check whether the participant can state the workload-per-day rule accurately and give a concrete personal reason for picking the lighter task (distinguishing informed override from confusion).  
  *Neutral follow-up:* "Which task would you actually work on, and why?"
- **Candidate improvement:** Preserve advisory behavior and deadline-ordered navigation. Do not add preference toggles or alter the algorithm solely because a student exercises an informed override.
- **Provisional priority:** Preserve / monitor · **Traceability:** US-17 value hypothesis; Risk 1; Candidate E.

### SIM-08 — The rule explanation is useful when the suggestion is unexpected

- **Scenario:** Overview in the divergence state with `Why this one:` (`decidedBy`) visible and `How this suggestion is made` (`SUGGESTION_RULES`) collapsed by default.
- **Relevant product behavior:** [`+page.svelte`](../../../src/routes/+page.svelte) renders `Why this one: {data.suggestion.decidedBy}` directly above `reasons`, and places the full 5-step `SUGGESTION_RULES` list inside a `<details>` disclosure (`How this suggestion is made`).

> I didn't read all the rules at first. I just wanted to know what to work on next. When the suggested task wasn't the one with the closest deadline, I wanted to understand why. The explanation is helpful, but I would prefer the main reason to be really easy to spot.

- **Interpretation (hypothetical):** Students scanning the card may skip collapsed rule lists during routine close-deadline suggestions, then look for justification only when a suggestion surprises them. Progressive disclosure fits well, provided `Why this one:` is visually prominent enough to carry the main deciding rule immediately.
- **What to verify & neutral moderator question:** Observe whether the participant reads `Why this one:` unprompted, notices and opens `How this suggestion is made` on their own when surprised, and explains the deciding rule without hints.  
  *Neutral follow-up:* "Where would you look if you wanted to understand why this task was suggested?"
- **Candidate improvement:** Keep the expandable rule summary; if real sessions show participants overlooking `Why this one:`, strengthen its visual hierarchy and clarify how it differs from `Next tasks`.
- **Provisional priority:** Medium if confirmed (may group with `SIM-02`) · **Traceability:** Risk 1; Candidates A and E.

## 3. Qualitative synthesis (synthetic coverage)

> **Note:** The themes below summarize **synthetic design coverage** across the eight hypothetical examples (`SIM-01`–`SIM-08`). They must **not** be read as empirical frequency, user prevalence, or validated severity.

| Theme | Related synthetic entries | Positive signals to preserve (if validated) | Potential problems to test in real sessions |
|---|---|---|---|
| **Comprehension** | `SIM-01`, `SIM-06`, `SIM-08` | Plain-language close-deadline justification (`SIM-01`), explicit lower-bound uncertainty wording (`SIM-06`), and progressive rule disclosure (`SIM-08`). | Whether `Why this one:` and `How this suggestion is made` are noticed quickly enough when a non-deadline rule decides (`SIM-08`). |
| **Trust and ranking clarity** | `SIM-02`, `SIM-07`, `SIM-08` | Students accepting a transparent recommendation without feeling forced (`SIM-07`). | Apparent contradiction between `Suggested next` and rank `1` of `Next tasks` when workload overrides earliest deadline (`SIM-02`). |
| **Workload and estimate interpretation** | `SIM-05`, `SIM-06` | Accepting optional estimates rather than forcing durations for every task (`SIM-06`). | Ambiguity over whether `minutesPerDay` still includes or excludes `plannedMinutes` (`SIM-05`); friction finding which task lacks an estimate (`SIM-06`). |
| **Coverage of urgent work** | `SIM-03`, `SIM-04` | — (synthetic risk probe) | Expectation that overdue (`SIM-03`) or due-today (`SIM-04`) unfinished assignments appear near the recommendation even without subtasks. |
| **User autonomy** | `SIM-01`, `SIM-07` | Advisory framing lets students either act immediately (`SIM-01`) or make a reasoned override (`SIM-07`) without automatic rescheduling. | Distinguishing an **informed override** (`SIM-07`) from an **uninformed override** caused by ranking confusion (`SIM-02`). |

## 4. Candidate backlog refinements (proposals pending validation)

The items below consolidate overlapping suggestions from `SIM-01`–`SIM-08` into five actionable candidates. All items are **proposals pending empirical validation from real student sessions**, not approved backlog commitments. They must not alter Sprint 3 scope (`33 SP`) or introduce AI, cloud sync, notifications, or automatic scheduling. Check the live [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) for duplicates before opening new issues.

| Candidate | Related examples | Provisional priority | Rationale | Testable acceptance criteria (if validated) |
|---|---|---|---|---|
| **A — Clarify the two Overview priority views** | `SIM-02`, `SIM-07`, `SIM-08` | High if confirmed | Prevent students from mistaking `Suggested next` (workload-aware) and `Next tasks` (deadline-ordered) for conflicting lists of the same rule. | 1. Both sections carry concise, distinct subtitles explaining *workload-aware suggestion* vs. *tasks ordered by deadline*.<br>2. The `Why this one:` deciding line stands out visually above detailed reasons.<br>3. Both views remain deterministic and advisory without removing deadline order. |
| **B — Surface urgent zero-task assignments** | `SIM-03`, `SIM-04` | High if confirmed | Make unfinished overdue and due-today assignments without open tasks visible near the Overview guidance so students are not surprised by their omission. | 1. Overview shows a clear, non-intrusive callout for active-course unfinished assignments that are overdue or due today and have zero open tasks.<br>2. Each item links directly to its assignment page so the student can add a task or update status.<br>3. Completed assignments and archived courses are excluded; no tasks are generated or completed automatically. |
| **C — Separate remaining workload from unplanned effort** | `SIM-05` | High if confirmed | Resolve ambiguity between total daily workload needed and time not yet placed in the Planner. | 1. Given `210` remaining estimated minutes and `120` relevant planned minutes before the deadline, the UI clearly distinguishes `210` total remaining estimated minutes from `90` minutes not yet planned (`Math.max(0, estimatedMinutes - plannedMinutes)`).<br>2. Planned minutes are never labeled as completed work, and missing estimates remain explicitly unknown.<br>3. Any ranking adjustment preserves visibility of urgent scheduled-but-unfinished assignments. |
| **D — Improve navigation to missing estimates** | `SIM-06` | Medium if confirmed | Help students quickly inspect or estimate unestimated tasks when partial-estimate warnings trigger, without making estimates mandatory. | 1. When a suggested assignment has unestimated tasks, the student can jump to the assignment page and identify unestimated tasks cleanly.<br>2. Estimates remain optional and missing estimates are never treated as zero. |
| **E — Preserve explanation and user control** | `SIM-01`, `SIM-07`, `SIM-08` | Preserve / monitor | Protect the core deterministic, transparent, student-in-control value proposition validated if `SIM-01`/`SIM-07` hold. | 1. `Why this one:` and `How this suggestion is made` remain intact and free of hidden heuristics.<br>2. Overriding the recommendation requires zero confirmation friction and triggers zero automatic schedule changes. |

## 5. Experiment preparation

Follow the 15-minute moderated protocol in [experiment.md](experiment.md#5-moderated-session-protocol--observation-log). Keep the synthetic comments in Section 2 strictly for moderator calibration—**never read `SIM-01`–`SIM-08` to participants or prime them with expected risks**.

### 5.1 Clean demo environment setup

1. Agree on the study build before starting (prefer the documented `v1.0.0` baseline unless the team switches explicitly to the `v1.0.1` candidate / `517f937`). Record the exact tag or commit hash on every participant row and never mix build versions silently.
2. Using Node `24` or newer (`package.json`), prepare and start a dedicated disposable demo database (never a personal or existing database):

   On macOS, Linux, or Git Bash:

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

   When you return to your normal database (`data/weekwise.db`) in the same PowerShell session, clear the variable with `Remove-Item Env:WEEKWISE_DB_PATH`.

3. Between participants, stop the server (`Ctrl+C`), delete `data/demo.db` (plus `data/demo.db-wal` and `data/demo.db-shm` if present), restart the server, and load **Sample data** from *My Work*. On Windows PowerShell:

   ```powershell
   Remove-Item -Force -ErrorAction SilentlyContinue data/demo.db, data/demo.db-wal, data/demo.db-shm
   $env:WEEKWISE_DB_PATH = "data/demo.db"; npm start
   ```

4. Confirm date-relative deadlines immediately after loading (`sample-data.ts` computes due dates relative to the day sample data is loaded):

| Sample assignment (`sample-data.ts`) | Relative due date | Open tasks / known estimates | Initial US-17 behavior |
|---|---|---|---|
| `Sprint retrospective notes` | `-2 days` (overdue) | None (`tasks: []`) | Ineligible for *Suggested next*; tests Risk 2 omission |
| `Normalization quiz` | `0 days` (today) | None (`tasks: []`); assignment effort `90 min` | Ineligible for *Suggested next*; tests Risk 2 due-today omission |
| `SQL exercise sheet 3` | `+1 day` | `Solve exercises 1–4` (`60 min`) | **Expected initial `Suggested next`** (`close` rule) |
| `Requirements document` | `+5 days` | `Collect user stories` (`90 min`), `Write acceptance criteria` (`120 min`), `Review with the team` (`null`) | `210 min / 6 days = 35 min/day`; partial-estimate warning |
| `Usability test report` | `+12 days` | `Recruit three participants` (`60 min`), `Run the test sessions` (`180 min`) | `240 min / 13 days ≈ 18 min/day` |

### 5.2 Controlled ranking-divergence fixture & edge-case states

Unchanged sample data does not reliably demonstrate Rule 3 (`workload`) disagreeing with `Next tasks`: while `SQL exercise sheet 3` is open it wins under the `close` rule, and once completed, `Requirements document` (`+5 days`, `35 min/day`) is both earlier and heavier per day than `Usability test report` (`+12 days`, `18 min/day`).

To test Risk 1 cleanly after the baseline and initial `Suggested next` check, prepare the following **proposed controlled fixture** (these are pre-session test inputs, not observed results):

1. Complete `Solve exercises 1–4` on `SQL exercise sheet 3` (leaving zero open tasks within 2 days).
2. Add a light assignment due in `+3 days` with one `30 min` open task (`Math.round(30 / 4) = 8 min/day`).
3. Add a heavy assignment due in `+4 days` with one `300 min` open task (`300 / 5 = 60 min/day`).
4. Leave `Requirements document` open (`210` known minutes over `6` days = `35 min/day`, plus `1` unestimated task) and verify no other eligible overdue or within-2-days open tasks take precedence.

**Expected behavior from source inspection (preflight on the running build before sessions):**

- `Suggested next` should select the heavy `+4 days` assignment via the `workload` rule (`60 min/day` > `35 min/day` > `8 min/day`).
- `Next tasks` rank `1` should show the lighter `+3 days` assignment via earliest `dueDate`.

**Separate probe states (keep independent so scores stay clean):**

- **Partial-estimate & planned-time probe:** Use a state where `Solve exercises 1–4` and the two temporary divergence tasks are completed (or reset cleanly and complete only `Solve exercises 1–4`) so `Requirements document` becomes `Suggested next`. Test partial-estimate understanding first, then schedule `120 min` before its deadline in Planner to probe `minutesPerDay` vs. `plannedMinutes`.
- **All-unestimated fallback probe (optional):** Only score the fourth tier (`unestimated`) if tested explicitly in a state with zero overdue/close-deadline/estimated open tasks. Do not extrapolate it from the partial-estimate warning.

### 5.3 Neutral moderator script (15-minute baseline)

- **Moderator guardrails:** Never display or hint at `SIM-01`–`SIM-08`. Do not coach unless a participant is stuck for more than `60 seconds`, and never count a coached answer as an unassisted success. Record skipped probes as `N/T` (not tested), and do not claim the broader 5-task MVP evaluation in [closure.md](closure.md#4-student-usability-evaluation) was run unless those extra tasks were actually performed.

| Time | Phase | Moderator prompt & observation focus |
|---|---|---|
| `2 min` | **Briefing & consent** | "We are testing Weekwise's interface, not you. Please think aloud as you look at the screen. With your consent, I will take anonymized notes under a participant ID like P1—no personal data is saved. Tell me if anything feels unclear." |
| `3 min` | **Baseline (`/work`)** | Open `/work` (*My Work*). Ask: *"Looking at your courses and deadlines here, which task would you work on next and why?"* Record choice, reasoning, and elapsed seconds if timed. |
| `6 min` | **Explained choice (`/`)** | Navigate to `/` (*Overview*). Ask: *"Which task does Weekwise suggest next, and why is it suggesting that task?"* Observe unassisted comprehension of `Suggested next` and `Why this one:`, whether they inspect `How this suggestion is made`, and whether they open/plan the task or make a reasoned override. |
| `4 min` | **Edge-case probes** | **Probe 1 (Zero-task overdue/due-today check):** *"Is there any other work you would consider before starting this task?"*<br>**Probe 2 (Divergence state, `+3d / 30 min` vs. `+4d / 300 min`):** Switch to the controlled fixture. *"What do you think each of these sections is showing?"* and *"Which task would you actually work on, and why?"*<br>**Probe 3 (Estimates & planned time, as time allows):** Switch to `Requirements document`. *"What does this amount of work tell you, and what does it not tell you?"* After planning `120 min`, ask: *"How would you use these two numbers to decide what to plan next?"* |

## 6. Actual observation log (`P1`–`P3` recorded — 3 of 3–5)

Target cohort for actual sessions is `3–5` external university students (reduced from `5–8` due to Sprint 3 time constraints; additional rows may be appended if extra sessions occur). **`P1`, `P2` and `P3` were conducted on 8 December 2026** (`3 of 3–5` — the minimum evaluable cohort `n = 3` is reached, so the Learning Card in Section 7 is complete); `P4`–`P5` are optional and stay empty unless further external student sessions take place. Do not backfill estimated times or mix synthetic `SIM-01`–`SIM-08` rows with real participant rows. Mirror completed anonymized rows in [experiment.md](experiment.md#53-observation-record-p1p3-recorded--3-of-35) and [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log).

| ID | Session date / build | Baseline choice (and time) | Comprehension without coaching | Informed action or override | Ranking confusion | Zero-task awareness | Workload / estimate understanding | Intervention / blocker | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `P1` | `2026-12-08` / `517f937` (`data/demo.db`) | Overdue (`Sprint retrospective notes`) & due-today (`Normalization quiz`) first, then workload-compare → tomorrow (`SQL exercise sheet 3`); time: `N/T` | `Yes` (understood task-only selection initially + in Probe 2 correctly explained heavier `+4d` / `300 min` assignment is better split across days) | `O` (reasoned override: understood *Suggested next*, still preferred overdue + due-today zero-task assignments first) | `No` (Probe 2 clear) | `Yes` (spotted missing tasks; flagged *How this suggestion is made* does not state zero-task assignments are ignored) | `N/T` (Probe 3 omitted; understood Probe 2 workload splitting) | `No` (0 blockers; brief hesitation finding Planner from My Work) | UI/flow feedback: clear/simple UI, overdue/deadlines/progress bars/filters/Planner/Connect easy to follow; expandable *How this suggestion is made* clear; rated 100% logical & self-explanatory overall (some users may take longer to discover everything; would use professionally if adapted to their use case); noted no dark mode. |
| `P2` | `2026-12-08` / `517f937` (`data/demo.db`) | Overdue (`Sprint retrospective notes`) & due-today (`Normalization quiz`) first (per Probe 1); time: `N/T` | `Yes` (understood tasks list first and zero-task exclusion; in Probe 2 `+4d / 300 min` vs. `+3d / 30 min` explained higher-effort first makes sense to split workload; understood Probe 3 Part A) | `O` (reasoned override: understood *Suggested next*, would still handle overdue & due-today zero-task assignments first; agreed with Probe 2 heavier-workload pick) | `No` (Probe 2 clear: heavier effort first lets you split workload better) | `Yes` (**2nd independent confirmation `2/2`:** understood zero-task assignments are excluded, but explicitly requested adding to *How this suggestion is made* that assignments without tasks are not shown) | `Correct` (Part A: clearly understood `Requirements document` has 1 unestimated task so real work may take longer) / `N/T` (Part B: `2 h planned` vs. `35 min/day` not recorded) | `No` (0 blockers) | UI/flow feedback: rated UI clear and well-organized, clear what to do, and adding assignments sensible; suggested (1) better deadline visibility & visual overdue highlighting in *My Work*, (2) making Overview `overdue` and `due in next 7 days` stat cards clickable to jump to matching items, and (3) supporting `hours:minutes` (`hh:mm`, e.g., `3:30`) in addition to decimal hours like `3.5h` in time inputs. |
| `P3` | `2026-12-08` / `517f937` (`data/demo.db`) | Overdue (`Sprint retrospective notes`) first, then due-today (`Normalization quiz`); reasons: deadlines first while also weighing the time each activity needs; time: `N/T`. Found the course/assignment/task grouping clear | `Yes` (stated the suggestion `Solve exercises 1–4` from `SQL exercise sheet 3` is picked because it is an open task due within 2 days; understood task-only eligibility in Probe 1; in Probe 2 explained heavier `+4d / 300 min` vs. lighter `+3d / 30 min` as complementary — workload-based recommendation vs. deadline-ordered list; understood Probe 3 Part A and Part B) | `O` (reasoned override: understood the suggestion as advisory, valued keeping manual control, still put the overdue/due-today zero-task assignments first; agreed with Probe 2 heavier-workload pick) | `No` (Probe 2 clear: complementary sections) | `Yes` (**3rd independent signal `3/3`:** understood why the two urgent zero-task assignments are not eligible, and asked for a small reminder next to the recommendation for urgent assignments that have not been broken into tasks yet) | `Correct` (Part A: 3 h 30 min for `Requirements document` is a lower bound because `Review with the team` has no estimate) / `Correct` (Part B: after scheduling 120 min, daily effort stays 35 min/day because planning is not completing; 2 h planned shown separately; 90 min of known estimated effort is not yet covered by planned time; unknown effort comes on top). Suggested an explicit *not yet planned* effort figure would make this simpler (Candidate C, `1/1` Part B tested) | `No` (0 blockers) | UI/flow feedback: clean, organized interface; Overview useful; progress indicators visible; Assignments ↔ Planner integration valued; would use Weekwise in exam periods or weeks with overlapping deadlines. Non-blocking ideas: more visual customization and recurring weekly availability in the Planner. |
| `P4` | *Optional* | — | — | — | — | — | — | — | — |
| `P5` | *Optional* | — | — | — | — | — | — | — | — |

### Coding conventions for real sessions

- **Comprehension without coaching:** `Yes` / `No` / `N/T`. `Yes` requires independently stating the actual deciding rule (and the partial/unknown estimate caveat when triggered). Record initial and divergence-probe results separately in `Notes` if they differ.
- **Informed action or override:** `A` (acts on suggestion by opening/planning), `O` (reasoned override with explicit rationale), `U` (uninformed or confused choice), `N/T`. Only `A` and `O` without mistaking the two views count toward the `75%` Test Card threshold.
- **Ranking confusion / Zero-task awareness / Intervention:** `Yes` / `No` / `N/T`. Note whether any confusion resolved independently or after facilitator help (`> 60 s`).
- **Workload / estimate understanding:** `Correct` / `Partial` / `Incorrect` / `N/T` (distinguish lower-bound unknown work vs. `minutesPerDay` vs. `plannedMinutes`).
- **Notes & timings:** Record exact observed seconds (or `N/T`; never estimate later) and separate observed actions/paraphrases from moderator interpretation. Keep personal identifiers out of the repository.

## 7. Learning Card & decision rules (`n = 3`: `Tune`)

The Test Card thresholds and decision criteria below remain unchanged from [experiment.md](experiment.md#4-test-card-us-17-explained-suggestions). Synthetic entries (`SIM-01`–`SIM-08`) carry **zero** weight in any calculation.

| Test Card measure | Success threshold | Evaluable examples (`n = 3–5`) | Small-cohort rule |
|---|---|---|---|
| **Unassisted rule comprehension** (including missing-estimate caveat when triggered) | `>= 75%` | `3/3`, `>= 3/4`, or `>= 4/5` | Use actual evaluable denominator (`3/3`, `3/4`, `4/5`); report `N/T` explicitly. Target reduced from `5–8` to `3–5` due to time constraints; `< 3` sessions before 16 Dec = **preliminary**. |
| **Informed action or reasoned override** (without confusing `Suggested next` and `Next tasks`) | `>= 75%` | `3/3`, `>= 3/4`, or `>= 4/5` | Same denominator transparency; uninformed overrides do not pass. |
| **Blocking misunderstanding requiring intervention** | `<= 1` participant | `<= 1 of 3–5` | Any facilitator rescue after `> 60 s` counts as a blocker. |

### Decision criteria (`Persevere` / `Tune` / `Pivot` / `Inconclusive`)

| Outcome | Condition | Resulting action |
|---|---|---|
| **Persevere** | `>= 75%` unassisted comprehension AND `>= 75%` informed action/override AND `<= 1` blocker, without recurring material confusion | Keep current `SUGGESTION_RULES` as baseline; update Product Vision hypothesis and review routine ergonomics later. |
| **Tune** | `50–74%` comprehension OR repeated specific confusion around conflicting rankings, zero-task urgent assignments, or planned vs. daily effort | Prioritize targeted refinements (Candidates A–D, as supported by real evidence) for a follow-up patch or Sprint 4. |
| **Pivot** | `< 50%` comprehension OR consistent preference for plain deadline lists over workload-aware guidance | Simplify *Suggested next* toward deadline/student-pinned focus guidance rather than daily effort ratios. |
| **Inconclusive / further testing** | Ambiguous boundary case (e.g., `>= 75%` comprehension but `< 75%` informed action or `> 1` blocker) OR insufficient evaluable sessions (`< 3` or incomplete probes) | Mark outcome **preliminary / inconclusive**, document qualitative evidence transparently, and run additional sessions rather than forcing a decision. |

### Learning Card — recorded result (`n = 3`, `P1`–`P3`)

| Learning Card field | Recorded result |
|---|---|
| **We believed that...** | External university students would understand and trust Weekwise's deterministic *Suggested next* explanation (`US-17`)—including explicit handling of unestimated tasks—and make an informed action or reasoned override with `>= 75%` comprehension and alignment. |
| **We observed...** | **`n = 3` of `3–5` (`P1`–`P3` on `2026-12-08` @ `517f937`, minimum cohort reached):** Unassisted comprehension: **`3/3`** (100%, `>= 75%` ✔ — initial zero-task eligibility + Probe 2 daily workload `+4d / 300 min` vs. `+3d / 30 min` in all three sessions; Probe 3 Part A *Not estimated* lower-bound caveat **`2/2` `Correct`** (`P2`, `P3`; `N/T` for `P1`); Probe 3 Part B `2 h planned` vs. `35 min/day` **`1/1` `Correct`** (`P3`; `N/T` for `P1`, `P2`)). Informed action/override: **`3/3` (`O`, `>= 75%` ✔)** — `P1`, `P2` and `P3` deliberately put the overdue/due-today zero-task assignments first while agreeing with Probe 2's heavier-workload pick. Ranking confusion: **`0/3`**. Interventions/blockers (`> 60 s`): **`0/3`** (`<= 1` ✔). Recurring friction & UX feedback: (1) **`3/3`** (`P1`, `P2`, `P3`) asked that the suggestion disclose or remind them about urgent assignments without open tasks (Risk 2 / Candidate B); (2) `P3` suggested an explicit *not yet planned* effort figure (Candidate C, `1/1` Part B tested); (3) `P1` hesitated briefly reaching *Planner* from *My Work* and noted no dark mode; (4) `P2` suggested highlighting overdue items & deadlines in *My Work*, clickable *Overview* `overdue` / `due in next 7 days` stat cards, and `hh:mm` (`hours:minutes`) alongside `3.5h` decimal hours; (5) `P3` rated the interface clean and organized, valued the Assignments ↔ Planner integration, would use Weekwise in exam periods or weeks with overlapping deadlines, and raised more visual customization and recurring weekly availability as non-blocking ideas. Decision times: `N/T`. |
| **From that we learned...** | The core value hypothesis is supported: thresholds are met, all three students explained workload-based prioritization (`Probe 2`) without coaching and read *Suggested next* and *Next tasks* as complementary (`0/3` confusion — **Candidate A**, relabelling the two sections, is **not** supported), and the *Not estimated* caveat was understood (`2/2`; **Candidate D:** preserve the current *Not estimated* wording). However, the friction around zero-task urgent assignments repeated in every session (`3/3` informed overrides towards them and `3/3` requests to disclose or remind about them — **Candidate B**), which matches the **Tune** condition *repeated specific confusion around … zero-task urgent assignments*. Planned vs. daily effort was understood (`1/1`), with a request for an explicit *not yet planned* figure (**Candidate C**). |
| **Therefore, we will...** | **`Tune`** (decision recorded by the team and confirmed at the Sprint 3 Review on 8 December, `#82`): keep the `SUGGESTION_RULES` ranking unchanged; **(B)** state in *How this suggestion is made* that only assignments with an open task can be suggested, and show an Overview note listing overdue / due-within-2-days assignments with no open tasks, each linked to its page; **(C)** show how much known estimated effort is not yet planned (`max(0, estimated − planned)`) without changing `minutesPerDay` or the ranking. Small UX follow-ups from `P2`: clickable *Overview* stat cards and overdue/due status in *My Work*, and `h:mm` effort input (e.g. `2:30`) alongside decimal hours. These are implemented in the follow-up `US-17` refinement PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) (see [`CHANGELOG.md` `[Unreleased]`](../../../CHANGELOG.md#unreleased)). Dark mode (`P1`), more visual customization and recurring weekly availability (`P3`) go to the Product Backlog as future refinements, not implemented now. Spike `#88` was closed on 8 December after PRs `#96` (records) and `#97` (refinements) were merged. |

### Limitations to report at the Sprint 3 Review

- **Small, non-random sample (3–5 students, reduced from 5–8 due to time constraints):** Provides directional qualitative and usability evidence rather than statistical generalization.
- **Controlled demo data vs. semester-long use:** Short scripted sessions do not test whether students maintain task breakdowns and estimates across an entire term.
- **Moderator / Hawthorne effect & task ordering:** Think-aloud moderation may encourage closer reading than solo everyday use; fixed baseline-then-explained ordering can introduce learning effects.
- **Diagnostic timing only:** No speed-improvement threshold is defined; timings are contextual diagnostics, not causal proof.
- **Sprint boundary transparency:** Report exact build versions and any fixture deviations; all three sessions (`P1`–`P3`) ran on `517f937` with `data/demo.db` on 8 December 2026, and decision times are `N/T`.

## 8. Handover checklist & source references

### Prepared now vs. pending external evidence

**Can be completed before student sessions:**

- [x] Organize synthetic preparation examples (`SIM-01`–`SIM-08`), qualitative coding themes, and candidate backlog proposals (this document).
- [x] Document the controlled ranking-divergence fixture (`+3 days` / `30 min` vs. `+4 days` / `300 min`) and separate estimate/planned-time probe states.
- [x] Prepare the blank `P1`–`P5` observation table and fillable Learning Card template.
- [x] Verify the running build (`517f937` / `data/demo.db`) and controlled ranking-divergence fixture live during `P1`–`P2` (`2026-12-08`).

**Requires actual external student sessions (`3 of 3–5` complete; minimum `n = 3` reached):**

- [x] Conduct first two moderated external sessions (`P1`–`P2`, `2026-12-08`) with consent, zero blockers, and anonymized logging (`P1`–`P2` rows above; Probe 3 Part A covered in `P2`, Probe 3 Part B `2 h planned` still `N/T`).
- [x] Conduct the third moderated external session (`P3`, `2026-12-08`, `517f937` on `data/demo.db`) with zero blockers and anonymized logging (`P3` row above; Probe 3 Part A and Part B both `Correct`).
- [x] Compute final Test Card numerators/denominators and complete the empirical Learning Card (`n = 3`: `3/3` comprehension, `3/3` informed override, `0/3` blockers; decision `Tune`).
- [ ] Optional: run further sessions (`P4`–`P5`) before 16 December 2026 and append their rows.

**Required before closing Issue `#88`:**

- [x] Update [experiment.md](experiment.md#53-observation-record-p1p3-recorded--3-of-35) (Section 5.3) and [Section 6](experiment.md#6-learning-card--known-limitations-n--3-tune) with the `P1`–`P3` session outcomes, Learning Card and limitations.
- [x] Mirror anonymized research entries in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log).
- [x] Update the Sprint 3 [report](report.md#4-stakeholder-feedback) stakeholder-feedback section and [closure.md](closure.md#8-final-release-and-closure-checklist) checklist to reflect only completed validation work and limitations.
- [x] Present findings and confirm the `Tune` decision at the [Sprint 3 Review / #82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) (held 8 December 2026).
- [x] Evidence supports Candidates B and C (not A; D preserved): no duplicate backlog items existed, the records were merged in PR `#96`, the refinements in PR `#97`, and [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) was closed with its acceptance checklist met (8 December).

### Inspected repository sources

- [Issue #88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) (inspected live on 7 December 2026; updated with `P1`–`P3` progress and closed on 8 December 2026 after PRs `#96` and `#97` merged) and [US-17 (#17)](https://github.com/SebastianoDruda/weekwise-agile/issues/17)
- [Sprint 3 Experiment Plan (`experiment.md`)](experiment.md)
- [Sprint 3 Closure Kit (`closure.md`)](closure.md)
- [Sprint Reviews, Retrospectives & Research Log (`reviews-and-retrospectives.md`)](../../agile/reviews-and-retrospectives.md#research-log)
- [Product Backlog Baseline & Refinement Log (`backlog-baseline.md`)](../../product/backlog-baseline.md#refinement-log)
- [Overview UI (`src/routes/+page.svelte`)](../../../src/routes/+page.svelte)
- [Suggestion Domain Rules (`src/lib/domain/planner/suggestion.ts`)](../../../src/lib/domain/planner/suggestion.ts)
- [Priority Task Ranking (`src/lib/domain/planner/priorities.ts`)](../../../src/lib/domain/planner/priorities.ts)
- [Server Suggestion Query (`src/lib/server/planner/suggestion.ts`)](../../../src/lib/server/planner/suggestion.ts)
- [Sample Data Definitions (`src/lib/server/work/sample-data.ts`)](../../../src/lib/server/work/sample-data.ts)
- [Package Configuration (`package.json`)](../../../package.json)
