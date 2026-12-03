import { describe, expect, it } from 'vitest';
import { describeMatches, matchInterests, MAX_INTERESTS, validateInterests } from './interests.ts';

describe('US-20 see interest-based matches', () => {
  it('reads interests like tags: trimmed, lower case, without repeats', () => {
    expect(validateInterests(' AI, Career , ai,,')).toEqual({
      ok: true,
      interests: ['ai', 'career']
    });
    expect(validateInterests('')).toEqual({ ok: true, interests: [] });
  });

  it('limits the number and length of interests and keeps what was typed', () => {
    const many = Array.from({ length: MAX_INTERESTS + 1 }, (_, i) => `topic${i}`).join(', ');
    expect(validateInterests(many)).toEqual({
      ok: false,
      value: many,
      error: `Use at most ${MAX_INTERESTS} interests.`
    });
    expect(validateInterests('x'.repeat(31))).toMatchObject({ ok: false });
  });

  it('names the overlapping tags as the reason for a match', () => {
    expect(matchInterests(['career', 'ai', 'design'], ['ai', 'career'])).toEqual({
      shared: ['career', 'ai'],
      reason: 'Matches your interests “career”, “ai”.'
    });
    expect(matchInterests(['ai'], ['ai'])?.reason).toBe('Matches your interest “ai”.');
  });

  it('states a missing match honestly, including when there is nothing to compare', () => {
    expect(matchInterests(['design', 'ux'], ['ai'])).toEqual({
      shared: [],
      reason: 'No match: none of its tags (“design”, “ux”) is one of your interests.'
    });
    expect(matchInterests([], ['ai'])?.reason).toBe(
      'No match: this opportunity has no tags to compare with your interests.'
    );
  });

  it('compares nothing while no interests are saved', () => {
    expect(matchInterests(['ai'], [])).toBeNull();
  });

  it('summarizes the matches in words', () => {
    expect(describeMatches(2, 5)).toBe('2 of 5 saved opportunities match your interests.');
    expect(describeMatches(1, 1)).toBe('1 of 1 saved opportunity matches your interests.');
    expect(describeMatches(0, 4)).toBe('None of your 4 saved opportunities match your interests.');
    expect(describeMatches(0, 1)).toBe('Your saved opportunity does not match your interests.');
  });
});
