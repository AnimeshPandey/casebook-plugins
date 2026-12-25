import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { cursorFiles, LOGO, SKIP } from '../scripts/cursor.mjs';

const files = cursorFiles();

test('the Cursor manifests match the Claude ones', () => {
  for (const [path, body] of Object.entries(files)) {
    assert.equal(existsSync(path) && readFileSync(path, 'utf8'), body, `${path} is out of date: run node scripts/cursor.mjs`);
  }
});

test('every Cursor plugin meets the submission checklist', () => {
  const market = JSON.parse(files['.cursor-plugin/marketplace.json']);
  const names = market.plugins.map((p) => p.name);
  const claude = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8')).plugins.map((p) => p.name);
  assert.deepEqual(names, claude.filter((n) => !SKIP.has(n)));
  assert.equal(new Set(names).size, names.length);
  assert.ok(existsSync(LOGO.replace(/^.*\/main\//, '')), 'the logo is committed');
  const kebab = /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/;
  for (const { name, source } of market.plugins) {
    assert.match(name, kebab);
    assert.doesNotMatch(source, /(^|\/)\.\.(\/|$)|^\//);
    const dir = source.replace(/^\.\//, '');
    const entry = market.plugins.find((p) => p.name === name);
    assert.ok(entry.description.length > 40, `${name} has a description`);
    assert.equal(entry.logo, LOGO);
    assert.ok(!existsSync(`${dir}/.cursor-plugin`), `${name} keeps its Cursor metadata in the root marketplace`);
    assert.ok(existsSync(`${dir}/README.md`), `${name} README`);
    const skills = readdirSync(`${dir}/skills`);
    assert.ok(skills.length > 0, `${name} has skills`);
    for (const s of skills) {
      const front = readFileSync(`${dir}/skills/${s}/SKILL.md`, 'utf8').match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
      assert.match(front, /^name: \S/m, `${dir}/skills/${s} name`);
      assert.match(front, /^description: \S/m, `${dir}/skills/${s} description`);
    }
  }
});
