<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { page } from '$app/state';
  import RouteModal from '#lib/ui/components/RouteModal.svelte';
  import { openInModal } from '#lib/ui/modal.ts';
  import SessionPage from './sessions/[id]/+page.svelte';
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

  /** The text after the planned hours, e.g. " planned · 2 h available" or "Not set". */
  function dayTotals(planned: number, available: number | null): string {
    const time =
      available !== null && available > 0
        ? `${formatAvailability(available)} available`
        : formatAvailability(available);
    return planned > 0 ? ` planned · ${time}` : time;
  }

  /** Width of the planned bar, relative to the available time (or to the plan if none is set). */
  function fill(planned: number, available: number | null): number {
    if (planned === 0) return 0;
    if (available === null || available === 0) return 100;
    return Math.min(100, Math.round((planned / available) * 100));
  }
</script>

<svelte:head>
  <title>{summaryErrors.length + planSummary.length > 0 ? 'Error: ' : ''}Planner · Weekwise</title>
</svelte:head>

<PageHeader
  title="Planner"
  description="Set the time you have, plan tasks on days, and see when a day is too full."
/>

<Notice message={data.notice} />

<div class="week-bar">
  <nav class="week-nav" aria-label="Weeks">
    <a class="button-secondary button-sm" href={resolve(`/planner?week=${data.previousWeek}`)}>
      <span aria-hidden="true">←</span> Previous week
    </a>
    <a class="button-secondary button-sm" href={resolve(`/planner?week=${data.nextWeek}`)}>
      Next week <span aria-hidden="true">→</span>
    </a>
    {#if !data.isCurrentWeek}
      <a class="button-ghost" href={resolve('/planner')}>This week</a>
    {/if}
  </nav>
  <h2 class="week-title">
    Week of {formatWeekRange(data.week)}
    {#if data.isCurrentWeek}<span class="chip chip--brand">This week</span>{/if}
  </h2>
</div>

<div class="layout">
  <div class="main-column">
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
          ({week.overDays.map(dayName).join(', ')}; {formatEffort(week.overBy)} in total).
        </p>
      {:else if week.planned > 0 && week.uncheckedDays.length === 0}
        <p><span aria-hidden="true">✓</span> Every day fits into your available time.</p>
      {/if}
      {#if week.uncheckedDays.length > 0}
        <p class="meta">
          Not checked: {week.uncheckedDays.map(dayName).join(', ')} — work is planned but no available
          time is set.
        </p>
      {/if}
    </div>

    <section aria-labelledby="plan-heading">
      <h3 id="plan-heading" class="visually-hidden">Plan for the week</h3>
      <ol class="days" aria-labelledby="plan-heading">
        {#each days as day (day.date)}
          {@const load = dayLoad(day.planned, day.available)}
          <li
            class="day"
            class:day--today={day.date === data.today}
            class:day--over={load.status === 'over'}
          >
            <div class="day__head">
              <h4 class="day__title">
                {formatDayLong(day.date)}
                {#if day.date === data.today}<span class="chip chip--brand">Today</span>{/if}
              </h4>
              <p class="day__totals">
                {#if day.planned > 0}<strong>{formatEffort(day.planned)}</strong>{/if}{dayTotals(
                  day.planned,
                  day.available
                )}
              </p>
            </div>
            {#if day.planned > 0}
              <div
                class="bar"
                class:bar--over={load.status === 'over'}
                class:bar--unknown={load.status === 'no-availability'}
                aria-hidden="true"
              >
                <span style:width={`${fill(day.planned, day.available)}%`}></span>
              </div>
            {/if}
            {#if load.status !== 'nothing-planned'}
              <p class="load load--{load.status}" data-testid="day-load">
                {#if load.status === 'over'}<span aria-hidden="true">⚠</span
                  >{:else if load.status === 'within'}<span aria-hidden="true">✓</span
                  >{/if}{describeDayLoad(load)}
              </p>
            {/if}
            {#if day.sessions.length > 0}
              <ul class="sessions" aria-label={`Planned on ${formatDayLong(day.date)}`}>
                {#each day.sessions as session (session.id)}
                  <li class="session" class:session--done={session.taskDone}>
                    <div class="session__main">
                      <a
                        class="session__task"
                        href={resolve('/work/assignments/[id]', {
                          id: String(session.assignmentId)
                        })}
                      >
                        {session.taskTitle}
                      </a>
                      {#if session.taskDone}<span class="chip chip--success">Done</span>{/if}
                      <p class="meta">
                        {session.assignmentTitle} · {session.courseName} ·
                        <strong>{formatEffort(session.minutes)}</strong>
                      </p>
                    </div>
                    <div class="session__actions">
                      <a
                        class="button-ghost"
                        href={resolve('/planner/sessions/[id]', { id: String(session.id) })}
                        onclick={(event) => openInModal(event, 'session')}
                      >
                        Change<span class="visually-hidden">
                          plan for “{session.taskTitle}” on {formatDayLong(day.date)}</span
                        >
                      </a>
                      <form method="POST" action={`?/removeSession&week=${data.week}`} use:enhance>
                        <input type="hidden" name="week" value={data.week} />
                        <input type="hidden" name="sessionId" value={session.id} />
                        <button type="submit" class="button-ghost button-ghost--danger">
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
  </div>

  <div class="side-column">
    <section class="panel" aria-labelledby="plan-form-heading">
      <h3 id="plan-form-heading">Plan a task</h3>
      {#if data.taskOptions.length === 0}
        <EmptyState title="No open tasks to plan" level={4}>
          <p>
            Planning works with tasks. Open an assignment in <a href={resolve('/work')}>My Work</a> and
            break it down into tasks first.
          </p>
        </EmptyState>
      {:else}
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
          <div class="plan-pair">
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
              placeholder="1.5"
              inputmode="decimal"
              autocomplete="off"
              value={planValues?.hours ?? ''}
              error={planErrors.hours ?? null}
            />
          </div>
          <button type="submit" class="button-primary">Plan task</button>
        </form>
      {/if}
    </section>

    <section class="panel availability" aria-labelledby="availability-heading">
      <h3 id="availability-heading">Available study time</h3>
      <p class="section-hint">Hours per day. Empty = not set yet, 0 = no time that day.</p>

      <ErrorSummary errors={summaryErrors} />

      <form
        method="POST"
        action={`?/saveAvailability&week=${data.week}`}
        aria-labelledby="availability-heading"
        use:enhance={enhanceWithFocus}
        novalidate
      >
        <input type="hidden" name="week" value={data.week} />
        <div class="avail-rows">
          {#each data.dates as date (date)}
            {@const error = availabilityErrors[date] ?? null}
            {@const id = `availability-${date}`}
            <div class="avail-row" class:avail-row--invalid={Boolean(error)}>
              <div class="avail-row__text">
                <label class="avail-row__label" for={id}>
                  {formatDayLong(date)}{date === data.today ? ' (today)' : ''}
                </label>
                <span class="avail-row__hint" id={`${id}-hint`}
                  >Saved: {formatAvailability(data.availability[date] ?? null)}</span
                >
              </div>
              <input
                class="field__control avail-row__input"
                {id}
                name={`hours-${date}`}
                inputmode="decimal"
                autocomplete="off"
                value={availabilityValues?.[date] ??
                  availabilityToInput(data.availability[date] ?? null)}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? `${id}-error ${id}-hint` : `${id}-hint`}
              />
              {#if error}
                <p class="avail-row__error" id={`${id}-error`}>
                  <span aria-hidden="true">⚠</span>
                  {error}
                </p>
              {/if}
            </div>
          {/each}
        </div>
        <button type="submit" class="button-secondary">Save available time</button>
      </form>
    </section>
  </div>
</div>

{#if page.state.modal?.key === 'session'}
  <RouteModal label="Change plan" onclose={() => history.back()}>
    <SessionPage
      data={page.state.modal.data as ComponentProps<typeof SessionPage>['data']}
      form={page.form as ComponentProps<typeof SessionPage>['form']}
      params={{} as ComponentProps<typeof SessionPage>['params']}
    />
  </RouteModal>
{/if}

<style>
  .week-bar {
    display: flex;
    flex-wrap: wrap-reverse;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-3) var(--ww-space-4);
    margin-bottom: var(--ww-space-5);
  }

  .week-nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ww-space-2);
  }

  .week-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0;
    font-size: 1.25rem;
  }

  .chip--brand {
    background: var(--ww-brand-tint);
    color: var(--ww-brand-hover);
  }

  /* Everything in one column, in the order of use: plan, check the week, set time. */
  .layout {
    display: grid;
    gap: var(--ww-space-4);
  }

  .side-column {
    display: contents;
  }

  .main-column {
    order: 2;
  }

  .side-column > :first-child {
    order: 1;
  }

  .side-column > :last-child {
    order: 3;
  }

  .week-summary {
    margin: 0 0 var(--ww-space-4);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .week-summary p {
    margin: 0;
  }

  .week-summary p + p {
    margin-top: var(--ww-space-1);
  }

  .week-summary--over {
    border-color: var(--ww-warning);
    border-left-width: 4px;
    background: var(--ww-warning-tint);
  }

  .days {
    display: grid;
    gap: var(--ww-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .day {
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .day--today {
    box-shadow: inset 3px 0 0 var(--ww-brand);
  }

  .day--over {
    border-color: var(--ww-warning);
  }

  .day__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 var(--ww-space-3);
  }

  .day__title {
    display: flex;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0;
    font-size: 1rem;
    font-weight: 650;
  }

  .day__totals {
    margin: 0;
    color: var(--ww-text-muted);
    font-size: 0.875rem;
  }

  .day__totals strong {
    color: var(--ww-text);
  }

  .bar {
    height: 6px;
    margin: var(--ww-space-2) 0;
    border-radius: 999px;
    background: var(--ww-surface-muted);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--ww-success);
  }

  .bar--over span {
    background: var(--ww-warning);
  }

  .bar--unknown span {
    background: repeating-linear-gradient(
      45deg,
      var(--ww-border-strong) 0 6px,
      var(--ww-surface-muted) 6px 12px
    );
  }

  .load {
    margin: 0 0 var(--ww-space-2);
    font-size: 0.875rem;
    font-weight: 600;
  }

  .load span {
    margin-right: 0.3rem;
  }

  .load--over {
    color: var(--ww-warning);
  }

  .load--within {
    color: var(--ww-success);
  }

  .load--no-availability {
    color: var(--ww-text-muted);
    font-weight: 500;
  }

  .sessions {
    display: grid;
    gap: var(--ww-space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .session {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0 var(--ww-space-2);
    padding: var(--ww-space-2) var(--ww-space-3);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface-muted);
  }

  .session__main {
    min-width: 0;
    flex: 1 1 14rem;
  }

  .session__task {
    margin-right: var(--ww-space-2);
    color: var(--ww-text);
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .session__task:hover {
    color: var(--ww-brand-hover);
    text-decoration: underline;
  }

  .session--done .session__task {
    text-decoration: line-through;
  }

  .session__actions {
    display: flex;
  }

  .plan-fields :global(.field) {
    margin-bottom: var(--ww-space-3);
  }

  .plan-fields {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1.4fr) auto;
    gap: 0 var(--ww-space-3);
    align-items: end;
  }

  .plan-pair {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) 6rem;
    gap: var(--ww-space-3);
    align-items: end;
  }

  .plan-fields button {
    margin-bottom: var(--ww-space-3);
  }

  @media (max-width: 48rem) {
    .plan-fields {
      grid-template-columns: 1fr;
    }

    .plan-fields button {
      justify-self: start;
    }
  }

  .avail-rows {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
    gap: var(--ww-space-3);
    margin-bottom: var(--ww-space-4);
  }

  .avail-row {
    display: flex;
    flex-direction: column;
    gap: var(--ww-space-1);
    padding: var(--ww-space-3);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface-muted);
  }

  .avail-row__text {
    display: grid;
    min-width: 0;
  }

  .avail-row__label {
    font-size: 0.9375rem;
    font-weight: 600;
  }

  .avail-row__input {
    order: 2;
    margin-top: auto;
    min-height: var(--ww-control-height-sm);
    padding: var(--ww-space-1) var(--ww-space-2);
  }

  .avail-row__error {
    order: 3;
  }

  .avail-row--invalid .avail-row__input {
    border: 2px solid var(--ww-error);
  }

  .avail-row__hint {
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
  }

  .avail-row__error {
    grid-column: 1 / -1;
    margin: 0;
    color: var(--ww-error);
    font-size: 0.875rem;
    font-weight: 600;
  }
</style>
