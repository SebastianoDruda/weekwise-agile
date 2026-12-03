import { describe, expect, it } from 'vitest';
import { isCurrentSection, mainSections } from './navigation.ts';

describe('mainSections', () => {
  it('lists Overview, My Work, Planner and Connect in this order', () => {
    expect(mainSections.map((section) => section.label)).toEqual([
      'Overview',
      'My Work',
      'Planner',
      'Connect'
    ]);
  });
});

describe('isCurrentSection', () => {
  it('matches the Overview only on the root path', () => {
    expect(isCurrentSection('/', '/')).toBe(true);
    expect(isCurrentSection('/work', '/')).toBe(false);
    expect(isCurrentSection('/planner', '/')).toBe(false);
  });

  it('matches a section and its sub-pages', () => {
    expect(isCurrentSection('/work', '/work')).toBe(true);
    expect(isCurrentSection('/work/assignments/12', '/work')).toBe(true);
  });

  it('ignores a trailing slash', () => {
    expect(isCurrentSection('/work/', '/work')).toBe(true);
  });

  it('does not match a different section that shares a prefix', () => {
    expect(isCurrentSection('/workshops', '/work')).toBe(false);
    expect(isCurrentSection('/planner', '/work')).toBe(false);
  });

  it('treats an empty path as the Overview', () => {
    expect(isCurrentSection('', '/')).toBe(true);
  });
});
