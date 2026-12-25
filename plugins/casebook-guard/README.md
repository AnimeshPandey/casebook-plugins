# Frontend Casebook Guard

After Claude writes or edits a `.js`, `.mjs`, `.cjs`, `.jsx` or `.css` file, this hook runs `casebook-lint` on that file. Any finding goes back to Claude with its case link, so Claude can fix it in the same turn.

It uses the project's own copy of the rules. Without them it does nothing:

```
npm install --save-dev @frontendcasebook/eslint-plugin eslint stylelint
```

`eslint` checks JavaScript and JSX; `stylelint` checks CSS. Either one is enough.

## Install

It is off by default. Install it, then turn it on:

```
/plugin marketplace add frontendcasebook/casebook-plugins
/plugin install casebook-guard@frontendcasebook
/plugin enable casebook-guard@frontendcasebook
```

Hooks load in Claude Code and Cowork. Chat ignores them.

## Licence

MIT, see [LICENSE](LICENSE).
