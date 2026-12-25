import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { geminiFiles } from '../scripts/gemini.mjs';

test('the Gemini extension and its skill copies match the plugins', () => {
  const files = geminiFiles();
  for (const [path, body] of Object.entries(files)) {
    assert.equal(existsSync(path) && readFileSync(path, 'utf8'), body, `${path} is out of date: run node scripts/gemini.mjs`);
  }
  const copies = Object.keys(files).filter((p) => p.startsWith('skills/')).map((p) => p.split('/')[1]);
  assert.equal(copies.length, 9);
  assert.deepEqual(readdirSync('skills').sort(), copies.sort(), 'no stale skill copies');
  assert.match(JSON.parse(files['gemini-extension.json']).name, /^[a-z0-9-]+$/);
});
