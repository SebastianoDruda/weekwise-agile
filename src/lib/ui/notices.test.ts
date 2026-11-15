import { describe, expect, it } from 'vitest';
import { noticeFrom, notices } from './notices.ts';

describe('noticeFrom', () => {
  it('returns the message for a known notice key', () => {
    expect(noticeFrom(new URL('http://localhost/work?notice=sample-loaded'))).toBe(
      notices['sample-loaded']
    );
  });

  it('ignores unknown keys and inherited object properties', () => {
    expect(noticeFrom(new URL('http://localhost/work?notice=<script>'))).toBeNull();
    expect(noticeFrom(new URL('http://localhost/work?notice=toString'))).toBeNull();
  });

  it('returns null when there is no notice', () => {
    expect(noticeFrom(new URL('http://localhost/work'))).toBeNull();
  });
});
