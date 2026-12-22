# Farm in 3D

An interactive 3D model of three farm plots: a dairy (120 × 25 ft), a mushroom farm (120 × 25 ft) and a compost yard (70 × 70 ft). Plain JavaScript and three.js. There are no npm packages to install.

## Run it

- **Quick look:** double-click `index.html`.
- **While coding:** `npm run dev`, then open http://localhost:5173. The page refreshes by itself when you save a file. Needs Node 18 or newer.
- **Build:** `npm run build` packs everything into one file, `dist/index.html`.

## Deploy on Netlify

1. Add new project, then import the GitHub repository.
2. Netlify reads `netlify.toml`, so leave the build settings as they are.
3. Every push to `main` deploys again.

The Netlify site is public. Anyone with the link can see the plan and its notes.

## Files

| File | What is inside |
|---|---|
| `index.html` | Page layout, dairy text panels, script order |
| `src/style.css` | All styles |
| `src/engine.js` | Renderer, lights, textures, materials (`mt`), builders (`box`, `rod`, `roof`, `sign`) |
| `src/surroundings.js` | Road, fields, trees |
| `src/dairy.js`, `src/dairy-underground.js` | Dairy building, cows, drains |
| `src/people.js` | People and their poses |
| `src/switches.js` | Wall switchboards and the dairy switch list |
| `src/milking.js` | Bucket milking machine |
| `src/app.js` | Camera, views, walking, taps, drawing loop, night light |
| `src/mushroom.js` | Mushroom farm |
| `src/compost.js` | Compost yard |
| `src/areas.js` | List of areas (`AREAS`) and switching between them |
| `src/example-area.js` | Small commented example. It is not loaded until you add it |

The dairy files share one set of variables, so keep the script order in `index.html`. The mushroom, compost and example files are separate: each one is a function that receives a toolbox `K`.

## Measurements

All plans use feet. `x` runs east from the road, `y` runs south from the north edge, `h` is height. `P(x, y, h)` turns a plan point into a 3D point.

## Add a switch

In `src/mushroom.js`, find `const SW = [` and add a line:

```js
{ n: 'Radio', w: 20, get: () => ST.radio, set: v => (ST.radio = v), note: 'Radio is on.' },
```

It appears on the wall board and in the Switches list. `w` is watts and is added to the total load. In `src/compost.js` the list has the same name. In the dairy it is `SWD` in `src/switches.js`.

## Add a view

In `src/mushroom.js`, find `const views = [` and add an item at the end of the list:

```js
[
  'My view',
  () => {
    site.setRoof(false);
    K.panel('Title', 'One short line.', { more: '<ul><li>Longer details.</li></ul>' });
    K.fly({ t: P(60, 12, 4), th: -0.4, ph: 0.8, s: [60, 30] });
  },
],
```

- `t` is the point to look at.
- `th` turns the camera. `0` looks from the south, and a negative number looks from the south-west.
- `ph` tilts it. `0` is from the top, and `1.5` is from the side.
- `s` is the width and height, in feet, that must fit on the screen.

## Add an object

```js
box(main, 'brick', 10, 5, 0, 4, 3, 6);                  // group, material, x, y, h, width, depth, height
rod(main, 'steel', P(10, 5, 0), P(10, 5, 8), 0.15);     // group, material, from, to, radius
person({ x: 12, y: 8, dir: 0, pose: 'stand', top: 'shirt', leg: 'khaki' });
hit(main, 10, 5, 0, 4, 3, 6, () => say('You tapped it')); // makes a place tappable
```

Inside the mushroom and compost files, `B(material, x, y, h, width, depth, height)` is a short form of `box`. Material names are in `mt` in `src/engine.js`. If something changes after the page has loaded, call `K.touch()` to draw again, and `K.shadow()` if its shadow changed.

## Add a new area

`src/example-area.js` is a complete small area with a building, a person, two switches and three views. To see it:

1. In `index.html`, add this line before `src/areas.js`:

   ```html
   <script src="src/example-area.js"></script>
   ```

2. In `src/areas.js`, add this line to `AREAS`:

   ```js
   example: { button: 'My area', name: 'My area', build: K => buildExample(K), at: [-60, 195], middle: [-45, 205] },
   ```

A new button appears at the top. Copy the file to start your own area. Crop fields are listed as `fields` in `src/surroundings.js`. Keep the new plot off them, or make a field smaller.

## Notes

- The harvest, power and weight figures in the text panels are estimates.
- `lib/three.min.js` is three.js 0.160.0 (MIT licence, see `lib/three-LICENSE.txt`).
