// Starts the built application (run `npm run build` first).
//
// Weekwise is a local, single-user app served over plain HTTP:
// - It listens on 127.0.0.1 by default, so it is only reachable from this computer.
// - It tells SvelteKit that requests arrive over http, so form submissions pass the
//   built-in cross-site request forgery (CSRF) origin check.
// - While listening on a loopback address it only accepts requests addressed to
//   localhost, 127.0.0.1 or [::1]. This blocks "DNS rebinding", where a malicious web
//   page makes the browser send requests to a local server under a foreign host name.
// Override the address with HOST and PORT, or the public origin with ORIGIN.
import { existsSync } from 'node:fs';
import http from 'node:http';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);

const loopbackAddresses = new Set(['127.0.0.1', 'localhost', '::1']);
const loopbackHostNames = new Set(['localhost', '127.0.0.1', '[::1]']);
const onlyLocalRequests = loopbackAddresses.has(host);

// Header name used only between this file and the SvelteKit handler; it must be set
// before the handler module is imported, because the handler reads it at load time.
const protocolHeader = 'x-weekwise-local-protocol';
process.env.PROTOCOL_HEADER = protocolHeader;

// Restoring a backup uploads a file; allow up to 10 MB (the app itself refuses backups above
// 5 MB with a clear message). Must also be set before the handler is imported.
process.env.BODY_SIZE_LIMIT ||= '10M';

const handlerFile = new URL('../build/handler.js', import.meta.url);
if (!existsSync(handlerFile)) {
  console.error('No build found. Run "npm run build" before "npm start".');
  process.exit(1);
}
const { handler } = await import(handlerFile.href);

/** Host name without the port, e.g. "localhost" for "localhost:3000" or "[::1]" for "[::1]:3000". */
function hostName(hostHeader = '') {
  const value = hostHeader.trim().toLowerCase();
  if (value.startsWith('[')) return value.slice(0, value.indexOf(']') + 1);
  return value.split(':')[0];
}

const server = http.createServer((req, res) => {
  if (onlyLocalRequests && !loopbackHostNames.has(hostName(req.headers.host))) {
    res.writeHead(421, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Weekwise only accepts requests to localhost or 127.0.0.1.');
    return;
  }
  // Never trust a value sent by the client for this internal header.
  req.headers[protocolHeader] = 'http';
  handler(req, res);
});

server.on('error', (/** @type {NodeJS.ErrnoException} */ error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `Port ${port} is already in use. Stop the other program or choose another port, e.g. PORT=4000 npm start.`
    );
    process.exit(1);
  }
  throw error;
});

server.listen(port, host, () => {
  const shownHost = onlyLocalRequests ? 'localhost' : host;
  console.log(`Weekwise is running at http://${shownHost}:${port} (press Ctrl+C to stop)`);
});

function shutdown() {
  server.close(() => process.exit(0));
  // Do not wait forever for open keep-alive connections.
  setTimeout(() => process.exit(0), 2000).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
