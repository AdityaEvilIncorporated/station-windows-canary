const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
test('electron starts and the native addon works', () => {
  const out = spawnSync(require('electron'), ['.'], { encoding: 'utf8', timeout: 60000 });
  assert.match(out.stdout, /canary-ok/);
});
