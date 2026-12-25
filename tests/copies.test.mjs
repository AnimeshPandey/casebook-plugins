import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from '../scripts/sync.mjs';

test('the copied skills and symptom index match the live Casebook', async () => {
  const { files } = await build();
  for (const [path, text] of Object.entries(files)) {
    assert.equal(await readFile(path, 'utf8'), text, `${path} is out of date: run node scripts/sync.mjs`);
  }
});
