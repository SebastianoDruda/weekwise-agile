import { tick } from 'svelte';
import type { SubmitFunction } from '$app/forms';

/**
 * Progressive enhancement for forms that create or change records:
 * - submit without a full page reload;
 * - while saving, mark the form busy and disable its submit buttons, so a double click
 *   cannot save the same record twice;
 * - after a successful change (the action redirects), clear the form, as a full page
 *   load would, so the next entry starts empty;
 * - when the server rejects the input, keep what was typed and move keyboard focus to the
 *   error summary (multi-field forms) or the first invalid field, so the student and
 *   screen readers land on the message.
 */
export const enhanceWithFocus: SubmitFunction = ({ formElement }) => {
  const buttons = formElement.querySelectorAll<HTMLButtonElement>('button[type="submit"]');
  formElement.setAttribute('aria-busy', 'true');
  buttons.forEach((button) => (button.disabled = true));

  return async ({ result, update }) => {
    try {
      if (result.type === 'redirect') formElement.reset();
      await update({ reset: result.type !== 'failure' });
    } finally {
      formElement.removeAttribute('aria-busy');
      buttons.forEach((button) => (button.disabled = false));
    }
    if (result.type !== 'failure') return;
    await tick();
    const target =
      document.querySelector<HTMLElement>('main [data-error-summary]') ??
      formElement.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      document.querySelector<HTMLElement>('main [aria-invalid="true"]');
    target?.focus();
  };
};
