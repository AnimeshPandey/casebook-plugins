# Frontend Casebook PR Writer

One skill from [The Frontend Casebook](https://frontendcasebook.com/): `pr-description`. Ask Claude to write the description for a change and it writes one a reviewer who has never seen the code can follow. It gives the problem in plain English, then each change as how it worked before and what it does **now**. After that come what was not tested and why, captioned before and after screenshot slots, a table of files changed, the checks with their exact numbers, and numbered steps to test. When the repository has its own pull request template, the skill fills that instead.

It reads the change, its commit messages and the issue it closes. It runs no tests or builds: it reports only the checks you ran, with your numbers. It writes the description in its reply and changes or posts nothing unless you ask. For the screenshots, it points to the pr-shots library.

## Get it

Add it from Claude's plugin directory, or follow the [repository README](https://github.com/frontendcasebook/casebook-plugins#install).

## Licence

The skill text in this folder is © Animesh Pandey, [The Frontend Casebook](https://frontendcasebook.com/), licensed under [CC BY 4.0](LICENSE). You may copy and change it if you credit The Frontend Casebook with a link.

The cases and the symptom index it links to are not covered by this licence.
