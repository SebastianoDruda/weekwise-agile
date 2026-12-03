<script lang="ts">
  import { resolve } from '$app/paths';
  import InvitationForm from '#lib/ui/components/forms/InvitationForm.svelte';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const values = $derived(form?.values ?? data.values);
  const invitationHref = $derived(
    resolve('/connect/invitations/[id]', { id: String(data.invitation.id) })
  );
</script>

<svelte:head>
  <title>{form?.errors ? 'Error: ' : ''}Edit invitation · Weekwise</title>
</svelte:head>

<Breadcrumbs
  section="connect"
  parent={{ label: data.invitation.topic, href: invitationHref }}
  current="Edit"
/>

<PageHeader title="Edit invitation" />

<InvitationForm
  assignmentOptions={data.assignmentOptions}
  {values}
  errors={form?.errors}
  submitLabel="Save changes"
  cancelHref={invitationHref}
/>
