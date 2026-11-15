<script lang="ts">
  import { resolve } from '$app/paths';
  import AssignmentForm from '#lib/components/AssignmentForm.svelte';
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();
  const detailsHref = $derived(
    resolve('/work/assignments/[id]', { id: String(data.assignment.id) })
  );
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}Edit {data.assignment.title} · Weekwise</title>
</svelte:head>

<Breadcrumbs parent={{ label: data.assignment.title, href: detailsHref }} current="Edit" />

<h1>Edit assignment</h1>
<p class="lead">Changes are saved when you select “Save changes”.</p>

<AssignmentForm
  courseOptions={data.courseOptions}
  values={form?.values ?? data.values}
  errors={form?.errors}
  submitLabel="Save changes"
  cancelHref={detailsHref}
/>
