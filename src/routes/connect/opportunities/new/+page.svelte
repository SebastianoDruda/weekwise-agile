<script lang="ts">
  import { resolve } from '$app/paths';
  import { emptyOpportunityForm } from '#lib/domain/connect/opportunities.ts';
  import OpportunityForm from '#lib/ui/components/forms/OpportunityForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { form }: PageProps = $props();

  const values = $derived(form?.values ?? emptyOpportunityForm);
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}Save an opportunity · Weekwise</title>
</svelte:head>

<Breadcrumbs section="connect" current="Save an opportunity" />

<PageHeader
  title="Save an opportunity"
  description="A workshop, internship, event or similar offer you want to revisit. Only the title and the category are required."
/>

<OpportunityForm
  {values}
  errors={form?.errors}
  submitLabel="Save opportunity"
  cancelHref={resolve('/connect')}
/>
