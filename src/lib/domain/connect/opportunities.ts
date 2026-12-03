import {
  daysBetween,
  isIsoDate,
  MAX_YEAR,
  MIN_YEAR,
  type IsoDate
} from '#lib/domain/shared/dates.ts';
import { normalizeText } from '#lib/domain/shared/text.ts';

export const OPPORTUNITY_TITLE_MAX_LENGTH = 120;
export const LINK_MAX_LENGTH = 500;
export const NOTES_MAX_LENGTH = 1000;
export const TAG_MAX_LENGTH = 30;
export const MAX_TAGS = 8;

/** The categories a student can choose, in the order they are offered. */
export const OPPORTUNITY_CATEGORIES = [
  { value: 'workshop', label: 'Workshop' },
  { value: 'internship', label: 'Internship' },
  { value: 'event', label: 'Event' },
  { value: 'scholarship', label: 'Scholarship' },
  { value: 'competition', label: 'Competition' },
  { value: 'other', label: 'Other' }
] as const;

export type OpportunityCategory = (typeof OPPORTUNITY_CATEGORIES)[number]['value'];

export function isOpportunityCategory(value: unknown): value is OpportunityCategory {
  return OPPORTUNITY_CATEGORIES.some((category) => category.value === value);
}

export function categoryLabel(category: OpportunityCategory): string {
  return OPPORTUNITY_CATEGORIES.find((c) => c.value === category)!.label;
}

/** A workshop, internship, event or similar offer the student saved to revisit later. */
export interface Opportunity {
  id: number;
  title: string;
  category: OpportunityCategory;
  deadline: IsoDate | null;
  /** An http(s) address, or '' when none was saved. */
  link: string;
  /** Lower-case tags in the order they were entered. */
  tags: string[];
  notes: string;
  isSample: boolean;
}

/** Valid, normalized opportunity data ready to be saved. */
export type OpportunityInput = Omit<Opportunity, 'id' | 'isSample'>;

export type OpportunityFormField = 'title' | 'category' | 'deadline' | 'link' | 'tags' | 'notes';

/** The raw form values, kept as typed so the form can be shown again after an error. */
export type OpportunityFormValues = Record<OpportunityFormField, string>;

export type OpportunityValidation =
  | { ok: true; value: OpportunityInput }
  | {
      ok: false;
      values: OpportunityFormValues;
      errors: Partial<Record<OpportunityFormField, string>>;
    };

function text(raw: unknown): string {
  return typeof raw === 'string' ? raw : '';
}

/**
 * Checks a web address and returns it in a safe, normalized form, or null if it cannot be
 * opened safely. Only http and https are allowed, so a saved link can never run a script
 * (javascript:) or open local files. "example.org/page" is read as "https://example.org/page".
 */
export function normalizeLink(raw: string): string | null {
  const value = raw.trim();
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (!url.hostname.includes('.') && url.hostname !== 'localhost') return null;
  if (url.username || url.password) return null;
  return url.href;
}

/** The host name shown next to a link, so the student knows where it leads. */
export function linkHost(link: string): string {
  try {
    return new URL(link).hostname;
  } catch {
    return '';
  }
}

/** Splits "AI, Career , ai" into ["ai", "career"]: trimmed, lower case, without repeats. */
export function parseTags(raw: string): string[] {
  const tags: string[] = [];
  for (const part of raw.split(',')) {
    const tag = normalizeText(part).toLocaleLowerCase('en');
    if (tag !== '' && !tags.includes(tag)) tags.push(tag);
  }
  return tags;
}

/** Validates an opportunity entered by the student. Title and category are required. */
export function validateOpportunity(
  raw: Partial<Record<OpportunityFormField, unknown>>
): OpportunityValidation {
  const values: OpportunityFormValues = {
    title: text(raw.title),
    category: text(raw.category),
    deadline: text(raw.deadline).trim(),
    link: text(raw.link).trim(),
    tags: text(raw.tags),
    notes: text(raw.notes)
  };
  const errors: Partial<Record<OpportunityFormField, string>> = {};

  const title = normalizeText(values.title);
  if (title === '') errors.title = 'Enter a title.';
  else if (title.length > OPPORTUNITY_TITLE_MAX_LENGTH) {
    errors.title = `Use at most ${OPPORTUNITY_TITLE_MAX_LENGTH} characters (this title has ${title.length}).`;
  }

  if (values.category === '') errors.category = 'Choose a category.';
  else if (!isOpportunityCategory(values.category)) {
    errors.category = 'Choose one of the listed categories.';
  }

  if (values.deadline !== '') {
    if (!isIsoDate(values.deadline)) {
      errors.deadline = 'Enter a real date in the format YYYY-MM-DD, for example 2027-01-15.';
    } else {
      const year = Number(values.deadline.slice(0, 4));
      if (year < MIN_YEAR || year > MAX_YEAR) {
        errors.deadline = `Enter a date between the years ${MIN_YEAR} and ${MAX_YEAR}.`;
      }
    }
  }

  let link = '';
  if (values.link !== '') {
    const normalized = normalizeLink(values.link);
    if (normalized === null) {
      errors.link =
        'Enter a web address that starts with https:// or http://, for example https://www.unibz.it.';
    } else if (normalized.length > LINK_MAX_LENGTH) {
      errors.link = `Use a web address of at most ${LINK_MAX_LENGTH} characters.`;
    } else {
      link = normalized;
    }
  }

  const tags = parseTags(values.tags);
  if (tags.length > MAX_TAGS) errors.tags = `Use at most ${MAX_TAGS} tags.`;
  else if (tags.some((tag) => tag.length > TAG_MAX_LENGTH)) {
    errors.tags = `Keep each tag to at most ${TAG_MAX_LENGTH} characters.`;
  }

  const notes = values.notes.trim();
  if (notes.length > NOTES_MAX_LENGTH) {
    errors.notes = `Use at most ${NOTES_MAX_LENGTH} characters (these notes have ${notes.length}).`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, values, errors };
  return {
    ok: true,
    value: {
      title,
      category: values.category as OpportunityCategory,
      deadline: values.deadline === '' ? null : values.deadline,
      link,
      tags,
      notes
    }
  };
}

/** Form values to edit a saved opportunity. */
export function opportunityToForm(opportunity: Opportunity): OpportunityFormValues {
  return {
    title: opportunity.title,
    category: opportunity.category,
    deadline: opportunity.deadline ?? '',
    link: opportunity.link,
    tags: opportunity.tags.join(', '),
    notes: opportunity.notes
  };
}

export const emptyOpportunityForm: OpportunityFormValues = {
  title: '',
  category: '',
  deadline: '',
  link: '',
  tags: '',
  notes: ''
};

/** The deadline in words relative to today, e.g. "Deadline in 5 days" or "Deadline passed". */
export function deadlineText(deadline: IsoDate | null, today: IsoDate): string {
  if (deadline === null) return 'No deadline';
  const days = daysBetween(today, deadline);
  if (days < 0)
    return days === -1 ? 'Deadline passed yesterday' : `Deadline passed ${-days} days ago`;
  if (days === 0) return 'Deadline today';
  if (days === 1) return 'Deadline tomorrow';
  return `Deadline in ${days} days`;
}

/** Deadline filters, in the order they are offered. */
export const DEADLINE_FILTERS = [
  { value: 'any', label: 'Any deadline' },
  { value: 'next-7', label: 'In the next 7 days' },
  { value: 'next-30', label: 'In the next 30 days' },
  { value: 'open', label: 'Not passed yet (or no deadline)' },
  { value: 'passed', label: 'Already passed' },
  { value: 'none', label: 'No deadline' }
] as const;

export type DeadlineFilter = (typeof DEADLINE_FILTERS)[number]['value'];

export interface OpportunityFilter {
  /** A category, or '' for all categories. */
  category: OpportunityCategory | '';
  deadline: DeadlineFilter;
  /** A tag, or '' for all tags. */
  tag: string;
}

export const noFilter: OpportunityFilter = { category: '', deadline: 'any', tag: '' };

/**
 * Reads the filter from the page address (?category=…&deadline=…&tag=…). Unknown values are
 * ignored, so an old or edited link never breaks the page; it just shows more results.
 */
export function filterFromParams(params: URLSearchParams): OpportunityFilter {
  const category = params.get('category') ?? '';
  const deadline = params.get('deadline') ?? '';
  const [tag = ''] = parseTags(params.get('tag') ?? '');
  return {
    category: isOpportunityCategory(category) ? category : '',
    deadline: DEADLINE_FILTERS.some((f) => f.value === deadline)
      ? (deadline as DeadlineFilter)
      : 'any',
    tag: tag.length <= TAG_MAX_LENGTH ? tag : ''
  };
}

export function isFiltered(filter: OpportunityFilter): boolean {
  return filter.category !== '' || filter.deadline !== 'any' || filter.tag !== '';
}

function matchesDeadline(
  deadline: IsoDate | null,
  filter: DeadlineFilter,
  today: IsoDate
): boolean {
  if (filter === 'any') return true;
  if (filter === 'none') return deadline === null;
  if (filter === 'open') return deadline === null || deadline >= today;
  if (deadline === null) return false;
  const days = daysBetween(today, deadline);
  if (filter === 'passed') return days < 0;
  return days >= 0 && days <= (filter === 'next-7' ? 7 : 30);
}

/** The opportunities that match every part of the filter, in their original order. */
export function filterOpportunities<T extends Pick<Opportunity, 'category' | 'deadline' | 'tags'>>(
  opportunities: readonly T[],
  filter: OpportunityFilter,
  today: IsoDate
): T[] {
  return opportunities.filter(
    (o) =>
      (filter.category === '' || o.category === filter.category) &&
      matchesDeadline(o.deadline, filter.deadline, today) &&
      (filter.tag === '' || o.tags.includes(filter.tag))
  );
}

/** Every tag used by the given opportunities, alphabetically, without repeats. */
export function allTags(opportunities: readonly Pick<Opportunity, 'tags'>[]): string[] {
  return [...new Set(opportunities.flatMap((o) => o.tags))].sort((a, b) =>
    a.localeCompare(b, 'en')
  );
}

/** The active filter in words, e.g. "category Internship, deadline in the next 7 days, tag “ai”". */
export function describeFilter(filter: OpportunityFilter): string {
  const parts: string[] = [];
  if (filter.category) parts.push(`category ${categoryLabel(filter.category)}`);
  if (filter.deadline !== 'any') {
    const label = DEADLINE_FILTERS.find((f) => f.value === filter.deadline)!.label;
    parts.push(`deadline: ${label.toLocaleLowerCase('en')}`);
  }
  if (filter.tag) parts.push(`tag “${filter.tag}”`);
  return parts.join(', ');
}
