<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import ErrorSummary from '#lib/ui/components/forms/ErrorSummary.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import { availabilityToInput } from '#lib/domain/planner/availability.ts';
  import { formatDayLong } from '#lib/domain/shared/weeks.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();
  const session = $derived(data.session);
  const errors = $derived(form?.errors ?? {});
  const summary = $derived(
    (
      [
        ['session-date', errors.date],
        ['session-hours', errors.hours]
      ] as const
    )
      .filter(([, message]) => message)
      .map(([fieldId, message]) => ({ fieldId, message: message! }))
  );
</script>

<svelte:head>
  <title>{summary.length > 0 ? 'Error: ' : ''}Change plan · Weekwise</title>
</svelte:head>

<p class="back">
  <a href={resolve(`/planner?week=${data.week}`)}>← Back to the Planner</a>
</p>

<PageHeader
  title="Change plan"
  description={`“${session.taskTitle}” (${session.assignmentTitle}), planned on ${formatDayLong(session.date)}.`}
/>

<ErrorSummary errors={summary} />

<form method="POST" use:enhance={enhanceWithFocus} novalidate class="session-form">
  <TextField
    id="session-date"
    name="date"
    type="date"
    label="Day"
    hint="Move the work to another day, for example 2026-12-03."
    value={form?.values?.date ?? session.date}
    error={errors.date ?? null}
  />
  <TextField
    id="session-hours"
    name="hours"
    label="Hours"
    hint="For example 1.5 or 1:30"
    inputmode="decimal"
    autocomplete="off"
    value={form?.values?.hours ?? availabilityToInput(session.minutes)}
    error={errors.hours ?? null}
  />
  <div class="button-row">
    <button type="submit" class="button-primary">Save changes</button>
    <a class="button-secondary" href={resolve(`/planner?week=${data.week}`)}>Cancel</a>
  </div>
</form>

<style>
  .back {
    margin: 0 0 var(--ww-space-4);
  }

  .session-form {
    display: grid;
    gap: var(--ww-space-1);
    max-width: 28rem;
    padding: var(--ww-space-5);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }
</style>
