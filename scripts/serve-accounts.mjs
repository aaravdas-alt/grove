import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { pathToFileURL } from 'node:url';
import account from '../api/account.js';

export function createAccountServer(handle, publicOrigin, behindRender = false) {
  const origin = new URL(publicOrigin);
  if (origin.protocol !== 'https:' || origin.origin !== publicOrigin) {
    throw new Error('Set GROVE_PUBLIC_ORIGIN to the HTTPS origin of Grove, without a trailing slash.');
  }

  return createServer(async (incoming, outgoing) => {
    const url = URL.parse(incoming.url, origin);
    if (url?.origin !== origin.origin || url.pathname !== '/api/account') {
      outgoing.writeHead(404, { 'Cache-Control': 'no-store' }).end();
      return;
    }
    if (!['GET', 'POST'].includes(incoming.method)) {
      outgoing.writeHead(405, { Allow: 'GET, POST', 'Cache-Control': 'no-store' }).end();
      return;
    }

    try {
      const options = { method: incoming.method, headers: incoming.headers };
      if (incoming.method === 'POST') {
        // Rejecting a body in the handler must leave the socket available for its response.
        options.body = Readable.toWeb(incoming).pipeThrough(new TransformStream(), { preventCancel: true });
        options.duplex = 'half';
      }
      // Only trust the nearest forwarding hop, supplied by the hosting platform.
      const clientAddress = behindRender
        ? incoming.headers['x-forwarded-for']?.split(',').at(-1).trim() || ''
        : incoming.socket.remoteAddress || '';
      const response = await handle(new Request(url, options), { clientAddress });
      const headers = Object.fromEntries(response.headers);
      if (response.headers.has('set-cookie')) headers['set-cookie'] = response.headers.getSetCookie();
      const body = Buffer.from(await response.arrayBuffer());
      outgoing.writeHead(response.status, headers).end(body);
    } catch (error) {
      if (outgoing.destroyed) return;
      console.error('Account HTTP request failed.', error.code || error.name);
      outgoing.writeHead(503, {
        'Cache-Control': 'private, no-store', 'Content-Type': 'application/json', 'X-Content-Type-Options': 'nosniff'
      }).end(JSON.stringify({ error: 'Grove accounts are temporarily unavailable.' }));
    } finally {
      if (!incoming.readableEnded) incoming.resume();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GROVE_DATABASE_URL, DATABASE_URL, GROVE_ACCOUNT_RATE_SECRET, GROVE_PUBLIC_ORIGIN, PORT, RENDER } = process.env;
  if (!(GROVE_DATABASE_URL || DATABASE_URL) || (GROVE_ACCOUNT_RATE_SECRET?.length || 0) < 32) {
    throw new Error('Set the database URL and a GROVE_ACCOUNT_RATE_SECRET of at least 32 characters.');
  }
  if (!GROVE_PUBLIC_ORIGIN) throw new Error('Set GROVE_PUBLIC_ORIGIN to the public HTTPS address of Grove.');
  createAccountServer(account.fetch, GROVE_PUBLIC_ORIGIN, RENDER === 'true').listen(Number(PORT || 4174), '0.0.0.0');
}
