<script lang="ts">
  import { tick } from 'svelte';
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import type { SubmitFunction } from '$app/forms';
  import Breadcrumbs from '#lib/ui/components/Breadcrumbs.svelte';
  import DeadlineStatus from '#lib/ui/components/DeadlineStatus.svelte';
  import Notice from '#lib/ui/components/Notice.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/SampleBadge.svelte';
  import TextField from '#lib/ui/components/TextField.svelte';
  import { formatDate } from '#lib/domain/dates.ts';
  import { formatDayShort } from '#lib/domain/weeks.ts';
  import { effortToInput, formatEffort } from '#lib/domain/effort.ts';
  import { formatProgress, taskProgress } from '#lib/domain/progress.ts';
  import { MAX_TASKS_PER_ASSIGNMENT, TASK_TITLE_MAX_LENGTH } from '#lib/domain/tasks.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();
  const assignment = $derived(data.assignment);
  const tasks = $derived(data.tasks);
  const progress = $derived(taskProgress(tasks));

  const addFailed = $derived(form?.action === 'add');
  /** A message that does not belong to one field (e.g. a task removed in another tab). */
  const taskMessage = $derived(
    form && 'message' in form && form.taskId === null ? form.message : null
  );
  const moveNotice = $derived(form && 'moved' in form ? form.moved : null);

  function fieldError(field: 'title' | 'effortHours', action: string, taskId: number | null) {
    if (!form || form.action !== action || form.taskId !== taskId) return null;
    return 'errors' in form ? (form.errors?.[field] ?? null) : null;
  }

  function fieldValue(field: 'title' | 'effortHours', action: string, taskId: number | null) {
    if (!form || form.action !== action || form.taskId !== taskId) return null;
    return 'values' in form ? (form.values?.[field] ?? null) : null;
  }

  /**
   * Moving a task re-renders the list in its new order. Keep keyboard focus on the button the
   * student used (or on the other one, if the task reached the top or bottom).
   */
  const enhanceMove: SubmitFunction = ({ formData }) => {
    const taskId = String(formData.get('taskId'));
    const direction = String(formData.get('direction'));
    return async ({ update }) => {
      await update({ reset: false });
      await tick();
      const buttons = document.querySelectorAll<HTMLButtonElement>(`[data-move-task="${taskId}"]`);
      const enabled = [...buttons].filter((button) => !button.disabled);
      (enabled.find((b) => b.dataset.direction === direction) ?? enabled[0])?.focus();
    };
  };

  /** Marking a task done changes its button label; keep focus on that button. */
  const enhanceToggle: SubmitFunction = ({ formData }) => {
    const taskId = String(formData.get('taskId'));
    return async ({ update }) => {
      await update({ reset: false });
      await tick();
      document.querySelector<HTMLButtonElement>(`[data-toggle-task="${taskId}"]`)?.focus();
    };
  };
</script>

<svelte:head>
  <title>{assignment.title} · Weekwise</title>
</svelte:head>

<Breadcrumbs current={assignment.title} />

<Notice message={moveNotice ?? data.notice} />

<PageHeader title={assignment.title}>
  {#snippet badge()}
    {#if assignment.isSample}<SampleBadge />{/if}
  {/snippet}
  {#snippet actions()}
    <a
      class="button-primary"
      href={resolve('/work/assignments/[id]/edit', { id: String(assignment.id) })}
    >
      Edit assignment
    </a>
  {/snippet}
</PageHeader>

<dl class="details">
  <div>
    <dt>Course</dt>
    <dd>
      {assignment.courseName}
      {#if assignment.courseArchived}<span class="muted">(archived course)</span>{/if}
    </dd>
  </div>
  <div>
    <dt>Due date</dt>
    <dd>
      <time datetime={assignment.dueDate}>{formatDate(assignment.dueDate)}</time>
      <DeadlineStatus dueDate={assignment.dueDate} today={data.today} />
    </dd>
  </div>
  <div>
    <dt>Estimated effort</dt>
    <dd>{formatEffort(assignment.effortMinutes)}</dd>
  </div>
  <div>
    <dt>Notes</dt>
    <dd class="notes">
      {#if assignment.notes}{assignment.notes}{:else}<span class="muted">No notes</span>{/if}
    </dd>
  </div>
</dl>

<section id="tasks" class="tasks" aria-labelledby="tasks-heading" tabindex="-1">
  <h2 id="tasks-heading">Tasks</h2>
  <p class="section-hint">
    Break the assignment into smaller steps, in the order you want to do them.
  </p>

  {#if taskMessage}
    <p class="error-banner" role="alert">{taskMessage}</p>
  {/if}

  {#if tasks.length === 0}
    <p class="empty">No tasks yet. Add the first step below.</p>
  {:else}
    <div class="progress" data-testid="task-progress">
      <p class="progress__text">
        <strong>{formatProgress(progress)}</strong>
        {#if progress.done < progress.total}
          <span class="muted">
            · {formatEffort(progress.remainingMinutes)} estimated remaining{#if progress.openWithoutEstimate > 0}
              , plus {progress.openWithoutEstimate}
              {progress.openWithoutEstimate === 1 ? 'task' : 'tasks'} not estimated{/if}
          </span>
        {/if}
      </p>
      <progress max={progress.total} value={progress.done} aria-label="Tasks done">
        {progress.percent} %
      </progress>
    </div>
    <ol class="task-list card" aria-labelledby="tasks-heading">
      {#each tasks as task (task.id)}
        {@const editFailed = form?.action === 'update' && form?.taskId === task.id}
        {@const isDone = task.completedAt !== null}
        {@const planned = data.sessions.filter((session) => session.taskId === task.id)}
        <li class="task" class:task--done={isDone}>
          <div class="task__main">
            <form method="POST" action="?/toggleTask" use:enhance={enhanceToggle}>
              <input type="hidden" name="taskId" value={task.id} />
              <input type="hidden" name="done" value={String(!isDone)} />
              <button
                type="submit"
                class="check"
                class:check--done={isDone}
                data-toggle-task={task.id}
                aria-pressed={isDone}
              >
                <span class="check__box" aria-hidden="true">{isDone ? '✓' : ''}</span>
                <span class="visually-hidden">Done: {task.title}</span>
              </button>
            </form>
            <span class="task__number" aria-hidden="true">{task.position}.</span>
            <span class="task__title">{task.title}</span>
            {#if isDone}<span class="done-label">Done</span>{/if}
            {#if task.isSample}<SampleBadge />{/if}
            <span class="task__effort">{formatEffort(task.effortMinutes)}</span>
            {#if planned.length > 0}
              <span class="task__planned">
                Planned: {planned
                  .map((s) => `${formatDayShort(s.date)} (${formatEffort(s.minutes)})`)
                  .join(', ')}
              </span>
            {/if}
          </div>
          <div class="task__actions">
            <form method="POST" action="?/moveTask" use:enhance={enhanceMove} class="move">
              <input type="hidden" name="taskId" value={task.id} />
              <button
                type="submit"
                name="direction"
                value="up"
                class="button-secondary button-icon"
                data-move-task={task.id}
                data-direction="up"
                disabled={task.position === 1}
              >
                <span aria-hidden="true">↑</span>
                <span class="visually-hidden">Move “{task.title}” up</span>
              </button>
              <button
                type="submit"
                name="direction"
                value="down"
                class="button-secondary button-icon"
                data-move-task={task.id}
                data-direction="down"
                disabled={task.position === tasks.length}
              >
                <span aria-hidden="true">↓</span>
                <span class="visually-hidden">Move “{task.title}” down</span>
              </button>
            </form>
            <details open={editFailed}>
              <summary class="button-secondary">
                Change<span class="visually-hidden"> “{task.title}”</span>
              </summary>
              <form
                method="POST"
                action="?/updateTask"
                use:enhance={enhanceWithFocus}
                novalidate
                class="task-form"
              >
                <input type="hidden" name="taskId" value={task.id} />
                <TextField
                  id={`task-${task.id}-title`}
                  name="title"
                  label="Task"
                  value={fieldValue('title', 'update', task.id) ?? task.title}
                  error={fieldError('title', 'update', task.id)}
                  autocomplete="off"
                />
                <TextField
                  id={`task-${task.id}-effort`}
                  name="effortHours"
                  label="Estimated effort in hours"
                  optional
                  inputmode="decimal"
                  value={fieldValue('effortHours', 'update', task.id) ??
                    effortToInput(task.effortMinutes)}
                  error={fieldError('effortHours', 'update', task.id)}
                  autocomplete="off"
                />
                <button type="submit" class="button-primary">Save task</button>
              </form>
            </details>
            <a
              class="button-secondary"
              href={resolve('/work/assignments/[id]/tasks/[taskId]/remove', {
                id: String(assignment.id),
                taskId: String(task.id)
              })}
            >
              Remove<span class="visually-hidden"> “{task.title}”</span>
            </a>
          </div>
        </li>
      {/each}
    </ol>
  {/if}

  {#if tasks.length < MAX_TASKS_PER_ASSIGNMENT}
    <div class="add-task">
      <h3 id="add-task-heading">Add a task</h3>
      <form
        method="POST"
        action="?/addTask"
        aria-labelledby="add-task-heading"
        use:enhance={enhanceWithFocus}
        novalidate
        class="task-form"
      >
        <TextField
          id="new-task-title"
          name="title"
          label="Task"
          hint={`For example “Read chapter 3”. Up to ${TASK_TITLE_MAX_LENGTH} characters.`}
          value={fieldValue('title', 'add', null) ?? ''}
          error={fieldError('title', 'add', null) ??
            (addFailed && form && 'message' in form ? form.message : null)}
          autocomplete="off"
        />
        <TextField
          id="new-task-effort"
          name="effortHours"
          label="Estimated effort in hours"
          optional
          hint="For example 1.5. Leave it empty if you do not know yet."
          inputmode="decimal"
          value={fieldValue('effortHours', 'add', null) ?? ''}
          error={fieldError('effortHours', 'add', null)}
          autocomplete="off"
        />
        <button type="submit" class="button-secondary">Add task</button>
      </form>
    </div>
  {:else}
    <p class="section-hint">
      This assignment has the maximum of {MAX_TASKS_PER_ASSIGNMENT} tasks.
    </p>
  {/if}
</section>

<p><a href={resolve('/work')}>Back to My Work</a></p>

<style>
  .details {
    display: grid;
    gap: 0;
    margin: 1rem 0 1.5rem;
    max-width: 40rem;
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .details div {
    display: grid;
    grid-template-columns: minmax(8rem, 12rem) 1fr;
    gap: 0.25rem 1rem;
    padding: 0.75rem 1rem;
  }

  .details div + div {
    border-top: 1px solid var(--ww-border);
  }

  dt {
    font-weight: 600;
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .notes {
    /* Notes keep the student's line breaks; Svelte escapes the text, so no HTML is run. */
    white-space: pre-line;
  }

  .muted {
    color: var(--ww-text-muted);
  }

  .tasks {
    max-width: 48rem;
    margin: 2rem 0;
  }

  .tasks:focus {
    outline: none;
  }

  .empty {
    color: var(--ww-text-muted);
  }

  .task-list {
    list-style: none;
    margin: 0 0 1.5rem;
    padding: 0;
  }

  .task {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    padding: 0.75rem 1rem;
  }

  .task + .task {
    border-top: 1px solid var(--ww-border);
  }

  .task__main {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 0.5rem;
    min-width: 0;
    flex: 1 1 14rem;
    padding-top: 0.5rem;
  }

  .progress {
    margin: 0 0 1rem;
  }

  .progress__text {
    margin: 0 0 0.5rem;
  }

  progress {
    width: 100%;
    max-width: 24rem;
    height: 0.5rem;
    accent-color: var(--ww-success);
  }

  .check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.75rem;
    height: 2.75rem;
    margin: -0.625rem 0 -0.625rem -0.625rem;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .check__box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.375rem;
    height: 1.375rem;
    border: 2px solid var(--ww-border-strong);
    border-radius: 0.375rem;
    background: var(--ww-surface);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.875rem;
  }

  .check:hover .check__box {
    border-color: var(--ww-text-muted);
  }

  .check--done .check__box {
    border-color: var(--ww-success);
    background: var(--ww-success);
  }

  .task--done .task__title {
    text-decoration: line-through;
    color: var(--ww-text-muted);
  }

  .done-label {
    padding: 0 0.5rem;
    border-radius: 999px;
    background: var(--ww-success-tint);
    color: var(--ww-text);
    font-size: 0.8125rem;
    font-weight: 600;
  }

  .task__number {
    color: var(--ww-text-muted);
    font-variant-numeric: tabular-nums;
  }

  .task__title {
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .task__planned {
    flex-basis: 100%;
    color: var(--ww-text-muted);
    font-size: 0.8125rem;
  }

  .task__effort {
    color: var(--ww-text-muted);
    font-size: 0.875rem;
  }

  .task__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .move {
    display: flex;
    gap: 0.25rem;
  }

  .task__actions details[open] {
    flex-basis: 100%;
  }

  .task-form {
    display: grid;
    gap: 0.75rem;
    justify-items: start;
    margin-top: 0.75rem;
    max-width: 28rem;
  }

  .add-task h3 {
    margin: 0 0 0.25rem;
    font-size: 1rem;
  }

  .error-banner {
    margin: 0 0 1rem;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--ww-error);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-error-tint);
    font-weight: 600;
  }

  @media (max-width: 30rem) {
    .details div {
      grid-template-columns: 1fr;
    }
  }
</style>
