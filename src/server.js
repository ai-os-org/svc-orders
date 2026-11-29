import http from 'node:http';
import pg from 'pg';
import { cartTotal } from './orders.js';
import { ping } from './ping.js';

const port = Number(process.env.PORT ?? 8080);
const payments = process.env.PAYMENTS_URL ?? 'http://svc-payments:8080';
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const json = (res, code, body, headers = {}) => { res.writeHead(code, { ...headers, 'content-type': 'application/json' }); res.end(JSON.stringify(body)); };

async function cart(id) {
  const { rows: c } = await db.query('SELECT id FROM carts WHERE id = $1', [id]);
  if (!c.length) return null;
  const { rows: items } = await db.query(
    'SELECT sku, name, qty, price_cents FROM cart_items WHERE cart_id = $1 ORDER BY sku', [id]);
  return { id, items, total_cents: cartTotal(items) };
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (req.method === 'GET' && url.pathname === '/health') { await db.query('SELECT 1'); return json(res, 200, { status: 'ok' }); }
    let m;
    if (req.method === 'GET' && (m = url.pathname.match(/^\/carts\/([\w-]+)$/))) {
      const c = await cart(m[1]); return c ? json(res, 200, c) : json(res, 404, { error: 'no such cart' });
    }
    if (req.method === 'POST' && (m = url.pathname.match(/^\/carts\/([\w-]+)\/confirm$/))) {
      const c = await cart(m[1]); if (!c) return json(res, 404, { error: 'no such cart' });
      const r = await fetch(`${payments}/authorize`, { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ amount_cents: c.total_cents }) });
      return json(res, 200, { cart: c.id, ...(await r.json()) });
    }
    if (url.pathname === '/toy/ping') { const p = ping(req.method); return json(res, p.code, p.body, p.headers); }
    return json(res, 404, { error: 'not found' });
  } catch (e) { console.error(e); return json(res, 500, { error: 'internal error' }); }
}).listen(port, () => console.log(`svc-orders on :${port}`));
