import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ALLOWED = new Set(['.claude-plugin', 'LICENSE', 'README.md', 'skills', 'hooks', 'scripts']);
const IMAGE = /\.(png|jpe?g|gif|webp|avif|bmp|svg|ico|woff2?|ttf|otf|eot)$/i;
const NAMES_IMAGE = /\.(png|jpe?g|gif|webp|avif|bmp|svg|ico|woff2?|ttf|otf|eot)\b/i;
const plugins = readdirSync('plugins').map((p) => join('plugins', p));

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else yield path;
  }
}

test('plugin folders hold only what the Claude directory reviews', () => {
  for (const dir of plugins) {
    const extra = readdirSync(dir).filter((n) => !ALLOWED.has(n));
    assert.deepEqual(extra, [], `${dir} has ${extra.join(', ')}`);
  }
});

test('no text in a plugin folder names an image, or the directory refuses the version', () => {
  for (const dir of plugins) {
    for (const path of files(dir)) {
      if (IMAGE.test(path)) continue;
      const line = readFileSync(path, 'utf8').split('\n').findIndex((l) => NAMES_IMAGE.test(l));
      assert.equal(line, -1, `${path}:${line + 1} names an image file`);
    }
  }
});
