<script lang="ts">
  import { resolve } from '$app/paths';
  import AssignmentForm from '#lib/ui/components/forms/AssignmentForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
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

<PageHeader
  title="Edit assignment"
  description="Changes are saved on this device when you select “Save changes”."
/>

<AssignmentForm
  courseOptions={data.courseOptions}
  values={form?.values ?? data.values}
  errors={form?.errors}
  submitLabel="Save changes"
  cancelHref={detailsHref}
/>
