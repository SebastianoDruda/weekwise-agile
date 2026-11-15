<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'value'> {
    id: string;
    name: string;
    label: string;
    value?: string | number | null;
    /** Marks the field as optional in its label. */
    optional?: boolean;
    /** Shown below the label; explains format or limits before the student makes a mistake. */
    hint?: string;
    /** Validation message from the server; marks the field invalid and is read with it. */
    error?: string | null;
  }

  let {
    id,
    name,
    label,
    value = '',
    optional = false,
    hint,
    error,
    type = 'text',
    ...rest
  }: Props = $props();

  const describedBy = $derived(
    [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') ||
      undefined
  );
</script>

<div class="field" class:field--invalid={Boolean(error)}>
  <label class="field__label" for={id}>
    {label}{#if optional}<span class="field__optional">(optional)</span>{/if}
  </label>
  {#if hint}<p class="field__hint" id={`${id}-hint`}>{hint}</p>{/if}
  {#if error}
    <p class="field__error" id={`${id}-error`}>
      <span class="field__icon" aria-hidden="true">⚠</span>{error}
    </p>
  {/if}
  <input
    class="field__control"
    {id}
    {name}
    {type}
    value={value ?? ''}
    aria-invalid={error ? 'true' : undefined}
    aria-describedby={describedBy}
    {...rest}
  />
</div>
