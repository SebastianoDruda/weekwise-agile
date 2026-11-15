<script lang="ts">
  import EmptyState from '#lib/components/EmptyState.svelte';
</script>

<svelte:head>
  <title>My Work · Weekwise</title>
</svelte:head>

<h1>My Work</h1>
<p class="lead">Your courses and the assignments that belong to them.</p>

<EmptyState title="No courses or assignments yet">
  <p>Courses and assignments you add will be listed here.</p>
</EmptyState>
