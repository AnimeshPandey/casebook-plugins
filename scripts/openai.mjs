import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The ChatGPT and Codex directory refuses packages with lifecycle hooks.
export const SKIP = new Set(['casebook-guard']);
const repo = 'https://github.com/frontendcasebook/casebook-plugins';
const LISTING = {
  casebook: ['Review, debug and find cases', ['Review this diff for frontend bugs.', 'Coach me through this error before fixing it.', 'The page scrolls sideways on my phone. Why?']],
  'casebook-interview': ['Mock frontend design interview', ['Interview me on designing a typeahead at Staff level.', 'Run a 45-minute frontend system design mock interview.']],
  'casebook-explain': ['Explain frontend reports', ['Explain this Lighthouse report and what to fix first.', 'What does this browser error mean?', 'Read these response headers and flag the weak ones.']],
  'casebook-worst-case': ['Stress-test UI with bad data', ['Find what breaks in this card with worst-case data.', 'Stress-test this table with long names and missing fields.']],
  'casebook-dashboard': ['Review dashboards and charts', ['Review this dashboard for numbers a reader would misread.', "Check this chart's axes, colours and date ranges."]],
  'casebook-pr-writer': ['Write clear PR descriptions', ['Write a PR description for this branch.', 'Turn this diff into a description a reviewer can follow.']],
  'casebook-parity': ['Check a port for parity', ['Compare the old and new versions of this screen.', 'List every gap between the old page and its port.']],
};

export function openaiManifests() {
  const market = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
  return market.plugins.filter((e) => !SKIP.has(e.name)).map((e) => {
    const dir = e.source.replace(/^\.\//, '');
    const p = JSON.parse(readFileSync(`${dir}/.claude-plugin/plugin.json`, 'utf8'));
    const [shortDescription, defaultPrompt] = LISTING[p.name];
    return {
      dir,
      manifest: {
        $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
        name: p.name,
        version: p.version,
        description: p.description,
        author: { name: p.author.name, url: p.author.url },
        homepage: e.homepage,
        repository: p.repository,
        license: p.license,
        keywords: p.keywords,
        extensions: {
          'com.openai': {
            interface: {
              displayName: p.displayName,
              shortDescription,
              longDescription: `${p.description} It is a set of instructions only: it runs no code and sends nothing of yours anywhere, though it may open public pages on frontendcasebook.com.`,
              developerName: p.author.name,
              category: 'Developer Tools',
              websiteURL: e.homepage,
              supportURL: `${repo}/issues`,
              privacyPolicyURL: `${repo}/blob/main/PRIVACY.md`,
              defaultPrompt,
              composerIcon: './assets/logo.png',
              logo: './assets/logo.png',
            },
          },
        },
      },
    };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = resolve('dist/openai');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const { dir, manifest } of openaiManifests()) {
    const stage = join(mkdtempSync(join(tmpdir(), 'casebook-openai-')), manifest.name);
    for (const f of ['skills', 'README.md', 'LICENSE']) cpSync(`${dir}/${f}`, join(stage, f), { recursive: true });
    mkdirSync(join(stage, 'assets'));
    cpSync(`${dir}/.claude-plugin/icon.png`, join(stage, 'assets/logo.png'));
    writeFileSync(join(stage, 'plugin.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    execFileSync('zip', ['-qrX', join(out, `${manifest.name}.zip`), '.'], { cwd: stage });
    rmSync(stage, { recursive: true });
  }
  console.log(`Wrote ${openaiManifests().length} packages to dist/openai.`);
}
