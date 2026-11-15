<script lang="ts">
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/components/EmptyState.svelte';
</script>

<svelte:head>
  <title>Overview · Weekwise</title>
</svelte:head>

<h1>Overview</h1>
<p class="lead">See what is coming next: your upcoming and overdue deadlines.</p>

<EmptyState title="Nothing to show yet">
  <p>
    Your deadlines will appear here once you have added courses and assignments in
    <a href={resolve('/work')}>My Work</a>.
  </p>
</EmptyState>
