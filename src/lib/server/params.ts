import { error } from '@sveltejs/kit';

/** Parses a positive integer id from a route parameter, or responds with 404. */
export function idParam(value: string, what: string): number {
  const id = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(id) || id <= 0) error(404, `${what} not found`);
  return id;
}
