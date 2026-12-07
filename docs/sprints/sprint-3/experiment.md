# Sprint 3 — Continuous Experimentation (`US-17` Explained Suggestions)

**Spike issue:** [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) · **Target feature:** [US-17 (#17)](https://github.com/SebastianoDruda/weekwise-agile/issues/17) (*Get an explained suggestion*) · **Sprint:** 3 (**3 – 16 December 2026**)
**Related records:** [Sprint Backlog](sprint-backlog.md) · [Closure & evaluation kit](closure.md) · [Sprint 3 Report](report.md#4-stakeholder-feedback) · [Research log](../../agile/reviews-and-retrospectives.md#research-log) · [Simulated feedback & moderator prep (synthetic, non-empirical)](simulated-feedback.md)

> **Status (verified 6 December 2026): Experiment prepared and ongoing — zero fabricated results.**
> All Sprint 3 product stories (`US-13`–`US-20`) and quality items (`#39`–`#42`) are merged and passing automated technical verification, but **no external student usability or experimental evidence exists yet**. Following Lab #06 (*Continuous Experimentation*), the team reviewed Sprint 1–3 assumptions, selected `US-17` as the highest-risk unvalidated value assumption, prepared the Test Card and moderated protocol below, and opened Spike [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) to collect real student observations before Sprint closure on **16 December 2026** (or continue beyond the Sprint clock if fewer than three sessions are completed; target reduced from 5–8 to 3–5 due to time constraints).

## 1. Sprint 1–3 Assumption Review (Two Levels of Feedback)

A full review of Sprint 1 (`US-01`–`US-05`), Sprint 2 (`US-06`–`US-12`), and Sprint 3 (`US-13`–`US-20`, `#39`–`#42`) reveals a strong asymmetry between Weekwise's two levels of feedback:

- **Technical feedback (strong):** As of 6 December 2026, Weekwise passes `191` unit tests (`20` files), `104` SQLite integration tests (`13` files), and `148` Playwright E2E + `axe-core` accessibility tests, enforcing clean three-layer architectural boundaries (`eslint.config.js`). **Technical feasibility** is therefore well established.
- **Product feedback (weak / missing):** Every product hypothesis in [Product Vision](../../product/product-vision.md#hypotheses-to-validate) remains marked *Not yet checked*, Sprint 1's student check left no written rows in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log), Sprint 2 tested only internally across the five student-developers, and `v1.0.0` was tagged on Day 1 of Sprint 3 without external student testing.

Using the **Importance vs. Evidence** prioritization matrix across Sprints 1–3 highlights which assumptions carry the highest risk:

| Area & Stories | Core Unvalidated Assumption | Primary Risk | Importance | Current Evidence | Experiment Priority |
|---|---|---|---|---|---|
| **`US-17` Explained *Suggested next* (`src/routes/+page.svelte`)** | **Students understand and trust deterministic, explained *Suggested next* guidance (including unestimated tasks) and act on it instead of relying only on raw deadline lists.** | **Desirability** (and Value hypothesis) | **High** (top of Landing screen, core MVP promise) | **None** (only automated unit/E2E tests + developer review) | **Test First** (Focal Lab 6 experiment — `#88`) |
| `US-08`, `US-10`, `US-18` Weekly availability, overload & *Preview the effect* | Students will enter week-by-week availability manually without recurring templates and use *Preview* before adjusting hours. | Desirability / Habit Viability | High | Internal developer testing only (Sprint 2) | Test Second (covered in Task 2 of `closure.md` walkthrough) |
| `US-13`, `US-14` Local study invitations | Students are willing to draft invitations inside Weekwise and copy/share externally rather than writing directly in WhatsApp or Telegram. | Desirability | Medium–High | None (brand-new Sprint 3 Connect section) | Test Second (Task 3 of `closure.md`) |
| `US-15`, `US-16`, `US-19`, `US-20` Opportunities & interest matching | Students curate opportunities manually and use exact case-insensitive tag overlap to discover relevant items. | Desirability | Medium | None (brand-new Sprint 3 Connect section) | Test Second (Tasks 4–5 of `closure.md`) |
| `US-01`–`US-05` Core courses, assignments & deadlines | Students can create courses/assignments and spot deadlines without guidance. | Desirability / Usability | High (MVP foundation) | Unrecorded Sprint 1 student check + internal testing | Baseline established; observe any friction during onboarding |
| `US-06`, `US-07`, `US-12`, `#39`–`#41` Tasks, backup, undo, conflict & DB recovery | Local SQLite persistence, schema v11 migrations, v1→v2 backups, and conflict dialogs protect student work reliably. | Feasibility | High | **Strong** (`295` Vitest + `148` E2E tests) | Verified technically; no standalone discovery experiment needed |

## 2. Focal Assumption, Codebase Evidence & Hypothesis (`US-17`)

### Why `US-17` Is the Highest-Risk Assumption

Inspecting the actual Weekwise `v1.0.0` implementation reveals three concrete behavioral tensions that unit and E2E tests cannot answer:

1. **Two competing priority views on the same landing screen (`src/routes/+page.svelte`):**
   *Suggested next* (`SUGGESTION_RULES` in `src/lib/domain/planner/suggestion.ts`) ranks assignments by `overdue` → due within `CLOSE_DEADLINE_DAYS = 2` → highest `estimatedMinutes / (daysLeft + 1)` → `unestimated` → first open task. Directly below it, *Next tasks* (`PRIORITY_RULES` in `src/lib/domain/planner/priorities.ts`) ranks open tasks purely by earliest due date (`dueDate`). Whenever an assignment due later requires more daily effort (`minutesPerDay`), *Suggested next* disagrees with Rank #1 of *Next tasks*. We do not know whether students notice why or feel confused.
2. **Zero-task assignments are invisible to *Suggested next* (`src/lib/server/planner/suggestion.ts`):**
   `suggestionTasks()` queries `FROM tasks t JOIN assignments a ...`. Assignments that have not been broken into tasks yet do not appear at all. In Weekwise's own demo dataset (`src/lib/server/work/sample-data.ts`), **"Sprint retrospective notes"** (`dueInDays: -2`, `tasks: []`) is two days overdue and **"Normalization quiz"** (`dueInDays: 0`, `tasks: []`) is due today, yet *Suggested next* recommends **"SQL exercise sheet 3"** (`dueInDays: 1`, 1 task). Students expecting the overdue item might not immediately realize *Suggested next* requires at least one open task.
3. **Daily workload calculation vs. already planned time (`src/lib/domain/planner/suggestion.ts`):**
   `assignmentNeeds()` calculates `minutesPerDay = Math.round(estimatedMinutes / (daysLeft + 1))` from all open task estimates without subtracting `plannedMinutes`, even though `explainNeed()` states how much time is already planned in the Planner. Additionally, the heuristic depends on students entering optional task estimates (`Not estimated` fallback).

### Hypothesis & Risk Classification

- **Hypothesis:** University students managing overlapping assignments will understand and trust Weekwise's explained *Suggested next* guidance (`US-17`) — including its explicit *Not estimated* wording — and use it to select an actionable next study task faster and with clearer justification than from a plain deadline list alone.
- **Primary risk dimension:** **Desirability** (and strategic **Value hypothesis**). Feasibility is already proven by passing automated tests, and business/operational viability risk is low because Weekwise runs locally on deterministic TypeScript/SQLite rules with zero recurring AI API cost.

## 3. Selected Experiment Technique & Why Not A/B Testing

- **Chosen technique:** **Moderated Task-Based Single-Feature MVP Validation Experiment** (within-subject baseline-vs-explained decision comparison combined with think-aloud observation) executed directly on the working `v1.0.0` local application (`WEEKWISE_DB_PATH=data/demo.db npm start`).
- **Target sample:** **3–5 external university students** (non-team members) within Sprint 3 before **16 December 2026** (reduced from the original 5–8 target due to Sprint 3 time constraints). Sessions beyond 16 December remain valid if fewer than three sessions are completed or if additional evidence is needed because the Sprint clock does not dictate when sufficient learning is achieved.
- **Why online A/B testing is NOT appropriate for Weekwise:**
  1. **Insufficient user volume / statistical power:** Weekwise is a local, course-scope MVP without a multi-thousand-user production funnel needed to detect realistic lifts safely.
  2. **Architectural & privacy constraints:** By design ([Product Vision](../../product/product-vision.md#assumptions-and-constraints)), Weekwise uses local single-user SQLite with zero accounts, zero cloud backend, and zero behavioral telemetry — avoiding unnecessary personal-data collection.
  3. **Nature of the discovery question:** Before tuning clicks or conversions, the team needs to observe *whether* and *why* students comprehend the four-tier rule order, understand *Not estimated*, spot zero-task overdue omissions, and reconcile *Suggested next* with *Next tasks*.
  4. **Peer spillover risk:** Testing classmates in a small university cohort with randomly toggled UI rules risks participants comparing screens and invalidating variant isolation.

## 4. Test Card (`US-17` Explained Suggestions)

| Test Card | Experiment Specification |
|---|---|
| **We believe that...** | University students managing multiple overlapping deadlines will understand and trust Weekwise's deterministic, explained *Suggested next* recommendation (`US-17`) — including its explicit handling of unestimated tasks — and use it to choose an actionable next study task faster and with greater confidence than from a plain deadline/task list alone. |
| **To verify that, we will...** | Run 15-minute moderated individual sessions with 3–5 external university students before 16 December 2026 (reduced from 5–8 due to Sprint 3 time constraints) on a fresh local `v1.0.0` build (`WEEKWISE_DB_PATH=data/demo.db npm start`) seeded with a standardized multi-deadline scenario (loaded sample data plus one controlled heavy-workload assignment due in 4 days so *Suggested next* diverges from Rank #1 of *Next tasks*, alongside an unestimated task). Each participant first chooses their next task from the plain deadlines/tasks view without reading *Suggested next*, then inspects *Suggested next* and its reasons on `/` (*Overview*), explains why that task was picked, and decides whether to act on it (open the task / schedule it in *Planner*) or reject/override it. |
| **And measure...** | Observable **Actionable, Accessible, and Auditable** behavioral metrics (plus ethical guardrails):<br>1. **Comprehension accuracy (primary):** Share of participants who correctly state the deciding rule (overdue / close deadline / workload per day / unestimated caveat) without facilitator coaching.<br>2. **Behavioral alignment / informed adoption:** Share of participants who either act directly on *Suggested next* (open task details or plan hours) OR articulate a reasoned, informed override after reading the explanation.<br>3. **Diagnostic observations:** Confusion count between *Suggested next* (`SUGGESTION_RULES`) and *Next tasks* (`PRIORITY_RULES`), whether participants notice zero-task overdue assignments (*"Sprint retrospective notes"*) omitted from *Suggested next*, confusion over `minutesPerDay` vs. `plannedMinutes`, and task-selection time (baseline vs. explained).<br>4. **Ethical & quality guardrails:** Zero unassisted dead-ends; voluntary participation with explicit verbal consent; anonymized IDs (`P1`–`Pn`); zero personal student records stored. |
| **We are right if...** | **At least 75%** of participants (e.g., 3 of 3, ≥ 3 of 4, or ≥ 4 of 5) accurately explain why Weekwise selected the suggested task (including the *Not estimated* warning when triggered) without hints, **≥ 75%** make an informed action or reasoned override without mistaking *Suggested next* for *Next tasks*, and **≤ 1 participant** hits a blocking misunderstanding requiring facilitator intervention. |

## 5. Moderated Session Protocol & Observation Log

### 5.1 Standardized Environment Setup

1. Launch a clean demo instance before each participant: `WEEKWISE_DB_PATH=data/demo.db npm start` (delete `data/demo.db` between participants so every session starts identically).
2. In *My Work* / onboarding, load **Sample data** (`src/lib/server/work/sample-data.ts`), which populates:
   - `"Sprint retrospective notes"` (`dueInDays: -2`, `tasks: []` — tests whether students notice zero-task overdue work omitted from *Suggested next*),
   - `"Normalization quiz"` (`dueInDays: 0`, `tasks: []`),
   - `"SQL exercise sheet 3"` (`dueInDays: 1`, 1 open task: `"Solve exercises 1–4"` — initially picked by `close` deadline rule),
   - `"Requirements document"` (`dueInDays: 5`, 2 estimated tasks totaling 210 min + 1 unestimated task `"Review with the team"` — triggers *Not estimated* partial caveat).
3. For Step D (Rule 3 divergence probe), complete `"Solve exercises 1–4"` in the session and ask the participant to observe *Suggested next* against `"Requirements document"` vs. any closer lighter-effort task, testing Rule 3 vs. *Next tasks* ordering.

A companion moderator preparation aid—including synthetic risk examples (`SIM-01`–`SIM-08`, non-empirical) and a controlled ranking-divergence fixture—is available in [simulated-feedback.md](simulated-feedback.md).

### 5.2 15-Minute Session Script

1. **Briefing & consent (2 min):** Explain that we are evaluating Weekwise's interface (not testing the student), ask consent for anonymized written notes (`P1`–`Pn`), and instruct them to think aloud. Do not intervene unless stuck for > 60 seconds.
2. **Baseline comparison (3 min):** Start on `/work` (*Assignments & courses*). Ask: *"Looking at your courses and deadlines here, which task would you work on next and why?"* Note choice, reasoning, and decision time.
3. **Explained *Suggested next* on Overview `/` (6 min):** Navigate to `/`. Ask Task 1 from [closure.md](closure.md#4-student-usability-evaluation): *"Which task does Weekwise suggest next, and why is it suggesting that task?"* Observe whether they open *How Weekwise picks a suggestion*, understand the reasons, and decide to open/plan it or override it.
4. **Edge-case comprehension probes (4 min):**
   - Ask how Weekwise handled `"Requirements document"`'s unestimated task (`Not estimated` wording).
   - Complete `"Solve exercises 1–4"` and compare *Suggested next* with *Next tasks* right below it, plus ask whether anything overdue (*"Sprint retrospective notes"*) appears in *Suggested next* and why/why not.

### 5.3 Observation Record (`P1`–`P5` — Pending Execution)

Recorded rows must be mirrored (anonymized) in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log).

| ID | Date | Baseline Choice | Explained Comprehension | Informed Action / Override | Confused vs. *Next tasks*? | Noticed Zero-Task Overdue? | Notes & Follow-Up Signal |
|---|---|---|---|---|---|---|---|
| `P1` | *Pending* | | | | | | |
| `P2` | *Pending* | | | | | | |
| `P3` | *Pending* | | | | | | |
| `P4` | *Pending* | | | | | | |
| `P5` | *Pending* | | | | | | |

## 6. Learning Card & Known Limitations (To Complete After Evidence)

| Learning Card | Recorded Result |
|---|---|
| **We believed that...** | University students will understand and trust Weekwise's deterministic *Suggested next* rules (`US-17`), including its explicit handling of unestimated tasks, and act on (or rationally override) recommendations with ≥ 75% comprehension and behavioral alignment. |
| **We observed...** | *Pending — to be filled with factual counts and anonymized observations once external student sessions (`P1`–`Pn`) are conducted before 16 December 2026.* |
| **From that we learned...** | *Pending — to be synthesized after reviewing session evidence against the Test Card success thresholds (`Persevere` / `Tune` / `Pivot`).* |
| **Therefore, we will...** | *Pending — concrete backlog decision linked to [Sprint 3 Review](#7-backlog-impact--decision-rules-persevere--tune--pivot).* |

### Explicit Limitations to Present at the Sprint 3 Review

- **Small, non-random sample (3–5 students, reduced from 5–8 due to time constraints):** Provides qualitative and directional usability/value evidence rather than statistical hypothesis testing.
- **Controlled demo data vs. multi-week personal study use:** Evaluating `sample-data.ts` + a scripted scenario over 15 minutes does not capture long-term habit formation (e.g., whether students keep updating estimates over an entire semester).
- **Observer / Hawthorne effect:** Think-aloud moderation encourages closer reading of explanations than hurried everyday solo usage might produce.
- **Sprint clock vs. experiment duration:** Sprint 3 ends on 16 December 2026; due to time constraints the target cohort was reduced from 5–8 to 3–5 external students. If fewer than three participants have completed sessions by Review day, recorded findings will be marked **preliminary** and additional sessions will be documented honestly rather than rushed or extrapolated.

## 7. Backlog Impact & Decision Rules (`Persevere` / `Tune` / `Pivot`)

Applying Lab #06 Task 3 directly to the Weekwise Product Backlog produced three concrete actions on **6 December 2026** (recorded in [backlog-baseline.md](../../product/backlog-baseline.md#refinement-log)):

1. **Added:** Spike issue [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) (*Validate explained task suggestions (US-17) with student experiment*, `type:spike`, `hci`, `0 SP`, Milestone `v1.0.0 — Weekwise MVP`) so experimental validation is explicit and trackable alongside delivery work without distorting product velocity (`33 SP`).
2. **Modified:** Closure issue [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) and [closure.md](closure.md) to include completing the `US-17` Learning Card and inspecting experimental evidence and limitations during the Sprint 3 Review.
3. **Reprioritized:** Executed `US-17` validation ahead of hypothetical Sprint 4 polish/feature additions (`R-2`, `R-3`, `R-5`, `R-7`–`R-9`, recurring availability templates) because unvalidated core value assumptions carry higher risk than cosmetic or ergonomic enhancements.

| Learning Card Outcome | Condition | Resulting Product Backlog Action |
|---|---|---|
| **Persevere** | ≥ 75% comprehension & ≥ 75% informed action/override; ≤ 1 blocker | Keep `SUGGESTION_RULES` as `v1.0.0` MVP baseline; mark hypothesis validated in `product-vision.md` and proceed with planned ergonomics in a hypothetical Sprint 4. |
| **Tune (targeted fixes)** | 50–74% comprehension, or repeated confusion around zero-task overdue items, `plannedMinutes` subtraction, or *Suggested next* vs. *Next tasks* | Create/prioritize targeted backlog refinement stories for `v1.0.1` / Sprint 4: (a) surface zero-task overdue/due-today assignments in `suggestionTasks()` or via a dedicated Overview callout, (b) compute `minutesPerDay` from remaining unplanned effort (`Math.max(0, estimatedMinutes - plannedMinutes)`), and/or (c) clarify Overview headings between *Suggested next* and *Next tasks*. |
| **Pivot** | < 50% comprehension or consistent student preference for plain deadline lists over weighted daily effort | Simplify *Suggested next* to a transparent overdue/nearest-deadline or student-pinned focus card rather than daily effort ratios. |
