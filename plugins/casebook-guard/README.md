# Frontend Casebook Guard

After Claude writes or edits a `.js`, `.mjs`, `.cjs`, `.jsx` or `.css` file, this hook runs `casebook-lint` on that file. Any finding goes back to Claude with its case link, so Claude can fix it in the same turn.

It uses the project's own copy of the rules, so the project needs [@frontendcasebook/eslint-plugin](https://www.npmjs.com/package/@frontendcasebook/eslint-plugin) as a dev dependency, with ESLint for JavaScript and JSX or Stylelint for CSS. Without them it does nothing.

## Get it

Add it from Claude's plugin directory, or follow the [repository README](https://github.com/frontendcasebook/casebook-plugins#install). It is off until you turn it on.

It runs in Claude Code and Cowork. Chat has no file edits to check.

## Licence

MIT, see [LICENSE](LICENSE).
