# Sprint 1 — Meeting log

Every team meeting of the Sprint is logged here, on the day it happens or the day after. Only what really
happened is written down: no meetings, attendees or decisions are added afterwards. A Discord call or an
in-person talk counts as a meeting when the team makes decisions or checks progress.

**Period:** 11 – 18 November 2026 (first recorded as 11 – 25 November, corrected on 2 December 2026).
**Sprint Goal:** see the [Sprint Backlog](sprint-backlog.md#sprint-goal).

## How to log a meeting

Add a new entry at the end of the [log](#log), with the date, the type of meeting and who attended (and who
did not). Write down in a few lines the progress toward the Sprint Goal, any blockers and the decisions.
Mention the Issues and pull requests discussed and any change on the board. Put actions in a small table
with an owner, and check open actions at the next meeting.

```markdown
### YYYY-MM-DD — <Planning | Daily Scrum | Refinement | Review | Retrospective | Other>

- **Channel and length:** Discord voice, 15 min
- **Attendees:** … · **Absent:** …
- **Progress:** …
- **Blockers:** … (add the `blocked` label to the Issue and explain it there)
- **Decisions:** …
- **Board changes:** for example, US-03 (#3) Ready → In Progress

| Action | Owner | Due |
|---|---|---|
| … | … | … |
```

## Meeting overview

| Date | Meeting | Attendees (of 5) | Outcome |
|---|---|---:|---|
| 15 Nov 2026 | Sprint Planning | 3 | Sprint Goal and US-01 – US-05 (16 SP) agreed; Definition of Done and ADR 0001 accepted |
| Before 23 Nov | Sprint Review | Not recorded | Held (confirmed 23 November); `v0.1.0` shown |
| Before 23 Nov | Sprint Retrospective | Not recorded | Held (confirmed 23 November); review gate before merging adopted for Sprint 2 |
| 23 Nov 2026 | Sprint closure | — | Sprint 1 closed by the Scrum Master; nothing carried over |

The Review, the student usability check and the Retrospective took place before 23 November, as the Scrum
Master confirmed that day. Their dates, attendees and notes were not written down; the participants can
still add them using the template above.

## Log

### 2026-11-15 — Sprint Planning

- **Attendees:** Sebastiano Druda (Scrum Master, facilitator), Jacob Wieser, Tom Springer · **Absent:**
  Prince Kennedy, Mikias Eyob Woldetsadik
- **Decisions:**
  - The Sprint Goal stays as in Delivery 02.
  - Selection: US-01 – US-05, 16 SP, with the tasks in the [Sprint Backlog](sprint-backlog.md).
  - The [Definition of Done](../../agile/definition-of-done.md) checklist is agreed.
  - Technology stack accepted: [ADR 0001](../../architecture/adr/0001-technology-stack.md).
  - Sebastiano Druda is Scrum Master; the Product Owner is still to be agreed.
- **Board changes:** Sprint 1 iteration set to 11 – 25 November 2026; US-01 – US-05 and #27 in Sprint 1.

| Action | Owner | Due |
|---|---|---|
| Confirm the Planning outcome | Prince Kennedy, Mikias Eyob Woldetsadik | Next team meeting |
| Review the merged pull requests #28 – #34 | Jacob Wieser, Tom Springer | Before the Sprint Review |
| Agree the Product Owner | Whole team | Next team meeting |
