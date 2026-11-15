import { tick } from 'svelte';
import type { SubmitFunction } from '$app/forms';

/**
 * Progressive enhancement for forms that create or change records:
 * - submit without a full page reload;
 * - after a successful change (the action redirects), clear the form, as a full page
 *   load would, so the next entry starts empty;
 * - when the server rejects the input, keep what was typed and move keyboard focus to the
 *   first invalid field, so the student (and screen readers) land on the message.
 */
export const enhanceWithFocus: SubmitFunction = () => {
  return async ({ formElement, result, update }) => {
    if (result.type === 'redirect') formElement.reset();
    await update({ reset: result.type !== 'failure' });
    if (result.type !== 'failure') return;
    await tick();
    const invalid =
      formElement.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      document.querySelector<HTMLElement>('main [aria-invalid="true"]');
    invalid?.focus();
  };
};
