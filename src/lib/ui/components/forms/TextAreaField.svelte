<script lang="ts">
  interface Props {
    id: string;
    name: string;
    label: string;
    value?: string;
    optional?: boolean;
    hint?: string;
    error?: string | null;
    rows?: number;
  }

  let { id, name, label, value = '', optional = false, hint, error, rows = 4 }: Props = $props();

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
  <textarea
    class="field__control"
    {id}
    {name}
    {rows}
    aria-invalid={error ? 'true' : undefined}
    aria-describedby={describedBy}>{value}</textarea
  >
</div>
