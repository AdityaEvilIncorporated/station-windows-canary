const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
test('electron starts and the native addon works', () => {
  // Electron on Windows often writes nothing to a piped stdout: the exit code is the verdict
  // (main.js exits 0 on success), and the logging variables show why it failed.
  const env = { ...process.env, ELECTRON_ENABLE_LOGGING: '1', ELECTRON_ENABLE_STACK_DUMPING: '1' };
  const out = spawnSync(require('electron'), ['.', '--no-sandbox', '--disable-gpu'],
    { encoding: 'utf8', timeout: 60000, env });
  assert.strictEqual(out.status, 0, `electron exited ${out.status} ${out.signal || ''}\n${out.stdout}\n${out.stderr}`);
});
