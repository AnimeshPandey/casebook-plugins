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

test('the skill plugins have no text the directory reads as a command', async () => {
  const hits = [];
  for (const dir of ['plugins/casebook', 'plugins/casebook-interview']) {
    const files = (await readdir(dir, { recursive: true })).filter((f) => /\.(md|json)$/.test(f));
    for (const f of files) {
      (await readFile(`${dir}/${f}`, 'utf8')).split('\n').forEach((line, i) => commandLike.test(line) && hits.push(`${dir}/${f}:${i + 1}`));
    }
  }
  assert.deepEqual(hits, []);
});

