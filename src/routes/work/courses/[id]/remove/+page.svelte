<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Delete course · Weekwise</title>
</svelte:head>

<Breadcrumbs parent={{ label: 'My Work', href: resolve('/work') }} current="Delete course" />

<PageHeader title="Delete this course?" />

<p class="lead">
  This permanently deletes the archived course “{data.course.name}”. It has no assignments, so
  nothing else is changed. It cannot be undone.
</p>

<form method="POST" class="button-row">
  <button type="submit" class="button-danger">Delete course</button>
  <a class="button-secondary" href={resolve('/work')}>Cancel</a>
</form>
