import { describe, expect, it } from 'vitest';
import { applyTheme, savedTheme, THEME_STORAGE_KEY } from './theme.ts';

function memoryStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value)
  };
}

describe('dark theme', () => {
  it('is light unless dark was saved', () => {
    expect(savedTheme(undefined)).toBe('light');
    expect(savedTheme(memoryStorage())).toBe('light');
    expect(savedTheme(memoryStorage({ [THEME_STORAGE_KEY]: 'neon' }))).toBe('light');
    expect(savedTheme(memoryStorage({ [THEME_STORAGE_KEY]: 'dark' }))).toBe('dark');
  });

  it('falls back to light when storage is blocked', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      }
    };
    expect(savedTheme(blocked)).toBe('light');
  });

  it('sets and removes the page attribute and remembers the choice', () => {
    const root = { dataset: {} as DOMStringMap };
    const storage = memoryStorage();
    applyTheme('dark', root, storage);
    expect(root.dataset.theme).toBe('dark');
    expect(savedTheme(storage)).toBe('dark');
    applyTheme('light', root, storage);
    expect(root.dataset.theme).toBeUndefined();
    expect(savedTheme(storage)).toBe('light');
  });

  it('still applies the theme when storage cannot be written', () => {
    const root = { dataset: {} as DOMStringMap };
    const full = {
      setItem: () => {
        throw new Error('full');
      }
    };
    expect(() => applyTheme('dark', root, full)).not.toThrow();
    expect(root.dataset.theme).toBe('dark');
  });
});
