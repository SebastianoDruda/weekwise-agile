<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { tick } from 'svelte';
  import { enhance } from '$app/forms';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import ErrorSummary from '#lib/ui/components/forms/ErrorSummary.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import RouteModal from '#lib/ui/components/layout/RouteModal.svelte';
  import SelectField from '#lib/ui/components/forms/SelectField.svelte';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import { availabilityToInput, formatAvailability } from '#lib/domain/planner/availability.ts';
  import { formatEffort } from '#lib/domain/shared/effort.ts';
  import { formatDayLong, formatWeekRange } from '#lib/domain/shared/weeks.ts';
  import {
    dayLoad,
    describeDayLoad,
    describeWeekLoad,
    previewWeek,
    weekLoad,
    type DayLoad
  } from '#lib/domain/planner/workload.ts';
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
  // US-18: the effect of the typed hours, computed from the saved plan; nothing is saved.
  const preview = $derived(
    form?.action === 'preview' && 'proposed' in form && form.week === data.week
      ? previewWeek(days, form.proposed ?? {})
      : null
  );
  let previewSection: HTMLElement | undefined = $state();
  $effect(() => {
    if (preview) previewSection?.focus();
  });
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

  /**
   * One hour scale for the whole week, so the days can be compared: the longest day (planned or
   * available), at least 4 hours, rounded up to the tick step.
   */
  const scale = $derived.by(() => {
    const longest = Math.max(240, ...days.map((day) => Math.max(day.planned, day.available ?? 0)));
    const step = longest <= 8 * 60 ? 60 : longest <= 16 * 60 ? 120 : 240;
    return { minutes: Math.ceil(longest / step) * step, step };
  });
  const ticks = $derived(
    Array.from({ length: scale.minutes / scale.step + 1 }, (_, index) => (index * scale.step) / 60)
  );

  /** Position or width on the week's hour scale, in percent. */
  function percent(minutes: number): number {
    return Math.min(100, (minutes / scale.minutes) * 100);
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
    <form method="POST" action="?/copyLastWeek">
      <input type="hidden" name="week" value={data.week} />
      <button type="submit" class="button-secondary">Copy last week's hours</button>
    </form>
    <a
      class="button-ghost"
      href={resolve(`/planner/calendar?week=${data.week}`)}
      download
      data-sveltekit-reload
    >
      Add week to calendar (.ics)
    </a>
  {/snippet}
</PageHeader>

{#snippet undoRemoval()}
  {#if data.undoSession}
    <form method="POST" action="?/planSession">
      <input type="hidden" name="taskId" value={data.undoSession.taskId} />
      <input type="hidden" name="date" value={data.undoSession.date} />
      <input type="hidden" name="hours" value={data.undoSession.hours} />
      <input type="hidden" name="week" value={data.week} />
      {#if data.panel?.kind === 'day'}<input
          type="hidden"
          name="returnDay"
          value={data.panel.date}
        />{/if}
      <button type="submit" class="button-secondary button-sm">
        Undo<span class="visually-hidden"> removing {data.undoSession.title}</span>
      </button>
    </form>
  {/if}
{/snippet}

{#if !data.panel}<Notice message={data.notice}>{@render undoRemoval()}</Notice>{/if}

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

<section class="timeline" aria-labelledby="timeline-heading">
  <h3 id="timeline-heading" class="visually-hidden">Days of the week</h3>
  <div class="timeline__scale" aria-hidden="true">
    <span></span>
    <span class="ticks">
      {#each ticks as tick (tick)}
        <span class="tick" style:left={`${percent(tick * 60)}%`}>{tick} h</span>
      {/each}
    </span>
    <span></span>
  </div>
  <ol class="days" aria-label="Days of the week">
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
          <span class="day__name">
            <span class="day__weekday">{weekday(day.date)}</span>
            <span class="day__date">
              {dayAndMonth(day.date)}{#if day.date === data.today}<span
                  class="chip chip--brand day__today"
                >
                  Today
                </span>{/if}
            </span>
          </span>

          <span
            class="track"
            class:track--unset={day.available === null}
            style:--ticks={scale.minutes / scale.step}
          >
            {#if day.available !== null && day.available > 0}
              <span class="track__available" style:width={`${percent(day.available)}%`}></span>
            {/if}
            {#each day.sessions as session (session.id)}
              <span
                class="block"
                class:block--done={session.taskDone}
                style:width={`${percent(session.minutes)}%`}
              >
                <span class="block__label">{session.taskTitle}</span>
              </span>
            {/each}
            {#if day.load.status === 'over'}
              <span
                class="track__over"
                style:left={`${percent(day.available ?? 0)}%`}
                style:width={`${percent(day.load.overBy)}%`}
              ></span>
            {/if}
            {#if day.available !== null && day.available > 0}
              <span class="track__limit" style:left={`${percent(day.available)}%`}></span>
            {/if}
            {#if day.planned === 0}
              <span class="track__empty">Nothing planned</span>
            {/if}
          </span>

          <span class="day__numbers">
            {#if day.planned > 0}
              <span class="day__planned">{formatEffort(day.planned)} planned</span>
            {/if}
            <span class="day__available">{availableText(day.available)}</span>
            {#if day.planned > 0}
              <span class="status status--{day.load.status}" data-testid="day-status">
                {#if day.load.status === 'over'}<span aria-hidden="true">
                    ⚠
                  </span>{:else if day.load.status === 'within'}<span aria-hidden="true">
                    ✓
                  </span>{/if}
                {shortStatus(day.load)}
              </span>
            {/if}
          </span>
        </a>
      </li>
    {/each}
  </ol>
</section>

{#if openDay}
  {@const dayName = formatDayLong(openDay.date)}
  <RouteModal label={dayName} onclose={() => closePanel(openDay.date)}>
    <h2 class="dialog-title">
      {dayName}
      {#if openDay.date === data.today}<span class="chip chip--brand">Today</span>{/if}
    </h2>
    <Notice message={data.notice}>{@render undoRemoval()}</Notice>

    {#if openDay.load.status !== 'nothing-planned'}
      <p class="load load--{openDay.load.status}" data-testid="day-load">
        {#if openDay.load.status === 'over'}<span aria-hidden="true">
            ⚠
          </span>{:else if openDay.load.status === 'within'}<span aria-hidden="true">✓</span>{/if}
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
        Planned{#if openDay.sessions.length > 0}<span class="count">
            ({openDay.sessions.length})
          </span>{/if}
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
                    plan for “{session.taskTitle}” on {dayName}
                  </span>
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
          No open tasks yet. Break an assignment into tasks in <a href={resolve('/work')}>
            My Work
          </a>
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
            <label class="hours-row__label" for={id}>
              {formatDayLong(date)}{date === data.today ? ' (today)' : ''}
            </label>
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
            <span class="hours-row__hint" id={`${id}-hint`}>
              Saved: {formatAvailability(data.availability[date] ?? null)}
            </span>
            {#if error}
              <p class="hours-row__error" id={`${id}-error`}>
                <span aria-hidden="true">⚠</span>
                {error}
              </p>
            {/if}
          </div>
        {/each}
      </div>
      {#if preview}
        <section
          class="preview"
          aria-labelledby="preview-heading"
          tabindex="-1"
          bind:this={previewSection}
        >
          <h3 id="preview-heading">Preview — nothing is saved yet</h3>
          {#if preview.changes.length === 0}
            <p>These hours are the same as the saved ones.</p>
          {:else}
            <table class="preview__table">
              <caption class="visually-hidden">Effect of these hours on each changed day</caption>
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Now</th>
                  <th scope="col">With these hours</th>
                </tr>
              </thead>
              <tbody>
                {#each preview.changes as change (change.date)}
                  <tr>
                    <th scope="row">{weekday(change.date)}, {dayAndMonth(change.date)}</th>
                    <td>
                      {formatAvailability(change.availableBefore)} ·
                      {describeDayLoad(change.before)}
                    </td>
                    <td>
                      {formatAvailability(change.availableAfter)} ·
                      {describeDayLoad(change.after)}
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          {/if}
          <p><strong>Week now:</strong> {describeWeekLoad(preview.before)}</p>
          <p><strong>With these hours:</strong> {describeWeekLoad(preview.after)}</p>
          <p class="meta">
            Your saved hours and your plan stay as they are until you choose
            <strong>Apply these hours</strong>. <strong>Cancel</strong> keeps everything unchanged.
          </p>
        </section>
      {/if}
      <div class="button-row">
        <button type="submit" class="button-primary">
          {preview ? 'Apply these hours' : 'Save available time'}
        </button>
        <button
          type="submit"
          class="button-secondary"
          formaction={`?/previewAvailability&week=${data.week}&panel=hours`}
        >
          {preview ? 'Preview again' : 'Preview the effect'}
        </button>
        {#if preview}
          <a
            class="button-ghost"
            href={resolve(`/planner?week=${data.week}`)}
            onclick={(event) => {
              event.preventDefault();
              closePanel();
            }}
          >
            Cancel
          </a>
        {/if}
      </div>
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
    font-size: var(--ww-text-xl);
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

  /* ---------- Week timeline: one row per day on a shared hour scale ---------- */
  .timeline {
    --day-col: 8.5rem;
    --numbers-col: 8.5rem;
  }

  .timeline__scale,
  .day__link {
    display: grid;
    grid-template-columns: var(--day-col) minmax(0, 1fr) var(--numbers-col);
    align-items: center;
    gap: var(--ww-space-4);
  }

  .timeline__scale {
    padding: 0 var(--ww-space-4) var(--ww-space-1);
  }

  .ticks {
    position: relative;
    height: 1rem;
  }

  .tick {
    position: absolute;
    translate: -50% 0;
    white-space: nowrap;
    color: var(--ww-text-muted);
    font-size: var(--ww-text-xs);
    font-variant-numeric: tabular-nums;
  }

  .tick:first-child {
    translate: 0 0;
  }

  .tick:last-child {
    translate: -100% 0;
  }

  .days {
    display: grid;
    gap: 0.375rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .day__link {
    min-height: 3.75rem;
    padding: var(--ww-space-2) var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
    color: var(--ww-text);
    text-decoration: none;
    transition:
      border-color 120ms ease,
      box-shadow 120ms ease;
  }

  .day__link:hover {
    border-color: var(--ww-border-strong);
    box-shadow: 0 4px 14px rgba(24, 27, 36, 0.07);
  }

  .day--today .day__link {
    border-color: var(--ww-brand-border);
    box-shadow: inset 3px 0 0 var(--ww-brand);
  }

  .day--over .day__link {
    border-color: var(--ww-warning);
  }

  .day__name {
    display: grid;
    line-height: 1.25;
  }

  .day__weekday {
    font-weight: 700;
  }

  .day__date {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.375rem;
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
  }

  .day__today {
    font-size: var(--ww-text-sm);
    padding: 0 0.375rem;
  }

  /* The track: hour grid lines, the available time as a pale band, tasks as blocks. */
  .track {
    position: relative;
    display: flex;
    height: 2.25rem;
    border-radius: var(--ww-radius-sm);
    background-color: var(--ww-surface-muted);
    background-image: repeating-linear-gradient(
      to right,
      transparent 0,
      transparent calc(100% / var(--ticks, 8) - 1px),
      rgba(24, 27, 36, 0.06) calc(100% / var(--ticks, 8) - 1px),
      rgba(24, 27, 36, 0.06) calc(100% / var(--ticks, 8))
    );
    overflow: hidden;
  }

  .track--unset {
    background-color: transparent;
    outline: 1px dashed var(--ww-border-strong);
    outline-offset: -1px;
  }

  .track__available {
    position: absolute;
    inset: 0 auto 0 0;
    background: var(--ww-success-tint);
  }

  .block {
    position: relative;
    display: flex;
    align-items: center;
    min-width: 0;
    margin: 0.25rem 0;
    padding: 0 0.5rem;
    border-left: 3px solid var(--ww-brand);
    border-radius: 6px;
    background: var(--ww-plan-fill);
    color: var(--ww-text);
    font-size: var(--ww-text-xs);
    font-weight: 650;
  }

  .block + .block {
    margin-left: 2px;
  }

  .block--done {
    border-left-color: var(--ww-success);
    background: var(--ww-plan-done-fill);
    color: var(--ww-text-muted);
  }

  .block__label {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .block--done .block__label {
    text-decoration: line-through;
  }

  /* Planned beyond the available time: amber hatching over the blocks. */
  .track__over {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      rgba(138, 84, 0, 0.32) 0 4px,
      rgba(138, 84, 0, 0.08) 4px 8px
    );
    pointer-events: none;
  }

  .track__limit {
    position: absolute;
    top: -2px;
    bottom: -2px;
    width: 2px;
    margin-left: -1px;
    background: var(--ww-success);
  }

  .day--over .track__limit {
    background: var(--ww-warning);
  }

  .track__empty {
    align-self: center;
    padding: 0 var(--ww-space-3);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
  }

  .day__numbers {
    display: grid;
    justify-items: end;
    line-height: 1.3;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  .day__planned {
    font-weight: 650;
  }

  .day__available {
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
  }

  .status {
    font-size: var(--ww-text-md);
    font-weight: 650;
  }

  .status span {
    margin-right: 0.25rem;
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

  /* Narrow screens: day and numbers on one line, the track below at full width. */
  @media (max-width: 40rem) {
    .timeline__scale {
      display: none;
    }

    .day__link {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--ww-space-2) var(--ww-space-3);
    }

    .track {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }

  /* ---------- Popups ---------- */
  .dialog-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0 var(--ww-space-10) var(--ww-space-3) 0;
    font-size: var(--ww-text-2xl);
  }

  .dialog-section {
    margin-top: var(--ww-space-5);
    padding-top: var(--ww-space-4);
    border-top: 1px solid var(--ww-border);
  }

  .dialog-section h3 {
    margin: 0 0 var(--ww-space-2);
    font-size: var(--ww-text-base);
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

  .preview {
    margin: var(--ww-space-4) 0;
    padding: var(--ww-space-4);
    border: 1px dashed var(--ww-brand);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface);
  }

  .preview h3 {
    margin: 0 0 var(--ww-space-2);
    font-size: var(--ww-text-base);
  }

  .preview p {
    margin: var(--ww-space-2) 0 0;
  }

  .preview__table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ww-text-md);
    font-variant-numeric: tabular-nums;
  }

  .preview__table th,
  .preview__table td {
    padding: var(--ww-space-1) var(--ww-space-2);
    border-bottom: 1px solid var(--ww-border);
    text-align: left;
    vertical-align: top;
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
    font-size: var(--ww-text-sm);
  }

  .hours-row__error {
    grid-column: 1 / -1;
    margin: 0;
    color: var(--ww-error);
    font-size: var(--ww-text-md);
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
