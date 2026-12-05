<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import { formatEffort } from '#lib/domain/shared/effort.ts';
  import { formatDayShort } from '#lib/domain/shared/weeks.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const assignmentHref = $derived(
    resolve('/work/assignments/[id]', { id: String(data.assignment.id) })
  );
</script>

<svelte:head>
  <title>Remove task · Weekwise</title>
</svelte:head>

<Breadcrumbs
  parent={{ label: data.assignment.title, href: assignmentHref }}
  current="Remove task"
/>

<PageHeader title="Remove this task?" />

<p class="lead">
  This permanently removes the task “{data.task.title}” from {data.assignment.title}.
</p>
<ul class="consequences">
  <li>Task {data.task.position}; estimated effort: {formatEffort(data.task.effortMinutes)}</li>
  {#if data.plannedSessions.length > 0}
    <li>
      Also removes {data.plannedSessions.length} planned {data.plannedSessions.length === 1
        ? 'session'
        : 'sessions'} ({data.plannedSessions
        .map((session) => `${formatDayShort(session.date)}, ${formatEffort(session.minutes)}`)
        .join('; ')}).
    </li>
  {:else}
    <li>Not planned in the Planner.</li>
  {/if}
  <li>The assignment and its other tasks are not changed.</li>
</ul>

<form method="POST" class="button-row">
  <button type="submit" class="button-danger">Remove task</button>
  <a class="button-secondary" href={assignmentHref}>Cancel</a>
</form>

<style>
  .consequences {
    margin: 0 0 1.5rem;
  }
</style>
