<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const assignmentHref = $derived(
    resolve('/work/assignments/[id]', { id: String(data.assignment.id) })
  );

  function count(n: number, one: string, many: string): string {
    return `${n} ${n === 1 ? one : many}`;
  }
</script>

<svelte:head>
  <title>Delete assignment · Weekwise</title>
</svelte:head>

<Breadcrumbs
  parent={{ label: data.assignment.title, href: assignmentHref }}
  current="Delete assignment"
/>

<PageHeader title="Delete this assignment?" />

<p class="lead">
  This permanently deletes “{data.assignment.title}” from {data.assignment.courseName}. It cannot be
  undone.
</p>
<ul class="consequences">
  <li>Also deletes {count(data.tasks, 'task', 'tasks')} of this assignment.</li>
  <li>
    Also removes {count(data.sessions, 'planned session', 'planned sessions')} from the Planner.
  </li>
  {#if data.invitations > 0}
    <li>
      {count(data.invitations, 'invitation is', 'invitations are')} kept, without the link to this assignment.
    </li>
  {/if}
  <li>The course and its other assignments are not changed.</li>
</ul>

<form method="POST" class="button-row">
  <button type="submit" class="button-danger">Delete assignment</button>
  <a class="button-secondary" href={assignmentHref}>Cancel</a>
</form>

<style>
  .consequences {
    margin: 0 0 1.5rem;
  }
</style>
