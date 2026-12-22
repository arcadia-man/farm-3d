// A small working example of a new area. Copy this file, change the name, and build your own.
// To switch it on, follow "Add a new area" in README.md.
//
// Plan units are feet: x runs east from the road, y runs south from the north edge, h is height.

window.buildExample = K => {
  const { T, mt, G, P, box, roof, rod, sign, person, board, hit, say, q: site } = K;

  // Groups. Anything in `roofs` lifts away when the Roofs button is off.
  const main = G();
  const roofs = G();

  // ---------- building ----------
  const W = 30; // plot length, east to west
  const D = 20; // plot depth, north to south
  box(main, 'conc', 0, 0, -0.5, W, D, 0.5, false); // floor
  box(main, 'brick', 0, 0, 0, W, 0.75, 9); // north wall
  box(main, 'brick', 0, D - 0.75, 0, W, 0.75, 9); // south wall
  box(main, 'brick', W - 0.75, 0, 0, 0.75, D, 9); // east wall
  roof(0, 0, W, D, 13, 10, 'n', 'sheet', roofs); // water runs to the north side
  for (const x of [0.5, 10, 20, 29.5]) rod(main, 'steel', P(x, 0.4, 9), P(x, 0.4, 10), 0.15);
  for (const x of [0.5, 10, 20, 29.5]) rod(main, 'steel', P(x, D - 0.4, 9), P(x, D - 0.4, 13), 0.15);
  sign('MY NEW SHED', 15, D + 0.03, 6, 9, 1.4, 0, '#1d5f3a', '#fff', 0, main);

  person({ x: 8, y: 10, dir: 0, pose: 'stand', top: 'shirt', leg: 'khaki', gamcha: 1 });

  // ---------- something that moves and reacts to a tap ----------
  const wheel = new T.Mesh(new T.TorusGeometry(1.6, 0.25, 10, 30), mt.red);
  wheel.position.copy(P(20, 10, 4));
  main.add(wheel);
  hit(main, 18, 9, 2, 4, 2, 4, () => {
    state.motor = !state.motor;
    say(state.motor ? 'Motor started.' : 'Motor stopped.');
  });

  // ---------- switches: shown on the wall board and in the Switches list ----------
  const state = { motor: false, light: false };
  const lamp = new T.PointLight('#fff4d8', 0, 40, 1.5);
  lamp.position.copy(P(15, 10, 9));
  site.root.add(lamp);

  const switches = [
    // n: name, w: watts, get: is it on?, set: turn on or off, note: message when switched on
    { n: 'Motor', w: 750, get: () => state.motor, set: on => (state.motor = on), note: 'Motor started.' },
    {
      n: 'Light',
      w: 40,
      get: () => state.light,
      set: on => {
        state.light = on;
        lamp.intensity = on ? 40 : 0;
        K.touch(); // draw the picture again
      },
    },
  ];
  board(main, W - 0.8, 10, 5, -Math.PI / 2, 'MY SWITCHBOARD', switches, 2);

  // ---------- views: one button each in the bottom row ----------
  // s: [width, height] in feet that must fit on the screen. th: turn, ph: tilt (0 = from the top, 1.5 = from the side)
  const home = () => {
    site.setRoof(true);
    K.fly({ t: P(15, 10, 4), th: -0.6, ph: 1, s: [44, 24] });
  };
  const views = [
    ['Overview', home],
    [
      'Inside',
      () => {
        site.setRoof(false);
        K.panel('Inside the shed', 'Tap the red wheel to start or stop it.', {
          more: '<ul><li>Write longer details here.</li></ul>',
        });
        K.fly({ t: P(16, 10, 3), th: -0.5, ph: 0.7, s: [34, 20] });
      },
    ],
    ['From the road', () => K.eye(-16, 10, 0)], // x, y, heading (0 = looking east)
  ];

  return {
    views,
    home,
    sw: switches,
    roofG: roofs,
    // labels: [number, name, size, [x, y], height with roof, height without roof, text, [x, y, width, depth]]
    zones: [[1, 'Motor', '4 × 4 ft', [20, 10], 14, 7, 'Tap it, or use the switch on the wall.', [18, 8, 4, 4]]],
    // floor where a person may walk: [x, y, width, depth]
    ok: [
      [-20, -10, 20.5, 40],
      [0.5, 1, 28.5, 18],
    ],
    // world centre of the plot, and how far the camera may move from it
    cx: site.ox + W / 2,
    cz: site.oy + D / 2,
    hw: 40,
    hd: 40,
    sun: [site.ox + W / 2, site.oy + D / 2, 45, 40], // area that gets shadows: x, z, half width, half depth
    checks: '<strong>Notes</strong><p>Write your notes here.</p>',
    checkName: 'Notes',
    // runs on every frame. dt: seconds since the last frame, now: time in milliseconds
    tick(dt) {
      if (state.motor) {
        wheel.rotation.z += dt * 6;
        K.touch();
      }
    },
  };
};
