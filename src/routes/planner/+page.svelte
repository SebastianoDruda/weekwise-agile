<script lang="ts">
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/components/EmptyState.svelte';
</script>

<svelte:head>
  <title>Planner · Weekwise</title>
</svelte:head>

<h1>Planner</h1>
<p class="lead">Plan your study time for the week.</p>

<EmptyState title="Weekly planning is not available yet">
  <p>
    A later version of Weekwise will let you enter the time you have for studying and place tasks on
    the days of your week.
  </p>
  <p>Until then, keep track of your deadlines in <a href={resolve('/work')}>My Work</a>.</p>
</EmptyState>
