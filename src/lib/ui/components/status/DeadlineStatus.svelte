<script lang="ts">
  import { deadlineStatus, relativeDueText } from '#lib/domain/work/deadlines.ts';
  import type { IsoDate } from '#lib/domain/shared/dates.ts';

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
    display: inline-flex;
    align-items: center;
    padding: 2px var(--ww-space-2);
    border: 1px solid var(--ww-border);
    border-radius: 999px;
    font-size: var(--ww-text-sm);
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
  }

  .icon {
    margin-right: 0.3em;
  }

  /* Overdue is a scheduling state, not an application error: warning (amber), not red. */
  .deadline-status--overdue {
    border-color: var(--ww-warning-border);
    background: var(--ww-warning-tint);
    color: var(--ww-warning);
  }

  .deadline-status--due-today {
    border-color: var(--ww-info-border);
    background: var(--ww-info-tint);
    color: var(--ww-info);
  }

  .deadline-status--upcoming {
    background: var(--ww-surface-muted);
    color: var(--ww-text-muted);
  }
</style>
