<script lang="ts">
  interface Option {
    value: string;
    label: string;
  }

  interface Props {
    id: string;
    name: string;
    label: string;
    options: Option[];
    value?: string;
    /** Text of the empty first option, e.g. "Choose a course". */
    placeholder: string;
    hint?: string;
    error?: string | null;
  }

  let { id, name, label, options, value = '', placeholder, hint, error }: Props = $props();

  const describedBy = $derived(
    [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') ||
      undefined
  );
</script>

<div class="field" class:field--invalid={Boolean(error)}>
  <label class="field__label" for={id}>{label}</label>
  {#if hint}<p class="field__hint" id={`${id}-hint`}>{hint}</p>{/if}
  {#if error}
    <p class="field__error" id={`${id}-error`}>
      <span class="field__icon" aria-hidden="true">⚠</span>{error}
    </p>
  {/if}
  <select
    class="field__control"
    {id}
    {name}
    aria-invalid={error ? 'true' : undefined}
    aria-describedby={describedBy}
  >
    <option value="" selected={value === ''}>{placeholder}</option>
    {#each options as option (option.value)}
      <option value={option.value} selected={option.value === value}>{option.label}</option>
    {/each}
  </select>
</div>
