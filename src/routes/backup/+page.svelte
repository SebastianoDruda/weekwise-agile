<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import { describeSummary } from '#lib/domain/backup/backup.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const confirming = $derived(
    form?.step === 'confirm' && 'token' in form && form.summary && form.token
      ? {
          token: form.token,
          fileName: form.fileName ?? 'backup',
          exportedAt: form.exportedAt ?? '',
          summary: form.summary
        }
      : null
  );
  const checkError = $derived(form?.step === 'check' && 'message' in form ? form.message : null);

  function exportedOn(value: string): string {
    const time = Date.parse(value);
    if (Number.isNaN(time)) return 'an unknown date';
    return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short' }).format(time);
  }
</script>

<svelte:head>
  <title>{checkError ? 'Error: ' : ''}Backup and restore · Weekwise</title>
</svelte:head>

<PageHeader
  title="Backup and restore"
  description="Weekwise keeps your data on this computer only. Save a backup file regularly and keep it somewhere safe."
/>

<Notice message={data.notice} />

{#if confirming}
  <section class="confirm card" aria-labelledby="confirm-heading">
    <h2 id="confirm-heading">Replace your data with this backup?</h2>
    <p>
      The file <strong>{confirming.fileName}</strong>, saved on {exportedOn(confirming.exportedAt)},
      was checked and is valid. It contains {describeSummary(confirming.summary)}.
    </p>
    <p class="warning">
      <strong>Restoring replaces everything you have now</strong> — {describeSummary(data.current)}.
      This cannot be undone.
      <a href={resolve('/backup/download')} download>Download your current data first</a> if you might
      need it.
    </p>
    <form method="POST" action="?/restore" class="button-row">
      <input type="hidden" name="token" value={confirming.token} />
      <button type="submit" class="button-danger">Replace my data</button>
      <a class="button-secondary" href={resolve('/backup')}>Cancel</a>
    </form>
  </section>
{:else}
  <div class="backup-grid">
    <section class="panel" aria-labelledby="export-heading">
      <h2 id="export-heading">Save a backup</h2>
      <p class="section-hint">
        One file with all your courses, assignments, tasks, available time, plans and study
        invitations. You have {describeSummary(data.current)}.
      </p>
      <a class="button-primary" href={resolve('/backup/download')} download>Download backup</a>
    </section>

    <section class="panel" aria-labelledby="restore-heading">
      <h2 id="restore-heading">Restore a backup</h2>
      <p class="section-hint">
        Choose a backup file saved by Weekwise. It is checked completely first; you then see what it
        contains and decide whether to replace your current data. An invalid file never changes
        anything.
      </p>
      <form
        method="POST"
        action="?/check"
        enctype="multipart/form-data"
        aria-labelledby="restore-heading"
        use:enhance
        class="restore-form"
      >
        <div class="field" class:field--invalid={Boolean(checkError)}>
          <label class="field__label" for="backup-file">Backup file</label>
          <p class="field__hint" id="backup-file-hint">
            A .json file, for example weekwise-backup-2026-11-23.json.
          </p>
          {#if checkError}
            <p class="field__error" id="backup-file-error" role="alert">
              <span class="field__icon" aria-hidden="true">⚠</span>{checkError}
            </p>
          {/if}
          <input
            class="field__control"
            id="backup-file"
            name="file"
            type="file"
            accept=".json,application/json"
            aria-invalid={checkError ? 'true' : undefined}
            aria-describedby={checkError
              ? 'backup-file-error backup-file-hint'
              : 'backup-file-hint'}
          />
        </div>
        <button type="submit" class="button-secondary">Check file</button>
      </form>
    </section>
  </div>
{/if}

<style>
  .backup-grid {
    display: grid;
    gap: var(--ww-space-4);
    align-items: start;
  }

  @media (min-width: 56rem) {
    .backup-grid {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }

  .confirm {
    padding: var(--ww-space-5);
    max-width: 44rem;
  }

  .confirm h2 {
    margin-top: 0;
  }

  .warning {
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--ww-warning);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-warning-tint);
  }

  .restore-form {
    display: grid;
    gap: var(--ww-space-4);
    justify-items: start;
    max-width: 32rem;
  }

  .restore-form .field {
    width: 100%;
  }

  input[type='file'] {
    padding: 0.5rem;
  }
</style>
