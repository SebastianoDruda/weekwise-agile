<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const invitationHref = $derived(
    resolve('/connect/invitations/[id]', { id: String(data.invitation.id) })
  );
</script>

<svelte:head>
  <title>Delete invitation · Weekwise</title>
</svelte:head>

<Breadcrumbs
  section="connect"
  parent={{ label: data.invitation.topic, href: invitationHref }}
  current="Delete"
/>

<PageHeader title="Delete this invitation?" />

<p class="lead">This permanently deletes the invitation “{data.invitation.topic}”.</p>
<ul class="consequences">
  <li>Messages you already shared elsewhere are not affected.</li>
  <li>Your courses, assignments and tasks are not changed.</li>
</ul>

<form method="POST" class="button-row">
  <button type="submit" class="button-danger">Delete invitation</button>
  <a class="button-secondary" href={invitationHref}>Cancel</a>
</form>

<style>
  .consequences {
    margin: 0 0 1.5rem;
  }
</style>
