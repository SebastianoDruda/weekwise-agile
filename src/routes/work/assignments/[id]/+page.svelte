<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { page } from '$app/state';
  import RouteModal from '#lib/ui/components/layout/RouteModal.svelte';
  import { openInModal } from '#lib/ui/modal.ts';
  import EditAssignmentPage from './edit/+page.svelte';
  import RemoveTaskPage from './tasks/[taskId]/remove/+page.svelte';
  import { tick } from 'svelte';
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import type { SubmitFunction } from '$app/forms';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import DeadlineStatus from '#lib/ui/components/status/DeadlineStatus.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import { formatDate } from '#lib/domain/shared/dates.ts';
  import { formatDayShort } from '#lib/domain/shared/weeks.ts';
  import { effortToInput, formatEffort } from '#lib/domain/shared/effort.ts';
  import { formatProgress, taskProgress } from '#lib/domain/work/progress.ts';
  import { MAX_TASKS_PER_ASSIGNMENT, TASK_TITLE_MAX_LENGTH } from '#lib/domain/work/tasks.ts';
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
    <form method="POST" action="?/setDone" use:enhance>
      <input type="hidden" name="done" value={assignment.completedAt ? 'false' : 'true'} />
      <button type="submit" class={assignment.completedAt ? 'button-secondary' : 'button-primary'}>
        {assignment.completedAt ? 'Reopen assignment' : 'Mark as done'}
      </button>
    </form>
    <a
      class="button-secondary"
      href={resolve('/work/assignments/[id]/edit', { id: String(assignment.id) })}
      onclick={(event) => openInModal(event, 'edit-assignment')}
    >
      Edit assignment
    </a>
    <a
      class="button-secondary"
      href={resolve(`/connect/invitations/new?assignment=${assignment.id}`)}
    >
      Invite classmates
    </a>
    <a
      class="button-ghost"
      href={resolve('/work/assignments/[id]/remove', { id: String(assignment.id) })}
    >
      Delete assignment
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
      {#if assignment.completedAt}
        <span class="chip chip--success">Done</span>
      {:else}
        <DeadlineStatus dueDate={assignment.dueDate} today={data.today} />
      {/if}
    </dd>
  </div>
  <div>
    <dt>Estimated effort</dt>
    <dd>{formatEffort(assignment.effortMinutes)}</dd>
  </div>
  <div class="details__notes">
    <dt>Notes</dt>
    <dd class="notes">
      {#if assignment.notes}{assignment.notes}{:else}<span class="muted">No notes</span>{/if}
    </dd>
  </div>
</dl>

<section id="tasks" class="tasks" aria-labelledby="tasks-heading" tabindex="-1">
  <div class="section-head">
    <h2 id="tasks-heading">Tasks</h2>
  </div>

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
    <ol class="rows task-list" aria-labelledby="tasks-heading">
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
            <div class="task__text">
              <p class="task__line">
                <span class="task__number" aria-hidden="true">{task.position}.</span>
                <span class="task__title">{task.title}</span>
                {#if isDone}<span class="chip chip--success done-label">Done</span>{/if}
                {#if task.isSample}<SampleBadge />{/if}
              </p>
              <p class="meta">
                <span class="task__effort">
                  {formatEffort(task.effortMinutes)}
                </span>{#if planned.length > 0}
                  · <span class="task__planned">
                    Planned: {planned
                      .map((s) => `${formatDayShort(s.date)} (${formatEffort(s.minutes)})`)
                      .join(', ')}
                  </span>{/if}
              </p>
            </div>
          </div>
          <div class="task__actions">
            <form method="POST" action="?/moveTask" use:enhance={enhanceMove} class="move">
              <input type="hidden" name="taskId" value={task.id} />
              <button
                type="submit"
                name="direction"
                value="up"
                class="button-ghost button-icon"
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
                class="button-ghost button-icon"
                data-move-task={task.id}
                data-direction="down"
                disabled={task.position === tasks.length}
              >
                <span aria-hidden="true">↓</span>
                <span class="visually-hidden">Move “{task.title}” down</span>
              </button>
            </form>
            <details class="task-edit" open={editFailed}>
              <!-- role restores the button Chromium drops when summary is inline-flex. -->
              <!-- svelte-ignore a11y_no_redundant_roles -->
              <summary class="button-ghost" role="button" aria-controls={`task-${task.id}-editor`}>
                Change<span class="visually-hidden"> “{task.title}”</span>
              </summary>
            </details>
            <a
              class="button-ghost button-ghost--danger"
              href={resolve('/work/assignments/[id]/tasks/[taskId]/remove', {
                id: String(assignment.id),
                taskId: String(task.id)
              })}
              onclick={(event) => openInModal(event, 'remove-task')}
            >
              Remove<span class="visually-hidden"> “{task.title}”</span>
            </a>
            <!-- After Remove, so Tab follows the buttons and then the fields.
                 details only shows this form. -->
            <form
              id={`task-${task.id}-editor`}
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
          </div>
        </li>
      {/each}
    </ol>
  {/if}

  {#if tasks.length < MAX_TASKS_PER_ASSIGNMENT}
    <div class="add-task panel">
      <h3 id="add-task-heading">Add a task</h3>
      <form
        method="POST"
        action="?/addTask"
        aria-labelledby="add-task-heading"
        use:enhance={enhanceWithFocus}
        novalidate
        class="add-form"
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
          hint="For example 1.5 or 1:30. Leave empty if unknown."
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

{#if page.state.modal?.key === 'edit-assignment'}
  <RouteModal label="Edit assignment" onclose={() => history.back()}>
    <EditAssignmentPage
      data={page.state.modal.data as ComponentProps<typeof EditAssignmentPage>['data']}
      form={page.form as ComponentProps<typeof EditAssignmentPage>['form']}
      params={{} as ComponentProps<typeof EditAssignmentPage>['params']}
    />
  </RouteModal>
{/if}
{#if page.state.modal?.key === 'remove-task'}
  <RouteModal label="Remove task" onclose={() => history.back()}>
    <RemoveTaskPage
      data={page.state.modal.data as ComponentProps<typeof RemoveTaskPage>['data']}
      form={page.form as ComponentProps<typeof RemoveTaskPage>['form']}
      params={{} as ComponentProps<typeof RemoveTaskPage>['params']}
    />
  </RouteModal>
{/if}

<style>
  .details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: var(--ww-space-4) var(--ww-space-6);
    margin: 0;
    padding: var(--ww-space-4) var(--ww-space-5);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .details div {
    display: grid;
    align-content: start;
    gap: 0.125rem;
  }

  .details__notes {
    grid-column: 1 / -1;
  }

  dt {
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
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
    margin: 0 0 var(--ww-space-8);
  }

  .tasks:focus {
    outline: none;
  }

  .empty {
    color: var(--ww-text-muted);
  }

  .progress {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2) var(--ww-space-4);
    margin: 0 0 var(--ww-space-3);
  }

  .progress__text {
    margin: 0;
  }

  progress {
    flex: 1 1 10rem;
    max-width: 16rem;
    height: 0.5rem;
    accent-color: var(--ww-success);
  }

  .task {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-1) var(--ww-space-3);
  }

  .task__main {
    display: flex;
    align-items: flex-start;
    gap: var(--ww-space-2);
    min-width: 0;
    flex: 1 1 16rem;
  }

  .task__text {
    min-width: 0;
  }

  .task__line {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.125rem var(--ww-space-2);
    margin: 0.5rem 0 0;
  }

  .task__number {
    color: var(--ww-text-muted);
    font-variant-numeric: tabular-nums;
  }

  .task__title {
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .task--done .task__title {
    text-decoration: line-through;
    color: var(--ww-text-muted);
  }

  .check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 2.75rem;
    height: 2.75rem;
    margin: -0.125rem -0.25rem 0 -0.75rem;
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
    color: var(--ww-on-brand);
    font-weight: 700;
    font-size: var(--ww-text-md);
  }

  .check:hover .check__box {
    border-color: var(--ww-text-muted);
  }

  .check--done .check__box {
    border-color: var(--ww-success);
    background: var(--ww-success);
  }

  .task__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.125rem;
  }

  .move {
    display: flex;
  }

  /* Stay as wide as the Change button. display:flex here would drop the summary's button role. */
  .task-edit {
    flex: none;
  }

  /* Hidden until Change is open. A sibling of the buttons, so it wraps under them
     instead of being reordered with CSS `order` (which does not change Tab order). */
  .task__actions:not(:has(.task-edit[open])) > .task-form {
    display: none;
  }

  .task__actions summary {
    list-style: none;
  }

  .task__actions summary::-webkit-details-marker {
    display: none;
  }

  .task-form {
    display: grid;
    flex-basis: 100%;
    gap: var(--ww-space-1);
    justify-items: start;
    margin-top: var(--ww-space-2);
    padding: var(--ww-space-4);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface-muted);
    max-width: 28rem;
  }

  .add-task {
    margin-top: var(--ww-space-4);
  }

  .add-form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 15rem auto;
    align-items: end;
    gap: 0 var(--ww-space-3);
  }

  .add-form :global(.field) {
    margin-bottom: 0;
  }

  .add-form :global(.field__control) {
    max-width: none;
  }

  @media (max-width: 40rem) {
    .add-form {
      grid-template-columns: 1fr;
    }

    .add-form button {
      justify-self: start;
      margin-top: var(--ww-space-3);
    }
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
    .details {
      grid-template-columns: 1fr;
    }
  }
</style>
