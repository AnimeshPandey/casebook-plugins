# Frontend Casebook Explain

One skill from [The Frontend Casebook](https://frontendcasebook.com/): `explain-report`. Give Claude a Lighthouse report, axe results, a HAR network export, response headers, bundle stats, a Chrome performance trace or a browser error, and ask what it means. Claude answers with the problems first, and links each one to the case that explains it.

Claude reads the report itself. To match findings to cases it reads the [report map](https://frontendcasebook.com/report-map.md), a plain list on The Frontend Casebook's site, built from the same data as the browser [report readers](https://frontendcasebook.com/tools/). Your report is not sent to The Frontend Casebook: the only request is for the map.

## Get it

Add it from Claude's plugin directory, or follow the [repository README](https://github.com/frontendcasebook/casebook-plugins#install).

## Licence

The skill text in this folder is © Animesh Pandey, [The Frontend Casebook](https://frontendcasebook.com/), licensed under [CC BY 4.0](LICENSE). You may copy and change it if you credit The Frontend Casebook with a link.

The cases and the map it links to are not covered by this licence.
