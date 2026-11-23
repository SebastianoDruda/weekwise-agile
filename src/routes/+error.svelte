<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} · Weekwise</title>
</svelte:head>

{#if page.status === 404}
  <PageHeader
    title="Page not found"
    description="This page does not exist. It may have been moved or removed."
  />
{:else}
  <PageHeader
    title="Something went wrong"
    description={`Weekwise could not complete this request (${page.status}). Your saved information has not been changed.`}
  />
  {#if page.error?.message}
    <p>Details: {page.error.message}</p>
  {/if}
{/if}

<p><a href={resolve('/')}>Go to the Overview</a></p>
