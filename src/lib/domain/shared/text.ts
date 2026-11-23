/** Trims a form value and collapses runs of whitespace into single spaces. */
export function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

/** Case-insensitive comparison key, so "Databases" and "databases" count as the same name. */
export function comparisonKey(value: string): string {
  return normalizeText(value).toLocaleLowerCase('en');
}
