<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ResolvedPathname } from '$app/types';
  import ErrorSummary from './ErrorSummary.svelte';
  import SelectField from './SelectField.svelte';
  import TextAreaField from './TextAreaField.svelte';
  import TextField from './TextField.svelte';
  import { NOTES_MAX_LENGTH, TITLE_MAX_LENGTH } from '#lib/domain/work/assignments.ts';
  import type { AssignmentFormField, AssignmentFormValues } from '#lib/domain/work/assignments.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';

  interface Props {
    /** Courses the student may choose; label includes "(archived)" where relevant. */
    courseOptions: { value: string; label: string }[];
    values: AssignmentFormValues;
    errors?: Partial<Record<AssignmentFormField, string>>;
    submitLabel: string;
    /** Already resolved by the caller with resolve(). */
    cancelHref: ResolvedPathname;
    /** When editing: the saved version the form shows, to notice saves made elsewhere (#41). */
    version?: string;
  }

  let { courseOptions, values, errors = {}, submitLabel, cancelHref, version }: Props = $props();

  const fieldOrder: AssignmentFormField[] = [
    'title',
    'courseId',
    'dueDate',
    'effortHours',
    'notes'
  ];
  const summary = $derived(
    fieldOrder
      .filter((field) => errors[field])
      .map((field) => ({ fieldId: `assignment-${field}`, message: errors[field]! }))
  );
</script>

<ErrorSummary errors={summary} />

<form method="POST" use:enhance={enhanceWithFocus} novalidate class="assignment-form">
  {#if version}<input type="hidden" name="version" value={version} />{/if}
  <TextField
    id="assignment-title"
    name="title"
    label="Title"
    hint={`What the course asks you to do. Up to ${TITLE_MAX_LENGTH} characters.`}
    value={values.title}
    error={errors.title}
    autocomplete="off"
  />
  <SelectField
    id="assignment-courseId"
    name="courseId"
    label="Course"
    placeholder="Choose a course"
    options={courseOptions}
    value={values.courseId}
    error={errors.courseId}
  />
  <TextField
    id="assignment-dueDate"
    name="dueDate"
    type="date"
    label="Due date"
    hint="The day the assignment must be handed in. Pick it in the calendar or type it."
    value={values.dueDate}
    error={errors.dueDate}
    min="2000-01-01"
    max="2100-12-31"
  />
  <TextField
    id="assignment-effortHours"
    name="effortHours"
    label="Estimated effort in hours"
    optional
    hint="For example 3, 2.5 or 2:30. Leave empty if you do not know yet — it will show as “Not estimated”, not as zero."
    value={values.effortHours}
    error={errors.effortHours}
    inputmode="decimal"
    autocomplete="off"
  />
  <TextAreaField
    id="assignment-notes"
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
  /* One card holds the whole form, so it reads as one task with one primary action. */
  .assignment-form {
    max-width: 40rem;
    padding: var(--ww-space-5) var(--ww-space-6);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .assignment-form :global(.field__control) {
    max-width: none;
  }

  .button-row {
    margin-top: var(--ww-space-2);
  }

  @media (max-width: 30rem) {
    .assignment-form {
      padding: var(--ww-space-4);
    }
  }
</style>
