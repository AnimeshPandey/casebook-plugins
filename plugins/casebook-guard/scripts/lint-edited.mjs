import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

let input = '';
for await (const chunk of process.stdin) input += chunk;
const { cwd, tool_input: edited } = JSON.parse(input || '{}');
const file = edited?.file_path;
if (!file || !/\.(m?js|cjs|jsx|css)$/.test(file)) process.exit(0);

let bin;
try {
  bin = path.join(path.dirname(createRequire(file).resolve('@frontendcasebook/eslint-plugin')), 'bin/casebook-lint.js');
} catch {
  process.exit(0);
}

try {
  execFileSync(process.execPath, [bin, file, '--format', 'text'], { cwd: cwd || process.env.CLAUDE_PROJECT_DIR || path.dirname(file), stdio: 'pipe' });
} catch (e) {
  const out = String(e.stdout || '') + String(e.stderr || '');
  // Exit 2 hands stderr to Claude; any other failure stays silent.
  if (/frontendcasebook\.com/.test(out)) {
    process.stderr.write(out);
    process.exit(2);
  }
}
