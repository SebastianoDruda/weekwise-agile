<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { tick } from 'svelte';
  import { enhance } from '$app/forms';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import EmptyState from '#lib/ui/components/EmptyState.svelte';
  import ErrorSummary from '#lib/ui/components/ErrorSummary.svelte';
  import Notice from '#lib/ui/components/Notice.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import RouteModal from '#lib/ui/components/RouteModal.svelte';
  import SelectField from '#lib/ui/components/SelectField.svelte';
  import TextField from '#lib/ui/components/TextField.svelte';
  import { availabilityToInput, formatAvailability } from '#lib/domain/availability.ts';
  import { formatEffort } from '#lib/domain/effort.ts';
  import { formatDayLong, formatWeekRange } from '#lib/domain/weeks.ts';
  import { dayLoad, describeDayLoad, weekLoad, type DayLoad } from '#lib/domain/workload.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import { openInModal } from '#lib/ui/modal.ts';
  import SessionPage from './sessions/[id]/+page.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  // Results of a rejected form, by the form that sent it.
  const weekErrors: Partial<Record<string, string>> = $derived(
    form && 'dayErrors' in form ? (form.dayErrors ?? {}) : {}
  );
  const weekValues: Record<string, string> | null = $derived(
    form && 'dayValues' in form ? (form.dayValues ?? null) : null
  );
  const dayError = $derived(form && 'dayError' in form ? (form.dayError ?? null) : null);
  const dayValue = $derived(form && 'dayValue' in form ? (form.dayValue ?? null) : null);
  const planErrors = $derived(
    form?.action === 'plan' && 'errors' in form ? (form.errors ?? {}) : {}
  );
  const planValues = $derived(form?.action === 'plan' && 'values' in form ? form.values : null);

  const weekSummaryErrors = $derived(
    data.dates
      .filter((date) => weekErrors[date])
      .map((date) => ({
        fieldId: `availability-${date}`,
        message: `${formatDayLong(date)}: ${weekErrors[date]}`
      }))
  );
  const planSummary = $derived(
    (
      [
        ['plan-task', planErrors.taskId],
        ['plan-hours', planErrors.hours]
      ] as const
    )
      .filter(([, message]) => message)
      .map(([fieldId, message]) => ({ fieldId, message: message! }))
  );

  const days = $derived(
    data.dates.map((date) => {
      const sessions = data.sessions.filter((session) => session.date === date);
      const planned = sessions.reduce((sum, session) => sum + session.minutes, 0);
      const available = data.availability[date] ?? null;
      return { date, sessions, planned, available, load: dayLoad(planned, available) };
    })
  );
  const week = $derived(weekLoad(days));
  const openDate = $derived(data.panel?.kind === 'day' ? data.panel.date : null);
  const openDay = $derived(openDate ? days.find((day) => day.date === openDate) : undefined);
  const hasError = $derived(weekSummaryErrors.length + planSummary.length > 0 || Boolean(dayError));

  const weekday = (date: string) => formatDayLong(date).split(',')[0];
  const dayAndMonth = (date: string) => formatDayLong(date).split(', ')[1];

  const weekTotals = $derived.by(() => {
    let text = `${formatEffort(week.planned)} planned this week`;
    if (week.daysWithAvailability > 0) {
      text += `, ${formatEffort(week.available)} available`;
      if (week.daysWithAvailability < 7) {
        const unit = week.daysWithAvailability === 1 ? 'day' : 'days';
        text += ` on the ${week.daysWithAvailability} ${unit} with time set`;
      }
    }
    return `${text}.`;
  });

  /** "2 h available", "No study time", "Not set". */
  function availableText(available: number | null): string {
    return available !== null && available > 0
      ? `${formatAvailability(available)} available`
      : formatAvailability(available);
  }

  /** A short status for the calendar; the popup gives the full sentence. */
  function shortStatus(load: DayLoad): string {
    switch (load.status) {
      case 'over':
        return `${formatEffort(load.overBy)} over`;
      case 'within':
        return load.left === 0 ? 'Fully planned' : 'Fits';
      case 'no-availability':
        return 'Not checked';
      default:
        return '';
    }
  }

  /** Width of the planned bar, relative to the available time (or full if none is set). */
  function fill(planned: number, available: number | null): number {
    if (planned === 0) return 0;
    if (available === null || available === 0) return 100;
    return Math.min(100, Math.round((planned / available) * 100));
  }

  /** Closes a popup: back to the plain week, with focus on the day that was open. */
  async function closePanel(date?: string) {
    await goto(resolve(`/planner?week=${data.week}`), { replace: true, reset: false });
    await tick();
    document
      .querySelector<HTMLElement>(date ? `[data-day="${date}"]` : '[data-week-hours]')
      ?.focus();
  }
</script>

<svelte:head>
  <title>{hasError ? 'Error: ' : ''}Planner · Weekwise</title>
</svelte:head>

<PageHeader title="Planner" description="Click a day to set your time and plan tasks on it.">
  {#snippet actions()}
    <a
      class="button-secondary"
      href={resolve(`/planner?week=${data.week}&panel=hours`)}
      data-week-hours
      data-sveltekit-reset="false"
      data-sveltekit-replacestate
    >
      Set hours for the week
    </a>
  {/snippet}
</PageHeader>

{#if !data.panel}<Notice message={data.notice} />{/if}

<div class="week-bar">
  <h2 class="week-title">
    Week of {formatWeekRange(data.week)}
    {#if data.isCurrentWeek}<span class="chip chip--brand">This week</span>{/if}
  </h2>
  <nav class="week-nav" aria-label="Weeks">
    <a class="button-secondary button-sm" href={resolve(`/planner?week=${data.previousWeek}`)}>
      <span aria-hidden="true">←</span> Previous week
    </a>
    {#if !data.isCurrentWeek}
      <a class="button-secondary button-sm" href={resolve('/planner')}>This week</a>
    {/if}
    <a class="button-secondary button-sm" href={resolve(`/planner?week=${data.nextWeek}`)}>
      Next week <span aria-hidden="true">→</span>
    </a>
  </nav>
</div>

<div
  class="week-summary"
  class:week-summary--over={week.overDays.length > 0}
  data-testid="week-summary"
>
  <p>{weekTotals}</p>
  {#if week.overDays.length > 0}
    <p>
      <span aria-hidden="true">⚠</span>
      <strong>
        {week.overDays.length === 1 ? '1 day is' : `${week.overDays.length} days are`} over your available
        time
      </strong>
      ({week.overDays.map(weekday).join(', ')}; {formatEffort(week.overBy)} in total).
    </p>
  {:else if week.planned > 0 && week.uncheckedDays.length === 0}
    <p><span aria-hidden="true">✓</span> Every day fits into your available time.</p>
  {/if}
  {#if week.uncheckedDays.length > 0}
    <p class="meta">
      Not checked: {week.uncheckedDays.map(weekday).join(', ')} — work is planned but no available time
      is set.
    </p>
  {/if}
</div>

{#if data.taskOptions.length === 0}
  <div class="no-tasks">
    <EmptyState title="No open tasks to plan" level={3}>
      <p>
        Planning works with tasks. Open an assignment in <a href={resolve('/work')}>My Work</a> and break
        it down into tasks first; you can already set your available time.
      </p>
    </EmptyState>
  </div>
{/if}

<div class="calendar-wrap">
  <ol class="calendar" aria-label="Days of the week">
    {#each days as day (day.date)}
      <li
        class="day"
        class:day--today={day.date === data.today}
        class:day--over={day.load.status === 'over'}
      >
        <a
          class="day__link"
          href={resolve(`/planner?week=${data.week}&day=${day.date}`)}
          data-day={day.date}
          data-sveltekit-reset="false"
          data-sveltekit-replacestate
        >
          <h3 class="day__title">
            <span class="day__weekday">{weekday(day.date)}</span>
            <span class="day__date">{dayAndMonth(day.date)}</span>
          </h3>
          {#if day.date === data.today}<span class="chip chip--brand day__today">Today</span>{/if}
          <span class="day__line">{availableText(day.available)}</span>
          {#if day.planned > 0}
            <span class="day__line day__line--strong">{formatEffort(day.planned)} planned</span>
            <span
              class="bar"
              class:bar--over={day.load.status === 'over'}
              class:bar--unknown={day.load.status === 'no-availability'}
              aria-hidden="true"
            >
              <span style:width={`${fill(day.planned, day.available)}%`}></span>
            </span>
            <span class="status status--{day.load.status}" data-testid="day-status">
              {#if day.load.status === 'over'}<span aria-hidden="true">⚠</span
                >{:else if day.load.status === 'within'}<span aria-hidden="true">✓</span>{/if}
              {shortStatus(day.load)}
            </span>
            <span class="day__tasks">
              {#each day.sessions.slice(0, 4) as session (session.id)}
                <span class="day__task" class:day__task--done={session.taskDone}
                  ><span class="day__task-title">{session.taskTitle}</span><span
                    class="day__task-time">{formatEffort(session.minutes)}</span
                  ></span
                >
              {/each}
              {#if day.sessions.length > 4}
                <span class="day__more">+{day.sessions.length - 4} more</span>
              {/if}
            </span>
          {:else}
            <span class="day__line day__empty">Nothing planned</span>
          {/if}
        </a>
      </li>
    {/each}
  </ol>
</div>

{#if openDay}
  {@const dayName = formatDayLong(openDay.date)}
  <RouteModal label={dayName} onclose={() => closePanel(openDay.date)}>
    <h2 class="dialog-title">
      {dayName}
      {#if openDay.date === data.today}<span class="chip chip--brand">Today</span>{/if}
    </h2>
    <Notice message={data.notice} />

    {#if openDay.load.status !== 'nothing-planned'}
      <p class="load load--{openDay.load.status}" data-testid="day-load">
        {#if openDay.load.status === 'over'}<span aria-hidden="true">⚠</span
          >{:else if openDay.load.status === 'within'}<span aria-hidden="true">✓</span>{/if}
        {describeDayLoad(openDay.load)}
      </p>
    {/if}

    <section class="dialog-section" aria-labelledby="day-hours-heading">
      <h3 id="day-hours-heading">Available time</h3>
      <form
        method="POST"
        action={`?/saveDay&week=${data.week}&day=${openDay.date}`}
        aria-labelledby="day-hours-heading"
        use:enhance={enhanceWithFocus}
        novalidate
        class="row-form"
      >
        <input type="hidden" name="returnDay" value={openDay.date} />
        <TextField
          id="day-hours"
          name="hours"
          label="Hours available"
          hint={`Saved: ${formatAvailability(openDay.available)}. Empty = not set, 0 = no time.`}
          inputmode="decimal"
          autocomplete="off"
          value={dayValue ?? availabilityToInput(openDay.available)}
          error={dayError}
        />
        <button type="submit" class="button-secondary">Save hours</button>
      </form>
    </section>

    <section class="dialog-section" aria-labelledby="day-planned-heading">
      <h3 id="day-planned-heading">
        Planned{#if openDay.sessions.length > 0}<span class="count"
            >({openDay.sessions.length})</span
          >{/if}
      </h3>
      {#if openDay.sessions.length === 0}
        <p class="meta">Nothing planned on this day yet.</p>
      {:else}
        <ul class="sessions" aria-label={`Planned on ${dayName}`}>
          {#each openDay.sessions as session (session.id)}
            <li class="session" class:session--done={session.taskDone}>
              <div class="session__main">
                <a
                  class="session__task"
                  href={resolve('/work/assignments/[id]', { id: String(session.assignmentId) })}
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
                    plan for “{session.taskTitle}” on {dayName}</span
                  >
                </a>
                <form method="POST" action={`?/removeSession&week=${data.week}`} use:enhance>
                  <input type="hidden" name="week" value={data.week} />
                  <input type="hidden" name="returnDay" value={openDay.date} />
                  <input type="hidden" name="sessionId" value={session.id} />
                  <button type="submit" class="button-ghost button-ghost--danger">
                    Remove<span class="visually-hidden"> “{session.taskTitle}” from {dayName}</span>
                  </button>
                </form>
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    </section>

    <section class="dialog-section" aria-labelledby="plan-form-heading">
      <h3 id="plan-form-heading">Plan a task</h3>
      {#if data.taskOptions.length === 0}
        <p class="meta">
          No open tasks yet. Break an assignment into tasks in <a href={resolve('/work')}>My Work</a
          >
          first.
        </p>
      {:else}
        <ErrorSummary errors={planSummary} />
        <form
          method="POST"
          action={`?/planSession&week=${data.week}&day=${openDay.date}`}
          aria-labelledby="plan-form-heading"
          use:enhance={enhanceWithFocus}
          novalidate
          class="plan-form"
        >
          <input type="hidden" name="week" value={data.week} />
          <input type="hidden" name="returnDay" value={openDay.date} />
          <input type="hidden" name="date" value={openDay.date} />
          <SelectField
            id="plan-task"
            name="taskId"
            label="Task"
            placeholder="Choose a task"
            options={data.taskOptions}
            value={planValues?.taskId ?? ''}
            error={planErrors.taskId ?? planErrors.date ?? null}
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
          <button type="submit" class="button-primary">Plan task</button>
        </form>
      {/if}
    </section>
  </RouteModal>
{/if}

{#if data.panel?.kind === 'hours'}
  <RouteModal label="Available study time" onclose={() => closePanel()}>
    <h2 class="dialog-title" id="availability-heading">Available study time</h2>
    <p class="section-hint">
      Week of {formatWeekRange(data.week)}. Hours you can study each day — empty = not set yet, 0 =
      no time that day.
    </p>
    <ErrorSummary errors={weekSummaryErrors} />
    <form
      method="POST"
      action={`?/saveAvailability&week=${data.week}&panel=hours`}
      aria-labelledby="availability-heading"
      use:enhance={enhanceWithFocus}
      novalidate
    >
      <input type="hidden" name="week" value={data.week} />
      <div class="hours-grid">
        {#each data.dates as date (date)}
          {@const error = weekErrors[date] ?? null}
          {@const id = `availability-${date}`}
          <div class="hours-row" class:hours-row--invalid={Boolean(error)}>
            <label class="hours-row__label" for={id}
              >{formatDayLong(date)}{date === data.today ? ' (today)' : ''}</label
            >
            <input
              class="field__control hours-row__input"
              {id}
              name={`hours-${date}`}
              inputmode="decimal"
              autocomplete="off"
              value={weekValues?.[date] ?? availabilityToInput(data.availability[date] ?? null)}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? `${id}-error ${id}-hint` : `${id}-hint`}
            />
            <span class="hours-row__hint" id={`${id}-hint`}
              >Saved: {formatAvailability(data.availability[date] ?? null)}</span
            >
            {#if error}
              <p class="hours-row__error" id={`${id}-error`}>
                <span aria-hidden="true">⚠</span>
                {error}
              </p>
            {/if}
          </div>
        {/each}
      </div>
      <button type="submit" class="button-primary">Save available time</button>
    </form>
  </RouteModal>
{/if}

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
  .chip--brand {
    background: var(--ww-brand-tint);
    color: var(--ww-brand-hover);
  }

  .week-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-3) var(--ww-space-4);
    margin-bottom: var(--ww-space-4);
  }

  .week-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0;
    font-size: 1.25rem;
  }

  .week-nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ww-space-2);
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

  .no-tasks {
    margin-bottom: var(--ww-space-4);
  }

  /* ---------- Calendar ---------- */
  .calendar-wrap {
    container-type: inline-size;
  }

  .calendar {
    display: grid;
    gap: var(--ww-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  /* Medium width: two days per row; Sunday takes the whole last row. */
  @container (min-width: 34rem) {
    .calendar {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .day:last-child {
      grid-column: 1 / -1;
    }
  }

  /*
   * Wide: Monday–Thursday on the first row, Friday–Sunday on the second, both rows full width.
   * The two rows share the free height of the screen, so each day has room for its tasks.
   */
  @container (min-width: 46rem) {
    .calendar {
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: var(--ww-space-3);
    }

    .day {
      grid-column: span 3;
    }

    .day:nth-child(n + 5),
    .day:last-child {
      grid-column: span 4;
    }

    .day__link {
      min-height: max(11rem, calc((100dvh - 24rem) / 2));
    }
  }

  .day__link {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    height: 100%;
    padding: var(--ww-space-3);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
    color: var(--ww-text);
    text-decoration: none;
    transition:
      border-color 120ms ease,
      box-shadow 120ms ease,
      transform 120ms ease;
  }

  .day__link:hover {
    border-color: var(--ww-border-strong);
    box-shadow: 0 6px 18px rgba(24, 27, 36, 0.08);
    transform: translateY(-1px);
  }

  .day--today .day__link {
    border-color: var(--ww-brand-border);
    box-shadow: inset 0 3px 0 var(--ww-brand);
  }

  .day--over .day__link {
    border-color: var(--ww-warning);
  }

  .day__title {
    display: grid;
    margin: 0;
    font-size: 1rem;
    line-height: 1.2;
  }

  .day__weekday {
    font-weight: 700;
  }

  .day__date {
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .day__today {
    align-self: flex-start;
    font-size: 0.75rem;
  }

  .day__line {
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
  }

  .day__line--strong {
    color: var(--ww-text);
    font-weight: 650;
  }

  .day__empty {
    margin-top: auto;
  }

  .bar {
    display: block;
    height: 5px;
    margin: 0.125rem 0;
    border-radius: 999px;
    background: var(--ww-surface-muted);
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--ww-success);
  }

  .bar--over > span {
    background: var(--ww-warning);
  }

  .bar--unknown > span {
    background: repeating-linear-gradient(
      45deg,
      var(--ww-border-strong) 0 6px,
      var(--ww-surface-muted) 6px 12px
    );
  }

  .status {
    font-size: 0.8125rem;
    font-weight: 650;
  }

  .status--over {
    color: var(--ww-warning);
  }

  .status--within {
    color: var(--ww-success);
  }

  .status--no-availability {
    color: var(--ww-text-muted);
  }

  .day__tasks {
    display: grid;
    gap: 0.25rem;
    margin-top: var(--ww-space-1);
  }

  .day__task {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 var(--ww-space-2);
    padding: 0.25rem 0.5rem;
    border-left: 3px solid var(--ww-brand);
    border-radius: var(--ww-radius-sm);
    background: var(--ww-brand-tint);
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.3;
  }

  .day__task-title {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }

  .day__task-time {
    color: var(--ww-text-muted);
    font-weight: 500;
  }

  .day__task--done {
    border-left-color: var(--ww-success);
    background: var(--ww-surface-muted);
    color: var(--ww-text-muted);
  }

  .day__task--done .day__task-title {
    text-decoration: line-through;
  }

  .day__more {
    color: var(--ww-text-muted);
    font-size: 0.75rem;
  }

  /* ---------- Popups ---------- */
  .dialog-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0 var(--ww-space-10) var(--ww-space-3) 0;
    font-size: 1.375rem;
  }

  .dialog-section {
    margin-top: var(--ww-space-5);
    padding-top: var(--ww-space-4);
    border-top: 1px solid var(--ww-border);
  }

  .dialog-section h3 {
    margin: 0 0 var(--ww-space-2);
    font-size: 1rem;
  }

  .load {
    margin: 0;
    padding: var(--ww-space-2) var(--ww-space-3);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface);
    font-weight: 650;
  }

  .load span {
    margin-right: 0.3rem;
  }

  .load--over {
    background: var(--ww-warning-tint);
    color: var(--ww-warning);
  }

  .load--within {
    background: var(--ww-success-tint);
    color: var(--ww-success);
  }

  .load--no-availability {
    color: var(--ww-text-muted);
    font-weight: 500;
  }

  .row-form,
  .plan-form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 0 var(--ww-space-3);
  }

  .plan-form {
    grid-template-columns: minmax(0, 1fr) 6rem auto;
  }

  .row-form :global(.field),
  .plan-form :global(.field) {
    margin-bottom: 0;
  }

  .row-form :global(.field__control),
  .plan-form :global(.field__control) {
    max-width: none;
  }

  @media (max-width: 36rem) {
    .row-form,
    .plan-form {
      grid-template-columns: 1fr;
    }

    .row-form button,
    .plan-form button {
      justify-self: start;
      margin-top: var(--ww-space-3);
    }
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
    background: var(--ww-surface);
    border: 1px solid var(--ww-border);
  }

  .session__main {
    min-width: 0;
    flex: 1 1 12rem;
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

  .hours-grid {
    display: grid;
    margin-bottom: var(--ww-space-4);
  }

  .hours-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 5rem minmax(7rem, auto);
    align-items: center;
    gap: var(--ww-space-1) var(--ww-space-3);
    padding: var(--ww-space-2) 0;
  }

  .hours-row + .hours-row {
    border-top: 1px solid var(--ww-border);
  }

  .hours-row__label {
    font-weight: 600;
  }

  .hours-row__input {
    min-height: var(--ww-control-height-sm);
    padding: var(--ww-space-1) var(--ww-space-2);
    text-align: right;
  }

  .hours-row--invalid .hours-row__input {
    border: 2px solid var(--ww-error);
  }

  .hours-row__hint {
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
  }

  .hours-row__error {
    grid-column: 1 / -1;
    margin: 0;
    color: var(--ww-error);
    font-size: 0.875rem;
    font-weight: 600;
  }

  @media (max-width: 30rem) {
    .hours-row {
      grid-template-columns: minmax(0, 1fr) 5rem;
    }

    .hours-row__hint {
      grid-column: 1 / -1;
    }
  }
</style>
