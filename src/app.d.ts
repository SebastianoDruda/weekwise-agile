// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    /** A page opened on top of the current one (see src/lib/ui/modal.ts). */
    interface PageState {
      modal?: { key: string; data: Record<string, unknown> };
    }
    // interface Platform {}
  }
}

export {};
