<script lang="ts">
  import { resolve } from '$app/paths';
  import OpportunityForm from '#lib/ui/components/forms/OpportunityForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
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

<p class="remove">
  <a
    class="button-ghost button-ghost--danger"
    href={resolve('/connect/opportunities/[id]/remove', { id: String(data.opportunity.id) })}
    >Delete opportunity…</a
  >
</p>

<style>
  .remove {
    margin-top: var(--ww-space-8);
  }
</style>
