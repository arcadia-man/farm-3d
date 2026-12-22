// ---------- below ground ----------
{
  const gl = new T.MeshStandardMaterial({
    color: '#d9d4c7',
    transparent: true,
    opacity: 0.32,
    side: T.DoubleSide,
    depthWrite: false,
  });
  const t = new T.Mesh(new T.BoxGeometry(9.6, 8, 9.6), gl);
  t.position.copy(P(5, 20, -4.7));
  under.add(t, new T.LineSegments(new T.EdgesGeometry(t.geometry), new T.LineBasicMaterial({ color: '#2b2723' })));
  under.children[1].position.copy(t.position);
  const nk = new T.Mesh(new T.BoxGeometry(2.4, 7.6, 2.8), gl);
  nk.position.copy(P(4.2, 13.7, -4.5));
  const ne = new T.LineSegments(new T.EdgesGeometry(nk.geometry), new T.LineBasicMaterial({ color: '#2b2723' }));
  ne.position.copy(nk.position);
  under.add(nk, ne);
  rod(under, 'muck', P(109.3, 1, -1.6), P(109.3, 14.3, -1.9), 0.4);
  rod(under, 'muck', P(109.3, 14.3, -1.9), P(7, 14.3, -3.2), 0.4);
  rod(under, 'muck', P(7, 14.3, -3.2), P(7, 16.3, -3.4), 0.4);
  box(under, 'blue', 15.8, 4, -2.6, 2, 2, 2.2, false);
  const sp = new T.Mesh(new T.BoxGeometry(7, 4.6, 4.4), gl);
  sp.position.copy(P(5.5, 4.6, -3.8));
  const se = new T.LineSegments(new T.EdgesGeometry(sp.geometry), new T.LineBasicMaterial({ color: '#5b2d7d' }));
  se.position.copy(sp.position);
  under.add(sp, se);
  box(under, 'navy', 2.2, 2.6, -6, 6.6, 4, 3, false);
  box(main, 'steel', 3.6, 3.4, 0.0, 1.6, 1.6, 0.06);
}
{
  const o = new T.Mesh(
      new T.BoxGeometry(90, 3.2, 4.7),
      new T.MeshBasicMaterial({ color: '#ffb52e', transparent: true, opacity: 0.16, depthWrite: false }),
    ),
    e = new T.LineSegments(new T.EdgesGeometry(o.geometry), new T.LineBasicMaterial({ color: '#d97b00' }));
  o.position.copy(P(60, 12.65, -1.75));
  e.position.copy(o.position);
  under.add(o, e);
} // the one trench
// slurry level, mixer, float gauge. Tank floor at -8.5 ft, full at -0.9 ft
const tank = {
  f: 0.6,
  on: false,
  g: new T.Group(),
  prop: new T.Group(),
  top: new T.Group(),
  crust: new T.Group(),
  swirl: new T.Group(),
};
{
  const mm = new T.MeshStandardMaterial({
      color: '#6b5026',
      roughness: 0.55,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    }),
    k = o => {
      under.add(o);
      return o;
    };
  tank.body = [
    [5, 20, 9, 9],
    [4.2, 13.8, 2.2, 3.4],
  ].map(([x, y, w, d]) => {
    const o = k(new T.Mesh(new T.BoxGeometry(w, 1, d), mm));
    o.position.copy(P(x, y));
    return o;
  });
  k(tank.top);
  tank.top.position.copy(P(5, 20));
  tank.top.add(tank.crust, tank.swirl);
  for (let i = 0; i < 26; i++) {
    const o = new T.Mesh(geo.ball, i % 3 ? mt.muck : mt.straw);
    o.scale.set(0.5 + rnd() * 0.6, 0.1, 0.4 + rnd() * 0.5);
    o.position.set((rnd() - 0.5) * 7.6, 0.03, (rnd() - 0.5) * 7.6);
    tank.crust.add(o);
  }
  for (let i = 0; i < 7; i++) {
    const o = new T.Mesh(new T.TorusGeometry(0.7 + i * 0.52, 0.07, 6, 30, 3.6), i % 2 ? mt.straw : mt.muck);
    o.rotation.x = Math.PI / 2;
    o.rotation.z = i * 1.3;
    o.position.y = 0.05;
    tank.swirl.add(o);
  }
  // mixer on a guide rail under the lid, so it can be lifted out for repair
  for (const x of [3.95, 4.45]) rod(under, 'chrome', P(x, 13.2, -8.4), P(x, 13.2, 0.4), 0.06);
  rod(under, 'shirt', P(4.2, 13.4, -6.9), P(4.2, 15.6, -6.9), 0.42);
  part(under, 'ball', 'cloth', ...P(4.2, 13.4, -6.9).toArray(), 0.46, 0.46, 0.46);
  rod(under, 'dark', P(4.2, 13.3, -6.5), P(3.3, 12.6, 0.3), 0.05);
  k(tank.prop);
  tank.prop.position.copy(P(4.2, 15.9, -6.9));
  for (let i = 0; i < 3; i++) {
    const a = new T.Group(),
      q = new T.Mesh(new T.BoxGeometry(0.42, 1.35, 0.08), mt.shirt);
    q.position.y = 0.7;
    q.rotation.y = 0.6;
    a.rotation.z = i * 2.094;
    a.add(q);
    tank.prop.add(a);
  }
  const ring = new T.Mesh(new T.TorusGeometry(1.5, 0.07, 8, 30), mt.steel);
  tank.prop.add(ring);
  // float on a rod, joined to the wall gauge
  rod(under, 'chrome', P(1.7, 15.8, -8.3), P(1.7, 15.8, 2.4), 0.05);
  tank.fl = k(new T.Mesh(geo.ball, mt.red));
  tank.fl.scale.set(0.45, 0.32, 0.45);
  tank.ptr = new T.Mesh(geo.cone, mt.cloth);
  tank.ptr.scale.set(0.2, 0.45, 0.12);
  tank.ptr.rotation.z = Math.PI / 2;
  main.add(tank.ptr);
}
function level(f) {
  tank.f = f;
  const t = Math.max(0.05, 7.6 * f),
    y = -8.5 + t;
  for (const o of tank.body) {
    o.scale.y = t;
    o.position.y = -8.5 + t / 2;
  }
  tank.top.position.y = y;
  tank.fl.position.copy(P(1.7, 15.8, y + 0.05));
  tank.ptr.position.copy(P(0.75, 14.7, 2.8 + 4.5 * f));
  const v = 20 * f,
    d = Math.max(0, Math.floor((18 - v) / 1.2));
  $('tl').value = Math.round(f * 100);
  $('tv').textContent = Math.round(f * 100) + '% full, ' + v.toFixed(0) + ' m³';
  $('td').textContent =
    f >= 0.9
      ? 'Too full. The alarm sounds. Empty it now.'
      : f >= 0.8
        ? 'Red zone: empty it today or tomorrow.'
        : f >= 0.64
          ? 'Yellow zone: book the tanker, about ' + d + (d == 1 ? ' day' : ' days') + ' left.'
          : 'About ' + d + ' days until it must be emptied.';
  dirty = 2;
}
function mixer(on) {
  tank.on = on;
  tank.crust.visible = !on;
  tank.swirl.visible = on;
  $('tm').setAttribute('aria-pressed', on);
  $('tm').textContent = on ? 'Stop mixer' : 'Start mixer';
  if (front) crew();
  dirty = 2;
}
// routes with moving markers
const runners = [];
function route(g, pts, col, r, n, ge = 'ball') {
  const m = new T.MeshBasicMaterial({ color: col, depthTest: false, transparent: true, opacity: 0.9 }),
    v = pts.map(p => PP(p[0], p[1], p[2]));
  let L = 0;
  const seg = [];
  for (let i = 1; i < v.length; i++) {
    const d = v[i].distanceTo(v[i - 1]),
      o = new T.Mesh(geo.cyl, m);
    o.position
      .copy(v[i])
      .add(v[i - 1])
      .multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(
      UP,
      v[i]
        .clone()
        .sub(v[i - 1])
        .normalize(),
    );
    o.scale.set(r, d, r);
    g.add(o);
    seg.push([L, d, v[i - 1], v[i]]);
    L += d;
  }
  for (let i = 0; i < n; i++) {
    const o = new T.Mesh(geo.cone, m);
    o.scale.setScalar(r * 3.4);
    o.scale.y = r * 7;
    g.add(o);
    runners.push({ o, seg, L, f: i / n, g, s: BID });
  }
}
const DU = '#8a4b12',
  WA = '#1d8fe0';
route(
  drain,
  [
    [109.3, 1, -1],
    [109.3, 14.3, -1.4],
    [7, 14.3, -2.6],
    [7, 16.5, -3],
  ],
  DU,
  0.16,
  9,
);
route(
  drain,
  [
    [94.5, 1.8, 0.2],
    [94.5, 1.8, -1.2],
    [94.5, 12.6, -1.3],
    [12, 12.6, -2.6],
    [8, 6, -2.8],
  ],
  '#7b3fa3',
  0.14,
  9,
);
route(
  rain,
  [
    [104, 11, -1],
    [-9.8, 11, -1.6],
  ],
  WA,
  0.17,
  10,
);
for (const [x, y, h] of RP)
  route(
    rain,
    [
      [x, y, h],
      [x, y, -1],
      [x, 11, -1],
    ],
    WA,
    0.11,
    3,
  );
for (let x = 20; x < 119; x += 8)
  route(
    rainTop,
    [
      [x, 0.8, 19.6],
      [x, 11.8, 16.8],
    ],
    '#0a3f9c',
    0.2,
    2,
  );
for (let x = 14; x < 119; x += 8)
  route(
    rainTop,
    [
      [x, 24.5, 18.5],
      [x, 13.2, 16.8],
    ],
    '#0a3f9c',
    0.2,
    2,
  );
route(
  rainTop,
  [
    [119, 12.5, 16.5],
    [20, 12.5, 16.3],
  ],
  WA,
  0.26,
  12,
);
for (const x of [20, 38, 56, 74, 90.6, 104.7])
  route(
    rain,
    [
      [x, 12.4, 15.5],
      [x, 10.25, 14.9],
    ],
    WA,
    0.14,
    1,
  );
route(
  rainTop,
  [
    [4, 24, 11.2],
    [4, 15, 11],
  ],
  '#0a3f9c',
  0.2,
  2,
);
route(
  move,
  [
    [-9, 7, 0.5],
    [23, 7, 0.5],
  ],
  '#e2570b',
  0.24,
  3,
);
route(
  move,
  [
    [-9, 11, 0.5],
    [14.5, 11, 0.5],
    [14.5, 19, 0.5],
  ],
  '#f2a900',
  0.24,
  4,
);
route(
  move,
  [
    [21, 6, 0.5],
    [14.4, 10, 0.5],
    [14.4, 19, 0.5],
    [19, 23.3, 0.5],
    [118.6, 23.3, 0.5],
    [118.6, 1.5, 0.5],
  ],
  '#2e8b3d',
  0.2,
  12,
);
route(
  move,
  [
    [107.5, 3, 0.7],
    [107.5, 13.2, 0.7],
    [12, 13.2, 0.7],
    [7, 13.2, 0.7],
    [7, 17.5, 0.7],
  ],
  '#ffffff',
  0.17,
  9,
);
