# Weekwise — Product Vision (living document)

This is the **living** Product Vision. It starts from Delivery 02 — *Product Vision and Initial Backlog*
([PDF](../deliveries/02-delivery-product-vision-and-initial-backlog.pdf)) and changes only through a
reviewed pull request that records the reason in the [change log](#change-log). The delivered PDF stays
unchanged as the historical baseline.

## Vision statement

> Weekwise helps university students turn academic commitments into manageable work, plan their time
> realistically, and find simple ways to collaborate.

## Problem and why it matters

Students often manage several courses, assignments and deadlines at once. Larger assignments can be
difficult to start, and students may underestimate the work left before a deadline. Planning also
becomes harder when study time is limited by other commitments. Communication about study sessions and
opportunities is often spread across separate channels.

## Observations and validation

The initial direction comes from the team's own experience of university assignments, overlapping
deadlines and group coordination. These are starting observations, **not** formal evidence that every
student has the same problem.

Planned validation (Sprint 1): ask a small number of students how they currently track assignments and
observe whether they can create and find an assignment in Weekwise without guidance. Results are
recorded in [reviews and retrospectives](../agile/reviews-and-retrospectives.md#research-log) with
date, method, anonymized feedback and the backlog change they motivated.

**External student testing reached its minimum cohort (`3 of 3–5` sessions completed on 8 December 2026: `P1`–`P3`); the `US-17` Learning Card decision `Tune` was confirmed at the Sprint 3 Review on 8 December 2026.**

## Intended users and stakeholders

- **Primary users:** university students following several courses, including students who work or take
  part in group projects.
- **Secondary participants:** classmates who receive study invitations.
- **Stakeholders:** the development team (5Guys) and the course lecturer.
- **Not targeted:** university administration tools or a shared social network.

## Value for students

Weekwise aims to make the next step clear. Students can see their commitments in one place, break an
assignment into smaller tasks, compare planned work with their available hours, and understand why an
activity deserves attention. They can also prepare study invitations and save interesting academic
opportunities without changing the messaging tools they already use.

## Product Goal

Across three two-week Sprints, deliver a working, easy-to-use responsive web app that lets a student add
an assignment, divide it into tasks, plan work for the week and understand upcoming deadlines. Then add a
small set of practical connection and decision-support features if the core experience is stable.

## Intended MVP

| Area | Scope |
|---|---|
| Core planning | Courses and assignments; smaller tasks and progress; weekly study availability; planned work and overload warnings; a clear overview of what comes next. |
| Connected features | Editable study invitations that can be copied or shared through existing tools; a personal collection of saved opportunities such as workshops or hackathons. |
| Decision support | Simple and understandable task suggestions based on deadlines, remaining work and available time. No external AI service is required. |

## Functional and quality expectations

- Create, edit and review information without unnecessary steps; changes are saved reliably with clear
  feedback.
- Works on laptops and mobile screens, uses understandable labels, supports keyboard navigation and stays
  usable when no records exist.
- Straightforward behavior over complicated automation.
- Starts locally with a small number of commands, keeps data between sessions, and provides clearly
  labeled sample records for the classroom demo.
- Code is organized, reviewed and tested as features are added; GitHub manages the backlog, changes and
  integration.

## Assumptions and constraints

- Students are willing to enter assignments and approximate effort estimates themselves.
- The first version is local and intended for one user at a time.
- No student accounts, live messaging, automatic university data imports, or public directory of people
  and opportunities.
- Invitations are shared by the student through external tools; opportunities are saved or imported
  manually.
- Main constraint: six weeks of development. Additional features may be reduced after Sprint Reviews.

## Hypotheses to validate

| Hypothesis | How we intend to check it | Status |
|---|---|---|
| Students struggle to decide what to do first across several deadlines. | Short conversations about current planning habits (Sprint 1). | Not yet checked |
| Students can create and find an assignment without guidance. | Observe a few students using the Sprint 1 increment. | Not yet checked |
| Comparing planned work with available hours helps students notice overload. | Sprint 2 Review walkthrough and feedback. | Not yet checked |
| University students understand and trust explained *Suggested next* guidance (`US-17`), including *Not estimated* caveats, and act on it faster/more confidently than on plain deadline lists. | Moderated task-based Single-Feature MVP experiment (`3–5` external students, reduced from `5–8` due to Sprint 3 time constraints, `#88`, [experiment.md](../sprints/sprint-3/experiment.md)). | Supported with targeted tuning — `3 of 3–5` sessions (`P1`–`P3`, 2026-12-08, `n = 3`): `3/3` unassisted comprehension, `3/3` informed override, `0/3` blockers; recurring `3/3` request to disclose urgent assignments without open tasks → decision `Tune` (confirmed at the Sprint 3 Review on 8 December) |

## Change log

| Date | Change | Reason | Decided in |
|---|---|---|---|
| 2026-11-09 | Imported from Delivery 02 without content changes. | Repository setup. | — |
| 2026-12-06 | Added `US-17` *Suggested next* value hypothesis (`experiment.md`, `#88`) to *Hypotheses to validate*. | Lab #06 Continuous Experimentation review of unvalidated Sprint 1–3 assumptions. | Sprint 3 Lab #06 preparation (pending Review confirmation) |
| 2026-12-07 | Reduced target sample for `US-17` experiment (`#88`) from `5–8` to `3–5` external students. | Sprint 3 time constraints before 16 December Review; aligned across `experiment.md`, `report.md`, and `simulated-feedback.md`. | Sprint 3 experiment preparation (PR #96) |
| 2026-12-08 | Updated `US-17` hypothesis status to `In progress (2 of 3–5: P1–P2 completed, preliminary)`. | First two external moderated student sessions (`P1`–`P2`) held on 2026-12-08; `P3`–`P5` pending before validation decision (`n >= 3`). | Sprint 3 Lab #06 execution (`#88`) |
| 2026-12-08 | Updated `US-17` hypothesis status to `Supported with targeted tuning (3 of 3–5: P1–P3, n = 3)`. | Third external session (`P3`) reached the minimum cohort: all Test Card thresholds met, with a recurring `3/3` Candidate B signal ([experiment.md, section 6](../sprints/sprint-3/experiment.md#6-learning-card--known-limitations-n--3-tune)). | Sprint 3 Lab #06 execution (`#88`), recorded by the team for inspection at the Sprint 3 Review |
