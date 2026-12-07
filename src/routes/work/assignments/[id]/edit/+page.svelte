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
  const editHref = $derived(
    resolve('/work/assignments/[id]/edit', { id: String(data.assignment.id) })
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

{#if form?.conflict}
  <!-- #41: focused after the failed save (data-error-summary), like other form problems. -->
  <section
    class="conflict"
    role="alert"
    aria-labelledby="conflict-heading"
    tabindex="-1"
    data-error-summary
  >
    <h2 id="conflict-heading">This assignment was changed elsewhere</h2>
    <p>
      It was saved again after you opened this page, for example in another tab. Your changes have
      <strong>not</strong> been saved yet, and nothing was overwritten.
    </p>
    {#if form.conflict.differences.length > 0}
      <table class="conflict__table">
        <caption class="visually-hidden">Differences between the saved version and yours</caption>
        <thead>
          <tr>
            <th scope="col">Field</th><th scope="col">Saved now</th><th scope="col">Yours</th>
          </tr>
        </thead>
        <tbody>
          {#each form.conflict.differences as row (row.label)}
            <tr><th scope="row">{row.label}</th><td>{row.saved}</td><td>{row.yours}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <p>Your version and the saved one are the same.</p>
    {/if}
    <p>
      Choose <strong>Save my changes anyway</strong> below to replace the saved version with yours,
      or
      <a href={editHref} data-sveltekit-reload>discard your changes and edit the saved version</a>.
    </p>
  </section>
{/if}

<AssignmentForm
  courseOptions={data.courseOptions}
  values={form?.values ?? data.values}
  errors={form?.errors}
  submitLabel={form?.conflict ? 'Save my changes anyway' : 'Save changes'}
  cancelHref={detailsHref}
  version={form?.conflict?.version ?? data.version}
/>

<style>
  .conflict {
    max-width: 40rem;
    margin: 0 0 var(--ww-space-5);
    padding: var(--ww-space-4) var(--ww-space-5);
    border: 1px solid var(--ww-warning);
    border-left: 4px solid var(--ww-warning);
    border-radius: var(--ww-radius-md);
    background: var(--ww-warning-tint);
  }

  .conflict h2 {
    margin: 0 0 var(--ww-space-2);
    font-size: var(--ww-text-lg);
  }

  .conflict p {
    margin: var(--ww-space-2) 0;
  }

  .conflict__table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ww-text-body-sm);
  }

  .conflict__table th,
  .conflict__table td {
    padding: var(--ww-space-1) var(--ww-space-2);
    border-bottom: 1px solid var(--ww-border);
    text-align: left;
    vertical-align: top;
    overflow-wrap: anywhere;
  }
</style>
