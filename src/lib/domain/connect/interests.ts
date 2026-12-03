import { parseTags, TAG_MAX_LENGTH } from './opportunities.ts';

/**
 * The student's interests, compared with the tags of saved opportunities (US-20). Everything
 * happens on this device: an interest matches a tag when the two words are the same, so the
 * reason for every match can be named exactly. No recommendation service is involved.
 */

export const MAX_INTERESTS = 12;

export type InterestsValidation =
  { ok: true; interests: string[] } | { ok: false; value: string; error: string };

/** Reads "AI, Career, ai" as ["ai", "career"], like tags. An empty list is allowed. */
export function validateInterests(raw: unknown): InterestsValidation {
  const value = typeof raw === 'string' ? raw : '';
  const interests = parseTags(value);
  if (interests.length > MAX_INTERESTS) {
    return { ok: false, value, error: `Use at most ${MAX_INTERESTS} interests.` };
  }
  if (interests.some((interest) => interest.length > TAG_MAX_LENGTH)) {
    return {
      ok: false,
      value,
      error: `Keep each interest to at most ${TAG_MAX_LENGTH} characters.`
    };
  }
  return { ok: true, interests };
}

export interface InterestMatch {
  /** The opportunity's tags that are also interests, in the opportunity's tag order. */
  shared: string[];
  /** One sentence that says why it matches, or honestly why it does not. */
  reason: string;
}

const list = (words: string[]) => words.map((word) => `“${word}”`).join(', ');

/** Compares one opportunity's tags with the interests; null when no interests are saved. */
export function matchInterests(
  tags: readonly string[],
  interests: readonly string[]
): InterestMatch | null {
  if (interests.length === 0) return null;
  const shared = tags.filter((tag) => interests.includes(tag));
  if (shared.length > 0) {
    return {
      shared,
      reason:
        shared.length === 1
          ? `Matches your interest ${list(shared)}.`
          : `Matches your interests ${list(shared)}.`
    };
  }
  return {
    shared,
    reason:
      tags.length === 0
        ? 'No match: this opportunity has no tags to compare with your interests.'
        : `No match: none of its tags (${list([...tags])}) is one of your interests.`
  };
}

/** "2 of 5 saved opportunities match your interests." */
export function describeMatches(matched: number, total: number): string {
  if (matched === 0) {
    return total === 1
      ? 'Your saved opportunity does not match your interests.'
      : `None of your ${total} saved opportunities match your interests.`;
  }
  return `${matched} of ${total} saved ${total === 1 ? 'opportunity matches' : 'opportunities match'} your interests.`;
}
