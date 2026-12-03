<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const opportunityHref = $derived(
    resolve('/connect/opportunities/[id]', { id: String(data.opportunity.id) })
  );
</script>

<svelte:head>
  <title>Delete opportunity · Weekwise</title>
</svelte:head>

<Breadcrumbs
  section="connect"
  parent={{ label: data.opportunity.title, href: opportunityHref }}
  current="Delete"
/>

<PageHeader title="Delete this opportunity?" />

<p class="lead">This permanently deletes the saved opportunity “{data.opportunity.title}”.</p>
<p>Your other opportunities, invitations and courses are not changed.</p>

<form method="POST" class="button-row">
  <button type="submit" class="button-danger">Delete opportunity</button>
  <a class="button-secondary" href={opportunityHref}>Cancel</a>
</form>
