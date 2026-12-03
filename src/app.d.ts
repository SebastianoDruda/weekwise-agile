// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    /** Extra information for the error page (see src/lib/server/shared/errors.ts). */
    interface Error {
      /** database: the local database could not be opened; newer-database: it is from a newer Weekwise. */
      recovery?: 'database' | 'newer-database';
      /** The database file, shown so the student knows which file holds their data. */
      databasePath?: string;
    }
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
