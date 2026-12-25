import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const hook = path.resolve('plugins/casebook-guard/scripts/lint-edited.mjs');
const pkg = process.env.CASEBOOK_ESLINT_PLUGIN_DIR;
const skip = !pkg && 'set CASEBOOK_ESLINT_PLUGIN_DIR to the package folder';

const project = (withPlugin = true) => {
  const dir = realpathSync(mkdtempSync(path.join(tmpdir(), 'guard-')));
  if (withPlugin) {
    mkdirSync(path.join(dir, 'node_modules/@frontendcasebook'), { recursive: true });
    symlinkSync(path.resolve(pkg), path.join(dir, 'node_modules/@frontendcasebook/eslint-plugin'), 'dir');
  }
  return dir;
};

const edit = (dir, name, body) => {
  const file = path.join(dir, name);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, body);
  const input = JSON.stringify({ cwd: dir, tool_name: 'Write', tool_input: { file_path: file } });
  return spawnSync(process.execPath, [hook], { input, encoding: 'utf8' });
};

test('hands a JSX fault back to Claude with its case link', { skip }, () => {
  const r = edit(project(), 'src/List.jsx', 'export const List = ({ items }) => <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;\n');
  assert.equal(r.status, 2, r.stderr);
  assert.match(r.stderr, /https:\/\/frontendcasebook\.com\/[a-z0-9-]+\/ .*@frontendcasebook\/no-index-key/);
});

test('hands a CSS fault back to Claude', { skip }, () => {
  const r = edit(project(), 'src/hero.css', '.hero { height: 100vh; }\n');
  assert.equal(r.status, 2, r.stderr);
  assert.match(r.stderr, /@frontendcasebook\/no-100vh/);
});

test('stays quiet on a clean file', { skip }, () => {
  const r = edit(project(), 'src/List.jsx', 'export const List = ({ items }) => <ul>{items.map((x) => <li key={x.id}>{x.name}</li>)}</ul>;\n');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stderr, '');
});

test('ignores files it does not lint', { skip }, () => {
  const r = edit(project(), 'notes.md', 'key={i}\n');
  assert.equal(r.status, 0);
  assert.equal(r.stderr, '');
});

test('does nothing in a project without the package', () => {
  const r = edit(project(false), 'src/List.jsx', 'export const List = ({ items }) => <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;\n');
  assert.equal(r.status, 0);
  assert.equal(r.stderr, '');
});
