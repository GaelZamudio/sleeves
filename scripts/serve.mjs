import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

// Serve only the prototype's public files; never expose repository files.
const routes = new Map([
  ['/', ['../index.html', 'text/html']],
  ['/src/style.css', ['../src/style.css', 'text/css']],
  ['/src/main.js', ['../src/main.js', 'text/javascript']],
]);
const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const route = routes.get(request.url.split('?')[0]);
  if (!route) { response.writeHead(404).end('Not found'); return; }
  try {
    const body = await readFile(new URL(route[0], import.meta.url));
    response.writeHead(200, { 'Content-Type': `${route[1]}; charset=utf-8` });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(500).end('Could not load this file');
  }
});
server.listen(5173, '127.0.0.1', () => console.log('Sleeves: http://127.0.0.1:5173'));
