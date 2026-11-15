<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/components/EmptyState.svelte';
  import Notice from '#lib/components/Notice.svelte';
  import SampleBadge from '#lib/components/SampleBadge.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>My Work · Weekwise</title>
</svelte:head>

<h1>My Work</h1>
<p class="lead">Your courses and the assignments that belong to them.</p>

<Notice message={data.notice} />

{#if data.summary.sampleCourses > 0}
  <aside class="sample-info" aria-label="Sample data">
    <p>
      <strong>Sample data is loaded.</strong> Records marked “Sample” are fictional examples for trying
      out Weekwise.
    </p>
    <a href={resolve('/work/sample-data')}>Remove sample data…</a>
  </aside>
{/if}

<h2 id="courses-heading">Courses</h2>

{#if data.courses.length === 0}
  <EmptyState title="No courses yet" level={3}>
    <p>Courses you add will be listed here and saved on this computer.</p>
    <p>Want to look around first? Load a few clearly labeled, fictional sample courses.</p>
    <form method="POST" action="?/loadSample" use:enhance>
      <button type="submit" class="button-secondary">Load sample data</button>
    </form>
  </EmptyState>
{:else}
  <ul class="course-list" aria-labelledby="courses-heading">
    {#each data.courses as course (course.id)}
      <li>
        <span class="course-name">{course.name}</span>
        {#if course.isSample}<SampleBadge />{/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  .sample-info {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    margin-bottom: 1.5rem;
    padding: 0.75rem 1rem;
    border: 1px solid #8a6d00;
    border-radius: var(--radius);
    background: var(--color-warning-surface);
  }

  .sample-info p {
    margin: 0;
  }

  .course-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
  }

  .course-list li {
    padding: 0.75rem 1rem;
  }

  .course-list li + li {
    border-top: 1px solid var(--color-border);
  }

  .course-name {
    font-weight: 600;
  }
</style>
