import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Gemini CLI reads skills only from skills/ at the extension root, which is this repo's root.
export function geminiFiles() {
  const claude = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
  const files = {
    'gemini-extension.json': `${JSON.stringify({
      name: claude.name,
      version: '0.1.0',
      description: 'Skills from The Frontend Casebook: review frontend code, coach a bug, find the case for a symptom, run a mock system design interview, explain a Lighthouse, axe, HAR or bundle report, stress-test a screen with worst-case data, review a dashboard, write a PR description and check a port for parity. Every answer links its case.',
    }, null, 2)}\n`,
  };
  for (const { source } of claude.plugins) {
    const dir = `${source.replace(/^\.\//, '')}/skills`;
    let skills = [];
    try { skills = readdirSync(dir); } catch {}
    for (const s of skills) files[`skills/${s}/SKILL.md`] = readFileSync(`${dir}/${s}/SKILL.md`, 'utf8');
  }
  return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  rmSync('skills', { recursive: true, force: true });
  const files = geminiFiles();
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, body);
  }
  console.log(`Wrote ${Object.keys(files).length} files.`);
}
