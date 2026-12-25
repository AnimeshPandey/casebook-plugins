import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { openaiManifests } from '../scripts/openai.mjs';

test('each ChatGPT and Codex package meets the directory limits', () => {
  const all = openaiManifests();
  assert.equal(all.length, 7);
  for (const { dir, manifest: m } of all) {
    const ui = m.extensions['com.openai'].interface;
    assert.match(m.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(m.name.length <= 64 && m.version && m.author.name);
    assert.ok(m.keywords.length <= 25);
    assert.ok(ui.displayName.length <= 30, `${m.name} displayName`);
    assert.ok(ui.shortDescription.length <= 30, `${m.name} shortDescription is ${ui.shortDescription.length}`);
    assert.ok(ui.longDescription.length <= 4000);
    assert.ok(ui.defaultPrompt.length <= 3 && ui.defaultPrompt.every((p) => p.length <= 128));
    assert.equal(new Set(ui.defaultPrompt).size, ui.defaultPrompt.length);
    for (const url of [ui.websiteURL, ui.supportURL, ui.privacyPolicyURL]) assert.match(url, /^https:\/\//);
    const icon = `${dir}/.claude-plugin/icon.png`;
    const png = readFileSync(icon);
    const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
    assert.ok(w === h && w >= 48 && w <= 4096 && statSync(icon).size <= 5 * 1024 * 1024, `${icon} is a square PNG`);
  }
});
