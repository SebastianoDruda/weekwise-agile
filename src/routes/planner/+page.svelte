<script lang="ts">
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/ui/components/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Planner · Weekwise</title>
</svelte:head>

<PageHeader title="Planner" description="Plan your study time for the week." />

<EmptyState title="Weekly planning is not available yet">
  <p>
    A later version of Weekwise will let you enter the time you have for studying and place tasks on
    the days of your week.
  </p>
  <p>Until then, keep track of your deadlines in <a href={resolve('/work')}>My Work</a>.</p>
</EmptyState>
