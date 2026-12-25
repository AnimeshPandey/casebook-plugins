# Casebook plugins

Claude Code plugins from [The Frontend Casebook](https://frontendcasebook.com/). Each answer links the case that explains it, with a broken and a fixed demo.

| Plugin | What it does | Licence |
| --- | --- | --- |
| [casebook](plugins/casebook) | Skills: review frontend code for 20 faults, coach a bug before fixing it, find the case for a symptom. | CC BY 4.0 |

## Install

```
/plugin marketplace add AnimeshPandey/casebook-plugins
/plugin install casebook@frontendcasebook
```

The marketplace is named `frontendcasebook`. Third-party marketplaces don't update on their own unless you turn that on in `/plugin`, under Marketplaces.

## Licences

- The skill text and the symptom index in `plugins/casebook` are licensed under CC BY 4.0, see [plugins/casebook/LICENSE](plugins/casebook/LICENSE). Credit "The Frontend Casebook" with a link to https://frontendcasebook.com/.
- The code (`scripts`, `tests` and the workflows) is MIT licensed, see [LICENSE](LICENSE).
- The cases on frontendcasebook.com are not covered by either licence. The plugins link to them.

## Updating

`node scripts/sync.mjs` copies the review and debug skills from frontendcasebook.com and rebuilds the symptom index from the Casebook's live cases. Bump `version` in the plugin's `plugin.json` when its content changes, so installs see the new version.

## Tests

```
node --test 'tests/*.test.mjs'
```

They read frontendcasebook.com. One checks that every Casebook link opens a live page; the other fails when the copies are behind the site, which a new case does. Then run `node scripts/sync.mjs` and commit.
