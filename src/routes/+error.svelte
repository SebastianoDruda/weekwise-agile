<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} · Weekwise</title>
</svelte:head>

{#if page.status === 404}
  <h1>Page not found</h1>
  <p class="lead">This page does not exist. It may have been moved or removed.</p>
{:else}
  <h1>Something went wrong</h1>
  <p class="lead">
    Weekwise could not complete this request ({page.status}). Your saved information has not been
    changed.
  </p>
  {#if page.error?.message}
    <p>Details: {page.error.message}</p>
  {/if}
{/if}

<p><a href={resolve('/')}>Go to the Overview</a></p>
