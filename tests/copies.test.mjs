import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { build, interviewRefs } from '../scripts/sync.mjs';

test('the copied skills, symptom index and interviews match the live Casebook', async () => {
  const { files } = await build();
  for (const [path, text] of Object.entries(files)) {
    assert.equal(await readFile(path, 'utf8'), text, `${path} is out of date: run node scripts/sync.mjs`);
  }
  const kept = (await readdir(`${interviewRefs}/interviews`)).map((f) => `${interviewRefs}/interviews/${f}`).sort();
  assert.deepEqual(kept, Object.keys(files).filter((p) => p.startsWith(`${interviewRefs}/interviews/`)).sort());
});
