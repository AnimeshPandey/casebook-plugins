# Frontend Casebook Worst Case

One skill from [The Frontend Casebook](https://frontendcasebook.com/): `worst-case`. Point Claude at a component or a screen and ask what breaks with the worst data. Claude lists every value it shows, tries the worst cases real data produces for each (a 100-character name, an 80-character token with no space, a missing field, a count of 0 or 1, a 12-digit or negative amount, 10,000 rows, Arabic text, emoji), and answers with a table of what breaks, the fix and the case that explains it.

It reads the code you point it at. It changes no file unless you ask it to add the worst-case data set or the fixes. It may open the public case pages it links; nothing of yours is sent to The Frontend Casebook.

## Get it

Add it from Claude's plugin directory, or follow the [repository README](https://github.com/frontendcasebook/casebook-plugins#install).

## Licence

The skill text in this folder is © Animesh Pandey, [The Frontend Casebook](https://frontendcasebook.com/), licensed under [CC BY 4.0](LICENSE). You may copy and change it if you credit The Frontend Casebook with a link.

The cases it links to are not covered by this licence.
