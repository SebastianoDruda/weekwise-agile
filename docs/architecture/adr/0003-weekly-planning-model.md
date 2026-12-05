# 0003 — Weekly planning model

- Status: accepted (the US-09 pull request #61 was approved and merged on 2026-11-23)
- Date: 2026-11-23
- Deciders: Sebastiano Druda (Scrum Master), reviewed by Tom Springer

## Context

Sprint 2 adds weekly planning: students record the time they have (US-08), place tasks on days
(US-09) and see when a day is too full (US-10). The model must keep *unknown* and *zero* apart, survive
restarts, stay correct across time zones and be simple enough to explain on screen.

## Decision

- **Calendar dates, not timestamps.** Availability and planned sessions use date-only ISO strings
  (`YYYY-MM-DD`), like due dates, so nothing moves by a day when the time zone changes.
- **Availability per date.** Table `availability(date, minutes)`. No row means *not set*; a row with 0
  means *no study time*. No recurring weekly template yet: a week is entered as seven dates.
- **Planned sessions.** Table `planned_sessions(task_id, date, minutes)`; a task can be planned on
  several days. Sessions disappear with their task (`ON DELETE CASCADE`) and stay when the task is
  done, so the plan remains an honest record.
- **Limits.** Durations are whole minutes, more than 0 and at most 24 hours; the application keeps the
  planned total of any day at or below 24 hours.
- **Overload is computed, never stored.** A pure function in `src/lib/domain` compares each day's
  planned minutes with its availability. Planning more than is available is allowed and shown as a
  warning; it is never blocked or changed automatically.
- **Archived courses.** Deadlines, suggestions and plannable tasks exclude archived courses, while
  existing planned sessions remain visible in the Planner as an honest record of the plan.

## Consequences

- Recalculation is always consistent with the data; there is no cached total to get out of date.
- Students who want the same availability every week enter it per week; a template can be added later
  without changing the stored format.
- Planned sessions are not linked to clock times; Weekwise plans *how much* per day, not *when*.
