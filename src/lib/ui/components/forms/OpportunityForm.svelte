<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ResolvedPathname } from '$app/types';
  import ErrorSummary from './ErrorSummary.svelte';
  import SelectField from './SelectField.svelte';
  import TextAreaField from './TextAreaField.svelte';
  import TextField from './TextField.svelte';
  import {
    MAX_TAGS,
    NOTES_MAX_LENGTH,
    OPPORTUNITY_CATEGORIES,
    OPPORTUNITY_TITLE_MAX_LENGTH,
    type OpportunityFormField,
    type OpportunityFormValues
  } from '#lib/domain/connect/opportunities.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';

  interface Props {
    values: OpportunityFormValues;
    errors?: Partial<Record<OpportunityFormField, string>>;
    submitLabel: string;
    /** Already resolved by the caller with resolve(). */
    cancelHref: ResolvedPathname;
  }

  let { values, errors = {}, submitLabel, cancelHref }: Props = $props();

  const categoryOptions = OPPORTUNITY_CATEGORIES.map((c) => ({ value: c.value, label: c.label }));
  const fieldOrder: OpportunityFormField[] = [
    'title',
    'category',
    'deadline',
    'link',
    'tags',
    'notes'
  ];
  const summary = $derived(
    fieldOrder
      .filter((field) => errors[field])
      .map((field) => ({ fieldId: `opportunity-${field}`, message: errors[field]! }))
  );
</script>

<ErrorSummary errors={summary} />

<form method="POST" use:enhance={enhanceWithFocus} novalidate class="opportunity-form">
  <TextField
    id="opportunity-title"
    name="title"
    label="Title"
    hint={`For example “Summer school on machine learning”. Up to ${OPPORTUNITY_TITLE_MAX_LENGTH} characters.`}
    value={values.title}
    error={errors.title}
    autocomplete="off"
  />
  <SelectField
    id="opportunity-category"
    name="category"
    label="Category"
    placeholder="Choose a category"
    options={categoryOptions}
    value={values.category}
    error={errors.category}
  />
  <TextField
    id="opportunity-deadline"
    name="deadline"
    type="date"
    label="Deadline"
    optional
    hint="The last day to apply or register, if there is one."
    value={values.deadline}
    error={errors.deadline}
    min="2000-01-01"
    max="2100-12-31"
  />
  <TextField
    id="opportunity-link"
    name="link"
    type="url"
    label="Link"
    optional
    hint="The web page of the offer, for example https://www.unibz.it/…"
    value={values.link}
    error={errors.link}
    inputmode="url"
    autocomplete="off"
  />
  <TextField
    id="opportunity-tags"
    name="tags"
    label="Tags"
    optional
    hint={`Up to ${MAX_TAGS} words separated by commas, for example “ai, career”.`}
    value={values.tags}
    error={errors.tags}
    autocomplete="off"
  />
  <TextAreaField
    id="opportunity-notes"
    name="notes"
    label="Notes"
    optional
    hint={`Up to ${NOTES_MAX_LENGTH} characters.`}
    value={values.notes}
    error={errors.notes}
  />
  <div class="button-row">
    <button type="submit" class="button-primary">{submitLabel}</button>
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the caller (typed ResolvedPathname) -->
    <a class="button-secondary" href={cancelHref}>Cancel</a>
  </div>
</form>

<style>
  .opportunity-form {
    max-width: 40rem;
    padding: var(--ww-space-5) var(--ww-space-6);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .opportunity-form :global(.field__control) {
    max-width: none;
  }

  @media (max-width: 30rem) {
    .opportunity-form {
      padding: var(--ww-space-4);
    }
  }
</style>
