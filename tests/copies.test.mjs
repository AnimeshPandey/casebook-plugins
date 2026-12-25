import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { build, commandLike } from '../scripts/sync.mjs';

test('the copied skills match the live Casebook', async () => {
  const { files } = await build();
  for (const [path, text] of Object.entries(files)) {
    assert.equal(await readFile(path, 'utf8'), text, `${path} is out of date: run node scripts/sync.mjs`);
  }
});

test('the plugins have no text the directory reads as a command', async () => {
  const hits = [];
  // hooks.json has to name its hook and command.
  const files = (await readdir('plugins', { recursive: true })).filter((f) => /\.(md|json)$/.test(f) && !f.endsWith('hooks.json'));
  for (const f of files) {
    (await readFile(`plugins/${f}`, 'utf8')).split('\n').forEach((line, i) => commandLike.test(line) && hits.push(`plugins/${f}:${i + 1}`));
  }
  assert.deepEqual(hits, []);
});

