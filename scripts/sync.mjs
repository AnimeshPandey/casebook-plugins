import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const site = 'https://frontendcasebook.com';
const raw = 'https://raw.githubusercontent.com/AnimeshPandey/frontendcasebook/main/src/_data';
const get = async (url, as = 'text') => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r[as]();
};

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s*→\s*/g, ', ').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/…/g, '...').replace(/`/g, '');

// Claude's plugin directory refuses text that reads like a command, flag, variable or config file name.
export const commandLike = /\/plugin (install|marketplace)\b|(^|\s)-{1,2}[a-z]|\$[A-Za-z{(]|&#?\w+;|\b(npm|npx|pnpm|yarn|curl|wget|brew|pip|sudo|git)\b|\b[\w-]+(\.[\w-]+)*\.(json|[cm]?js|jsx|tsx?|ya?ml|toml|env|lock|sh)\b|\b[A-Z]{2,}_[A-Z_]+\b/;

export const interviewRefs = 'plugins/casebook-interview/skills/casebook-interview/references';

export async function build() {
  const files = {};
  for (const skill of ['casebook-review', 'debug-coach']) {
    files[`plugins/casebook/skills/${skill}/SKILL.md`] = await get(`${site}/tools/skills/${skill}/SKILL.md`);
  }
  const { cases } = await get(`${site}/data/cases.json`, 'json');
  const symptoms = await get(`${raw}/symptoms.json`, 'json');
  const live = new Map(cases.map((c) => [c.slug, c]));
  const lines = Object.entries(symptoms)
    .filter(([slug]) => live.has(slug))
    .map(([slug, list]) => [slug, list.map((s) => s.text).filter((t) => !commandLike.test(t) && !/\w\(\)|\bthis\.\w/.test(t))])
    .map(([slug, list]) => [slug, list.length ? list : [live.get(slug).title]])
    .map(([slug, list]) => plain(`- [${live.get(slug).title}](${live.get(slug).url}): ${list.join('; ')}`));
  files['plugins/casebook/skills/find-case/references/symptoms.md'] = `# Symptoms and the case that explains each\n\n${lines.join('\n')}\n`;

  const chapters = await get(`${raw}/fdm/chapters.json`, 'json');
  const interviews = await get(`${raw}/fdm/interviews.json`, 'json');
  const book = (slug) => `${site}/book/${slug}/`;
  const slugs = new Set(chapters.map((c) => c.slug));
  const byNum = new Map(chapters.map((c) => [c.num, c]));
  const toBook = (md) => md.replace(/https:\/\/github\.com\/AnimeshPandey\/frontend-design-mastery\/tree\/[^/]+\/chapters\/part-\d+\/([a-z0-9-]+)\//g, (u, slug) => (slugs.has(slug) ? book(slug) : u));
  for (const iv of interviews) {
    const read = iv.chapters.map((n) => byNum.get(n)).filter(Boolean).map((c) => `[${c.num} ${c.title}](${book(c.slug)})`).join(', ');
    const body = iv.sections.map((x) => `## ${x.heading}\n\n${toBook(x.body)}`).join('\n\n');
    files[`${interviewRefs}/interviews/${iv.slug}.md`] = `# ${iv.title}\n\nBook chapters: ${read}\n\n${body}\n`;
  }
  files[`${interviewRefs}/problems.md`] = `# Problems\n\n${interviews.map((iv) => `- \`${iv.slug}\`: ${iv.title}`).join('\n')}\n`;
  files[`${interviewRefs}/chapters.md`] = `# Book chapters\n\n${chapters.map((c) => `- [${c.num} ${c.title}](${book(c.slug)}): ${c.summary}`).join('\n')}\n`;
  return { files, missing: cases.filter((c) => !symptoms[c.slug]).map((c) => c.slug) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { files, missing } = await build();
  await rm(`${interviewRefs}/interviews`, { recursive: true, force: true });
  await mkdir(`${interviewRefs}/interviews`, { recursive: true });
  for (const [path, text] of Object.entries(files)) await writeFile(path, text);
  console.log(`Wrote ${Object.keys(files).length} files.${missing.length ? ` Live cases with no symptoms: ${missing.join(', ')}` : ''}`);
}
