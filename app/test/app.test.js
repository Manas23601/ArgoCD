import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server, base;
before(() => new Promise((resolve) => {
  server = createApp({ version: 'test-sha' }).listen(0, () => {
    base = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));
after(() => server.close());

test('GET /healthz returns ok', async () => {
  const res = await fetch(`${base}/healthz`);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'ok');
});

test('GET /api/info returns version and pod', async () => {
  const info = await (await fetch(`${base}/api/info`)).json();
  assert.equal(info.version, 'test-sha');
  assert.ok(info.pod);
});

test('GET / serves the page', async () => {
  const res = await fetch(base);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /argocd-demo/);
});
