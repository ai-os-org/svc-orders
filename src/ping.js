// GET /toy/ping: a fixed reply that never touches the database.
export function ping(method) {
  if (method === 'GET') return { code: 200, headers: {}, body: { pong: true } };
  return { code: 405, headers: { allow: 'GET' }, body: { error: 'method not allowed' } };
}
