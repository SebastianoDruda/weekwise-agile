<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const summary = $derived(data.summary);
  const plural = (count: number, one: string, many: string) =>
    `${count} ${count === 1 ? one : many}`;
</script>

<svelte:head>
  <title>Remove sample data · Weekwise</title>
</svelte:head>

<PageHeader title="Remove sample data?" />

{#if summary.sampleCourses === 0 && summary.removableAssignments === 0 && summary.sampleOpportunities === 0}
  <p class="lead">There is no sample data to remove.</p>
  <p><a href={resolve('/work')}>Back to My Work</a></p>
{:else}
  <p class="lead">This permanently removes:</p>
  <ul class="consequences">
    <li>{plural(summary.sampleCourses, 'sample course', 'sample courses')}</li>
    <li>{plural(summary.removableAssignments, 'assignment', 'assignments')}</li>
    {#if summary.removableTasks > 0}
      <li>{plural(summary.removableTasks, 'task', 'tasks')} of those assignments</li>
    {/if}
    {#if summary.sampleOpportunities > 0}
      <li>
        {plural(summary.sampleOpportunities, 'sample opportunity', 'sample opportunities')} in Connect
      </li>
    {/if}
  </ul>
  {#if summary.ownAssignmentsInSampleCourses > 0}
    <p class="warning">
      <strong>
        Including {plural(summary.ownAssignmentsInSampleCourses, 'assignment', 'assignments')}
        you added yourself to a sample course.
      </strong>
      Move {summary.ownAssignmentsInSampleCourses === 1 ? 'it' : 'them'} to one of your own courses first
      if you want to keep {summary.ownAssignmentsInSampleCourses === 1 ? 'it' : 'them'}.
    </p>
  {/if}
  <p>
    Courses and assignments you added to your own courses, and opportunities you saved yourself, are
    not affected.
  </p>
  <form method="POST" action="?/remove" use:enhance class="button-row">
    <button type="submit" class="button-danger">Remove sample data</button>
    <a class="button-secondary" href={resolve('/work')}>Cancel</a>
  </form>
{/if}

<style>
  .consequences {
    margin: 0 0 1rem;
  }

  .warning {
    max-width: 60ch;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--ww-warning);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-warning-tint);
  }
</style>
