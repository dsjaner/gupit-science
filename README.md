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
