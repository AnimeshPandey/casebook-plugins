# Privacy

This covers the eight plugins in this repository: `casebook`, `casebook-interview`, `casebook-guard`, `casebook-explain`, `casebook-worst-case`, `casebook-dashboard`, `casebook-pr-writer` and `casebook-parity`. Last changed 25 December 2026.

## In short

The plugins collect nothing. They have no server, no analytics and no account, and they keep no data.

## What each plugin does with your data

| Plugin | What it reads | Where anything goes |
| --- | --- | --- |
| `casebook` | The code, diff or error you give Claude. | Nowhere new. The skills link public case pages on frontendcasebook.com, which Claude may open, and `find-case` reads the public case index at frontendcasebook.com/symptoms.md; nothing of yours is sent with either. When no case matches, `find-case` gives you a search link with your description in it, and that text reaches frontendcasebook.com only if you open the link. |
| `casebook-interview` | Your answers in the mock interview. | Nowhere new. The scorecard is written in your conversation and not saved anywhere else. The skill reads the problem and the chapter list from public pages on frontendcasebook.com; nothing of yours is sent with them. |
| `casebook-explain` | The report or error you give Claude. | Nowhere new. The skill reads the public report map at frontendcasebook.com/report-map.md and may open the public case pages it links; nothing of yours is sent with them. Reports such as HAR exports can hold cookies and tokens: the skill never repeats them, and suggests removing them before sharing the file again. |
| `casebook-worst-case` | The component or screen code you point it at. | Nowhere new. It writes a worst-case data set or fixes into your project only when you ask. It may open the public case pages it links on frontendcasebook.com; nothing of yours is sent with them. |
| `casebook-dashboard` | The dashboard, chart or table code you point it at. | Nowhere new. It changes your project only when you ask for the fixes. It may open the public case pages it links on frontendcasebook.com; nothing of yours is sent with them. |
| `casebook-pr-writer` | The change you ask it to describe: its diff, commit messages and the issue it closes, and any check results you give it. | Nowhere new. It writes the description in your conversation and posts nothing. It may read the public symptom index at frontendcasebook.com/symptoms.md and open case pages; nothing of yours is sent with them. |
| `casebook-parity` | The two versions of the screen you point it at. | Nowhere new. It changes your project only when you ask for the fixes. It may open the public case pages it links on frontendcasebook.com; nothing of yours is sent with them. |
| `casebook-guard` | The file Claude just wrote or edited. | Nowhere. It runs your project's own `casebook-lint` on your machine and passes any finding back to Claude. |

## What still applies

- Your conversation with Claude is handled by Anthropic under your own account and Anthropic's terms. The plugins add no other service.
- Claude Code downloads and updates the plugins from GitHub, under GitHub's privacy statement.
- frontendcasebook.com pages follow the site's own [privacy page](https://frontendcasebook.com/privacy/).
- The plugins are not aimed at people under 18.

## Questions

Open an issue at [frontendcasebook/casebook-plugins](https://github.com/frontendcasebook/casebook-plugins/issues).
