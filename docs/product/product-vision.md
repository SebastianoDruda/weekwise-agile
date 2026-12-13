# Weekwise — Product Vision

This is the living Product Vision. It started as a copy of Delivery 02, *Product Vision and Initial
Backlog* ([PDF](../deliveries/02-delivery-product-vision-and-initial-backlog.pdf)). It changes only through a
reviewed pull request, and every change is recorded with its reason in the [change log](#change-log). The
submitted PDF stays as it was, as the starting point.

## Vision statement

> Weekwise helps university students turn academic commitments into manageable work, plan their time
> realistically, and find simple ways to collaborate.

## Problem and why it matters

Students often follow several courses at once, each with its own assignments and deadlines. Large
assignments are hard to start, and students may underestimate how much work is left before a deadline.
Planning gets harder when study time is limited by other commitments. Messages about study sessions and
opportunities are often spread across different channels.

## Observations and validation

The first idea came from the team's own experience with university assignments, overlapping deadlines and
group work. These are starting observations, not proof that every student has the same problem.

The plan was to ask a few students how they track assignments today, and to watch whether they can create
and find an assignment in Weekwise without help. What actually happened in each Sprint is recorded in the
[research log](../agile/reviews-and-retrospectives.md#research-log), with the date, the method, anonymous
feedback and any backlog change it led to.

In short: a student check in Sprint 1 was not written down, Sprint 2 was tested only by the team, and in
Sprint 3 three external students (P1 – P3) were tested on 8 December 2026, the planned minimum. The US-17
Learning Card ended with the decision `Tune`, confirmed at the Sprint 3 Review the same day.

## Intended users and stakeholders

- **Primary users:** university students who follow several courses, including students who work or take
  part in group projects.
- **Secondary users:** classmates who receive study invitations.
- **Stakeholders:** the development team (5Guys) and the course lecturer.
- **Not targeted:** tools for university administration, or a shared social network.

## Value for students

Weekwise makes the next step clear. Students see their commitments in one place, split an assignment into
smaller tasks, compare the planned work with the hours they have, and understand why something needs
attention. They can also prepare study invitations and save interesting academic opportunities, while
keeping the messaging tools they already use.

## Product Goal

Over three Sprints, deliver a working, easy-to-use web app, on laptops and phones, that lets a
student add an assignment, split it into tasks, plan the week's work and understand the coming deadlines.
Then, if this core works well, add a small set of practical features for connecting with others and for
deciding what to do next.

## Intended MVP

| Area | Scope |
|---|---|
| Core planning | Courses and assignments; smaller tasks and progress; weekly study hours; planned work and overload warnings; a clear overview of what comes next. |
| Connecting | Study invitations that can be edited, then copied or shared through tools students already use; a personal list of saved opportunities such as workshops or hackathons. |
| Deciding what to do | Simple, understandable task suggestions based on deadlines, remaining work and available time. No external AI service is needed. |

## Functional and quality expectations

- Students can create, change and review information without extra steps; changes are saved reliably and
  the app says so clearly.
- It works on laptops and phones, uses clear labels, works with the keyboard, and stays usable when there is
  no data yet.
- Simple, predictable behaviour is preferred over complex automation.
- It starts locally with a few commands, keeps data between sessions, and has clearly labelled sample data
  for the classroom demo.
- The code is organised, reviewed and tested as features are added; GitHub is used for the backlog, the
  changes and their integration.

## Assumptions and constraints

- Students are willing to enter their assignments and rough effort estimates themselves.
- The first version runs locally and is meant for one user at a time.
- No student accounts, live messaging, automatic imports of university data, or public directory of people
  and opportunities.
- Students share invitations themselves through other tools; opportunities are saved by hand.
- The main constraint is the short development time: five weeks, from 11 November to 16 December 2026. Extra
  features may be cut after a Sprint Review.

## Hypotheses to validate

| Hypothesis | How we planned to check it | Status |
|---|---|---|
| Students find it hard to decide what to do first when several deadlines overlap. | Short conversations about how students plan today (Sprint 1). | Not checked |
| Students can create and find an assignment without help. | Watch a few students use the Sprint 1 increment. | Not checked: a Sprint 1 check took place, but its observations were not written down |
| Comparing planned work with available hours helps students notice when they have too much to do. | Walkthrough and feedback at the Sprint 2 Review. | Not checked with students: Sprint 2 was tested only by the team |
| Students understand and trust the explained *Suggested next* (US-17), including the *Not estimated* note, and act on it faster and more confidently than on a plain deadline list. | A moderated test of this one feature with three to five external students, reduced from five to eight because time in Sprint 3 was short (#88, [experiment](../sprints/sprint-3/experiment.md)). | Supported, with targeted changes. Three sessions (P1 – P3, 8 December 2026): 3 of 3 understood without help, 3 of 3 made an informed choice, nobody got stuck. All three asked to be told about urgent assignments without open tasks, so the decision was `Tune`, confirmed at the Sprint 3 Review on 8 December. |

## Change log

| Date | Change | Reason | Decided in |
|---|---|---|---|
| 2026-11-09 | Copied from Delivery 02 without changes. | Repository setup. | — |
| 2026-12-06 | Added the US-17 *Suggested next* hypothesis ([experiment](../sprints/sprint-3/experiment.md), #88). | The Lab 6 review of untested assumptions from Sprints 1 – 3. | Lab 6 preparation, to be confirmed at the Sprint 3 Review |
| 2026-12-07 | Reduced the US-17 target from five to eight external students to three to five. | Not enough time in Sprint 3 before the Review; applied to the experiment, the report and the moderator preparation. | Experiment preparation (PR #96) |
| 2026-12-08 | US-17 status set to *In progress*: 2 of 3 – 5 sessions held (P1, P2). | The first two student sessions took place on 8 December; at least three were needed for a decision. | Lab 6 sessions (#88) |
| 2026-12-08 | US-17 status set to *Supported, with targeted changes* (P1 – P3, three sessions). | The third session reached the minimum: every Test Card threshold was met, and all three students asked for the same change, candidate B ([experiment, section 6](../sprints/sprint-3/experiment.md#6-learning-card--known-limitations-n--3-tune)). | Lab 6 sessions (#88), recorded for the Sprint 3 Review |
| 2026-12-13 | Product Goal and constraint: three Sprints over five weeks, instead of three two-week Sprints over six weeks. | Sprint 1 lasted one week (11 – 18 November) in the course schedule. | Documentation check |
