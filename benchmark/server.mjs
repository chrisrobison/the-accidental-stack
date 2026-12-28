import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { URL } from 'node:url';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

export function createSeedBookings() {
  return [
    { id: 'BK-101', title: 'Late Night Jazz Trio', customer: 'Blue Note Collective', date: '2027-01-14', capacity: 180, status: 'confirmed', revision: 1 },
    { id: 'BK-102', title: 'Synthwave Showcase', customer: 'Neon Pulse Events', date: '2027-01-18', capacity: 320, status: 'inquiry', revision: 1 },
    { id: 'BK-103', title: 'Acoustic Songwriter Night', customer: 'Harbor Folk Guild', date: '2027-01-22', capacity: 120, status: 'confirmed', revision: 2 },
    { id: 'BK-104', title: 'Local Comedy Open Mic', customer: 'Punchline Collective', date: '2027-01-25', capacity: 150, status: 'cancelled', revision: 3 },
    { id: 'BK-105', title: 'Indie Album Release', customer: 'Static & Pines', date: '2027-02-02', capacity: 250, status: 'confirmed', revision: 1 },
    { id: 'BK-106', title: 'Charity Benefit Concert', customer: 'Bay Community Arts', date: '2027-02-09', capacity: 400, status: 'inquiry', revision: 1 }
  ];
}

export function createAppServer({ staticDir }) {
  let bookings = createSeedBookings();

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || '127.0.0.1'}`);

    if (url.pathname === '/api/bookings' && req.method === 'GET') {
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();
      const status = url.searchParams.get('status') || 'all';
      const delay = Math.min(Number(url.searchParams.get('delay') || 0), 2000);
      if (delay > 0) await new Promise((r) => setTimeout(r, delay));

      const items = bookings.filter((b) => {
        const matchesStatus = status === 'all' || b.status === status;
        const matchesQuery = !q ||
          b.title.toLowerCase().includes(q) ||
          b.customer.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      });

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ items }));
      return;
    }

    const patchMatch = url.pathname.match(/^\/api\/bookings\/([^/]+)$/);
    if (patchMatch && req.method === 'PATCH') {
      const id = decodeURIComponent(patchMatch[1]);
      const index = bookings.findIndex((b) => b.id === id);
      if (index === -1) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Booking not found' }));
        return;
      }

      let raw = '';
      for await (const chunk of req) raw += chunk;
      let payload;
      try {
        payload = JSON.parse(raw);
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Invalid JSON body' }));
        return;
      }

      const title = String(payload.title || '').trim();
      const date = String(payload.date || '').trim();
      const capacity = Number(payload.capacity);
      const status = String(payload.status || '');
      const validStatuses = new Set(['inquiry', 'confirmed', 'cancelled']);

      if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isSafeInteger(capacity) || capacity <= 0 || !validStatuses.has(status)) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Validation failed: check title, YYYY-MM-DD date, positive capacity, and status.' }));
        return;
      }

      const updated = {
        ...bookings[index],
        title,
        date,
        capacity,
        status,
        revision: bookings[index].revision + 1
      };
      bookings[index] = updated;

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ item: updated }));
      return;
    }

    // Serve static files safely within staticDir
    const baseDir = path.resolve(staticDir);
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400);
      res.end('Bad request');
      return;
    }
    const relPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const fullPath = path.resolve(baseDir, relPath);
    if (fullPath !== baseDir && !fullPath.startsWith(baseDir + path.sep)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    try {
      const data = await fs.readFile(fullPath);
      const ext = path.extname(fullPath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  return server;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const staticDir = process.argv[2] || path.resolve('native');
  const port = Number(process.argv[3] || 8080);
  const server = createAppServer({ staticDir });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Serving ${staticDir} on http://127.0.0.1:${port}`);
  });
}
