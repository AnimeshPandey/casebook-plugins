import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const site = 'https://frontendcasebook.com';
const get = async (url, as = 'text') => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r[as]();
};

// Claude's plugin directory refuses text that reads like a command, flag, variable or config file name.
export const commandLike = /\/plugin (install|marketplace)\b|(^|\s)-{1,2}[a-z]|\$[A-Za-z{(]|&#?\w+;|\b(npm|npx|pnpm|yarn|curl|wget|brew|pip|sudo|git)\b|\b[\w-]+(\.[\w-]+)*\.(json|[cm]?js|jsx|tsx?|ya?ml|toml|env|lock|sh)\b|\b[A-Z]{2,}_[A-Z_]+\b/;

export async function build() {
  const files = {};
  for (const skill of ['casebook-review', 'debug-coach']) {
    files[`plugins/casebook/skills/${skill}/SKILL.md`] = await get(`${site}/tools/skills/${skill}/SKILL.md`);
  }
  return { files };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { files } = await build();
  for (const [path, text] of Object.entries(files)) await writeFile(path, text);
  console.log(`Wrote ${Object.keys(files).length} files.`);
}
