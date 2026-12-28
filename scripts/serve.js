// Minimal local server with no dependencies. Serves only the site files.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const PORT = Number(process.env.PORT ?? 4321);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const PUBLIC = ['index.html', `src${sep}`, `data${sep}`];

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const path = normalize(decodeURIComponent(pathname)).slice(1) || 'index.html';
    if (!PUBLIC.some((prefix) => path.startsWith(prefix))) throw new Error('Not allowed');
    const body = await readFile(join(process.cwd(), path));
    response.writeHead(200, { 'Content-Type': `${TYPES[extname(path)]}; charset=utf-8` });
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`));
