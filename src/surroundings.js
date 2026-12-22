// ---------- surroundings ----------
box(env, 'earth', -300, -300, -1.5, 640, 660, 0.9, false);
box(env, 'road', -30, -300, -0.62, 20, 660, 0.3, false);
for (let i = -13; i < 16; i++) box(env, 'wash', -20.2, i * 22, -0.32, 0.5, 9, 0.03, false);
box(main, 'fYard', -13, -1, -0.6, 13, 27, 0.55, false);
const fields = [
  [2, -52, 150, 46],
  [2, 32, 150, 36],
  [2, -142, 150, 54],
  [76, 71, 76, 74],
  [2, 150, 150, 46],
];
for (const [x, y, w, d] of fields) box(env, 'crop', x, y, -0.6, w, d, 0.3, false);
// trees: trunk, branches, then many leaf cards in a rounded crown
function tree(x, y, s) {
  const p = PP(x, y),
    t = 9 * s,
    B = V(p.x, -1, p.z),
    C = V(p.x + (rnd() - 0.5) * s, t, p.z + (rnd() - 0.5) * s);
  rod(env, 'bark', C, B, 0.75 * s, base, 'limb');
  const blobs = [];
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9 + rnd() * 0.5,
      q = k ? 3 + rnd() * 2.4 : 0,
      e = V(C.x + Math.cos(a) * q * s, t + (2.5 + rnd() * 5) * s, C.z + Math.sin(a) * q * s);
    rod(env, 'bark', e, V(C.x, t - 1.5 * s, C.z), 0.24 * s, base, 'limb');
    blobs.push([e, (2.7 + rnd() * 1.5) * s]);
  }
  for (const [e, q] of blobs)
    for (let i = 0; i < 34; i++) {
      const u = rnd() * 2 - 1,
        a = rnd() * 6.28,
        w = Math.sqrt(1 - u * u),
        k = q * (0.55 + rnd() * 0.5);
      part(
        env,
        'leaf',
        u < -0.35 ? 'lf3' : rnd() > 0.4 ? 'lf1' : 'lf2',
        e.x + Math.cos(a) * w * k,
        e.y + u * k * 0.8,
        e.z + Math.sin(a) * w * k,
        2.7 * s,
        2.7 * s,
        1,
        rnd() * 3,
        rnd() * 6,
        rnd() * 3,
      );
    }
}
for (const [x, y, s] of [
  [-42, -30, 1.3],
  [-46, 34, 1.5],
  [-5, -17, 0.9],
  [166, -22, 1.4],
  [168, 44, 1.1],
  [-48, 78, 1.3],
  [175, 74, 1.6],
  [-60, 5, 1.2],
  [165, 8, 1.7],
  [-44, -78, 1.4],
  [-47, 132, 1.2],
  [110, 152, 1.5],
  [34, -96, 1.2],
  [166, -90, 1.5],
  [-62, -130, 1.3],
  [88, 68, 1.1],
  [-6, 158, 1.2],
])
  tree(x, y, s);
sign('120 ft', 60, 29.3, -0.18, 14, 3.6, 0, '', '#ffffff', 1);
sign('25 ft', -5, 12.5, 0.02, 9, 2.6, -Math.PI / 2, '', '#17261c', 1);
