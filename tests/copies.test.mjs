import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { build, commandLike, interviewRefs } from '../scripts/sync.mjs';

test('the copied skills, symptom index and interviews match the live Casebook', async () => {
  const { files } = await build();
  for (const [path, text] of Object.entries(files)) {
    assert.equal(await readFile(path, 'utf8'), text, `${path} is out of date: run node scripts/sync.mjs`);
  }
  const kept = (await readdir(`${interviewRefs}/interviews`)).map((f) => `${interviewRefs}/interviews/${f}`).sort();
  assert.deepEqual(kept, Object.keys(files).filter((p) => p.startsWith(`${interviewRefs}/interviews/`)).sort());
});

test('the casebook plugin has no text the directory reads as a command', async () => {
  const dir = 'plugins/casebook';
  const files = (await readdir(dir, { recursive: true })).filter((f) => /\.(md|json)$/.test(f));
  const hits = [];
  for (const f of files) {
    (await readFile(`${dir}/${f}`, 'utf8')).split('\n').forEach((line, i) => commandLike.test(line) && hits.push(`${f}:${i + 1}`));
  }
  assert.deepEqual(hits, []);
});

test('the symptom index is plain ASCII with no backticks', async () => {
  const text = await readFile('plugins/casebook/skills/find-case/references/symptoms.md', 'utf8');
  assert.deepEqual(text.match(/[^\x00-\x7f`]/g) ?? [], []);
});
