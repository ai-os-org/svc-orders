import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ping } from '../src/ping.js';

test('GET /toy/ping replies 200 pong', () =>
  assert.deepEqual(ping('GET'), { code: 200, headers: {}, body: { pong: true } }));
test('other methods on /toy/ping get 405 with Allow: GET', () => {
  for (const m of ['POST', 'PUT', 'DELETE', 'HEAD']) {
    const r = ping(m);
    assert.equal(r.code, 405);
    assert.equal(r.headers.allow, 'GET');
  }
});
