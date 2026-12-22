// ---------- floors ----------
const fl = (m, x, y, w, d, t = 0) => box(main, m, x, y, -0.6 + t, w, d, 0.6, false);
fl('fYard', 0, 0, 15, 15);
fl('fPath', 15, 10, 90, 5);
fl('fPath', 105, 0, 5, 21);
fl('fIn', 15, 0, 63, 10);
fl('fIn', 10, 15, 35, 10);
fl('fIn', 0, 15, 10, 10, 0.3);
fl('fIn', 78, 0, 27, 10, 0.3);
fl('fStall', 45, 15, 60, 6, 0.12);
fl('fStall', 110, 0, 6, 21, 0.12);
fl('fFeed', 45, 21, 75, 4, 0.03);
fl('fFeed', 116, 0, 4, 21, 0.03);
box(main, 'dark', 15, 14.05, -0.02, 90, 0.55, 0.05, false);
box(main, 'dark', 109.1, 0.6, -0.02, 0.55, 14, 0.05, false); // gutter

for (let x = 15.2; x < 105; x += 0.45) part(main, 'cube', 'steel', P(x, 0).x, 0.045, 14.32 - 12.5, 0.1, 0.05, 0.6);
for (let y = 0.7; y < 14.4; y += 0.45) part(main, 'cube', 'steel', P(109.38, 0).x, 0.045, y - 12.5, 0.6, 0.05, 0.1); // grating over the gutter
box(main, 'conc', 14.7, 10, 0, 1, 5, 0.22);
box(main, 'shirt', 14.95, 10, 0.22, 0.12, 5, 0.02);
box(main, 'dark', 13.8, 0.6, -0.02, 0.55, 14.3, 0.05, false);
box(yd, 'dark', -9.6, 10.1, -0.02, 23.6, 0.45, 0.05, false);
for (let y = 0.8; y < 14.8; y += 0.45) part(main, 'cube', 'steel', P(14.07, 0).x, 0.045, y - 12.5, 0.6, 0.05, 0.1);
for (let x = -9.4; x < 13.8; x += 0.45) part(yd, 'cube', 'steel', P(x, 0).x, 0.045, 10.32 - 12.5, 0.1, 0.05, 0.5); // hump, then a yard drain that carries rain to the road
// ---------- boundary walls ----------
const wl = (m, x, y, w, d, t, h = 0) => box(main, m, x, y, h, w, d, t);
wl('brick', 0, 0, 15, 0.5, 6);
wl('brick', 105, 0, 15, 0.5, 6);
wl('brick', 119.5, 0, 0.5, 25, 6);
wl('brick', 45, 24.5, 74.5, 0.5, 6);
for (const [x, y, w, d] of [
  [0, -0.1, 15, 0.7],
  [105, -0.1, 15, 0.7],
  [119.4, 0, 0.7, 25],
  [45, 24.4, 75, 0.7],
])
  wl('wash', x, y, w, d, 0.25, 6);
wl('brick', -0.2, 0, 1.2, 1, 7.5);
box(yd, 'brick', -0.2, 13.8, 0, 1.2, 1, 7.5);
rod(main, 'door', P(0.4, 0.6, 0.3), P(-8, 0.6, 0.3), 0.1);
rod(main, 'door', P(0.4, 0.6, 5.5), P(-8, 0.6, 5.5), 0.1);
for (let i = 0; i < 9; i++) rod(main, 'door', P(-i, 0.6, 0.3), P(-i, 0.6, 5.5), 0.06); // gate, swung open

// ---------- silage bunker ----------
wl('conc', 15, 0, 63, 0.7, 15);
wl('conc', 15, 9.3, 31, 0.7, 15);
box(bk2, 'conc', 46, 9.3, 0, 31.3, 0.7, 15);
wl('conc', 77.3, 0.7, 0.7, 9.3, 10);
box(bk2, 'conc', 77.3, 0.7, 10, 0.7, 9.3, 5);
for (let x = 46; x < 78; x += 7.8) box(bk2, 'steel', x, 10, 0, 0.3, 0.1, 15);
for (const [G0, pp] of [
  [
    main,
    [
      [24, 0],
      [27.5, 11.5],
      [31, 13.4],
      [46, 13.47],
      [46, 0],
    ],
  ],
  [
    bk2,
    [
      [46, 0],
      [46, 13.47],
      [77.2, 13.6],
      [77.2, 0],
    ],
  ],
]) {
  const sh = new T.Shape(pp.map(p => new T.Vector2(p[0] - 60, p[1])));
  const g = new T.ExtrudeGeometry(sh, { depth: 8.5, bevelEnabled: false });
  g.attributes.uv.array.forEach((v, i, a) => (a[i] = v / 5));
  const o = new T.Mesh(g, mt.sil);
  o.position.z = 0.75 - 12.5;
  o.castShadow = o.receiveShadow = true;
  G0.add(o);
}
box(main, 'tarp', 32, 0.8, 13.45, 14, 8.4, 0.25);
box(bk2, 'tarp', 46, 0.8, 13.45, 31.2, 8.4, 0.25);
for (let i = 0; i < 14; i++)
  for (const y of [3, 7])
    part(i < 4 ? main : bk2, 'tyre', 'dark', ...P(34 + i * 3.1, y, 13.95).toArray(), 0.8, 0.8, 0.8, Math.PI / 2);
for (let x = 15.4; x < 78; x += 10.3)
  for (const [y, h] of [
    [0.35, 19.3],
    [9.65, 16.9],
  ])
    post(main, x, y, h, 0.18, 15);
{
  let x = 14.6;
  while (x < 119.9) {
    const w = Math.min(13, 120 - x);
    roof(x, 0, w, 12.1, 19.5, 16.4, 's');
    x += w;
    if (x < 119.9) {
      const c = Math.min(3, 120 - x);
      roof(x, 0, c, 12.1, 19.5, 16.4, 's', 'clear');
      x += c;
    }
  }
  x = 9.8;
  while (x < 119.9) {
    const w = Math.min(13, 120 - x);
    roof(x, 12.9, w, 12.1, 18.2, 16.4, 'n');
    x += w;
    if (x < 119.9) {
      const c = Math.min(3, 120 - x);
      roof(x, 12.9, c, 12.1, 18.2, 16.4, 'n', 'clear');
      x += c;
    }
  }
}
// box gutter: floor, two sides, leaf guard bars, then short pipes to the wall
box(roofs, 'pvc', 9.8, 12, 15.55, 110.2, 1, 0.1);
for (const y of [11.95, 12.95]) box(roofs, 'pvc', 9.8, y, 15.55, 110.2, 0.08, 0.8);
box(roofs, 'pvc', 9.8, 12, 15.55, 0.08, 1, 0.8);
for (let x = 10; x < 120; x += 0.8) part(roofs, 'cube', 'steel', P(x, 0).x, 16.38, 0, 0.06, 0.05, 1.05);
for (const y of [0.4, 9.7]) for (const x of [79, 91.5, 104.6]) post(main, x, y, rh(y) - 0.1, 0.14, 10);
part(main, 'ball', 'sil', ...P(20.5, 6, 0).toArray(), 2, 1, 1.7);

// ---------- dry fodder store, 15 ft ----------
wl('brick', 18.5, 15, 26.5, 0.5, 15);
wl('brick', 10.5, 15, 8, 0.5, 5, 10);
wl('brick', 10, 15, 0.5, 10, 15);
wl('brick', 10, 24.5, 35, 0.5, 15);
wl('brick', 44.5, 15, 0.5, 6, 15);
wl('brick', 44.5, 21, 0.5, 3.5, 7.5, 7.5);
wl('conc', 10.3, 14.9, 8.4, 0.7, 0.6, 9.7);
wl('door', 18.6, 14.75, 7.5, 0.2, 9.6, 0.1);
wl('door', 44.95, 17.6, 0.18, 3.4, 7.3, 0.1);
for (let r = 0; r < 2; r++)
  for (let i = 0; i < 8; i++)
    for (const [y, rot] of [[14.96], [25.02]])
      if (!(y < 15 && i < 2 && r < 1)) box(main, 'dark', 12 + i * 4.1, y, 11.8 + r * 1.4, 1.6, 0.04, 0.6, false);
for (const x of [20.2, 28, 36, 44]) post(main, x, 22, 9, 0.1);
for (const h of [2, 5, 8]) rod(main, 'steel', P(20.2, 22, h), P(44, 22, h), 0.07);
for (let h = 0; h < 6; h++)
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 3; j++)
      if (h < 5 || i > 2) box(main, 'straw', 20.5 + i * 2.35 + (h % 2) * 0.1, 15.65 + j * 2.08, h * 2.05, 2.25, 2, 1.95);
for (let x = 10.4; x < 46; x += 8.6)
  for (const [y, h] of [
    [15.3, 16.7],
    [24.7, 18],
  ])
    post(main, x, y, h, 0.16, 15);
box(roofs, 'sheet', 10, 24.9, 15, 35, 0.08, 3);

// ---------- shop above the slurry tank ----------
wl('wash', 0, 24.5, 10, 0.5, 10);
wl('wash', 0, 15, 6, 0.5, 10);
wl('wash', 8.8, 15, 1.2, 0.5, 10);
wl('wash', 6, 15, 2.8, 0.5, 3, 7);
wl('door', 3.3, 14.8, 2.6, 0.15, 6.8, 0.1);
wl('wash', 0, 15.5, 0.5, 1.2, 10);
wl('wash', 0, 23.8, 0.5, 0.7, 10);
wl('wash', 0, 16.7, 0.5, 7.1, 1.8, 8.2);
box(roofs, 'wash', 0, 14.7, 10, 10, 10.3, 0.5);
box(roofs, 'wash', 0, 24.6, 10.5, 10, 0.4, 0.9);
box(main, 'conc', -1.6, 16, -0.3, 1.8, 8.4, 0.5);
part(main, 'cyl', 'steel', ...P(5.6, 18.6, 2.3).toArray(), 1.5, 4, 1.5);
part(main, 'cyl', 'steel', ...P(5.6, 18.6, 4.5).toArray(), 0.4, 0.4, 0.4);
wl('wood', 1.6, 21.3, 0.9 * 2, 2.6, 3);
wl('steel', 7.4, 21.5, 2, 2.4, 3.2);
rod(main, 'steel', P(9.3, 14.8, 0), P(9.3, 14.8, 15.5), 0.17);
part(main, 'cone', 'steel', ...P(9.3, 14.8, 15.8).toArray(), 0.42, 0.5, 0.42);
box(main, 'conc', 2.8, 12.2, 0, 2.8, 2.5, 0.55);
box(main, 'steel', 3, 12.4, 0.55, 2.4, 2.1, 0.1);
box(main, 'mat', 2.95, 12.35, 0.52, 2.5, 2.2, 0.05);
rod(main, 'chrome', P(3.7, 13.4, 0.8), P(4.7, 13.4, 0.8), 0.05); // raised, sealed lid
// level gauge on the shop wall, facing the yard
box(main, 'white', 0.9, 14.85, 2.6, 1.5, 0.1, 5);
box(main, 'green', 1, 14.8, 2.8, 0.5, 0.06, 2.88);
box(main, 'shirt', 1, 14.8, 5.68, 0.5, 0.06, 0.72);
box(main, 'red', 1, 14.8, 6.4, 0.5, 0.06, 0.9);
for (let i = 0; i <= 10; i++) box(main, 'dark', 1.5, 14.8, 2.78 + i * 0.45, i % 5 ? 0.18 : 0.36, 0.06, 0.05);
sign('SLURRY', 1.65, 14.77, 7.95, 1.5, 0.5, Math.PI, '#59431f', '#ffffff');
sign('100', 2.12, 14.77, 7.3, 0.46, 0.26, Math.PI, '', '#24201f');
sign('50', 2.12, 14.77, 5.05, 0.4, 0.26, Math.PI, '', '#24201f');
sign('0', 2.12, 14.77, 2.82, 0.4, 0.26, Math.PI, '', '#24201f');
sign('Milk shop', -0.05, 20.2, 9.1, 6.4, 1.4, -Math.PI / 2, '#a63a22', '#fff');

// ---------- small rooms ----------
for (const x of [78, 85.5, 104.5]) wl('wash', x, 0.4, 0.5, 9.2, 10);
for (const x of [92.75, 99]) wl('wash', x, 0.4, 0.25, 9.35, 10);
wl('wash', 78, 0, 27, 0.4, 10);
for (const [a, b] of [
  [78, 80],
  [83, 86.7],
  [89.7, 92.9],
  [92.9, 96.1],
  [98.7, 100],
  [103, 105],
])
  box(a > 92 && a < 99 ? front : main, 'wash', a, a > 92 && a < 99 ? 9.75 : 9.5, 0, b - a, a > 92 && a < 99 ? 0.25 : 0.5, 10);
for (const [a, b, k] of [
  [80, 83],
  [86.7, 89.7, 1],
  [96.1, 98.7],
  [100, 103],
]) {
  const g = a > 92 && a < 99 ? front : main;
  box(g, 'wash', a, 9.5, 7, b - a, 0.5, 3);
  if (k == 1) wl('steel', a, 10.02, b - a, 0.12, 3.2, 0.1);
  else if (!k) {
    box(g, 'door', a - 2.2, 10.02, 0.1, 2.2, 0.12, 6.9);
    for (const h of [1.2, 3.6, 6]) box(g, 'dark', a - 2.1, 10.13, h, 2, 0.03, 0.12);
    box(g, 'chrome', a - 2.05, 10.14, 3.4, 0.12, 0.12, 0.5);
  }
}
furnish();
box(roofs, 'wash', 78, 0, 10, 27, 10.5, 0.5);
box(roofs, 'wash', 78, 0, 10.5, 27, 0.4, 0.9);
for (let i = 0; i < 4; i++)
  for (let h = 0; h < 4; h++) for (const y of [0.8, 3]) wl('horn', 78.8 + i * 1.6, y, 1.45, 2.05, 0.75, h * 0.8 + 0.3);
part(main, 'cyl', 'blue', ...P(102, 5, 0.9).toArray(), 0.35, 1.8, 0.35);
rod(main, 'blue', P(102, 5, 1.6), P(104, 5, 1.6), 0.14);
box(main, 'steel', 99.45, 0.5, 0.15, 1.5, 1.4, 2.3);
box(main, 'dark', 99.6, 1.9, 1.6, 0.9, 0.02, 0.35);
part(roofs, 'cyl', 'tank', ...P(100.2, 2.8, 13).toArray(), 2, 4.4, 2);
part(roofs, 'cyl', 'tank', ...P(100.2, 2.8, 15.4).toArray(), 1.1, 0.5, 1.1);
rod(roofs, 'blue', P(104.2, 3, 10), P(104.2, 3, 11.8), 0.1);
for (let i = 0; i < 2; i++) {
  box(roofs, 'blue', 79.5 + i * 6, 3, 18.35, 5.4, 4.4, 0.15).rotation.x = 0.25;
}

// ---------- stay room and washroom fittings ----------
function furnish() {
  const b = (m, x, y, h, w, d, t) => box(main, m, x, y, h, w, d, t),
    c = (m, x, y, h, q, t) => part(main, 'cyl', m, ...P(x, y, h).toArray(), q, t, q),
    o = (m, x, y, h, A, B, C) => part(main, 'ball', m, ...P(x, y, h).toArray(), A, B, C);
  // clear inside: x 93 to 99. Washroom y 0.4 to 3.2, sleeping part y 3.45 to 9.75
  b('wash', 93, 3.2, 0.3, 3.2, 0.25, 1.6);
  box(front, 'wash', 93, 3.2, 1.9, 3.2, 0.25, 8.1);
  b('wash', 98.7, 3.2, 0.3, 0.3, 0.25, 6.7);
  box(front, 'wash', 96.2, 3.2, 7, 2.8, 0.25, 3);
  rod(main, 'chrome', P(96.2, 3.5, 6.9), P(98.7, 3.5, 6.9), 0.05);
  b('door', 95.1, 3.47, 0.45, 1.1, 0.07, 6.4); // bathroom door slides on a rail
  // bed on the left, 3 x 6 ft, drawers below
  b('wood', 93.03, 3.5, 0.35, 3, 6.1, 1.2);
  for (const y of [4.2, 6.4]) b('dark', 96.03, y, 0.6, 0.03, 1.7, 0.7);
  b('white', 93.1, 3.6, 1.55, 2.86, 5.9, 0.45);
  b('sheetb', 93.06, 5.2, 1.6, 2.94, 4.3, 0.45);
  b('cloth', 93.05, 7.6, 1.62, 2.96, 0.8, 0.5);
  o('white', 94.5, 4.25, 2.12, 1, 0.2, 0.45);
  // table folds down from a rack on the wall at the foot of the bed
  b('wood', 93.02, 7.5, 4.2, 0.75, 2.1, 0.08);
  b('wood', 93.02, 7.5, 5.3, 0.75, 2.1, 0.08);
  b('wood', 93.02, 7.5, 6.3, 0.75, 2.1, 0.08);
  for (const y of [7.5, 9.52]) b('wood', 93.02, y, 3.1, 0.75, 0.08, 3.3);
  b('wood', 93.05, 7.55, 3, 2.2, 1.95, 0.09);
  for (const y of [7.62, 9.45]) rod(main, 'chrome', P(93.1, y, 4.2), P(95.1, y, 3.08), 0.03);
  for (let i = 0; i < 5; i++) b(['cloth', 'shirt2', 'shirt', 'door', 'navy'][i], 93.1, 7.65 + i * 0.23, 4.28, 0.5, 0.19, 0.7);
  b('white', 93.1, 8.9, 4.28, 0.5, 0.5, 0.45);
  b('cloth', 93.61, 9.1, 4.42, 0.02, 0.12, 0.2);
  b('kurta', 93.1, 7.7, 5.38, 0.5, 1, 0.35);
  b('steel', 93.95, 8.1, 3.09, 0.75, 1.1, 0.05);
  b('dark', 94.05, 8.16, 3.14, 0.45, 0.98, 0.012);
  b('dark', 93.86, 8.1, 3.12, 0.05, 1.1, 0.76);
  sign('MILK LOG', 93.93, 8.65, 3.52, 1, 0.64, Math.PI / 2, '#1f6f9f', '#ffffff');
  c('blue', 94.9, 7.8, 3.3, 0.1, 0.4);
  // passage side
  b('ceram', 98.94, 9, 3.9, 0.06, 0.4, 0.5);
  rod(main, 'wood', P(98.95, 4.6, 5.8), P(98.95, 7.2, 5.8), 0.06);
  for (const [y, m] of [
    [5, 'shirt'],
    [6, 'shirt2'],
  ])
    b(m, 98.78, y - 0.35, 3.9, 0.18, 0.75, 1.8);
  b('steel', 98.35, 7.4, 0.3, 0.62, 1.4, 4.6);
  b('dark', 98.33, 8.08, 0.5, 0.03, 0.04, 4.2);
  b('cloth', 96.5, 4, 0.31, 1.7, 2.6, 0.03);
  // washroom: commode on the left, bucket and tap on the right
  b('tile', 93, 0.4, 0.3, 6, 2.8, 0.05);
  b('tile', 93, 0.4, 0.35, 0.05, 2.8, 6.6);
  b('tile', 93, 0.4, 0.35, 6, 0.05, 6.6);
  b('tile', 98.95, 0.4, 0.35, 0.05, 2.8, 6.6);
  b('ceram', 93.1, 1.15, 1.6, 0.6, 1.3, 1.25);
  b('ceram', 93.6, 1.4, 0.35, 1, 0.8, 1.1);
  o('ceram', 94.55, 1.8, 1.42, 0.85, 0.28, 0.62);
  o('mat', 94.6, 1.8, 1.62, 0.58, 0.1, 0.42);
  o('ceram', 94.58, 1.8, 1.66, 0.82, 0.05, 0.6);
  b('chrome', 93.3, 1.7, 2.86, 0.1, 0.2, 0.05);
  rod(main, 'chrome', P(94, 0.5, 1.2), P(94.6, 0.5, 2.4), 0.04);
  b('ceram', 95.6, 0.46, 2.6, 1.3, 0.95, 0.32);
  c('water', 96.25, 0.95, 2.93, 0.36, 0.02);
  rod(main, 'chrome', P(96.25, 0.5, 2.9), P(96.25, 0.5, 3.4), 0.045);
  rod(main, 'chrome', P(96.25, 0.5, 3.4), P(96.25, 0.85, 3.3), 0.045);
  b('mirror', 95.7, 0.46, 4, 1.1, 0.04, 1.5);
  rod(main, 'chrome', P(98.85, 1.5, 2.4), P(98.85, 1.5, 6.9), 0.05);
  rod(main, 'chrome', P(98.85, 1.5, 6.9), P(98.1, 1.5, 6.9), 0.05);
  part(main, 'cone', 'chrome', ...P(98.1, 1.5, 6.75).toArray(), 0.3, 0.3, 0.3);
  for (const [y, m] of [
    [1.25, 'cloth'],
    [1.75, 'blue'],
  ]) {
    o('chrome', 98.82, y, 3.7, 0.1, 0.1, 0.1);
    o(m, 98.7, y, 3.7, 0.05, 0.06, 0.06);
  }
  rod(main, 'chrome', P(98.9, 0.95, 2.1), P(98.45, 0.95, 2.1), 0.06);
  rod(main, 'chrome', P(98.45, 0.95, 2.1), P(98.45, 0.95, 1.85), 0.05);
  part(main, 'limb', 'blue', ...P(98.3, 0.98, 0.85).toArray(), 0.5, 1, 0.5);
  c('water', 98.3, 0.98, 1.2, 0.42, 0.03);
  part(main, 'limb', 'shirt', ...P(97.5, 0.75, 0.6).toArray(), 0.2, 0.4, 0.2);
  b('chrome', 97.4, 1.9, 0.36, 0.4, 0.4, 0.02);
  part(main, 'cyl', 'ceram', ...P(94, 0.95, 7.9).toArray(), 0.42, 1.7, 0.42);
  rod(main, 'pvc', P(93.3, 0.65, 0.4), P(93.3, 0.65, 20.6), 0.13);
}
// ---------- cow sheds ----------
for (let i = 0; i <= 15; i++) {
  const x = i ? 45 + 4 * i : 45.2;
  rod(main, 'steel', P(x, 15.6, 3.6), P(x, 21, 3.6), 0.08);
  rod(main, 'steel', P(x, 15.6, 1.8), P(x, 21, 1.8), 0.08);
  post(main, x, 15.6, 3.7, 0.09);
  post(main, x, 21, 4.2, 0.09);
}
rod(main, 'steel', P(45, 21, 4.2), P(105, 21, 4.2), 0.09);
for (let i = 0; i <= 5; i++) {
  const y = 0.6 + 4 * i;
  rod(main, 'steel', P(110.6, y, 3.6), P(116, y, 3.6), 0.08);
  rod(main, 'steel', P(110.6, y, 1.8), P(116, y, 1.8), 0.08);
  post(main, 110.6, y, 3.7, 0.09);
  post(main, 116, y, 4.2, 0.09);
}
rod(main, 'steel', P(116, 0.6, 4.2), P(116, 20.6, 4.2), 0.09);
box(main, 'conc', 45, 21, 0, 60, 0.25, 1);
box(main, 'conc', 45, 22.5, 0, 60, 0.2, 0.9);
box(main, 'straw', 45.1, 21.3, 0.1, 59.8, 1.2, 0.55);
box(main, 'conc', 116, 0.6, 0, 0.25, 20.4, 1);
box(main, 'conc', 117.5, 0.6, 0, 0.2, 20.4, 0.9);
box(main, 'straw', 116.3, 0.7, 0.1, 1.2, 20.2, 0.55);
for (let x = 49; x <= 105; x += 8) {
  post(main, x, 15.3, 16.7, 0.2);
  post(main, x, 24.6, 18, 0.15, 6);
}
for (const y of [0.6, 8, 16, 24.3]) {
  post(main, 110.4, y, rh(y) - 0.1, 0.2);
  post(main, 119.7, y, rh(y) - 0.1, 0.15, 6);
}
{
  const q = box(roofs, 'shirt', 100.2, 3, 18.33, 3.6, 4, 0.12);
  q.rotation.x = 0.25;
} // removable panel over the borewell
for (let h = 10.6; h < 17.4; h += 1.15) {
  box(roofs, 'sheet', 45.7, 24.8, h, 74.3, 0.07, 0.85).rotation.x = -0.35;
  if (h < 15.6) box(roofs, 'sheet', 119.8, 0, h, 0.07, 25, 0.85).rotation.z = -0.35;
} // slanted louvres let air out and keep blown rain off the feed
// gutters on the path side, and pipes down to one clean-water pipe
const RP = [...[20, 38, 56, 74, 90.6, 104.7].map(x => [x, 10.25, 14.9]), [9.8, 14.5, 10.1]];
for (const x of [20, 38, 56, 74, 90.6, 104.7]) {
  rod(roofs, 'pvc', P(x, 12.4, 15.6), P(x, 12.4, 15.3), 0.2);
  rod(roofs, 'pvc', P(x, 12.4, 15.3), P(x, 10.25, 14.9), 0.17);
}
for (const [x, y, h] of RP) {
  rod(main, 'pvc', P(x, y, 0), P(x, y, h), 0.14);
  rod(under, 'pvc', P(x, y, 0), P(x, y, -1), 0.14);
  rod(under, 'blue', P(x, y, -1), P(x, 11, -1.2), 0.16);
}
rod(under, 'blue', P(104, 11, -1), P(-9.5, 11, -1.8), 0.3);
box(yd, 'dark', -11.2, -200, -0.45, 1.6, 430, 0.12, false);
box(yd, 'conc', -11.5, -200, -0.5, 0.3, 430, 0.3, false);
box(yd, 'conc', -9.6, -200, -0.5, 0.3, 430, 0.3, false);
// working details: mats, bowls, lamps, fans, halters' rail pads, tools
for (let i = 0; i < 15; i++) box(main, 'mat', 45.3 + 4 * i, 15.7, 0.12, 3.4, 5, 0.05, false);
for (let i = 0; i < 5; i++) box(main, 'mat', 110.7, 0.95 + 4 * i, 0.12, 5, 3.3, 0.05, false);
const bowl = (x, y) => {
  part(main, 'ball', 'steel', ...P(x, y, 2.6).toArray(), 0.42, 0.26, 0.42);
  part(main, 'cyl', 'water', ...P(x, y, 2.83).toArray(), 0.34, 0.03, 0.34);
  rod(main, 'blue', P(x, y, 2.6), P(x, y, 0.2), 0.05);
};
for (let i = 1; i < 15; i += 2) bowl(45 + 4 * i, 20.5);
for (const y of [4.6, 12.6]) bowl(115.5, y);
for (let x = 49; x <= 105; x += 8) rod(gear, 'steel', P(x, 15.3, 10.45), P(x, 24.6, 10.45), 0.09);
for (const y of [8, 16]) rod(gear, 'steel', P(110.4, y, 10.45), P(119.7, y, 10.45), 0.09);
// service tray: carries cable, sprinkler pipe, mist pipe, lamps and fans together
box(gear, 'shirt', 45.3, 17.3, 10.3, 61, 1.7, 0.07);
for (const y of [17.3, 18.95]) box(gear, 'shirt', 45.3, y, 10.3, 61, 0.06, 0.3);
box(gear, 'shirt', 112.2, 0.6, 10.3, 1.7, 24, 0.07);
for (const x of [112.2, 113.85]) box(gear, 'shirt', x, 0.6, 10.3, 0.06, 24, 0.3);
box(gear, 'shirt', 105, 17.3, 10.3, 8, 1.7, 0.07);
box(gear, 'shirt', 98.9, 10.2, 10.3, 0.9, 7.2, 0.07);
rod(gear, 'dark', P(45.5, 17.55, 10.45), P(112.4, 17.55, 10.45), 0.09);
rod(gear, 'dark', P(99.1, 10.3, 10.45), P(99.1, 17.5, 10.45), 0.08);
const glow = [],
  lampAt = (cls, a, b, rr = 0.09) => {
    rod(gear, cls, P(...a), P(...b), rr);
    glow.push([cls, P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)]);
  };
for (let i = 0; i < 10; i++) lampAt('lMilk', [46 + i * 6.15, 17.5, 10.15], [49.6 + i * 6.15, 17.5, 10.15]);
for (let i = 0; i < 3; i++) lampAt('lMilk', [112.4, 2 + i * 7, 10.15], [112.4, 5.6 + i * 7, 10.15]);
for (let i = 0; i < 4; i++) lampAt('lMilk', [48.4 + i * 16, 22.8, 10.3], [49.8 + i * 16, 22.8, 10.3], 0.13);
for (const x of [53, 73, 93]) lampAt('lRest', [x, 20.6, 9.6], [x + 0.4, 20.6, 9.6], 0.17);
lampAt('lRest', [115, 10, 9.6], [115.4, 10, 9.6], 0.17);
for (const x of [20, 32, 43]) lampAt('lSafe', [x, 10.15, 9.5], [x + 0.9, 10.15, 9.5], 0.16);
rod(gear, 'steel', P(0.6, 0.6, 7), P(0.6, 0.6, 14), 0.13);
lampAt('lSafe', [0.7, 0.4, 13.8], [0.7, 1.6, 13.8], 0.2);
lampAt('lRoom', [98.9, 4.6, 8.4], [98.9, 7.6, 8.4], 0.07);
lampAt('lRoom', [95.9, 0.55, 7.4], [96.7, 0.55, 7.4], 0.1);
lampAt('lRoom', [88.6, 1, 8.6], [89.6, 1, 8.6]);
lampAt('lRoom', [80, 0.9, 8.6], [82, 0.9, 8.6]);
lampAt('lRoom', [101, 0.9, 8.6], [103, 0.9, 8.6]);
lampAt('lMilk', [114, 22.8, 10.3], [115.4, 22.8, 10.3], 0.13);
for (const y of [17.5, 22]) lampAt('lMilk', [3.4, y, 9.3], [6.6, y, 9.3]);
lampAt('lSafe', [12, 15.7, 9.6], [13, 15.7, 9.6], 0.13);
lampAt('lSafe', [16, 15.7, 9.6], [17, 15.7, 9.6], 0.13);
// 36-inch basket fans blowing along the cows, plus a ceiling fan in the stay room
const spin = [];
let coolT = 0;
function fan(x, y, h, dir, R0 = 1.5) {
  const g = new T.Group(),
    m = (ge, k, ...a) => {
      const q = new T.Mesh(ge, mt[k]);
      q.castShadow = true;
      g.add(q);
      return q;
    };
  const ring = m(new T.CylinderGeometry(R0, R0, 0.7, 36, 1, true), 'blue');
  ring.rotation.z = Math.PI / 2;
  mt.blue.side = T.DoubleSide;
  for (const X of [-0.36, 0.36])
    for (const f of [1, 0.72, 0.44, 0.18]) {
      const q = m(new T.TorusGeometry(R0 * f, 0.025, 6, 32), 'chrome');
      q.rotation.y = Math.PI / 2;
      q.position.x = X;
    }
  for (let k = 0; k < 8; k++)
    for (const X of [-0.36, 0.36]) {
      const q = m(new T.BoxGeometry(0.03, R0, 0.03), 'chrome');
      const a = (k * Math.PI) / 4;
      q.position.set(X, (Math.cos(a) * R0) / 2, (Math.sin(a) * R0) / 2);
      q.rotation.x = a;
    }
  const rot = new T.Group();
  g.add(rot);
  for (let k = 0; k < 5; k++) {
    const a = new T.Group(),
      q = new T.Mesh(new T.BoxGeometry(0.05, R0 * 0.86, 0.5), mt.white);
    q.position.y = R0 * 0.48;
    q.rotation.y = 0.5;
    a.rotation.x = k * Math.PI * 0.4;
    a.add(q);
    rot.add(a);
  }
  const hub = new T.Mesh(geo.ball, mt.dark);
  hub.scale.set(0.3, 0.24, 0.24);
  rot.add(hub);
  g.position.copy(P(x, y, h));
  g.rotation.set(0, (-dir * Math.PI) / 180, -0.2, 'YXZ');
  gear.add(g);
  spin.push([rot, 'x']);
  for (const d of [-1, 1]) {
    const q = dir ? [d, 0] : [0, d];
    rod(gear, 'steel', P(x + q[0], y + q[1], h + 1.1), P(x + q[0], y + q[1], 10.45), 0.04);
  }
}
fan(46.4, 18.1, 8.7, 0);
fan(66, 18.1, 8.7, 0);
fan(86, 18.1, 8.7, 0);
fan(113, 0.9, 8.7, 90);
{
  const g = new T.Group();
  for (let k = 0; k < 3; k++) {
    const a = new T.Group(),
      q = new T.Mesh(new T.BoxGeometry(1.7, 0.04, 0.38), mt.kurta);
    q.position.x = 1;
    a.rotation.y = k * 2.094;
    a.add(q);
    g.add(a);
  }
  const h = new T.Mesh(geo.cyl, mt.kurta);
  h.scale.set(0.25, 0.25, 0.25);
  g.add(h);
  g.position.copy(P(96.2, 6.4, 8.9));
  front.add(g);
  spin.push([g, 'y']);
  rod(gear, 'kurta', P(96.2, 6.4, 8.9), P(96.2, 6.4, 10), 0.04);
}
// roll-up net on the open sides of the cow shed
const nets = [],
  netM = [];
let netK = 0,
  netGoal = 0;
{
  const nt = () => {
      const t = tex(64, 64, 1, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = 'rgba(240,250,245,.20)';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(255,255,255,.85)';
        g.lineWidth = 5;
        for (let i = 0; i <= 2; i++) {
          g.beginPath();
          g.moveTo(i * 32, 0);
          g.lineTo(i * 32, h);
          g.moveTo(0, i * 32);
          g.lineTo(w, i * 32);
          g.stroke();
        }
      });
      return t;
    },
    nm = t => {
      const m = new T.MeshBasicMaterial({ map: t, transparent: true, side: T.DoubleSide, depthWrite: false, color: '#dfeee6' });
      netM.push(m);
      return m;
    };
  // from plan point a to b, top and bottom height
  const roll = (a, b, top, bot) => {
    const A = P(...a),
      B = P(...b),
      w = A.distanceTo(B),
      g = new T.Group(),
      t = nt(),
      n = new T.Mesh(new T.PlaneGeometry(w, 1), nm(t)),
      bar = new T.Mesh(geo.cyl, mt.green),
      tube = new T.Mesh(geo.cyl, mt.kurta);
    g.position.copy(A).add(B).multiplyScalar(0.5);
    g.rotation.y = -Math.atan2(B.z - A.z, B.x - A.x);
    for (const q of [bar, tube]) {
      q.rotation.z = Math.PI / 2;
      g.add(q);
    }
    bar.scale.set(0.07, w, 0.07);
    tube.position.y = top;
    g.add(n);
    gear.add(g);
    nets.push({ n, bar, tube, t, w, top, h: top - bot });
  };
  roll([45.6, 24.42], [119.3, 24.42], 17.2, 6.2);
  roll([119.3, 0.6], [119.3, 24.3], 15.2, 6.2);
  roll([105.2, 0.62], [119.2, 0.62], 18.6, 6.2);
  roll([45.3, 10.1], [45.3, 12.6], 9.8, 0.15);
  roll([45.45, 12.4], [45.45, 14.9], 9.8, 0.15);
  // fixed pieces, drawn as flat outlines: list of [along, height]
  const fix = (o, ry, pts) => {
    const sh = new T.Shape(pts.map(p => new T.Vector2(...p))),
      t = nt(),
      m = new T.Mesh(new T.ShapeGeometry(sh), nm(t));
    m.position.copy(P(...o));
    m.rotation.y = ry;
    gear.add(m);
  };
  fix([45.3, 9.9], 0, [
    [0, 15],
    [32.7, 15],
    [32.7, 10.4],
    [59.9, 10.4],
    [59.9, 16.9],
    [0, 16.9],
  ]);
  fix([119.3, 0], -Math.PI / 2, [
    [0.6, 15.3],
    [24.4, 15.3],
    [24.4, 18.1],
    [12.5, 16.2],
    [0.6, 19.2],
  ]);
  fix([45.35, 0], -Math.PI / 2, [
    [10.1, 9.9],
    [15, 9.9],
    [15, 15],
    [24.5, 15],
    [24.5, 18.1],
    [12.9, 16.3],
    [12, 16.3],
    [10.1, 16.8],
  ]);
  // hand crank by the cross-lane
  box(main, 'steel', 45.55, 24.1, 3.6, 0.35, 0.3, 0.5);
  rod(main, 'chrome', P(45.9, 24.2, 3.85), P(46.3, 24.2, 3.85), 0.05);
  rod(main, 'chrome', P(46.3, 24.2, 3.85), P(46.3, 24.2, 3.2), 0.05);
  rod(main, 'wood', P(46.3, 24.2, 3.2), P(46.6, 24.2, 3.2), 0.07);
  rod(main, 'chrome', P(45.7, 24.25, 4.1), P(45.7, 24.3, 17.2), 0.03);
}
function netDraw() {
  for (const q of nets) {
    const d = Math.max(0.02, q.h * netK);
    q.n.scale.y = d;
    q.n.position.y = q.top - d / 2;
    q.bar.position.y = q.top - d - 0.02;
    q.t.repeat.set(q.w * 1.5, d * 1.5);
    const R0 = 0.32 - 0.2 * netK;
    q.tube.scale.set(R0, q.w, R0);
  }
  dirty = 2;
}
// mosquito mist: one wall unit, one pipe loop, fine nozzles
const FN = [];
{
  const L = (...p) => {
    for (let i = 1; i < p.length; i++) rod(gear, 'green', P(...p[i - 1]), P(...p[i]), 0.085);
  };
  box(main, 'white', 98.8, 10, 2.9, 1.1, 0.75, 1.9);
  box(main, 'green', 98.8, 10.02, 1.2, 1.1, 0.7, 1.5);
  box(main, 'dark', 98.95, 10.75, 3.9, 0.35, 0.04, 0.5);
  box(main, 'cloth', 99.45, 10.75, 3.95, 0.3, 0.1, 0.3);
  sign('MIST', 99.35, 10.79, 3.35, 0.9, 0.36, 0, '#3f7d3a', '#ffffff');
  L([99.35, 10.3, 4.8], [99.35, 10.3, 10.2], [99.35, 17.9, 10.2]);
  L([45.6, 17.9, 10.2], [112.8, 17.9, 10.2], [112.8, 1.5, 10.2]);
  L([45.6, 17.9, 10.2], [45.6, 10.3, 9.3], [16, 10.3, 9.3]);
  L([16, 10.3, 9.3], [16, 14.7, 9.8], [12, 14.7, 9.8]);
  for (let x = 20; x < 46; x += 8) FN.push([x, 10.45, 9.15]);
  for (let x = 48; x < 105; x += 8) FN.push([x, 17.3, 9.9]);
  for (const y of [2, 8, 14]) FN.push([112.2, y, 9.9]);
  FN.push([12.5, 14.6, 9.65]);
  for (const [x, y, h] of FN) part(gear, 'cone', 'chrome', ...P(x, y, h).toArray(), 0.12, 0.28, 0.12);
  for (const [x, y] of [
    [99.35, 10.6],
    [45.6, 16],
    [109, 17.9],
  ])
    part(gear, 'ball', 'cloth', ...P(x, y, 10.2).toArray(), 0.2, 0.2, 0.2);
}
// sprinkler line just behind the feed rail, nozzles every 8 ft and 8 ft up
const noz = [];
rod(gear, 'blue', P(45.6, 18.65, 10.45), P(113.5, 18.65, 10.45), 0.1);
rod(gear, 'blue', P(113.5, 1, 10.45), P(113.5, 18.65, 10.45), 0.1);
rod(gear, 'blue', P(99.6, 10.3, 10.45), P(99.6, 18.65, 10.45), 0.1);
rod(gear, 'blue', P(99.6, 10.3, 10.45), P(99.6, 10.3, 5), 0.08);
for (let x = 49; x < 106; x += 8) noz.push([x, 19.1]);
for (const y of [4, 12, 19]) noz.push([114, y]);
for (const [x, y] of noz) part(gear, 'cone', 'chrome', ...P(x, y, 8.1).toArray(), 0.13, 0.25, 0.13);
for (const [x, y] of noz) rod(gear, 'blue', P(x, y, 8.2), P(x, y, 10.45), 0.04);
rod(main, 'wood', P(50, 10.3, 0), P(50.3, 10.15, 5), 0.06);
part(main, 'cube', 'green', ...P(50, 10.35, 0.5).toArray(), 1.2, 0.9, 0.12);
rod(main, 'wood', P(52, 10.3, 0.2), P(52.2, 10.15, 5), 0.05);
part(main, 'cone', 'straw', ...P(52, 10.35, 0.7).toArray(), 0.35, 1.4, 0.2);
part(main, 'tyre', 'green', ...P(56, 10.25, 3.4).toArray(), 0.65, 0.65, 0.4);
for (const x of [5, 8.2]) part(main, 'cyl', 'pvc', ...P(x, 17.1, 0.95).toArray(), 0.42, 1.3, 0.42);
// power pole and line
rod(main, 'conc', P(-8, -4, -1), P(-8, -4, 27), 0.4);
rod(main, 'steel', P(-8, -6, 25), P(-8, -2, 25), 0.12);
for (const y of [-6, -4, -2]) rod(main, 'dark', P(-8, y, 25.3), P(-8, y - 150, 25.3), 0.04);
rod(main, 'dark', P(-8, -4, 24), P(99.5, 0.4, 19.4), 0.04);
// crop plants
for (const [x, y, w, d] of fields) {
  const n = Math.round(w * d * 0.62);
  for (let i = 0; i < n; i++) {
    const X = x + 0.6 + rnd() * (w - 1.2),
      Y = y + 1 + Math.floor((rnd() * (d - 1)) / 2) * 2 + rnd() * 0.7,
      h = 1.7 + rnd() * 0.9;
    part(crops, 'tuft', rnd() > 0.16 ? 'tuft' : 'flower', X - 60, h / 2 - 0.34, Y - 12.5, 1.15, h, 1.15, 0, rnd() * 3);
  }
}
for (let i = 0; i < 900; i++) {
  const e = rnd() > 0.5,
    x = e ? -8.6 + rnd() * 7 : -36 + rnd() * 5,
    y = -140 + rnd() * 330;
  if (e && ((y > -3 && y < 28) || (y > -85 && y < -55) || (y > 70 && y < 145))) continue;
  part(crops, 'tuft', 'tuft', x - 60, 0.3, y - 12.5, 0.6, 0.9 + rnd() * 0.5, 0.6, 0, rnd() * 3);
}

// ---------- cows, facing +x in their own space ----------
// smooth skin through cross-sections [along, centre height, half height, half width]
function loft(q, n = 28, m = 22) {
  const cv = k => new T.CatmullRomCurve3(q.map(e => V(e[0], e[k], 0))),
    A = cv(1),
    B = cv(2),
    C = cv(3),
    p = [],
    u = [],
    ix = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      a = A.getPoint(t),
      b = B.getPoint(t).y,
      c = C.getPoint(t).y;
    for (let k = 0; k <= m; k++) {
      const w = (k / m) * 2 * Math.PI;
      p.push(a.x, a.y + Math.cos(w) * b, Math.sin(w) * c);
      u.push(k / m, t * 0.9);
    }
  }
  for (let i = 0; i < n; i++)
    for (let k = 0; k < m; k++) {
      const a = i * (m + 1) + k,
        b = a + m + 1;
      ix.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
const trunk = [
  [-2.3, 3.75, 0.05, 0.05],
  [-2.22, 3.65, 0.55, 0.42],
  [-1.9, 3.52, 0.86, 0.68],
  [-1.3, 3.4, 1, 0.82],
  [-0.4, 3.2, 1.14, 0.95],
  [0.5, 3.2, 1.12, 0.93],
  [1.2, 3.32, 1.04, 0.74],
  [1.65, 3.5, 0.9, 0.52],
];
geo.cowUp = loft([...trunk, [2.1, 3.8, 0.66, 0.36], [2.6, 4.15, 0.46, 0.28], [3, 4.4, 0.3, 0.22], [3.1, 4.45, 0.04, 0.04]]);
geo.cowEat = loft([...trunk, [2.1, 3.25, 0.72, 0.38], [2.55, 2.85, 0.54, 0.3], [2.95, 2.5, 0.36, 0.24], [3.05, 2.4, 0.04, 0.04]]);
geo.head = loft(
  [
    [-0.42, 0, 0.03, 0.03],
    [-0.36, 0, 0.26, 0.22],
    [-0.1, 0, 0.39, 0.31],
    [0.2, -0.03, 0.36, 0.28],
    [0.6, -0.06, 0.25, 0.2],
    [0.95, -0.07, 0.24, 0.22],
    [1.1, -0.07, 0.13, 0.14],
    [1.13, -0.07, 0.02, 0.02],
  ],
  18,
  18,
);
function cow(x, y, ry, coat, eat, B0, g0) {
  const B = B0 || new T.Matrix4().compose(P(x, y, 0.15), new T.Quaternion().setFromAxisAngle(UP, ry), V(1, 1, 1)),
    g = g0 || cows,
    face = coat == 'hf' ? 'black' : coat;
  const b = (m, X, Y, Z, a, c, d, rz = 0, Q = B) => part(g, 'ball', m, X, Y, Z, a, c, d, 0, 0, rz, Q);
  part(g, eat ? 'cowEat' : 'cowUp', coat, 0, 0, 0, 1, 1, 1, 0, 0, 0, B);
  const H = B.clone().multiply(
    new T.Matrix4().compose(
      eat ? V(2.95, 2.45, 0) : V(2.95, 4.4, 0),
      new T.Quaternion().setFromAxisAngle(V(0, 0, 1), eat ? -1.15 : -0.62),
      V(1, 1, 1),
    ),
  );
  part(g, 'head', face, 0, 0, 0, 1, 1, 1, 0, 0, 0, H);
  b('pink', 0.98, -0.06, 0, 0.17, 0.2, 0.21, 0, H);
  if (coat == 'hf') b('white', 0.3, 0.24, 0, 0.34, 0.1, 0.1, -0.2, H);
  rod(g, 'cloth', V(0.42, 0.24, 0.0), V(0.42, -0.32, 0), 0.03, H);
  for (const q of [-1, 1]) {
    b('hoof', 0.12, 0.12, q * 0.29, 0.075, 0.075, 0.05, 0, H);
    b('hoof', 1.08, 0, q * 0.09, 0.05, 0.05, 0.04, 0, H);
    b(face, -0.24, 0.12, q * 0.5, 0.1, 0.17, 0.3, 0.3, H);
    b('shirt', -0.2, 0.05, q * 0.66, 0.02, 0.1, 0.09, 0, H);
    rod(g, 'horn', V(-0.25, 0.28, q * 0.17), V(-0.18, 0.62, q * 0.36), 0.06, H, 'limb');
    rod(g, 'cloth', V(-0.3, 0.0, q * 0.27), V(0.42, -0.02, q * 0.25), 0.03, H);
    for (const X of [-1.5, 1.25]) {
      const back = X < 0,
        l = coat == 'hf' ? 'white' : coat;
      rod(g, back ? coat : coat, V(X + (back ? 0.12 : 0), 1.65, q * 0.47), V(X, 3.3, q * 0.42), back ? 0.42 : 0.32, B, 'limb');
      rod(g, l, V(X - (back ? 0.12 : 0), 0.3, q * 0.5), V(X + (back ? 0.1 : 0), 1.75, q * 0.47), 0.2, B, 'limb');
      b(l, X + (back ? 0.08 : 0), 1.68, q * 0.47, 0.18, 0.2, 0.17);
      rod(g, 'hoof', V(X - 0.06, 0, q * 0.5), V(X - (back ? 0.12 : 0.02), 0.32, q * 0.5), 0.19, B);
    }
    b('pink', -1, 1.92, q * 0.16, 0.07, 0.2, 0.07);
    b('pink', -0.65, 1.95, q * 0.16, 0.07, 0.2, 0.07);
  }
  b('pink', -0.85, 2.25, 0, 0.6, 0.4, 0.44);
  b(coat, -1.95, 4.1, 0, 0.35, 0.16, 0.3);
  rod(g, face, V(-2.2, 4, 0), V(-2.4, 1.9, 0.05), 0.06, B);
  b(coat == 'hf' ? 'white' : 'hoof', -2.4, 1.65, 0.05, 0.1, 0.36, 0.1);
}
const coats = ['hf', 'hf', 'jersey', 'hf', 'black', 'jersey'];
for (let i = 0; i < 15; i++)
  cow(47 + 4 * i, 17.6 + rnd() * 0.25, -Math.PI / 2 + (rnd() - 0.5) * 0.12, coats[(i * 5 + 1) % 6], i % 3 != 1);
for (let i = 0; i < 5; i++) cow(112.65 + rnd() * 0.2, 2.6 + 4 * i, (rnd() - 0.5) * 0.12, coats[(i * 4 + 2) % 6], i % 2 == 0);
for (const X of [88, 90.6]) {
  cow(
    0,
    0,
    0,
    'jersey',
    0,
    new T.Matrix4().compose(P(X, 5, 0.3), new T.Quaternion().setFromAxisAngle(UP, -1.7), V(0.48, 0.52, 0.48)),
  );
}

// ---------- expansion: stage 2 inside the plot, stage 3 on land behind ----------
mt.gh = new T.MeshStandardMaterial({ color: '#2f8fe8', transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.6 });
{
  const st = (g, x, y, up) => {
    for (let i = 0; i < 2; i++) {
      const X = x + i * 4;
      const a = up ? 4.2 : 15.6,
        b = up ? 9.4 : 21;
      for (const h of [1.8, 3.6]) rod(g, 'steel', P(X, a, h), P(X, b, h), 0.08);
      post(g, X, a, 4.2, 0.09);
      post(g, X, b, 3.7, 0.09);
    }
  };
  box(gh2, 'conc', 46, 0.7, 0, 0.7, 9.3, 15);
  box(gh2, 'fStall', 50, 4, -0.02, 28, 6, 0.14, false);
  box(gh2, 'fFeed', 46.7, 0.7, -0.02, 31.3, 3.3, 0.1, false);
  for (let i = 0; i < 7; i++) {
    st(gh2, 50 + 4 * i, 0, 1);
    cow(52 + 4 * i, 7.45, Math.PI / 2, ['jersey', 'hf', 'black'][i % 3], i % 2, 0, gh2);
    box(gh2, 'mat', 50.3 + 4 * i, 4.6, 0.12, 3.4, 5, 0.05, false);
  }
  rod(gh2, 'steel', P(50, 4.2, 4.2), P(77.5, 4.2, 4.2), 0.09);
  box(gh2, 'conc', 50, 3.8, 0, 27.5, 0.25, 1);
  box(gh2, 'conc', 50, 2.4, 0, 27.5, 0.2, 0.9);
  box(gh2, 'straw', 50.1, 2.6, 0.1, 27.3, 1.2, 0.55);
  for (const x of [46.35, 56.6, 66.9, 77.2]) post(gh2, x, 9.65, 17, 0.18);
  box(gh2, 'shirt', 46, 7.3, 10.3, 32, 1.2, 0.07);
  for (let i = 0; i < 4; i++) rod(gh2, 'lMilk', P(50 + i * 7, 7.6, 10.15), P(53.6 + i * 7, 7.6, 10.15), 0.09);
  box(gh3, 'gh', 120, 0, 0, 32, 25, 0.15, false);
  box(gh3, 'gh', 120, 10, 0.16, 32, 5, 0.05, false);
  for (let i = 0; i < 8; i++) {
    cow(122 + 4 * i, 17.6, -Math.PI / 2, 'gh', 1, 0, gh3);
    cow(122 + 4 * i, 7.4, Math.PI / 2, 'gh', 0, 0, gh3);
  }
  for (let i = 0; i <= 4; i++)
    for (const [y, h] of [
      [0.4, 19.3],
      [9.7, 16.9],
      [15.3, 16.7],
      [24.6, 18],
    ])
      rod(gh3, 'gh', P(120 + 8 * i, y, 0), P(120 + 8 * i, y, h), 0.2);
  for (const [y, h] of [
    [0.4, 19.3],
    [12.5, 16.3],
    [24.6, 18],
  ])
    rod(gh3, 'gh', P(120, y, h), P(152, y, h), 0.16);
  for (let i = 0; i <= 4; i++) {
    rod(gh3, 'gh', P(120 + 8 * i, 0.4, 19.3), P(120 + 8 * i, 12.5, 16.3), 0.12);
    rod(gh3, 'gh', P(120 + 8 * i, 12.5, 16.3), P(120 + 8 * i, 24.6, 18), 0.12);
  }
}
gh2.visible = gh3.visible = false;
