import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal } from '../src/orders.js';

test('totals quantity times price', () =>
  assert.equal(cartTotal([{ qty: 2, price_cents: 2500 }, { qty: 1, price_cents: 5000 }]), 10000));
test('an empty cart totals zero', () => assert.equal(cartTotal([]), 0));
