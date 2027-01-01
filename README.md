# Gupit Science website

Big science, cut down to size.

- `docs/` is the finished site that GitHub Pages serves.
- `src/` holds the parts it is built from. Stories live in `src/episodes.js`, the site address and contact email in `src/config.json`.
- To rebuild after a change: `node src/build.mjs`

Artwork, text and video: all rights reserved. The fonts keep their own open licenses, included in `docs/fonts/`.

## Worksheets and stories
- Worksheet problems: `src/worksheets/<subject>.txt` (format explained in `src/sheets.js`). After a change to a unit, a lesson's practice questions or a problem, run `PLAYWRIGHT=<folder> node src/pdf.js`, then `node src/build.mjs`. Needs pypdf.
- Big stories: add an entry in `src/stories.js`, the text in `src/stories/<id>.html` and the moving part in `src/stories/<id>.js`. `PAIRS` in the same file is the slider on the front page.
- The Simulations page and menu come from `SIML` in `src/build.mjs`.

## College pages on or off
`COLLEGE_ON` in `src/config.json`. With `false`, the college pages are offline: they leave the menu, lessons, search box and sitemap, and each old address shows a short note with the basics. Their text stays in `src/deeper/college.txt`. Set it to `true` and rebuild to bring them all back.

## Articles
Same file format in two folders (explained above `const inline` in `src/build.mjs`):
- `src/research/`: a research paper cut into basic science. This is the main tab. Its name and line are `RESEARCH_TAB` in `src/config.json`, and the address stays `/research/` if the name changes. Add `episode: <episode address>` on top to link an article and its episode to each other. Each `**The science: echoes.**` paragraph becomes a chunk on the card.
- `src/fieldwork/`: everything under Stories. Denise's own field stories, and guest articles with `author: <name>` on top. Each one shows who wrote it. There is no separate blog; `/blog/` sends people to `/stories/`.

Lessons, experiments, simulations, worksheets, students and teachers sit under the Academy tab and keep their own addresses.
