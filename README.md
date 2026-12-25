# Frontend Casebook plugins

Claude Code plugins from [The Frontend Casebook](https://frontendcasebook.com/). Each answer links the case or book chapter that explains it.

| Plugin | What it does | Licence |
| --- | --- | --- |
| [casebook](plugins/casebook) | Skills: review frontend code for 20 faults, coach a bug before fixing it, find the case for a symptom. | CC BY 4.0 |
| [casebook-guard](plugins/casebook-guard) | Hook: after Claude edits a JS, JSX or CSS file, run `casebook-lint` on it. Off by default; needs [`@frontendcasebook/eslint-plugin`](https://www.npmjs.com/package/@frontendcasebook/eslint-plugin) in the project. | MIT |
| [casebook-interview](plugins/casebook-interview) | Skill: a mock frontend system design interview on one of 38 problems, scored with a link to the chapter for each gap. | CC BY 4.0 |
| [casebook-explain](plugins/casebook-explain) | Skill: explain a Lighthouse report, axe results, a HAR export, response headers, bundle stats, a Chrome trace or a browser error, problems first, with the case behind each finding. | CC BY 4.0 |
| [casebook-worst-case](plugins/casebook-worst-case) | Skill: find what breaks in a component or screen with the worst real data (long names, unbroken tokens, missing fields, huge or negative money, empty and long lists, right-to-left text), with the fix and the case for each. | CC BY 4.0 |
| [casebook-dashboard](plugins/casebook-dashboard) | Skill: review a dashboard, report page, chart or data table for figures a reader would misread (currency, rounding and totals, time zones, comparisons, chart axes, wide tables, loading and empty states), with the case for each. | CC BY 4.0 |
| [casebook-pr-writer](plugins/casebook-pr-writer) | Skill: write a pull request description a reviewer new to the code can follow, with each change as before and now, what was not tested, screenshot slots, a files table, exact checks and steps to test. | CC BY 4.0 |
| [casebook-parity](plugins/casebook-parity) | Skill: compare an old and a new version of the same screen and list every gap in copy, states, interactions, focus, styles and responsive layout, each marked fix or keep, with the case for each. | CC BY 4.0 |

## Install

```
/plugin marketplace add frontendcasebook/casebook-plugins
/plugin install casebook@frontendcasebook
/plugin install casebook-interview@frontendcasebook
/plugin install casebook-explain@frontendcasebook
/plugin install casebook-worst-case@frontendcasebook
/plugin install casebook-dashboard@frontendcasebook
/plugin install casebook-pr-writer@frontendcasebook
/plugin install casebook-parity@frontendcasebook
```

The marketplace is named `frontendcasebook`. Third-party marketplaces don't update on their own unless you turn that on in `/plugin`, under Marketplaces.

### In Gemini CLI

```
gemini extensions install https://github.com/frontendcasebook/casebook-plugins
```

`gemini-extension.json` at the root makes this repository one Gemini CLI extension with the nine skills. Gemini CLI reads skills only from `skills/` at the root, so that folder holds copies of each plugin's skills.

### In Codex and ChatGPT

```
codex plugin marketplace add frontendcasebook/casebook-plugins
codex plugin add casebook-worst-case@frontendcasebook
```

Codex reads `.claude-plugin/marketplace.json` as it is. For the ChatGPT and Codex plugin directory, `node scripts/openai.mjs` writes one ZIP per plugin to `dist/openai/`, each with a portable `plugin.json` and its listing text. The guard plugin is left out, because the directory takes no hooks.

### In other agents

```
npx skills add frontendcasebook/casebook-plugins
npx skills add frontendcasebook/casebook-plugins --skill worst-case
```

The [skills](https://github.com/vercel-labs/skills) command, from the open skills index at [skills.sh](https://skills.sh/frontendcasebook/casebook-plugins), copies the nine skills into Codex, Gemini CLI, GitHub Copilot, OpenCode and the other agents it supports. Each skill is one `SKILL.md`, so nothing it installs runs. casebook-guard is a hook, not a skill, so it isn't included.

### In Cursor

`.cursor-plugin/marketplace.json` lists every plugin except casebook-guard, with its Cursor details. They stay out of the plugin folders, because the Claude directory refuses a plugin whose files name an image, and Cursor's logo field does. Until they are in the Cursor Marketplace, a team can import this repository as a team marketplace (Dashboard, Plugins & MCPs, New marketplace), or you can copy a plugin's folder into `~/.cursor/plugins/local` and reload the window. casebook-guard is left out because its hook reads Claude Code's hook input, which Cursor's hooks don't send.

## Privacy

The plugins collect and keep nothing; [PRIVACY.md](PRIVACY.md) says what each one reads. Questions and bugs: [issues](https://github.com/frontendcasebook/casebook-plugins/issues).

## Security

Report a vulnerability privately: see [SECURITY.md](SECURITY.md). Every plugin, and what each one can do, is also listed on [frontendcasebook.com/open-source/](https://frontendcasebook.com/open-source/).

## Licences

- The skill text in `plugins/casebook` is licensed under CC BY 4.0, see [plugins/casebook/LICENSE](plugins/casebook/LICENSE). Credit "The Frontend Casebook" with a link to https://frontendcasebook.com/.
- The skill text in `plugins/casebook-explain` is licensed under CC BY 4.0, see [plugins/casebook-explain/LICENSE](plugins/casebook-explain/LICENSE).
- The skill text in `plugins/casebook-worst-case` is licensed under CC BY 4.0, see [plugins/casebook-worst-case/LICENSE](plugins/casebook-worst-case/LICENSE).
- The skill text in `plugins/casebook-dashboard` is licensed under CC BY 4.0, see [plugins/casebook-dashboard/LICENSE](plugins/casebook-dashboard/LICENSE).
- The skill text in `plugins/casebook-pr-writer` is licensed under CC BY 4.0, see [plugins/casebook-pr-writer/LICENSE](plugins/casebook-pr-writer/LICENSE).
- The skill text in `plugins/casebook-parity` is licensed under CC BY 4.0, see [plugins/casebook-parity/LICENSE](plugins/casebook-parity/LICENSE).
- The skill text in `plugins/casebook-interview` is licensed under CC BY 4.0. The interviews and chapters it reads from frontendcasebook.com come from [Frontend Design Mastery](https://github.com/AnimeshPandey/frontend-design-mastery) under the MIT licence.
- The code (`plugins/casebook-guard`, `scripts`, `tests` and the workflows) is MIT licensed, see [LICENSE](LICENSE).
- The cases on frontendcasebook.com are not covered by either licence. The plugins link to them.

## Updating

`node scripts/sync.mjs` copies the review and debug skills from frontendcasebook.com. Bump `version` in the plugin's `plugin.json` when its content changes, so installs see the new version. Then run `node scripts/cursor.mjs` and `node scripts/gemini.mjs`, which write the Cursor marketplace file and the Gemini skill copies from the plugins; a test fails while either differs.

### Directory branches

Each plugin's directory listing follows its own branch, `directory-<plugin>`, not `main`. On every push to `main`, the Directory branches workflow moves the branch of each plugin whose folder changed, so the directory re-scans only plugins that changed. A change that is not in a plugin folder triggers no scan.

## Tests

```
node --test 'tests/*.test.mjs'
```

The guard tests need the lint rules. Install them with `npm install --prefix /tmp/lint @frontendcasebook/eslint-plugin eslint stylelint` and set `CASEBOOK_ESLINT_PLUGIN_DIR=/tmp/lint/node_modules/@frontendcasebook/eslint-plugin`; without it they are skipped. The other tests read frontendcasebook.com. One checks that every Frontend Casebook link opens a live page; the other fails when the copies are behind the site, which a change to the review or debug skill, or to the book, does. Then run `node scripts/sync.mjs` and commit.
