<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ResolvedPathname } from '$app/types';
  import ErrorSummary from './ErrorSummary.svelte';
  import SelectField from './SelectField.svelte';
  import TextAreaField from './TextAreaField.svelte';
  import TextField from './TextField.svelte';
  import {
    MESSAGE_MAX_LENGTH,
    PLACE_MAX_LENGTH,
    TOPIC_MAX_LENGTH,
    type InvitationFormField,
    type InvitationFormValues
  } from '#lib/domain/connect/invitations.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';

  interface Props {
    /** Assignments the invitation may start from. */
    assignmentOptions: { value: string; label: string }[];
    values: InvitationFormValues;
    errors?: Partial<Record<InvitationFormField, string>>;
    submitLabel: string;
    /** Already resolved by the caller with resolve(). */
    cancelHref: ResolvedPathname;
  }

  let { assignmentOptions, values, errors = {}, submitLabel, cancelHref }: Props = $props();

  const fieldOrder: InvitationFormField[] = [
    'assignmentId',
    'topic',
    'date',
    'time',
    'place',
    'message'
  ];
  const summary = $derived(
    fieldOrder
      .filter((field) => errors[field])
      .map((field) => ({ fieldId: `invitation-${field}`, message: errors[field]! }))
  );
</script>

<ErrorSummary errors={summary} />

<form method="POST" use:enhance={enhanceWithFocus} novalidate class="invitation-form">
  <SelectField
    id="invitation-assignmentId"
    name="assignmentId"
    label="Assignment"
    placeholder="No assignment — just a topic"
    hint="Optional. Start from one of your assignments, or write any topic below."
    options={assignmentOptions}
    value={values.assignmentId}
    error={errors.assignmentId}
  />
  <TextField
    id="invitation-topic"
    name="topic"
    label="Topic"
    hint={`What you want to study together. Up to ${TOPIC_MAX_LENGTH} characters.`}
    value={values.topic}
    error={errors.topic}
    autocomplete="off"
  />
  <div class="when">
    <TextField
      id="invitation-date"
      name="date"
      type="date"
      label="Date"
      optional
      hint="Leave empty if you have not decided yet."
      value={values.date}
      error={errors.date}
      min="2000-01-01"
      max="2100-12-31"
    />
    <TextField
      id="invitation-time"
      name="time"
      type="time"
      label="Time"
      optional
      hint="Only together with a date, for example 14:30."
      value={values.time}
      error={errors.time}
    />
  </div>
  <TextField
    id="invitation-place"
    name="place"
    label="Place"
    optional
    hint={`A room, a library or an online meeting. Up to ${PLACE_MAX_LENGTH} characters.`}
    value={values.place}
    error={errors.place}
    autocomplete="off"
  />
  <TextAreaField
    id="invitation-message"
    name="message"
    label="Message"
    optional
    hint={`A few words to your classmates. Up to ${MESSAGE_MAX_LENGTH} characters.`}
    value={values.message}
    error={errors.message}
  />
  <p class="meta privacy">
    Saved only on this device. Weekwise never sends invitations and does not ask for your
    classmates’ contact details.
  </p>
  <div class="button-row">
    <button type="submit" class="button-primary">{submitLabel}</button>
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the caller (typed ResolvedPathname) -->
    <a class="button-secondary" href={cancelHref}>Cancel</a>
  </div>
</form>

<style>
  .invitation-form {
    max-width: 40rem;
    padding: var(--ww-space-5) var(--ww-space-6);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .invitation-form :global(.field__control) {
    max-width: none;
  }

  .when {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    column-gap: var(--ww-space-4);
  }

  .privacy {
    margin: 0 0 var(--ww-space-4);
  }

  @media (max-width: 30rem) {
    .invitation-form {
      padding: var(--ww-space-4);
    }
  }
</style>
