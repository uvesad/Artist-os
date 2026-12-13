import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { serve } from '../scripts/server.js';

test('local server serves app assets and refuses non-app paths', async t => {
  const server = serve('.', 0, 'test');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server,'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const html = await fetch(base);
  assert.equal(html.status,200);
  assert.match(await html.text(), /src\/styles\.css/);
  const css = await fetch(base + '/src/styles.css');
  assert.match(css.headers.get('content-type'), /text\/css/);
  await css.text();
  const js = await fetch(base + '/src/data.js');
  assert.match(js.headers.get('content-type'), /text\/javascript/);
  await js.text();
  for (const path of ['/.env','/.git/config','/package.json','/src/missing.js','/src/%ZZ']) {
    const response = await fetch(base + path);
    assert.ok([400,404].includes(response.status), path);
    await response.text();
  }
  const response = await fetch(base, {method:'POST'});
  assert.equal(response.status,405);
  await response.text();
});
