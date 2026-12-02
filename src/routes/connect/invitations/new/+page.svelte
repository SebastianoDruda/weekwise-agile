<script lang="ts">
  import { resolve } from '$app/paths';
  import InvitationForm from '#lib/ui/components/forms/InvitationForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const values = $derived(form?.values ?? data.draft);
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}New study invitation · Weekwise</title>
</svelte:head>

<Breadcrumbs section="connect" current="New invitation" />

<PageHeader
  title="New study invitation"
  description="Only the topic is required. You can change everything later before sharing it."
/>

<InvitationForm
  assignmentOptions={data.assignmentOptions}
  {values}
  errors={form?.errors}
  submitLabel="Save draft"
  cancelHref={resolve('/connect')}
/>
