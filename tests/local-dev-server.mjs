import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import * as contactApi from '../api/contact.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const VERCEL_CFG = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function applyStaticHeaders(res, pathname) {
  for (const rule of VERCEL_CFG.headers || []) {
    if (rule.source === '/(.*)') {
      for (const h of rule.headers) {
        if (h.key === 'Content-Security-Policy') {
          // Strip upgrade-insecure-requests only for plain HTTP localhost preview while enforcing all strict CSP rules
          res.setHeader(h.key, h.value.replace(/;\s*upgrade-insecure-requests/i, ''));
        } else {
          res.setHeader(h.key, h.value);
        }
      }
    } else if (rule.source.includes('?!api') && !pathname.startsWith('/api/')) {
      for (const h of rule.headers) {
        res.setHeader(h.key, h.value);
      }
    } else if (rule.source === '/assets/(.*)' && pathname.startsWith('/assets/')) {
      for (const h of rule.headers) res.setHeader(h.key, h.value);
    } else if (rule.source === '/css/(.*)' && pathname.startsWith('/css/')) {
      for (const h of rule.headers) res.setHeader(h.key, h.value);
    } else if (rule.source === '/js/(.*)' && pathname.startsWith('/js/')) {
      for (const h of rule.headers) res.setHeader(h.key, h.value);
    }
  }
}

async function handleApi(req, res) {
  const url = `http://${req.headers.host || '127.0.0.1'}${req.url}`;
  const method = (req.method || 'GET').toUpperCase();
  const handler = contactApi[method];

  if (typeof handler !== 'function') {
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8', Allow: 'POST, OPTIONS' });
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) {
      v.forEach((item) => headers.append(k, item));
    } else if (v !== undefined) {
      headers.set(k, v);
    }
  }

  const hasBody = !['GET', 'HEAD', 'OPTIONS'].includes(method);
  const chunks = [];
  if (hasBody) {
    for await (const chunk of req) {
      chunks.push(chunk);
    }
  }
  const bodyBuffer = hasBody ? Buffer.concat(chunks) : undefined;

  const webReq = new Request(url, {
    method,
    headers,
    body: bodyBuffer
  });

  const webRes = await handler(webReq);
  const resHeaders = {};
  webRes.headers.forEach((value, key) => {
    resHeaders[key] = value;
  });

  const payload = Buffer.from(await webRes.arrayBuffer());
  res.writeHead(webRes.status, resHeaders);
  res.end(payload);
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/contact') {
      await handleApi(req, res);
      return;
    }

    // Block hidden dotfiles / git / env / tests directory cleanly with 404.html
    if (/(^|\/)\./.test(pathname) || pathname.startsWith('/tests/') || pathname.startsWith('/api/')) {
      applyStaticHeaders(res, pathname);
      const notFoundHtml = readFileSync(join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(notFoundHtml);
      return;
    }

    const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const safePath = resolve(ROOT, normalize(relPath));

    if (!safePath.startsWith(ROOT) || !existsSync(safePath) || statSync(safePath).isDirectory()) {
      applyStaticHeaders(res, pathname);
      const notFoundHtml = readFileSync(join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(notFoundHtml);
      return;
    }

    applyStaticHeaders(res, pathname);
    const mime = MIME_TYPES[extname(safePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(readFileSync(safePath));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number.parseInt(process.env.PORT || '4173', 10);
  const server = createServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`VeraTech local verification server listening on http://127.0.0.1:${port}`);
  });
}
