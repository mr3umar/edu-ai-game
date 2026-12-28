import { createServer, request } from 'node:http';
import { readFile } from 'node:fs/promises';

const gamePath = '/reading/discovery-island/';
const game = await readFile(new URL('../../output/discovery-island.html', import.meta.url));
const playground = { hostname: '127.0.0.1', port: 3001 };
const terrainPath = gamePath + 'terrain/';
const terrainRoot = new URL('./terrain-dist/', import.meta.url);

async function serveTerrain(incoming, outgoing, path) {
  if (path === terrainPath.slice(0, -1)) {
    outgoing.writeHead(308, { Location: terrainPath }).end();
    return;
  }
  if (incoming.method !== 'GET' && incoming.method !== 'HEAD') {
    outgoing.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const file = path.slice(terrainPath.length) || 'index.html';
  if (file !== 'index.html' && !/^assets\/[\w-]+\.(?:js|css)$/.test(file)) {
    outgoing.writeHead(404).end();
    return;
  }
  try {
    const bytes = await readFile(new URL(file, terrainRoot));
    const mime = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
    outgoing.writeHead(200, {
      'Content-Type': mime + '; charset=utf-8',
      'Content-Length': bytes.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    }).end(incoming.method === 'HEAD' ? undefined : bytes);
  } catch {
    outgoing.writeHead(404).end();
  }
}

createServer((incoming, outgoing) => {
  const path = (incoming.url ?? '/').split('?', 1)[0];
  if (path === terrainPath.slice(0, -1) || path.startsWith(terrainPath)) {
    void serveTerrain(incoming, outgoing, path);
    return;
  }
  if (path === gamePath || path === gamePath.slice(0, -1)) {
    if (incoming.method !== 'GET' && incoming.method !== 'HEAD') {
      outgoing.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    outgoing.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': game.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    }).end(incoming.method === 'HEAD' ? undefined : game);
    return;
  }

  const upstream = request({
    ...playground, method: incoming.method, path: incoming.url, headers: incoming.headers,
  }, response => {
    outgoing.writeHead(response.statusCode ?? 502, response.headers);
    response.pipe(outgoing);
  });
  upstream.on('error', () => {
    if (outgoing.headersSent) outgoing.destroy();
    else outgoing.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' }).end('The playground server is unavailable.');
  });
  outgoing.on('close', () => upstream.destroy());
  incoming.pipe(upstream);
}).listen(3000, '0.0.0.0');
