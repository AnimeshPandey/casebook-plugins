import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const files = (await readdir('plugins', { recursive: true })).filter((f) => f.endsWith('.md')).map((f) => `plugins/${f}`);
const urls = new Set();
for (const f of files) {
  for (const [u] of (await readFile(f, 'utf8')).matchAll(/https:\/\/frontendcasebook\.com\/[^\s)\]>"'`]*/g)) urls.add(u.replace(/[.,;:]+$/, ''));
}

test('every Casebook link opens a live page', async () => {
  const { cases } = await (await fetch('https://frontendcasebook.com/data/cases.json')).json();
  const live = new Set(cases.map((c) => c.url));
  const others = [...urls].filter((u) => !live.has(u));
  const dead = [];
  for (let i = 0; i < others.length; i += 10) {
    await Promise.all(others.slice(i, i + 10).map(async (u) => {
      const r = await fetch(u, { method: 'HEAD' });
      if (!r.ok) dead.push(`${r.status} ${u}`);
    }));
  }
  assert.ok(urls.size > 150, `found only ${urls.size} links`);
  assert.deepEqual(dead, []);
});
