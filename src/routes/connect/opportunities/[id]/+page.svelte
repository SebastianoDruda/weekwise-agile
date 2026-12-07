<script lang="ts">
  import { resolve } from '$app/paths';
  import OpportunityForm from '#lib/ui/components/forms/OpportunityForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const values = $derived(form?.values ?? data.values);
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}{data.opportunity.title} · Weekwise</title>
</svelte:head>

<Breadcrumbs section="connect" current={data.opportunity.title} />

<PageHeader
  title={data.opportunity.title}
  description="Saved opportunity · change any detail below."
>
  {#snippet badge()}
    {#if data.opportunity.isSample}<SampleBadge />{/if}
  {/snippet}
</PageHeader>

<OpportunityForm
  {values}
  errors={form?.errors}
  submitLabel="Save changes"
  cancelHref={resolve('/connect')}
/>

<!-- US-19: a plain GET form that downloads a calendar file; no account and no reminder. -->
<section id="calendar" class="calendar" aria-labelledby="calendar-heading" tabindex="-1">
  <h2 id="calendar-heading">Add to your calendar</h2>
  <p class="meta">
    Downloads a calendar file (.ics) with this opportunity as an all-day entry. Open it with any
    calendar app; no online account is needed. Weekwise does not send reminders: whether you are
    notified depends only on your calendar app.
  </p>
  <form
    method="GET"
    action={resolve('/connect/opportunities/[id]/calendar', { id: String(data.opportunity.id) })}
    novalidate
  >
    <TextField
      id="calendar-date"
      name="date"
      type="date"
      label="Date of the calendar entry"
      hint={data.opportunity.deadline
        ? 'The deadline is filled in; change it to use another date, for example the event day.'
        : 'This opportunity has no deadline; choose the date you want in your calendar.'}
      value={data.calendar.date}
      error={data.calendar.error}
      min="2000-01-01"
      max="2100-12-31"
    />
    <button type="submit" class="button-secondary">Download calendar file</button>
  </form>
</section>

<p class="remove">
  <a
    class="button-ghost button-ghost--danger"
    href={resolve('/connect/opportunities/[id]/remove', { id: String(data.opportunity.id) })}
  >
    Delete opportunity…
  </a>
</p>

<style>
  .calendar {
    max-width: 40rem;
    margin-top: var(--ww-space-8);
    padding: var(--ww-space-5) var(--ww-space-6);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .calendar h2 {
    margin-top: 0;
  }

  .calendar .meta {
    margin: 0 0 var(--ww-space-4);
  }

  .calendar :global(.field__control) {
    max-width: 16rem;
  }

  .remove {
    margin-top: var(--ww-space-8);
  }
</style>
