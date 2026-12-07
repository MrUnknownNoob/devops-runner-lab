const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../server');

function get(server, path) {
  return fetch(`http://127.0.0.1:${server.address().port}${path}`);
}

test('health endpoint returns ok', async () => {
  const server = createServer().listen(0);
  const res = await get(server, '/health');
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
  server.close();
});

test('home page is served', async () => {
  const server = createServer().listen(0);
  const res = await get(server, '/');
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /<html/i);
  server.close();
});

test('api info has version', async () => {
  const server = createServer().listen(0);
  const data = await (await get(server, '/api/info')).json();
  assert.ok(data.version);
  server.close();
});
