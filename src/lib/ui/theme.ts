/**
 * Optional dark theme. The choice is kept in this browser only (localStorage), like the rest of
 * Weekwise it never leaves the device. src/app.html applies the saved choice before the first
 * paint with the same key, so a dark page never flashes light.
 */
export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'weekwise-theme';

/** The saved theme; light when nothing (or something unknown) is saved or storage is blocked. */
export function savedTheme(storage: Pick<Storage, 'getItem'> | undefined): Theme {
  try {
    return storage?.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** Shows the theme on the page and remembers it; a blocked storage only skips remembering. */
export function applyTheme(
  theme: Theme,
  root: { dataset: DOMStringMap },
  storage?: Pick<Storage, 'setItem'>
): void {
  if (theme === 'dark') root.dataset.theme = 'dark';
  else delete root.dataset.theme;
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or a full storage: the theme still applies until the page is closed.
  }
}
