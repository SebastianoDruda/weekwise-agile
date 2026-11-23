<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/ui/components/EmptyState.svelte';
  import ErrorSummary from '#lib/ui/components/ErrorSummary.svelte';
  import Notice from '#lib/ui/components/Notice.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import SelectField from '#lib/ui/components/SelectField.svelte';
  import TextField from '#lib/ui/components/TextField.svelte';
  import { formatEffort } from '#lib/domain/effort.ts';
  import { availabilityToInput, formatAvailability } from '#lib/domain/availability.ts';
  import { formatDayLong, formatWeekRange } from '#lib/domain/weeks.ts';
  import { dayLoad, describeDayLoad, weekLoad } from '#lib/domain/workload.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const availabilityErrors: Partial<Record<string, string>> = $derived(
    form && 'dayErrors' in form ? (form.dayErrors ?? {}) : {}
  );
  const availabilityValues: Record<string, string> | null = $derived(
    form && 'dayValues' in form ? (form.dayValues ?? null) : null
  );
  const summaryErrors = $derived(
    data.dates
      .filter((date) => availabilityErrors[date])
      .map((date) => ({
        fieldId: `availability-${date}`,
        message: `${formatDayLong(date)}: ${availabilityErrors[date]}`
      }))
  );

  const planFailed = $derived(form?.action === 'plan' && 'errors' in form);
  const planErrors = $derived(planFailed && form && 'errors' in form ? (form.errors ?? {}) : {});
  const planValues = $derived(planFailed && form && 'values' in form ? form.values : null);
  const planSummary = $derived(
    (
      [
        ['plan-task', planErrors.taskId],
        ['plan-date', planErrors.date],
        ['plan-hours', planErrors.hours]
      ] as const
    )
      .filter(([, message]) => message)
      .map(([fieldId, message]) => ({ fieldId, message: message! }))
  );

  const days = $derived(
    data.dates.map((date) => {
      const sessions = data.sessions.filter((session) => session.date === date);
      return {
        date,
        sessions,
        planned: sessions.reduce((sum, session) => sum + session.minutes, 0),
        available: data.availability[date] ?? null
      };
    })
  );
  const week = $derived(weekLoad(days));
  const dayName = (date: string) => formatDayLong(date).split(',')[0];
  const weekTotals = $derived.by(() => {
    let text = `${formatEffort(week.planned)} planned this week`;
    if (week.daysWithAvailability > 0) {
      text += `, ${formatEffort(week.available)} available`;
      if (week.daysWithAvailability < 7) {
        const days = week.daysWithAvailability === 1 ? 'day' : 'days';
        text += ` on the ${week.daysWithAvailability} ${days} with time set`;
      }
    }
    return `${text}.`;
  });
  const dayOptions = $derived(
    data.dates.map((date) => ({
      value: date,
      label: `${formatDayLong(date)}${date === data.today ? ' (today)' : ''}`
    }))
  );
</script>

<svelte:head>
  <title>{summaryErrors.length + planSummary.length > 0 ? 'Error: ' : ''}Planner · Weekwise</title>
</svelte:head>

<PageHeader title="Planner" description="Plan your study time for the week." />

<Notice message={data.notice} />

<nav class="week-nav" aria-label="Weeks">
  <a class="button-secondary" href={resolve(`/planner?week=${data.previousWeek}`)}>
    <span aria-hidden="true">←</span> Previous week
  </a>
  {#if !data.isCurrentWeek}
    <a class="button-secondary" href={resolve('/planner')}>This week</a>
  {/if}
  <a class="button-secondary" href={resolve(`/planner?week=${data.nextWeek}`)}>
    Next week <span aria-hidden="true">→</span>
  </a>
</nav>

<h2 class="week-title">
  Week of {formatWeekRange(data.week)}
  {#if data.isCurrentWeek}<span class="current-week">This week</span>{/if}
</h2>

<div
  class="week-summary"
  class:week-summary--over={week.overDays.length > 0}
  data-testid="week-summary"
>
  <p>{weekTotals}</p>
  {#if week.overDays.length > 0}
    <p class="warning-text">
      <span aria-hidden="true">⚠</span>
      <strong>
        {week.overDays.length === 1 ? '1 day is' : `${week.overDays.length} days are`} over your available
        time
      </strong>
      ({week.overDays.map(dayName).join(', ')}; {formatEffort(week.overBy)} in total). Move or shorten
      some work, or add available time.
    </p>
  {:else if week.planned > 0 && week.uncheckedDays.length === 0}
    <p><span aria-hidden="true">✓</span> Every day fits into your available time.</p>
  {/if}
  {#if week.uncheckedDays.length > 0}
    <p class="muted">
      Not checked: {week.uncheckedDays.map(dayName).join(', ')} — work is planned but no available time
      is set.
    </p>
  {/if}
</div>

<section class="plan" aria-labelledby="plan-heading">
  <h3 id="plan-heading" class="visually-hidden">Plan for the week</h3>
  <ol class="days" aria-labelledby="plan-heading">
    {#each days as day (day.date)}
      {@const load = dayLoad(day.planned, day.available)}
      <li
        class="day card"
        class:day--today={day.date === data.today}
        class:day--over={load.status === 'over'}
      >
        <h4 class="day__title">
          {formatDayLong(day.date)}
          {#if day.date === data.today}<span class="today">Today</span>{/if}
        </h4>
        <p class="day__totals">
          Planned: <strong>{formatEffort(day.planned)}</strong> · Available:
          <strong>{formatAvailability(day.available)}</strong>
        </p>
        {#if load.status !== 'nothing-planned'}
          <p class="load load--{load.status}" data-testid="day-load">
            {#if load.status === 'over'}<span aria-hidden="true"
                >⚠
              </span>{:else if load.status === 'within'}<span aria-hidden="true"
                >✓
              </span>{/if}{describeDayLoad(load)}
          </p>
        {/if}
        {#if day.sessions.length === 0}
          <p class="day__empty">Nothing planned.</p>
        {:else}
          <ul class="sessions" aria-label={`Planned on ${formatDayLong(day.date)}`}>
            {#each day.sessions as session (session.id)}
              <li class="session" class:session--done={session.taskDone}>
                <p class="session__task">
                  <a href={resolve('/work/assignments/[id]', { id: String(session.assignmentId) })}>
                    {session.taskTitle}
                  </a>
                  {#if session.taskDone}<span class="done-label">Done</span>{/if}
                </p>
                <p class="session__meta">
                  {session.assignmentTitle} · {session.courseName} ·
                  <strong>{formatEffort(session.minutes)}</strong>
                </p>
                <div class="session__actions">
                  <a
                    class="text-action"
                    href={resolve('/planner/sessions/[id]', { id: String(session.id) })}
                  >
                    Change<span class="visually-hidden">
                      plan for “{session.taskTitle}” on {formatDayLong(day.date)}</span
                    >
                  </a>
                  <form method="POST" action={`?/removeSession&week=${data.week}`} use:enhance>
                    <input type="hidden" name="week" value={data.week} />
                    <input type="hidden" name="sessionId" value={session.id} />
                    <button type="submit" class="text-action">
                      Remove<span class="visually-hidden">
                        “{session.taskTitle}” from {formatDayLong(day.date)}</span
                      >
                    </button>
                  </form>
                </div>
              </li>
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ol>
</section>

<section class="plan-form" aria-labelledby="plan-form-heading">
  <h3 id="plan-form-heading">Plan a task</h3>
  {#if data.taskOptions.length === 0}
    <EmptyState title="No open tasks to plan" level={4}>
      <p>
        Planning works with tasks. Open an assignment in <a href={resolve('/work')}>My Work</a> and break
        it down into tasks first.
      </p>
    </EmptyState>
  {:else}
    <p class="section-hint">
      Choose an open task, a day of this week and how long you plan to work on it.
    </p>
    <ErrorSummary errors={planSummary} />
    <form
      method="POST"
      action={`?/planSession&week=${data.week}`}
      aria-labelledby="plan-form-heading"
      use:enhance={enhanceWithFocus}
      novalidate
      class="plan-fields"
    >
      <input type="hidden" name="week" value={data.week} />
      <SelectField
        id="plan-task"
        name="taskId"
        label="Task"
        placeholder="Choose a task"
        options={data.taskOptions}
        value={planValues?.taskId ?? ''}
        error={planErrors.taskId ?? null}
      />
      <SelectField
        id="plan-date"
        name="date"
        label="Day"
        placeholder="Choose a day"
        options={dayOptions}
        value={planValues?.date ?? ''}
        error={planErrors.date ?? null}
      />
      <TextField
        id="plan-hours"
        name="hours"
        label="Hours"
        hint="For example 1.5"
        inputmode="decimal"
        autocomplete="off"
        value={planValues?.hours ?? ''}
        error={planErrors.hours ?? null}
      />
      <button type="submit" class="button-primary">Plan task</button>
    </form>
  {/if}
</section>

<section class="availability" aria-labelledby="availability-heading">
  <h3 id="availability-heading">Available study time</h3>
  <p class="section-hint">
    Hours you can study on each day. Leave a day empty if you do not know yet; enter 0 if you have
    no time that day.
  </p>

  <ErrorSummary errors={summaryErrors} />

  <form
    method="POST"
    action={`?/saveAvailability&week=${data.week}`}
    aria-labelledby="availability-heading"
    use:enhance={enhanceWithFocus}
    novalidate
  >
    <input type="hidden" name="week" value={data.week} />
    <div class="day-fields">
      {#each data.dates as date (date)}
        <TextField
          id={`availability-${date}`}
          name={`hours-${date}`}
          label={`${formatDayLong(date)}${date === data.today ? ' (today)' : ''}`}
          hint={`Saved: ${formatAvailability(data.availability[date] ?? null)}`}
          inputmode="decimal"
          autocomplete="off"
          value={availabilityValues?.[date] ?? availabilityToInput(data.availability[date] ?? null)}
          error={availabilityErrors[date] ?? null}
        />
      {/each}
    </div>
    <button type="submit" class="button-secondary">Save available time</button>
  </form>
</section>

<style>
  .week-nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ww-space-2);
    margin-bottom: var(--ww-space-4);
  }

  .week-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2) var(--ww-space-3);
    margin: 0 0 var(--ww-space-6);
  }

  .current-week {
    padding: 0.125rem 0.625rem;
    border-radius: 999px;
    background: var(--ww-brand-tint);
    color: var(--ww-brand-hover);
    font-size: 0.8125rem;
    font-weight: 650;
  }

  .plan-form h3,
  .availability h3 {
    margin: 0 0 var(--ww-space-1);
  }

  .plan-form,
  .availability {
    margin-top: var(--ww-space-10);
  }

  .days {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: var(--ww-space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .day {
    padding: var(--ww-space-4);
  }

  .week-summary {
    margin: 0 0 var(--ww-space-5);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .week-summary p {
    margin: 0;
  }

  .week-summary p + p {
    margin-top: var(--ww-space-2);
  }

  .week-summary--over {
    border-color: var(--ww-warning);
    border-left-width: 4px;
    background: var(--ww-warning-tint);
  }

  .muted {
    color: var(--ww-text-muted);
  }

  .load {
    margin: 0 0 var(--ww-space-3);
    padding: var(--ww-space-1) var(--ww-space-2);
    border-radius: var(--ww-radius-md);
    font-size: 0.875rem;
    font-weight: 600;
  }

  .load span {
    margin-right: 0.25rem;
  }

  .load--over {
    background: var(--ww-warning-tint);
    border-left: 3px solid var(--ww-warning);
  }

  .load--within {
    background: var(--ww-success-tint);
  }

  .load--no-availability {
    background: var(--ww-surface-muted);
    font-weight: 500;
  }

  .day--over {
    border-color: var(--ww-warning);
  }

  .day--today {
    border-color: var(--ww-brand);
    box-shadow: inset 3px 0 0 var(--ww-brand);
  }

  .day__title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0 0 var(--ww-space-1);
    font-size: 1rem;
  }

  .today {
    padding: 0 0.5rem;
    border-radius: 999px;
    background: var(--ww-brand-tint);
    color: var(--ww-brand-hover);
    font-size: 0.75rem;
    font-weight: 650;
  }

  .day__totals,
  .day__empty {
    margin: 0 0 var(--ww-space-3);
    color: var(--ww-text-muted);
    font-size: 0.875rem;
  }

  .day__totals strong {
    color: var(--ww-text);
  }

  .day__empty {
    margin: 0;
  }

  .sessions {
    display: grid;
    gap: var(--ww-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .session {
    padding: var(--ww-space-2) var(--ww-space-3);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface-muted);
  }

  .session p {
    margin: 0;
  }

  .session__task {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .session--done .session__task a {
    text-decoration: line-through;
  }

  .session__meta {
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
  }

  .session__meta strong {
    color: var(--ww-text);
  }

  .session__actions {
    display: flex;
    gap: var(--ww-space-3);
  }

  .text-action {
    display: inline-block;
    min-height: 24px;
    padding: 2px 0;
    border: 0;
    background: none;
    color: var(--ww-brand-hover);
    font: inherit;
    font-size: 0.875rem;
    font-weight: 600;
    text-decoration: underline;
    cursor: pointer;
  }

  .done-label {
    padding: 0 0.5rem;
    border-radius: 999px;
    background: var(--ww-success-tint);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .plan-fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: var(--ww-space-4);
    align-items: end;
  }

  .plan-fields button {
    justify-self: start;
  }

  .day-fields {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
    gap: var(--ww-space-4);
    margin-bottom: var(--ww-space-5);
  }
</style>
