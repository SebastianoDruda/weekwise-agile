<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import { MAX_INTERESTS } from '#lib/domain/connect/interests.ts';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import { formatWhen } from '#lib/domain/connect/invitations.ts';
  import ExternalLink from '@lucide/svelte/icons/external-link';
  import {
    categoryLabel,
    deadlineText,
    DEADLINE_FILTERS,
    describeFilter,
    isFiltered,
    linkHost,
    OPPORTUNITY_CATEGORIES
  } from '#lib/domain/connect/opportunities.ts';
  import { formatDayShort } from '#lib/domain/shared/weeks.ts';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const filtered = $derived(isFiltered(data.filter));
  const tagHref = (tag: string) => resolve(`/connect?tag=${encodeURIComponent(tag)}#opportunities`);
</script>

<svelte:head>
  <title>Connect · Weekwise</title>
</svelte:head>

<Notice message={data.notice} />

<PageHeader
  title="Connect"
  description="Prepare invitations to study with classmates and keep a list of opportunities. Everything stays on this device; Weekwise never sends anything itself."
>
  {#snippet actions()}
    <a class="button-primary" href={resolve('/connect/invitations/new')}>New invitation</a>
  {/snippet}
</PageHeader>

<section aria-labelledby="invitations-heading">
  <div class="section-head">
    <h2 id="invitations-heading">
      Study invitations{#if data.invitations.length > 0}<span class="count">
          ({data.invitations.length})
        </span>{/if}
    </h2>
  </div>
  {#if data.invitations.length === 0}
    <EmptyState title="No invitations yet" level={3}>
      <p>
        Choose <strong>New invitation</strong> to ask classmates to study together, about one of your
        assignments or any topic. You can also start from an assignment’s page.
      </p>
    </EmptyState>
  {:else}
    <ul class="rows" aria-labelledby="invitations-heading">
      {#each data.invitations as invitation (invitation.id)}
        {@const when = formatWhen(invitation)}
        <li>
          <a
            class="row-title"
            href={resolve('/connect/invitations/[id]', { id: String(invitation.id) })}
          >
            {invitation.topic}
          </a>
          <p class="meta">
            {when ?? 'Date not set'}{#if invitation.place}
              · {invitation.place}{/if}{#if invitation.assignment}
              · {invitation.assignment.title} ({invitation.assignment.courseName}){/if}
          </p>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<section
  id="opportunities"
  class="opportunities"
  aria-labelledby="opportunities-heading"
  tabindex="-1"
>
  <div class="section-head">
    <h2 id="opportunities-heading">
      Saved opportunities{#if data.opportunityCount > 0}<span class="count">
          ({data.opportunityCount})
        </span>{/if}
    </h2>
    <a class="button-secondary button-sm" href={resolve('/connect/opportunities/new')}>
      Save an opportunity
    </a>
  </div>
  {#if data.opportunityCount === 0}
    <EmptyState title="No saved opportunities yet" level={3}>
      <p>
        Keep workshops, internships, events and similar offers here, with their deadline and link,
        so you can come back to them later.
      </p>
    </EmptyState>
  {:else}
    <!-- A GET form: the filter is part of the address and works without JavaScript. -->
    <form method="GET" action="#opportunities" class="filters" aria-label="Filter opportunities">
      <div class="field">
        <label class="field__label" for="filter-category">Category</label>
        <select class="field__control" id="filter-category" name="category">
          <option value="" selected={data.filter.category === ''}>All categories</option>
          {#each OPPORTUNITY_CATEGORIES as category (category.value)}
            <option value={category.value} selected={data.filter.category === category.value}>
              {category.label}
            </option>
          {/each}
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="filter-deadline">Deadline</label>
        <select class="field__control" id="filter-deadline" name="deadline">
          {#each DEADLINE_FILTERS as option (option.value)}
            <option value={option.value} selected={data.filter.deadline === option.value}>
              {option.label}
            </option>
          {/each}
        </select>
      </div>
      <div class="field">
        <label class="field__label" for="filter-tag">Tag</label>
        <select class="field__control" id="filter-tag" name="tag">
          <option value="" selected={data.filter.tag === ''}>All tags</option>
          {#each data.tags as tag (tag)}
            <option value={tag} selected={data.filter.tag === tag}>{tag}</option>
          {/each}
        </select>
      </div>
      <div class="button-row filters__buttons">
        <button type="submit" class="button-secondary">Show results</button>
        {#if filtered}
          <a class="button-ghost" href={resolve('/connect#opportunities')}>Clear filters</a>
        {/if}
      </div>
    </form>

    <!-- US-20: interests are compared with the tags on this device; nothing is sent anywhere. -->
    <form
      id="interests"
      method="POST"
      action="?/saveInterests"
      use:enhance={enhanceWithFocus}
      novalidate
      class="interests"
      aria-label="Compare with your interests"
      tabindex="-1"
    >
      <TextField
        id="interests-field"
        name="interests"
        label="Your interests"
        optional
        hint={`Words such as ai, career or design, separated by commas (up to ${MAX_INTERESTS}). Each opportunity whose tags include one of them is marked as a match, with the shared tags named. Leave empty to stop comparing.`}
        value={form?.interests ?? data.interests.join(', ')}
        error={form?.error}
        autocomplete="off"
      />
      <button type="submit" class="button-secondary">Save interests</button>
    </form>

    {#if data.matchSummary}
      <p class="meta results">{data.matchSummary}</p>
    {/if}

    {#if filtered}
      <p class="meta results">
        Showing {data.opportunities.length} of {data.opportunityCount} saved opportunities for
        {describeFilter(data.filter)}.
      </p>
    {/if}

    {#if data.opportunities.length === 0}
      <EmptyState title="No saved opportunities match" level={3}>
        <p>
          None of your {data.opportunityCount} saved opportunities has {describeFilter(
            data.filter
          )}. Change a filter above, or
          <a href={resolve('/connect#opportunities')}>show all saved opportunities</a>.
        </p>
      </EmptyState>
    {:else}
      <ul class="rows" aria-labelledby="opportunities-heading">
        {#each data.opportunities as opportunity (opportunity.id)}
          <li>
            <a
              class="row-title"
              href={resolve('/connect/opportunities/[id]', { id: String(opportunity.id) })}
            >
              {opportunity.title}
            </a>{#if opportunity.isSample}<SampleBadge />{/if}
            <p class="meta">
              {categoryLabel(opportunity.category)} ·
              {#if opportunity.deadline}<time datetime={opportunity.deadline}>
                  {formatDayShort(opportunity.deadline)}
                </time> ·&nbsp;{/if}{deadlineText(opportunity.deadline, data.today)}
            </p>
            {#if opportunity.match}
              <p class="match" class:match--yes={opportunity.match.shared.length > 0}>
                {opportunity.match.reason}
              </p>
            {/if}
            {#if opportunity.tags.length > 0}
              <ul class="tags" aria-label={`Tags of ${opportunity.title}`}>
                {#each opportunity.tags as tag (tag)}
                  <li>
                    <a class="chip" href={tagHref(tag)}>
                      <span class="visually-hidden">Show opportunities tagged </span>{tag}
                    </a>
                  </li>
                {/each}
              </ul>
            {/if}
            {#if opportunity.link}
              <!-- Only http(s) addresses are ever stored. A new tab without opener or referrer
                 keeps Weekwise safe from the visited page, and the host is named beforehand. -->
              <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external web page -->
              <a
                class="external"
                href={opportunity.link}
                target="_blank"
                rel="noopener noreferrer external"
              >
                Open link<span class="visually-hidden"> for {opportunity.title}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <span class="meta host">{linkHost(opportunity.link)} · opens in a new tab</span>
            {/if}
          </li>
        {/each}
      </ul>
    {/if}
  {/if}
</section>

<style>
  .opportunities {
    margin-top: var(--ww-space-10);
  }

  .row-title {
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .filters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    column-gap: var(--ww-space-4);
    align-items: end;
    margin: 0 0 var(--ww-space-4);
    padding: var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .filters .field__control {
    max-width: none;
  }

  .filters__buttons {
    margin-bottom: var(--ww-space-4);
  }

  .results {
    margin: 0 0 var(--ww-space-3);
  }

  .interests {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0 var(--ww-space-4);
    margin: 0 0 var(--ww-space-4);
  }

  .interests :global(.field) {
    flex: 1 1 20rem;
  }

  .interests button {
    margin-bottom: var(--ww-space-4);
  }

  .match {
    margin: var(--ww-space-1) 0 0;
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
  }

  .match--yes {
    color: var(--ww-text);
    font-weight: 600;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ww-space-2);
    margin: var(--ww-space-2) 0 0;
    padding: 0;
    list-style: none;
  }

  /* Tag links are at least 24 px high (WCAG 2.2 target size). */
  .tags .chip {
    min-height: 24px;
    text-decoration: none;
    color: var(--ww-text);
  }

  .tags .chip:hover {
    text-decoration: underline;
  }

  .external {
    display: inline-flex;
    align-items: center;
    gap: var(--ww-space-1);
    min-height: 24px;
    margin-top: var(--ww-space-2);
    font-weight: 600;
  }

  .host {
    display: inline;
    margin-left: var(--ww-space-2);
  }
</style>
