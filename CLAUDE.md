# Farm in 3D

Plain JavaScript and three.js 0.160, no npm packages. Read `README.md` first: it has the file list, units and recipes.

- Run `npm run dev` to work and `npm run build` before a release. The page must also open by double-clicking `index.html`, so use classic scripts, not ES modules.
- Dairy files share top-level variables. Script order in `index.html` matters.
- Mushroom and compost are functions that take the toolbox `K` and return views, switches, zones and `tick`. Follow `src/example-area.js`.
- Drawing happens only when needed. Call `K.touch()` after a visual change.
- Design rules from the owner: no rain water may leave a plot, buildings stand on three sides of the mushroom and compost plots, only the road side is open, each growing room has 2 stands with 8 floors and 4 bags across.
- Panels must stay small so they never cover the action. Check at phone width (390 px) and split screen (660 px).
- Write page text in plain, simple English.
