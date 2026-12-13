# 0003 — Weekly planning model

- Status: accepted (the US-09 pull request #61 was approved and merged on 2026-11-23)
- Date: 2026-11-23
- Deciders: Sebastiano Druda (Scrum Master), reviewed by Tom Springer

## Context

Sprint 2 adds weekly planning: students enter the time they have (US-08), place tasks on days (US-09)
and see when a day is too full (US-10). The model has to keep *unknown* and *zero* apart, survive
restarts, stay correct across time zones and be simple enough to explain on screen.

## Decision

- **Calendar dates, not timestamps.** Availability and planned sessions use date-only ISO strings
  (`YYYY-MM-DD`), like due dates, so nothing moves by a day when the time zone changes.
- **Availability per date.** Table `availability(date, minutes)`. No row means *not set*; a row with 0
  means *no study time*. No recurring weekly template yet: a week is entered as seven dates.
- **Planned sessions.** Table `planned_sessions(task_id, date, minutes)`; a task can be planned on
  several days. Sessions are deleted with their task (`ON DELETE CASCADE`) and kept when the task is
  done, so the plan stays a true record.
- **Limits.** Durations are whole minutes, more than 0 and at most 24 hours; the application keeps the
  planned total of any day at or below 24 hours.
- **Overload is calculated, never stored.** A pure function in `src/lib/domain` compares each day's
  planned minutes with the time available. Planning more than is available is allowed and shown as a
  warning; it is never blocked or changed automatically.
- **Archived courses.** Their deadlines, suggestions and tasks to plan are hidden, but planned sessions
  that already exist stay visible in the Planner as a true record of the plan.
- **Done assignments** (added in `v1.0.1`, migration 12). The same rule applies: their tasks leave the list
  of tasks to plan, and their planned sessions stay visible.

## Consequences

- The totals always match the data, because there is no stored total that could go out of date.
- Students who have the same hours every week enter them week by week; a template can be added later
  without changing how the data is stored.
- Planned sessions have no clock time: Weekwise plans *how much* per day, not *when*.
