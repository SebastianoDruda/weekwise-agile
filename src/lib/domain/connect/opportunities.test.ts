import { describe, expect, it } from 'vitest';
import {
  allTags,
  categoryLabel,
  deadlineText,
  describeFilter,
  filterFromParams,
  filterOpportunities,
  isFiltered,
  noFilter,
  type OpportunityCategory,
  type OpportunityFilter,
  linkHost,
  MAX_TAGS,
  normalizeLink,
  opportunityToForm,
  parseTags,
  validateOpportunity
} from './opportunities.ts';

const empty = { title: '', category: '', deadline: '', link: '', tags: '', notes: '' };

describe('validateOpportunity', () => {
  it('needs only a title and a category', () => {
    expect(
      validateOpportunity({ ...empty, title: ' Summer   school ', category: 'event' })
    ).toEqual({
      ok: true,
      value: {
        title: 'Summer school',
        category: 'event',
        deadline: null,
        link: '',
        tags: [],
        notes: ''
      }
    });
  });

  it('reports a missing title and category together', () => {
    expect(validateOpportunity(empty)).toMatchObject({
      ok: false,
      errors: { title: 'Enter a title.', category: 'Choose a category.' }
    });
    expect(validateOpportunity({ ...empty, title: 'x', category: 'party' })).toMatchObject({
      ok: false,
      errors: { category: 'Choose one of the listed categories.' }
    });
  });

  it('stores an optional deadline, link, tags and notes', () => {
    const result = validateOpportunity({
      title: 'Data science internship',
      category: 'internship',
      deadline: '2027-01-15',
      link: 'example.org/jobs?id=4',
      tags: 'AI, career , ai',
      notes: '  Ask the career service.  '
    });
    expect(result).toEqual({
      ok: true,
      value: {
        title: 'Data science internship',
        category: 'internship',
        deadline: '2027-01-15',
        link: 'https://example.org/jobs?id=4',
        tags: ['ai', 'career'],
        notes: 'Ask the career service.'
      }
    });
  });

  it('rejects impossible deadlines, unsafe links and too many tags, keeping what was typed', () => {
    const result = validateOpportunity({
      ...empty,
      title: 'x',
      category: 'other',
      deadline: '2027-02-30',
      link: 'javascript:alert(1)',
      tags: Array.from({ length: MAX_TAGS + 1 }, (_, i) => `t${i}`).join(',')
    });
    expect(result).toMatchObject({
      ok: false,
      values: { link: 'javascript:alert(1)' },
      errors: {
        deadline: expect.stringContaining('real date'),
        link: expect.stringContaining('https://'),
        tags: `Use at most ${MAX_TAGS} tags.`
      }
    });
  });
});

describe('links', () => {
  it('accepts http and https addresses only', () => {
    expect(normalizeLink('https://www.unibz.it/en/')).toBe('https://www.unibz.it/en/');
    expect(normalizeLink('http://example.org')).toBe('http://example.org/');
    expect(normalizeLink('www.example.org')).toBe('https://www.example.org/');
    for (const unsafe of [
      'javascript:alert(1)',
      'data:text/html,hi',
      'file:///etc/passwd',
      'ftp://example.org',
      'https://user:secret@example.org',
      'not a link',
      'https://intranet'
    ]) {
      expect(normalizeLink(unsafe)).toBeNull();
    }
  });

  it('shows where a link leads', () => {
    expect(linkHost('https://www.unibz.it/en/news')).toBe('www.unibz.it');
    expect(linkHost('nonsense')).toBe('');
  });
});

describe('tags and labels', () => {
  it('normalizes tags', () => {
    expect(parseTags(' Machine   Learning,, HCI ,hci')).toEqual(['machine learning', 'hci']);
    expect(parseTags('   ')).toEqual([]);
  });

  it('names categories and turns a record back into form values', () => {
    expect(categoryLabel('scholarship')).toBe('Scholarship');
    expect(
      opportunityToForm({
        id: 1,
        title: 'Hackathon',
        category: 'competition',
        deadline: null,
        link: 'https://example.org/',
        tags: ['ai', 'teams'],
        notes: '',
        isSample: false
      })
    ).toEqual({
      title: 'Hackathon',
      category: 'competition',
      deadline: '',
      link: 'https://example.org/',
      tags: 'ai, teams',
      notes: ''
    });
  });
});

describe('deadlineText', () => {
  it('states the deadline relative to today', () => {
    const today = '2026-12-02';
    expect(deadlineText(null, today)).toBe('No deadline');
    expect(deadlineText('2026-12-02', today)).toBe('Deadline today');
    expect(deadlineText('2026-12-03', today)).toBe('Deadline tomorrow');
    expect(deadlineText('2026-12-12', today)).toBe('Deadline in 10 days');
    expect(deadlineText('2026-12-01', today)).toBe('Deadline passed yesterday');
    expect(deadlineText('2026-11-25', today)).toBe('Deadline passed 7 days ago');
  });
});

describe('US-16 filtering', () => {
  const today = '2026-12-02';
  const list = [
    { id: 1, category: 'workshop', deadline: '2026-12-05', tags: ['ai'] },
    { id: 2, category: 'internship', deadline: '2026-12-20', tags: ['career', 'ai'] },
    { id: 3, category: 'event', deadline: '2026-11-20', tags: [] },
    { id: 4, category: 'internship', deadline: null, tags: ['career'] }
  ] as const satisfies readonly {
    id: number;
    category: OpportunityCategory;
    deadline: string | null;
    tags: readonly string[];
  }[];
  const ids = (filter: Partial<OpportunityFilter>) =>
    filterOpportunities(
      list.map((o) => ({ ...o, tags: [...o.tags] })),
      { ...noFilter, ...filter },
      today
    ).map((o) => o.id);

  it('shows everything without a filter', () => {
    expect(ids({})).toEqual([1, 2, 3, 4]);
  });

  it('filters by category, deadline and tag, and combines them', () => {
    expect(ids({ category: 'internship' })).toEqual([2, 4]);
    expect(ids({ deadline: 'next-7' })).toEqual([1]);
    expect(ids({ deadline: 'next-30' })).toEqual([1, 2]);
    expect(ids({ deadline: 'open' })).toEqual([1, 2, 4]);
    expect(ids({ deadline: 'passed' })).toEqual([3]);
    expect(ids({ deadline: 'none' })).toEqual([4]);
    expect(ids({ tag: 'ai' })).toEqual([1, 2]);
    expect(ids({ category: 'internship', tag: 'ai', deadline: 'next-30' })).toEqual([2]);
    expect(ids({ category: 'scholarship' })).toEqual([]);
  });

  it('reads the filter from the address and ignores unknown values', () => {
    expect(
      filterFromParams(new URLSearchParams('category=internship&deadline=next-7&tag= AI '))
    ).toEqual({ category: 'internship', deadline: 'next-7', tag: 'ai' });
    expect(filterFromParams(new URLSearchParams('category=party&deadline=soon'))).toEqual(noFilter);
    expect(isFiltered(noFilter)).toBe(false);
    expect(isFiltered({ ...noFilter, tag: 'ai' })).toBe(true);
  });

  it('lists the tags in use and describes the filter in words', () => {
    expect(allTags(list.map((o) => ({ tags: [...o.tags] })))).toEqual(['ai', 'career']);
    expect(describeFilter({ category: 'internship', deadline: 'next-7', tag: 'ai' })).toBe(
      'category Internship, deadline: in the next 7 days, tag “ai”'
    );
  });
});
