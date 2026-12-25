import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// casebook-guard is a Claude PostToolUse hook; Cursor's hook input differs.
export const SKIP = new Set(['casebook-guard']);
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));
const text = (value) => `${JSON.stringify(value, null, 2)}\n`;
// One copy outside plugins/, so no plugin folder names the .claude-plugin path.
export const LOGO = 'https://raw.githubusercontent.com/frontendcasebook/casebook-plugins/main/assets/logo.png';

export function cursorFiles() {
  const claude = json('.claude-plugin/marketplace.json');
  const entries = claude.plugins.filter((e) => !SKIP.has(e.name));
  const files = {
    '.cursor-plugin/marketplace.json': text({
      name: claude.name,
      owner: { name: claude.owner.name },
      metadata: { description: 'Skills from The Frontend Casebook: a frontend reviewer, a debug coach, a symptom finder, mock system design interviews, a report explainer, a worst-case data review, a dashboard review, a PR description writer and a port parity check, each linked to the case or chapter that explains it.' },
      plugins: entries.map((e) => ({ name: e.name, source: e.source, description: e.description })),
    }),
  };
  for (const e of entries) {
    const p = json(`${e.source}/.claude-plugin/plugin.json`);
    files[`${e.source.replace(/^\.\//, '')}/.cursor-plugin/plugin.json`] = text({
      name: p.name,
      displayName: p.displayName,
      version: p.version,
      description: p.description,
      author: { name: p.author.name },
      homepage: e.homepage,
      repository: p.repository,
      license: p.license,
      keywords: p.keywords,
      logo: LOGO,
    });
  }
  return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = cursorFiles();
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, body);
  }
  console.log(`Wrote ${Object.keys(files).length} files.`);
}
