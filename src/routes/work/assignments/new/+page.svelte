<script lang="ts">
  import { resolve } from '$app/paths';
  import AssignmentForm from '#lib/ui/components/forms/AssignmentForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const values = $derived(
    form?.values ?? {
      title: '',
      courseId: data.preselectedCourseId,
      dueDate: '',
      effortHours: '',
      notes: ''
    }
  );
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}Add an assignment · Weekwise</title>
</svelte:head>

<Breadcrumbs current="Add an assignment" />

<PageHeader
  title="Add an assignment"
  description={data.courseOptions.length > 0
    ? 'Only the title, course and due date are required.'
    : undefined}
/>

{#if data.courseOptions.length === 0}
  <EmptyState title="Add a course first">
    <p>Every assignment belongs to a course, and you have no active courses yet.</p>
    <p><a href={resolve('/work')}>Go to My Work to add a course</a></p>
  </EmptyState>
{:else}
  <AssignmentForm
    courseOptions={data.courseOptions}
    {values}
    errors={form?.errors}
    submitLabel="Add assignment"
    cancelHref={resolve('/work')}
  />
{/if}
