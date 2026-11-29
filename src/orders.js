// Pure order rules, unit-tested in the Dockerfile's test stage.
export function cartTotal(items) {
  return items.reduce((sum, { qty, price_cents }) => sum + qty * price_cents, 0);
}
