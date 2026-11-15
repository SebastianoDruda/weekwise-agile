<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'value'> {
    id: string;
    name: string;
    label: string;
    value?: string | number | null;
    /** Shown below the label; explains format or limits before the student makes a mistake. */
    hint?: string;
    /** Validation message from the server; marks the field invalid and is read with it. */
    error?: string | null;
  }

  let { id, name, label, value = '', hint, error, type = 'text', ...rest }: Props = $props();

  const hintId = $derived(hint ? `${id}-hint` : undefined);
  const errorId = $derived(error ? `${id}-error` : undefined);
  const describedBy = $derived([errorId, hintId].filter(Boolean).join(' ') || undefined);
</script>

<div class="field" class:field--invalid={Boolean(error)}>
  <label for={id}>{label}</label>
  {#if hint}<p class="field__hint" id={hintId}>{hint}</p>{/if}
  {#if error}
    <p class="field__error" id={errorId}><span aria-hidden="true">⚠</span> {error}</p>
  {/if}
  <input
    {id}
    {name}
    {type}
    value={value ?? ''}
    aria-invalid={error ? 'true' : undefined}
    aria-describedby={describedBy}
    {...rest}
  />
</div>

<style>
  .field {
    display: grid;
    gap: 0.25rem;
    margin-bottom: 1rem;
  }

  label {
    font-weight: 600;
  }

  .field__hint {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.9375rem;
  }

  .field__error {
    margin: 0;
    color: var(--color-danger);
    font-weight: 600;
  }

  input {
    width: 100%;
    max-width: 32rem;
    min-height: 2.75rem;
    padding: 0.5rem 0.75rem;
    border: 2px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
  }

  input:hover {
    border-color: var(--color-text-muted);
  }

  /* Invalid state: thicker red border plus the text message above, never color alone. */
  .field--invalid input {
    border-color: var(--color-danger);
    border-left-width: 6px;
  }
</style>
