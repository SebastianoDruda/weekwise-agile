/** Main sections of Weekwise, in navigation order. */
export const mainSections = [
  { href: '/', label: 'Overview' },
  { href: '/work', label: 'My Work' },
  { href: '/planner', label: 'Planner' },
  { href: '/connect', label: 'Connect' }
] as const;

export type MainSection = (typeof mainSections)[number];

/**
 * Whether `pathname` belongs to the section at `sectionHref`.
 * The Overview ("/") only matches itself; other sections also match their sub-pages,
 * so an assignment page under "/work/..." still highlights "My Work".
 */
export function isCurrentSection(pathname: string, sectionHref: string): boolean {
  const path = normalize(pathname);
  if (sectionHref === '/') return path === '/';
  return path === sectionHref || path.startsWith(`${sectionHref}/`);
}

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname || '/';
}
