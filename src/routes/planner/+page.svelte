<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import ErrorSummary from '#lib/ui/components/ErrorSummary.svelte';
  import Notice from '#lib/ui/components/Notice.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import TextField from '#lib/ui/components/TextField.svelte';
  import { availabilityToInput, formatAvailability } from '#lib/domain/availability.ts';
  import { formatDayLong, formatWeekRange } from '#lib/domain/weeks.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const availabilityErrors = $derived(
    form?.action === 'availability' && 'errors' in form ? (form.errors ?? {}) : {}
  );
  const availabilityValues = $derived(
    form?.action === 'availability' && 'values' in form ? (form.values ?? {}) : null
  );
  const summaryErrors = $derived(
    data.dates
      .filter((date) => availabilityErrors[date])
      .map((date) => ({
        fieldId: `availability-${date}`,
        message: `${formatDayLong(date)}: ${availabilityErrors[date]}`
      }))
  );
</script>

<svelte:head>
  <title>{summaryErrors.length > 0 ? 'Error: ' : ''}Planner · Weekwise</title>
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
    <button type="submit" class="button-primary">Save available time</button>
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

  .availability h3 {
    margin: 0 0 var(--ww-space-1);
  }

  .day-fields {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
    gap: var(--ww-space-4);
    margin-bottom: var(--ww-space-5);
  }
</style>
