<script lang="ts">
  import { deadlineStatus, relativeDueText } from '../domain/deadlines.ts';
  import type { IsoDate } from '../domain/dates.ts';

  interface Props {
    dueDate: IsoDate;
    today: IsoDate;
  }

  let { dueDate, today }: Props = $props();
  const status = $derived(deadlineStatus(dueDate, today));
</script>

<!-- The words carry the meaning; the color and border only support them. -->
<span class={`deadline-status deadline-status--${status}`}>
  {#if status === 'overdue'}<span class="icon" aria-hidden="true">⚠</span>{/if}{relativeDueText(
    dueDate,
    today
  )}
</span>

<style>
  .deadline-status {
    display: inline-block;
    padding: 0 0.5rem;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    font-size: 0.875rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .icon {
    margin-right: 0.3em;
  }

  .deadline-status--overdue {
    border-color: var(--color-danger);
    background: var(--color-danger-surface);
    color: #8f1c13;
  }

  .deadline-status--due-today {
    border-color: #8a6d00;
    background: var(--color-warning-surface);
    color: #5c4700;
  }

  .deadline-status--upcoming {
    background: var(--color-surface-muted);
    color: var(--color-text);
  }
</style>
