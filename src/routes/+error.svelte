<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';

  const recovery = $derived(page.error?.recovery);
  const databasePath = $derived(page.error?.databasePath ?? 'data/weekwise.db');
  const title = $derived(
    page.status === 404
      ? 'Page not found'
      : recovery !== undefined
        ? 'Weekwise cannot open your data'
        : 'Something went wrong'
  );
</script>

<svelte:head>
  <title>{title} · Weekwise</title>
</svelte:head>

{#if page.status === 404}
  <PageHeader {title} description="This page does not exist. It may have been moved or removed." />
  <p><a href={resolve('/')}>Go to the Overview</a></p>
{:else if recovery === 'newer-database'}
  <!-- #40: a database from a newer Weekwise is never changed by an older one. -->
  <PageHeader
    {title}
    description="Your data was saved by a newer version of Weekwise. This version does not change it, so nothing was lost."
  />
  <section class="recovery" aria-labelledby="recovery-heading">
    <h2 id="recovery-heading">What you can do</h2>
    <ol>
      <li>Start the newer version of Weekwise again; it can open your data.</li>
      <li>Keep the file <code>{databasePath}</code>: it contains all your saved information.</li>
    </ol>
  </section>
{:else if recovery === 'database'}
  <PageHeader
    {title}
    description="Weekwise could not open its local database. Nothing was deleted: your saved information is still in the file named below."
  />
  <section class="recovery" aria-labelledby="recovery-heading">
    <h2 id="recovery-heading">What you can do</h2>
    <p>Your data file: <code>{databasePath}</code></p>
    <ol>
      <li>
        Make sure no other copy of Weekwise is using the same file, then
        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- the current address, reloaded as is -->
        <a href={page.url.pathname}>reload this page</a>.
      </li>
      <li>Check that the folder can be written to and that the disk is not full.</li>
      <li>
        If the file is damaged: keep a copy of it, move it out of the folder and start Weekwise
        again. Then restore your latest backup file under <strong>Backup and restore</strong>.
      </li>
    </ol>
  </section>
{:else}
  <PageHeader
    {title}
    description={`Weekwise could not complete this request (${page.status}). Your saved information has not been changed.`}
  />
  {#if page.error?.message}
    <p>Details: {page.error.message}</p>
  {/if}
  <p><a href={resolve('/')}>Go to the Overview</a></p>
{/if}

<style>
  .recovery {
    max-width: 42rem;
  }

  .recovery h2 {
    margin-top: 0;
  }

  .recovery ol {
    padding-left: var(--ww-space-5);
  }

  .recovery li + li {
    margin-top: var(--ww-space-2);
  }

  code {
    font-family: var(--ww-font-mono);
    overflow-wrap: anywhere;
  }
</style>
