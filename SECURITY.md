# Security policy

This covers the three plugins in this repository: `casebook`, `casebook-interview` and `casebook-guard`.

## Report a problem

Report a vulnerability privately with GitHub's form: [Report a vulnerability](https://github.com/frontendcasebook/casebook-plugins/security/advisories/new). Please do not open a public issue for it. Say which plugin and version, what could happen, and how to make it happen.

The maintainer, Animesh Pandey, reads every report. A confirmed problem gets a fixed version, a GitHub security advisory, and credit to you if you want it.

## What the plugins can do

- `casebook` and `casebook-interview` are skills: text that tells Claude how to review, coach or interview. They read public pages on frontendcasebook.com and treat them as reference text only. They run no code.
- `casebook-guard` is a hook. After Claude writes or edits a JavaScript, JSX or CSS file, it runs the project's own copy of `@frontendcasebook/eslint-plugin` on that one file and passes any finding back to Claude. It is off until you turn it on, and it does nothing in a project without the rules.

None of them sends your code, files or conversation anywhere. [PRIVACY.md](PRIVACY.md) has the detail.

## Supported versions

The latest version of each plugin. Fixes go into a new version.
