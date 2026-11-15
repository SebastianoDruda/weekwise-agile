// Starts the built application (run `npm run build` first).
//
// Weekwise is a local, single-user app: by default it listens only on this computer
// (127.0.0.1) instead of every network interface. Override with HOST and PORT if needed.
import { existsSync } from 'node:fs';

process.env.HOST ??= '127.0.0.1';
process.env.PORT ??= '3000';

const entry = new URL('../build/index.js', import.meta.url);
if (!existsSync(entry)) {
  console.error('No build found. Run "npm run build" before "npm start".');
  process.exit(1);
}

await import(entry.href);
