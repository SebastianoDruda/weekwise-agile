<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Remove sample data · Weekwise</title>
</svelte:head>

<h1>Remove sample data?</h1>

{#if data.summary.sampleCourses === 0}
  <p class="lead">There is no sample data to remove.</p>
  <p><a href={resolve('/work')}>Back to My Work</a></p>
{:else}
  <p class="lead">
    This permanently removes {data.summary.sampleCourses}
    {data.summary.sampleCourses === 1 ? 'sample course' : 'sample courses'} and everything that belongs
    to them. Records you added yourself are not affected.
  </p>
  <form method="POST" action="?/remove" use:enhance class="button-row">
    <button type="submit" class="button-danger">Remove sample data</button>
    <a class="button-secondary" href={resolve('/work')}>Cancel</a>
  </form>
{/if}
