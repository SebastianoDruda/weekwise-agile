import { goto, preloadData, pushState } from '$app/navigation';

/**
 * Opens a link's page in a dialog on top of the current page (SvelteKit shallow routing).
 * The address bar shows the dialog's page, so its forms post to the right place and the
 * Back button closes it. Without JavaScript, or when the page cannot be loaded, the link
 * simply navigates as usual.
 */
export async function openInModal(event: MouseEvent, key: string): Promise<void> {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return; // New tab or window: keep the browser's behaviour.
  }
  const link = event.currentTarget as HTMLAnchorElement;
  event.preventDefault();
  const result = await preloadData(link.href);
  if (result.type === 'loaded' && result.status === 200) {
    // The href comes from a link the page built with resolve(), so it is already resolved.
    // eslint-disable-next-line svelte/no-navigation-without-resolve
    pushState(link.href, { modal: { key, data: result.data } });
  } else {
    // eslint-disable-next-line svelte/no-navigation-without-resolve -- see above
    await goto(link.href);
  }
}
