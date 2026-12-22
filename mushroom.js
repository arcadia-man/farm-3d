// Mushroom farm, 120 x 25 ft. Six insulated growing rooms on one clean side passage.
// Plan feet: x runs east from the road, y runs south from the north edge, h is height.
// a small closed delivery vehicle, used by both farms
window.farmTruck = K => {
  const { T, mt, M, G, part } = K,
    truck = G(),
    HP = Math.PI / 2;
  mt.vBody ??= M({ color: '#f4f6f5', roughness: 0.35 });
  mt.vBand ??= M('#2f6f9e');
  {
    const q = (ge, m, x, y, z, a, b, c, rx = 0, ry = 0, rz = 0) => part(truck, ge, m, x, y, z, a, b, c, rx, ry, rz);
    const ex = (pts, d, m, z) => {
      const g = new T.ExtrudeGeometry(new T.Shape(pts.map(p => new T.Vector2(...p))), {
          depth: d,
          bevelEnabled: true,
          bevelSize: 0.07,
          bevelThickness: 0.07,
          bevelSegments: 2,
        }),
        o = new T.Mesh(g, mt[m]);
      o.position.z = z;
      o.castShadow = o.receiveShadow = true;
      truck.add(o);
    };
    ex(
      [
        [2.9, 1.3],
        [6.1, 1.3],
        [6.15, 3.3],
        [5.75, 3.75],
        [4.75, 5.95],
        [2.9, 6.05],
      ],
      4.5,
      'vBody',
      -2.25,
    );
    ex(
      [
        [4.95, 3.95],
        [5.62, 3.95],
        [4.72, 5.7],
        [4.2, 5.72],
      ],
      4.62,
      'black',
      -2.31,
    );
    ex(
      [
        [3.3, 3.95],
        [4.75, 3.95],
        [4.05, 5.65],
        [3.3, 5.65],
      ],
      4.62,
      'black',
      -2.31,
    );
    {
      const w = new T.Mesh(new T.PlaneGeometry(4.1, 2.15), mt.black);
      w.position.set(5.32, 4.86, 0);
      w.rotation.set(0, HP, 0);
      w.rotateX(-0.44);
      truck.add(w);
    }
    q('cube', 'vBody', -1.75, 4.35, 0, 8.9, 5, 5.1);
    q('cube', 'steel', -1.75, 1.72, 0, 9, 0.24, 4.7);
    for (const z of [-2.57, 2.57]) {
      q('cube', 'vBand', -1.75, 4.6, z, 8.7, 0.5, 0.03);
      q('cube', 'steel', -1.75, 6.8, z, 8.9, 0.1, 0.08);
      q('cube', 'steel', -1.75, 1.95, z, 8.9, 0.1, 0.08);
    }
    q('cube', 'vBody', 1.6, 7.25, 0, 1.6, 0.75, 2.6);
    for (const z of [-1.28, 1.28]) q('cube', 'vBody', -6.24, 4.35, z, 0.1, 4.75, 2.42);
    for (const z of [-0.12, 0.12]) q('cyl', 'steel', -6.34, 4.35, z, 0.05, 4.4, 0.05);
    q('cube', 'dark', 6.2, 1.7, 0, 0.25, 0.65, 4.6);
    q('cube', 'dark', -6.3, 1.6, 0, 0.2, 0.35, 4.6);
    for (const z of [-1.7, 1.7]) {
      q('cube', 'lamp', 6.2, 2.6, z, 0.06, 0.42, 0.7);
      q('cube', 'red', -6.32, 2.15, z * 1.25, 0.05, 0.4, 0.25);
      for (const x of [4.5, -3.6]) {
        q('tyre', 'dark', x, 1.02, z * 1.22, 0.76, 0.76, 0.9);
        q('cyl', 'steel', x, 1.02, z * 1.24, 0.5, 0.4, 0.5, HP);
        q('cyl', 'dark', x, 1.02, z * 1.34, 0.14, 0.35, 0.14, HP);
      }
    }
    q('cube', 'dark', 5.1, 4.3, -2.75, 0.12, 0.75, 0.4);
    q('cube', 'dark', 5.1, 4.3, 2.75, 0.12, 0.75, 0.4);
  }
  return truck;
};
// a label that floats in the scene and can be rewritten, so the numbers sit on the work itself
window.farmTag = (K, parent, w = 9) => {
  const { T } = K,
    c = document.createElement('canvas');
  c.width = 512;
  c.height = 170;
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const o = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true, fog: false, toneMapped: false }));
  o.scale.set(w, (w * 170) / 512, 1);
  o.renderOrder = 9;
  o.visible = false;
  parent.add(o);
  let last = '';
  return {
    o,
    set(a, b, col = '#17261c') {
      const k = a + b + col;
      if (k == last) return;
      last = k;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 512, 170);
      g.fillStyle = col;
      g.beginPath();
      g.roundRect(4, 4, 504, 162, 30);
      g.fill();
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 54px Mukta,system-ui,sans-serif';
      g.fillText(a, 256, 56, 480);
      g.font = '700 58px Mukta,system-ui,sans-serif';
      g.fillStyle = '#ffe08a';
      g.fillText(b, 256, 120, 480);
      t.needsUpdate = true;
    },
  };
};
// the houses that already stand on three sides of the plot
window.farmHouses = (K, list) => {
  const { T, mt, M, G, box, part, rod, P, rnd } = K,
    g = G();
  mt.h1 ??= M('#d9c39a');
  mt.h2 ??= M('#c7d3cf');
  mt.h3 ??= M('#d6b295');
  mt.h4 ??= M('#bcc8d6');
  mt.hw ??= M({ color: '#3c4a52', roughness: 0.2 });
  mt.hd ??= M('#6b4a30');
  for (const [x, y, w, d, h, c] of list) {
    box(g, 'h' + c, x, y, -0.3, w, d, h + 0.3);
    box(g, 'conc', x - 0.12, y - 0.12, h, w + 0.24, d + 0.24, 0.35);
    for (const [a, b, e, f] of [
      [x, y, w, 0.4],
      [x, y + d - 0.4, w, 0.4],
      [x, y, 0.4, d],
      [x + w - 0.4, y, 0.4, d],
    ])
      box(g, 'h' + c, a, b, h + 0.35, e, f, 2.4);
    const k = (ge, m, X, Y, H, a, b, e) => part(g, ge, m, ...P(X, Y, H).toArray(), a, b, e),
      n = Math.max(1, Math.round(w / 9));
    for (let s = 0; s < Math.round(h / 10); s++) {
      for (let i = 0; i < n; i++) {
        const X = x + ((i + 0.5) * w) / n,
          H = 5 + s * 10;
        for (const Y of [y, y + d])
          i == 0 && s == 0 && Y > 12
            ? k('cube', 'hd', X, Y, 3.4, 3, 6.8, 0.12)
            : (k('cube', 'white', X, Y, H, 3.5, 3.9, 0.1), k('cube', 'hw', X, Y, H, 3, 3.4, 0.16));
      }
      k('cube', 'white', x, y + d / 2, 5 + s * 10, 0.1, 3.9, 3.5);
      k('cube', 'hw', x, y + d / 2, 5 + s * 10, 0.16, 3.4, 3);
    }
    k('cyl', 'tank', x + w * 0.72, y + d * 0.45, h + 2.6, 1.7, 3.8, 1.7);
    k('cyl', 'tank', x + w * 0.72, y + d * 0.45, h + 4.6, 0.9, 0.4, 0.9);
  }
  return g;
};
// government pole, wires along the road, and the line that comes to the farm
window.farmPole = (K, g, [x, y], [tx, ty, th], trafo) => {
  const { T, mt, M, part, rod, P, sign, box } = K,
    HP = Math.PI / 2,
    L = (m, a, b, r) => rod(g, m, P(...a), P(...b), r),
    C = (ge, m, X, Y, H, a, b, c, rx = 0, ry = 0, rz = 0) => part(g, ge, m, ...P(X, Y, H).toArray(), a, b, c, rx, ry, rz);
  mt.trafo ??= M({ color: '#7d8b90', roughness: 0.45 });
  mt.insul ??= M({ color: '#7a3b22', roughness: 0.25 });
  const ps = trafo ? [y, y + 7] : [y];
  for (const Y of ps) {
    C('cyl', 'conc', x, Y, 14.5, 0.42, 30, 0.42);
    L('steel', [x - 2.6, Y, 28], [x + 2.6, Y, 28], 0.12);
    for (const X of [-2.4, 0, 2.4]) C('cyl', 'insul', x + X, Y, 28.5, 0.16, 0.8, 0.16);
  }
  for (const X of [-2.4, 0, 2.4])
    for (const [a, b] of [
      [y - 70, y],
      [y, y + 70],
    ]) {
      let p = null;
      for (let i = 0; i <= 8; i++) {
        const k = i / 8,
          q = [x + X, a + (b - a) * k, 28.9 - 4 * 2.6 * k * (1 - k)];
        if (p) L('dark', p, q, 0.035);
        p = q;
      }
    }
  let sx = x,
    sy = y;
  if (trafo) {
    box(g, 'steel', x - 1.5, y - 0.2, 10.4, 3, 7.4, 0.35);
    box(g, 'trafo', x - 1.3, y + 1.6, 10.75, 2.6, 3.8, 4);
    for (let i = 0; i < 9; i++) for (const X of [-1.75, 1.3]) box(g, 'trafo', x + X, y + 1.8 + i * 0.42, 11.2, 0.45, 0.08, 3);
    C('cyl', 'trafo', x, y + 3.5, 15.5, 0.6, 3, 0.6, HP);
    for (const Y of [2.4, 3.5, 4.6]) {
      C('cyl', 'insul', x - 0.5, y + Y, 15.2, 0.14, 1.2, 0.14);
      L('dark', [x - 0.5, y + Y, 15.8], [x - 2.4 + (Y - 2.4) * 2.2, y + Y * 0.2, 28.3], 0.03);
    }
    sign('DANGER 11,000 V', x - 1.75, y + 3.5, 8.6, 4.4, 1, -HP, '#c4161c', '#fff', 0, g);
    sy = y + 3.5;
  }
  let p = null;
  for (let i = 0; i <= 14; i++) {
    const k = i / 14,
      q = [sx + (tx - sx) * k, sy + (ty - sy) * k, (trafo ? 14.4 : 24) + (th - (trafo ? 14.4 : 24)) * k - 4 * 1.1 * k * (1 - k)];
    if (p) L('dark', p, q, 0.07);
    p = q;
  }
  L('steel', [tx, ty, th - 3.4], [tx, ty, th + 0.5], 0.09);
};
window.buildMushroom = K => {
  const {
    T,
    V,
    mt,
    M,
    tex,
    speck,
    blotch,
    rnd,
    geo,
    G,
    P,
    box,
    part,
    rod,
    roof,
    sign,
    route,
    person,
    board,
    hit,
    puffs,
    say,
    calm,
    q: site,
    $,
  } = K;
  const main = G(),
    inner = G(),
    roofs = G(),
    slab = G(),
    southW = G(),
    gal = G(),
    pw = G(),
    dim = G(),
    nearG = G(),
    air = G(),
    flowG = G(),
    rainG = G(),
    gridR = G(),
    genR = G();
  roofs.add(slab);
  const B = (m, x, y, h, w, d, t, g = main, sh = true) => box(g, m, x, y, h, w, d, t, sh),
    C = (ge, m, x, y, h, a, b, c, rx = 0, ry = 0, rz = 0, g = main) =>
      part(g, ge, m, ...P(x, y, h).toArray(), a, b, c, rx, ry, rz),
    CB = (m, x, y, h, w, d, t, g) => part(g, 'cube', m, ...P(x + w / 2, y + d / 2, h + t / 2).toArray(), w, t, d),
    L = (m, a, b, r, g = main) => rod(g, m, P(...a), P(...b), r),
    HP = Math.PI / 2,
    wideB = innerWidth > 700;

  // ---------- surfaces ----------
  const pufT = tex(512, 512, 6.6, (g, w, h) => {
    g.fillStyle = '#edf1ef';
    g.fillRect(0, 0, w, h);
    blotch(g, w, h, 6, ['#dfe6e444'], 60, 120);
    for (const x of [0, 256]) {
      g.fillStyle = '#b9c3c1';
      g.fillRect(x, 0, 4, h);
      g.fillStyle = '#ffffff';
      g.fillRect(x + 4, 0, 3, h);
      for (let i = 1; i < 4; i++) {
        g.fillStyle = '#e3e9e7';
        g.fillRect(x + i * 64, 0, 2, h);
      }
    }
  });
  const epoT = tex(512, 512, 9, (g, w, h) => {
    g.fillStyle = '#93aa9d';
    g.fillRect(0, 0, w, h);
    blotch(g, w, h, 24, ['#a3b8ac55', '#83998c55', '#b6c7bd33'], 30, 90);
    speck(g, w, h, 900, ['#a9bcb1', '#879c90'], 2);
  });
  const whT = tex(64, 64, 2, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, 0);
    ['#b9c4bf', '#f2f6f3', '#dfe7e2', '#a9b5af', '#b9c4bf'].forEach((c, i) => q.addColorStop(i / 4, c));
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
  });
  const straw = (g, w, h, n, cols) => {
    for (let i = 0; i < n; i++) {
      g.strokeStyle = cols[(rnd() * cols.length) | 0];
      g.lineWidth = 0.6 + rnd() * 1.1;
      g.beginPath();
      const x = rnd() * w,
        y = rnd() * h,
        a = rnd() * 6.3,
        l = 3 + rnd() * 11;
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
  };
  const shade = (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, '#00000000');
    q.addColorStop(0.25, '#00000000');
    q.addColorStop(1, '#0000005e');
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff2e';
    for (let i = 0; i < 9; i++) {
      g.lineWidth = 1 + rnd() * 3;
      const x = rnd() * w;
      g.beginPath();
      g.moveTo(x, 0);
      g.quadraticCurveTo(x + rnd() * 30 - 15, h / 2, x + rnd() * 20 - 10, h);
      g.stroke();
    }
  };
  const comp = (w, side) => (g, W, H) => {
    g.fillStyle = '#4a3220';
    g.fillRect(0, 0, W, H);
    straw(g, W, H, 2600, ['#6d4d2e', '#38251a', '#7d5b37', '#2c1d14', '#91704a']);
    if (w) {
      blotch(g, W, H, (w * 130) | 0, ['#efe9dc99', '#e6ddcb77', '#f7f3ea88'], 6, 26);
      straw(g, W, H, (w * 1500) | 0, ['#f6f1e688', '#e9e1d088', '#fffdf866']);
    }
    if (side) shade(g, W, H);
    else {
      const q = g.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, W * 0.52);
      q.addColorStop(0, '#0000');
      q.addColorStop(1, '#00000066');
      g.fillStyle = q;
      g.fillRect(0, 0, W, H);
    }
  };
  const cas = w => (g, W, H) => {
    g.fillStyle = '#33251c';
    g.fillRect(0, 0, W, H);
    speck(g, W, H, 5200, ['#46342a', '#271b14', '#584338', '#1d140f', '#6a5346'], 5);
    if (w) {
      blotch(g, W, H, 26, ['#f1ece266'], 10, 30);
      straw(g, W, H, 260, ['#efe9dd', '#d8cfbf']);
    }
    const q = g.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, W * 0.52);
    q.addColorStop(0, '#0000');
    q.addColorStop(1, '#00000070');
    g.fillStyle = q;
    g.fillRect(0, 0, W, H);
  };
  const TS = [0, 0.35, 1].map(w => tex(512, 256, 1, comp(w, 1))),
    TT = [0, 0.35, 1].map(w => tex(256, 256, 1, comp(w, 0))),
    CT = [tex(256, 256, 1, cas(0)), tex(256, 256, 1, cas(1))];
  Object.assign(mt, {
    puf: M({ map: pufT, roughness: 0.42 }),
    epoxy: M({ map: epoT, roughness: 0.28 }),
    shW: M({ map: whT, roughness: 0.45, side: T.DoubleSide }),
    ss: M({ color: '#d6dcde', roughness: 0.24, metalness: 0.75 }),
    galv: M({ color: '#aeb8ba', roughness: 0.5, metalness: 0.12 }),
    crate: M({ color: '#2466a8', roughness: 0.5 }),
    punnet: M({ color: '#e8f0f3', roughness: 0.2, transparent: true, opacity: 0.75 }),
    mush: M({ color: '#eae0cd', roughness: 0.6 }),
    duct: new T.MeshStandardMaterial({ color: '#f4f7f6', roughness: 0.5, transparent: true, opacity: 0.82, side: T.DoubleSide }),
    strip: new T.MeshStandardMaterial({
      color: '#e6eecb',
      transparent: true,
      opacity: 0.36,
      roughness: 0.1,
      side: T.DoubleSide,
      depthWrite: false,
    }),
    genY: M({ color: '#d9a520', roughness: 0.5 }),
    foil: M({ color: '#1c2022', roughness: 0.7 }),
    foam: M('#2f6f9e'),
    rail: M({ color: '#e0b32c', roughness: 0.5 }),
    mRoom: new T.MeshBasicMaterial({ color: '#fff' }),
    mCor: new T.MeshBasicMaterial({ color: '#fff' }),
    mUV: new T.MeshBasicMaterial({ color: '#7a6cff' }),
    mYard: new T.MeshBasicMaterial({ color: '#fff' }),
    gRed: new T.MeshBasicMaterial({ color: '#fff' }),
    gGrn: new T.MeshBasicMaterial({ color: '#fff' }),
    bagM: M({ map: TS[0], roughness: 0.45 }),
  });
  geo.bag = new T.CylinderGeometry(0.48, 0.45, 1.3, 14, 1, true);
  geo.rim = new T.CylinderGeometry(0.497, 0.487, 0.12, 14, 1, true);
  geo.bagF = new T.CylinderGeometry(0.48, 0.45, 1.3, 8, 1, true);
  const flat = new T.CircleGeometry(0.475, 14);
  flat.rotateX(-HP);
  const flatF = new T.CircleGeometry(0.475, 8);
  flatF.rotateX(-HP);
  const capG = new T.LatheGeometry(
    [
      [0.36, 0.55],
      [0.9, 0.72],
      [1.03, 1],
      [0.78, 1.42],
      [0, 1.66],
    ].map(p => new T.Vector2(...p)),
    wideB ? 9 : 8,
  );

  // ---------- sizes that everything else follows ----------
  const H = 21,
    LOW = 12.5,
    PY = 20.17,
    RW = 15.39,
    X0 = i => 25.66 + i * (RW + 0.33); // room height, front block height, passage wall, room width
  const TN = 8,
    TIER = Array.from({ length: TN }, (_, k) => 0.45 + k * 2.3),
    RK = [2.1, 9.3],
    RY = 2,
    RLN = 16,
    BAGS = 2 * 4 * RLN * TN,
    KG = 12,
    CROP = Math.round((BAGS * KG * 0.18) / 10) * 10;
  const R = Array.from({ length: 6 }, (_, i) => ({ n: i + 1, i, x: X0(i), c: X0(i) + 7.7 }));

  // ---------- floor and walls with real door openings ----------
  B('fYard', -13, -1, -0.6, 13, 27, 0.55, main, false);
  B('fYard', 0, 0, -0.6, 13.33, 25, 0.6, main, false);
  B('epoxy', 13.33, 0, -0.6, 106.67, 25, 0.6, main, false);
  B('galv', 22, 24.3, -0.02, 97, 0.22, 0.04, main, false);
  const wallX = (m, y, x0, x1, gaps = [], h = LOW, g = main) => {
    let x = x0;
    for (const [a, w, lo = 0, hi = 7.1] of gaps) {
      if (a > x) B(m, x, y, 0, a - x, 0.33, h, g);
      B(m, a, y, hi, w, 0.33, h - hi, g);
      if (lo) B(m, a, y, 0, w, 0.33, lo, g);
      x = a + w;
    }
    if (x1 > x) B(m, x, y, 0, x1 - x, 0.33, h, g);
  };
  const wallY = (m, x, y0, y1, gaps = [], h = LOW, g = main) => {
    let y = y0;
    for (const [a, w, lo = 0, hi = 7.1] of gaps) {
      if (a > y) B(m, x, y, 0, 0.33, a - y, h, g);
      B(m, x, a, hi, 0.33, w, h - hi, g);
      if (lo) B(m, x, a, 0, 0.33, w, lo, g);
      y = a + w;
    }
    if (y1 > y) B(m, x, y, 0, 0.33, y1 - y, h, g);
  };
  wallX('wash', 0, 0, 13.33);
  wallX('wash', 24.67, 0, 13.33);
  wallX('puf', 0, 13.33, 25.33);
  wallX('puf', 24.67, 13.33, 25.33);
  wallX('puf', 0, 25.33, 120, [], H);
  wallX('puf', 24.67, 25.33, 120, [], H, southW);
  wallY('puf', 13, 0.33, 24.67, [
    [3, 3.4, 3.2, 6],
    [12, 2.8],
    [21, 3.2],
  ]);
  wallX('puf', 10.97, 13.33, 21.93);
  wallY('puf', 21.6, 11.3, 24.67, [[21, 3.2]]);
  wallX('puf', 15.7, 13.33, 21.6);
  wallX('puf', PY, 13.33, 21.6, [[18, 2.6]]);
  wallY('puf', 25.33, 0.33, 24.67, [[20.5, 4.17, 0, 8.3]], H);
  for (const r of R) wallY('puf', r.x + RW, 0.33, PY, [], H);
  wallY('puf', 119.67, 0.33, 24.67, [], H);
  wallX(
    'puf',
    PY,
    25.66,
    119.67,
    R.map(r => [r.x + 6, 3.4]),
    H,
    pw,
  );
  B('ss', 25.66, PY + 0.33, 0, 94, 0.12, 0.32, pw, false);
  B('ss', 25.66, 24.55, 0, 94, 0.12, 0.32, southW, false);
  B('conc', 25.33, 24.97, -0.1, 94.67, 0.06, 1.1, southW);
  B('foam', 25.33, 24.98, 20.2, 94.67, 0.06, 0.6, southW);

  // ---------- loading bay at the road end ----------
  B('wash', 0, 0, 10.6, 0.45, 25, 1.9);
  for (const y of [0, 8.6, 15.6, 24.1]) B('wash', 0, y, 0, 0.6, 0.9, 10.7);
  for (const [a, b] of [
    [0.9, 8.6],
    [9.5, 15.6],
    [16.5, 24.1],
  ]) {
    L('galv', [0.75, a + 0.1, 10.2], [0.75, b - 0.1, 10.2], 0.42);
    for (const y of [a + 0.05, b - 0.12]) B('galv', 0.45, y, 0, 0.18, 0.1, 10);
  }
  const truck = farmTruck(K);
  truck.position.copy(P(3.6, 4.75, 0));
  truck.rotation.y = Math.PI;
  const pallet = (x, y, n) => {
    B('wood', x, y, 0.12, 4, 3.6, 0.12);
    for (let i = 0; i < 3; i++) B('wood', x + i * 1.8, y, 0, 0.35, 3.6, 0.12);
    for (let h = 0; h < n; h++)
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          C('bag', 'bagM', x + 0.5 + i, y + 0.45 + j * 0.92, 0.9 + h * 1.4, 1, 1, 0.95, 0, 0);
          C('disc', 'bagM', x + 0.5 + i, y + 0.45 + j * 0.92, 1.5 + h * 1.4, 0.46, 0.44, 1, -HP);
          C('rim', 'white', x + 0.5 + i, y + 0.45 + j * 0.92, 1.53 + h * 1.4, 0.96, 1, 0.92);
        }
  };
  pallet(2, 15.3, 2);
  pallet(6.6, 15.3, 2);
  // diesel generator in a silent cover, with its own fuel tank and automatic changeover
  B('conc', 0.9, 9.75, 0, 9.4, 4.4, 0.35);
  B('genY', 1.2, 10.2, 0.35, 8.8, 3.5, 5);
  B('dark', 1.2, 10.16, 0.35, 8.8, 0.05, 0.45);
  B('dark', 1.2, 13.69, 0.35, 8.8, 0.05, 0.45);
  B('conc', 1.15, 10.15, 5.35, 8.9, 3.6, 0.12);
  for (const y of [10.17, 13.7]) {
    for (let i = 0; i < 8; i++) B('dark', 1.6 + i * 0.32, y, 1.4, 0.17, 0.04, 3);
    for (const x of [4.6, 6.6]) B('steel', x, y, 1.1, 1.8, 0.05, 3.8);
    for (const x of [6.2, 8.2]) B('black', x, y - 0.03, 2.8, 0.1, 0.12, 0.5);
  }
  for (let i = 0; i < 9; i++) B('dark', 1.16, 10.5 + i * 0.34, 1.4, 0.05, 0.2, 3.2);
  B('black', 10.0, 11, 2.6, 0.06, 1.7, 1.5);
  B('gGrn', 10.06, 11.3, 3.6, 0.03, 0.22, 0.22);
  B('gRed', 10.06, 11.8, 3.6, 0.03, 0.22, 0.22);
  C('cyl', 'red', 10.08, 12.35, 3.2, 0.17, 0.08, 0.17, 0, 0, HP);
  sign('GENERATOR 62.5 kVA', 5.6, 10.12, 4.95, 4.6, 0.62, Math.PI, '#24201f', '#ffd34d', 0, main);
  sign('GENERATOR 62.5 kVA', 1.12, 11.95, 4.95, 3.1, 0.5, -HP, '#24201f', '#ffd34d', 0, main);
  C('cyl', 'red', 11.4, 10.4, 1.45, 0.75, 2.3, 0.75);
  C('cyl', 'steel', 11.4, 10.4, 2.7, 0.2, 0.25, 0.2);
  L('dark', [10.6, 10.4, 0.8], [10, 10.6, 0.8], 0.06);
  sign('DIESEL', 11.4, 11.16, 1.6, 1, 0.4, 0, '#fff', '#b8321f', 0, main);
  L('steel', [8.6, 12, 5.3], [8.6, 12, 12.5], 0.2);
  L('steel', [8.6, 12, 13], [8.6, 12, 24], 0.2, slab);
  C('cone', 'steel', 8.6, 12, 24.3, 0.45, 0.5, 0.45, 0, 0, 0, slab);
  B('steel', 12.42, 15.6, 2.4, 0.55, 2.6, 4);
  B('gGrn', 12.38, 16.1, 5.5, 0.05, 0.25, 0.25);
  B('gRed', 12.38, 16.8, 5.5, 0.05, 0.25, 0.25);
  sign('AUTO CHANGEOVER', 12.38, 16.9, 6.05, 2.4, 0.36, -HP, '#22628c', '#fff', 0, main);
  L('dark', [10, 13, 0.25], [12.7, 15.8, 0.25], 0.12);
  L('dark', [12.7, 15.8, 0.2], [12.7, 15.8, 2.4], 0.12);
  B('galv', -0.3, 8.72, 4.1, 0.3, 0.78, 1.5);
  B('mirror', -0.33, 8.86, 4.7, 0.04, 0.5, 0.5);
  sign('METER', -0.34, 9.11, 4.35, 0.6, 0.22, -HP, '#22628c', '#fff', 0, main);
  L('dark', [-0.12, 9.05, 5.6], [-0.12, 9.05, 12], 0.07);
  L('dark', [0.3, 9.05, 10.4], [12.7, 9.05, 10.4], 0.08);
  L('dark', [12.7, 9.05, 10.4], [12.7, 16.4, 10.4], 0.08);
  L('dark', [12.7, 16.4, 10.4], [12.7, 16.4, 6.4], 0.08);
  farmPole(K, main, [-13.4, 27.5], [-0.12, 9.05, 11.9], true);
  C('cyl', 'ss', 11.3, 18.9, 2.7, 0.95, 4.4, 0.95);
  C('ball', 'ss', 11.3, 18.9, 4.9, 0.95, 0.35, 0.95);
  C('cyl', 'cloth', 11.3, 18.9, 0.45, 0.98, 0.2, 0.98);
  L('steel', [11.3, 18.9, 5.2], [11.3, 18.9, 12.5], 0.2);
  L('steel', [11.3, 18.9, 13], [11.3, 18.9, 17.6], 0.2, slab);
  C('cyl', 'white', 10.32, 18.9, 3.4, 0.2, 0.05, 0.2, 0, 0, HP);
  L('cloth', [12.4, 18.9, 5], [12.4, 18.9, 11.6], 0.09);
  L('cloth', [12.4, 18.9, 11.6], [12.4, 24.2, 11.6], 0.09);
  L('cloth', [12.4, 24.2, 11.6], [25.6, 24.2, 11.6], 0.09);
  L('cloth', [25.6, 24.2, 11.6], [118, 24.2, 11.6], 0.09, gal);
  L('mYard', [0.2, 12, 11.6], [0.2, 13, 11.6], 0.16);
  sign('Staff and compost in', 12.96, 22.6, 7.7, 4, 0.6, -HP, '#1d5f3a', '#fff', 0, main);
  sign('Switch room', 12.96, 13.4, 7.6, 2.6, 0.5, -HP, '#22628c', '#fff', 0, main);

  // ---------- packing room and walk-in cooler ----------
  const crate = (x, y, h, full = 1, g = main) => {
    const a = 1.35,
      b = 0.95,
      c = 0.55;
    for (const [X, Y, w, d] of [
      [0, 0, a, 0.05],
      [0, b - 0.05, a, 0.05],
      [0, 0, 0.05, b],
      [a - 0.05, 0, 0.05, b],
    ])
      part(g, 'cube', 'crate', ...P(x + X + w / 2, y + Y + d / 2, h + c / 2).toArray(), w, c, d);
    part(g, 'cube', 'crate', ...P(x + a / 2, y + b / 2, h + 0.03).toArray(), a, 0.05, b);
    if (full)
      for (let i = 0; i < 14; i++)
        part(
          g,
          'ball',
          'mush',
          ...P(
            x + 0.16 + (i % 5) * 0.26 + rnd() * 0.05,
            y + 0.18 + ((i / 5) | 0) * 0.3 + rnd() * 0.06,
            h + 0.47 + rnd() * 0.06,
          ).toArray(),
          0.13,
          0.11,
          0.13,
        );
  };
  const table = (x, y, w, d, h = 2.9) => {
    B('ss', x, y, h, w, d, 0.1);
    B('ss', x + 0.1, y + 0.1, 0.8, w - 0.2, d - 0.2, 0.05);
    for (const a of [0.08, w - 0.16]) for (const b of [0.08, d - 0.16]) B('ss', x + a, y + b, 0, 0.09, 0.09, h);
  };
  table(13.5, 0.9, 2.6, 8);
  for (const [y, f] of [
    [1.2, 1],
    [2.3, 1],
    [5.6, 1],
  ])
    crate(13.7, y, 3, f);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++) {
      C('cube', 'punnet', 15.2 + (j % 2) * 0.55, 3.6 + i * 0.36, 3.12 + (j > 1 ? 0.2 : 0), 0.48, 0.22, 0.32);
      for (let k = 0; k < 4; k++)
        C(
          'ball',
          'mush',
          15.05 + (j % 2) * 0.55 + (k % 2) * 0.2,
          3.52 + i * 0.36 + (k >> 1) * 0.15,
          3.19 + (j > 1 ? 0.2 : 0),
          0.09,
          0.07,
          0.09,
        );
    }
  B('ss', 14.1, 6.9, 3, 1.1, 1.1, 0.28);
  B('dark', 14.05, 7.9, 3, 0.9, 0.08, 0.55);
  sign('0.200 kg', 14.5, 7.89, 3.33, 0.66, 0.26, Math.PI, '#0d2015', '#5dff8b', 0, main);
  B('ss', 16.4, 0.4, 2.7, 3.4, 1.3, 0.3);
  C('cyl', 'water', 17.4, 1.05, 2.99, 0.42, 0.02, 0.42);
  L('chrome', [17.4, 0.5, 3], [17.4, 0.5, 3.9], 0.05);
  L('chrome', [17.4, 0.5, 3.9], [17.4, 1, 3.8], 0.05);
  for (const h of [5.2, 6.5]) {
    B('ss', 16.4, 0.4, h, 3.4, 1, 0.06);
    for (let i = 0; i < 6; i++) C('cube', 'punnet', 16.7 + i * 0.52, 0.9, h + 0.35, 0.46, 0.6, 0.7);
  }
  // cooler, 7 x 5 ft and 7.5 ft high so that a person can walk in
  const cx = 20.2,
    cy = 0.45;
  B('puf', cx, cy, 0.02, 5, 7, 0.2);
  B('puf', cx + 4.75, cy, 0.2, 0.25, 7, 7.5);
  B('puf', cx, cy, 0.2, 5, 0.25, 7.5);
  B('puf', cx, cy + 6.75, 0.2, 5, 0.25, 7.5);
  B('puf', cx, cy, 0.2, 0.25, 2.4, 7.5);
  B('puf', cx, cy + 5.3, 0.2, 0.25, 1.7, 7.5);
  B('puf', cx, cy + 2.4, 6.8, 0.25, 2.9, 0.9);
  B('puf', cx, cy, 7.7, 5, 7, 0.25);
  for (const h of [0.9, 2.6, 4.3])
    for (const y of [0.35, 5.4]) {
      B('ss', cx + 0.5, cy + y, h, 4, 1.25, 0.06);
      for (let i = 0; i < 2; i++) crate(cx + 0.8 + i * 1.7, cy + y + 0.15, h + 0.08);
    }
  for (const h of [0.9, 2.6, 4.3]) {
    B('ss', cx + 3.3, cy + 1.9, h, 1.3, 3.2, 0.06);
    for (let i = 0; i < 3; i++) crate(cx + 3.25, cy + 1.95 + i * 1.05, h + 0.08);
  }
  B('ss', cx + 1.4, cy + 0.4, 6.4, 2.6, 1.1, 1);
  L('mCor', [cx + 2, cy + 3.6, 7.55], [cx + 3.4, cy + 3.6, 7.55], 0.07);
  const hinge = (g, at, by, extra = {}) => {
    const h = { g, at, by, k: 0, goal: 0, ...extra };
    site.hinges.push(h);
    return h;
  };
  {
    const g = new T.Group();
    g.position.copy(P(cx - 0.1, cy + 2.4, 0.2));
    main.add(g);
    const add = (m, x, y, z, a, b, c) => {
      const o = new T.Mesh(geo.cube, mt[m]);
      o.position.set(x, y, z);
      o.scale.set(a, b, c);
      o.castShadow = o.receiveShadow = true;
      g.add(o);
    };
    add('puf', 0, 3.35, 1.45, 0.26, 6.6, 2.9);
    add('ss', -0.18, 3.4, 2.55, 0.12, 0.9, 0.14);
    add('ss', -0.14, 1, 0.2, 0.08, 0.3, 0.5);
    add('ss', -0.14, 5.6, 0.2, 0.08, 0.3, 0.5);
    const h = hinge(g, 0, -1.75);
    site.coolDoor = h;
    hit(
      main,
      cx - 0.2,
      cy + 2.4,
      0.2,
      0.8,
      2.9,
      6.6,
      () => {
        h.goal = h.goal ? 0 : 1;
        say(h.goal ? 'Cooler open: about 3 °C inside. Shut it again quickly.' : 'Cooler shut.');
      },
      40,
    );
  }
  sign('COOLER 3 °C', cx - 0.03, cy + 3.8, 7.15, 2.3, 0.42, -HP, '#0d2015', '#7fe3ff', 0, main);

  // strip doors
  const strips = (x, y0, n) => {
    for (let i = 0; i < n; i++) B('strip', x + (i % 2) * 0.05, y0 + 0.02 + i * 0.4, 0.08, 0.03, 0.44, 6.95, main, false);
  };
  strips(13.16, 21, 8);
  strips(21.72, 21, 8);
  for (let i = 0; i < 8; i++) B('strip', 22 + i * 0.41, 11.1 + (i % 2) * 0.05, 0.08, 0.45, 0.03, 8, main, false);
  B('puf', 21.93, 10.97, 8.1, 3.4, 0.33, 4.4);
  // ---------- hygiene entry: footbath, hand wash, clean coats, fly trap ----------
  B('ss', 13.5, 20.7, 0, 2.4, 3.8, 0.16);
  B('foam', 13.6, 20.8, 0.12, 2.2, 3.6, 0.1);
  B('ceram', 16.6, 23.95, 2.5, 1, 0.7, 0.35);
  L('chrome', [17.1, 24.55, 2.85], [17.1, 24.55, 3.5], 0.04);
  L('chrome', [17.1, 24.55, 3.5], [17.1, 24.25, 3.45], 0.04);
  B('mirror', 16.6, 24.6, 4, 1, 0.03, 1.4);
  for (let i = 0; i < 3; i++) {
    B('chrome', 18.6 + i * 0.95, 24.45, 5.6, 0.08, 0.14, 0.1);
    if (i != 1) B('white', 18.3 + i * 0.95, 24.3, 2.7, 0.7, 0.3, 2.9);
  }
  B('ss', 13.35, 21, 7.25, 0.75, 3.2, 0.65);
  B('ss', 20.6, 24.3, 6.8, 0.9, 0.3, 1.1);
  L('mUV', [20.7, 24.25, 7.1], [21.4, 24.25, 7.1], 0.05);
  L('mUV', [20.7, 24.25, 7.5], [21.4, 24.25, 7.5], 0.05);
  sign('CLEAN AREA', 21.56, 22.6, 7.7, 3, 0.55, -HP, '#1d5f3a', '#fff', 0, main);
  // ---------- change room with toilet ----------
  for (let i = 0; i < 4; i++) {
    B('foam', 17.3 + i * 1.05, 16.05, 0.3, 1, 1.2, 5.6);
    B('chrome', 18.1 + i * 1.05, 17.26, 3, 0.08, 0.03, 0.4);
  }
  B('wood', 19.2, 18.6, 1.4, 2.2, 0.9, 0.12);
  B('puf', 16.8, 16.03, 0, 0.2, 1, 8);
  B('puf', 16.8, 19.2, 0, 0.2, 0.97, 8);
  B('door', 16.85, 17.03, 0, 0.08, 2.17, 6.6);
  B('tile', 13.4, 16.05, 0.02, 3.35, 4.1, 0.04, main, false);
  B('ceram', 13.45, 17.4, 1.3, 0.45, 1.1, 1.2);
  B('ceram', 13.9, 17.55, 0.1, 0.8, 0.8, 1.2);
  C('ball', 'ceram', 14.75, 17.95, 1.35, 0.6, 0.26, 0.8);
  B('ceram', 14.6, 19.6, 2.5, 1.1, 0.5, 0.3);

  // ---------- growing rooms: two stands, four bags wide, eight floors ----------
  site.roofMs = [];
  const sideM = [],
    topM = [],
    ductM = [],
    screens = [],
    fans = [];
  for (const r of R) {
    const x = r.x;
    for (const o of RK) {
      const a = x + o;
      for (const t of TIER) {
        CB('galv', a, RY, t - 0.08, 4, RLN, 0.06, inner);
        for (const e of [0, 3.92]) CB('galv', a + e, RY, t - 0.16, 0.08, RLN, 0.24, inner);
      }
      for (let i = 0; i <= 4; i++)
        for (const e of [-0.07, 3.95]) CB('steel', a + e, RY + (i * (RLN - 0.12)) / 4, 0, 0.12, 0.12, 18.9, inner);
      for (const y of [RY, RY + RLN])
        for (let k = 0; k < 4; k++)
          L('steel', [a + (k % 2 ? 0 : 4), y, 0.5 + k * 4.6], [a + (k % 2 ? 4 : 0), y, 5.1 + k * 4.6], 0.03, inner);
    }
    // far view of the bags: light to draw, one set per room because each room is at its own day
    const sm = new T.MeshStandardMaterial({ map: TS[0], roughness: 0.4 }),
      tm = new T.MeshStandardMaterial({ map: TT[0], roughness: 0.95 });
    sm.envMapIntensity = tm.envMapIntensity = 0.5;
    sideM.push(sm);
    topM.push(tm);
    const a = new T.InstancedMesh(geo.bagF, sm, BAGS),
      b = new T.InstancedMesh(flatF, tm, BAGS),
      MF = wideB ? 5 : 3,
      mu = new T.InstancedMesh(capG, mt.mush, 2 * 4 * RLN * MF),
      m = new T.Matrix4(),
      D = { x: [], y: [], z: [], s: [], k: [], d: [] };
    let j = 0;
    for (const o of RK)
      for (let ti = 0; ti < TN; ti++)
        for (let c = 0; c < 4; c++)
          for (let i = 0; i < RLN; i++) {
            const p = P(x + o + 0.5 + c, RY + 0.5 + i, TIER[ti] + 0.65);
            m.makeRotationY((i * 7 + c * 3 + ti) % 6);
            m.setPosition(p);
            a.setMatrixAt(j, m);
            m.setPosition(p.x, p.y + 0.5, p.z);
            b.setMatrixAt(j++, m);
            if (ti == TN - 1)
              for (let k = 0; k < MF; k++) {
                const w = k * 2.4 + rnd(),
                  z = 0.3 * Math.sqrt((k + 0.3) / MF);
                D.x.push(p.x + Math.cos(w) * z);
                D.y.push(p.y + 0.48);
                D.z.push(p.z + Math.sin(w) * z);
                D.s.push(0.11 + rnd() * 0.05);
                D.k.push((i + rnd()) / RLN);
                D.d.push(rnd());
              }
          }
    for (const q of [a, b, mu]) {
      q.frustumCulled = false;
      q.receiveShadow = q !== mu;
      inner.add(q);
    }
    r.far = [a, b];
    r.fmu = mu;
    r.D = D;
    // cold air: unit in the gallery above the passage, white air tube along the middle of the room
    B('ss', r.c - 2.6, 21.1, 15.4, 5.2, 2.7, 3.2, gal);
    B('dark', r.c - 2.2, 23.8, 15.7, 1.9, 0.05, 2.6, gal);
    for (let i = 0; i < 8; i++) B('galv', r.c - 2.2, 23.85, 15.8 + i * 0.31, 1.9, 0.04, 0.04, gal);
    B('ss', r.c - 0.7, 20.5, 18.4, 1.4, 1.6, 1.5, gal);
    B('dark', r.c - 1.1, PY - 0.03, 9, 2.2, 0.05, 1.7, pw);
    B('dark', r.c - 1.1, PY + 0.34, 9, 2.2, 0.05, 1.7, pw);
    for (let i = 0; i < 6; i++) B('galv', r.c - 1.1, PY - 0.06, 9.1 + i * 0.28, 2.2, 0.04, 0.05, pw);
    L('galv', [r.c + 1.9, 22.6, 18.6], [r.c + 1.9, 22.6, 21], 0.4, gal);
    for (const o of [-1.6, -2.1]) L('foil', [r.c + o, 21.6, 15.4], [r.c + o, 21, 14.2], 0.12, gal);
    {
      const g = new T.Group();
      g.position.copy(P(r.c + 1.1, 23.86, 17));
      gal.add(g);
      const ring = new T.Mesh(new T.TorusGeometry(1.05, 0.07, 8, 28), mt.dark);
      g.add(ring);
      const w = new T.Group();
      for (let i = 0; i < 5; i++) {
        const h = new T.Group(),
          o = new T.Mesh(new T.BoxGeometry(0.38, 0.92, 0.04), mt.black);
        o.position.y = 0.5;
        o.rotation.y = 0.6;
        h.rotation.z = i * 1.257;
        h.add(o);
        w.add(h);
      }
      g.add(w);
      fans.push(w);
    }
    const du = new T.Mesh(new T.CylinderGeometry(0.68, 0.68, 17.4, 20, 1, true), mt.duct);
    du.rotation.x = HP;
    du.position.copy(P(r.c, 11.5, 19.4));
    main.add(du);
    const cap = new T.Mesh(geo.disc, mt.duct);
    cap.scale.setScalar(0.68);
    cap.rotation.y = Math.PI;
    cap.position.copy(P(r.c, 2.8, 19.4));
    main.add(cap);
    ductM.push(du, cap);
    for (const o of [-6.6, -1.3, 1.3, 6.6])
      for (const k of [3, 10.5]) L('mRoom', [r.c + o, k, 20.75], [r.c + o, k + 5, 20.75], 0.08);
    L('blue', [r.c - 1.15, 2, 18.7], [r.c - 1.15, 18.5, 18.7], 0.05);
    for (let i = 0; i < 6; i++) C('cone', 'chrome', r.c - 1.15, 3 + i * 2.9, 18.55, 0.06, 0.16, 0.06);
    // sliding insulated door, status screen
    const dx = r.x + 6,
      g = new T.Group();
    g.position.copy(P(dx + 1.7, PY + 0.53, 0));
    pw.add(g);
    const add = (m, x, y, z, a, b, c) => {
      const o = new T.Mesh(geo.cube, mt[m]);
      o.position.set(x, y, z);
      o.scale.set(a, b, c);
      o.castShadow = o.receiveShadow = true;
      g.add(o);
    };
    add('puf', 0, 3.7, 0, 3.7, 7.2, 0.26);
    add('ss', 0, 0.45, 0.14, 3.5, 0.7, 0.02);
    add('ss', -1.4, 3.6, 0.2, 0.12, 1.1, 0.14);
    add('black', 0.5, 5.2, 0.14, 0.9, 0.9, 0.02);
    for (const x of [-1.2, 1.2]) add('steel', x, 7.45, 0.04, 0.2, 0.4, 0.12);
    L('steel', [dx - 0.2, PY + 0.57, 7.62], [dx + 7.4, PY + 0.57, 7.62], 0.06, pw);
    const h = hinge(g, g.position.x, 3.7, { slide: 'x' });
    r.door = h;
    hit(
      pw,
      dx,
      PY + 0.3,
      0,
      3.4,
      0.8,
      7.2,
      () => {
        h.goal = h.goal ? 0 : 1;
        say(h.goal ? 'Room ' + r.n + ' open. Keep doors shut in spawn run.' : 'Room ' + r.n + ' shut.');
      },
      40,
    );
    const c2 = document.createElement('canvas');
    c2.width = 640;
    c2.height = 150;
    const t2 = new T.CanvasTexture(c2);
    t2.colorSpace = T.SRGBColorSpace;
    const pl = new T.Mesh(new T.PlaneGeometry(3.6, 0.84), new T.MeshBasicMaterial({ map: t2, toneMapped: false }));
    pl.position.copy(P(r.x + 3.4, PY + 0.36, 5.1));
    pw.add(pl);
    screens.push([c2, t2]);
    sign('ROOM ' + r.n, r.x + 3.4, PY + 0.36, 6.3, 2.8, 0.8, 0, '#1d5f3a', '#fff', 0, pw);
  }
  // near view: one detailed set that moves to whichever room you stand in
  const nS = new T.MeshStandardMaterial({ map: TS[0], roughness: 0.4 }),
    nT = new T.MeshStandardMaterial({ map: TT[0], roughness: 0.95 });
  nS.envMapIntensity = nT.envMapIntensity = 0.5;
  const MS = wideB ? 7 : 4,
    near = (() => {
      const a = new T.InstancedMesh(geo.bag, nS, BAGS),
        b = new T.InstancedMesh(flat, nT, BAGS),
        c = new T.InstancedMesh(geo.rim, mt.white, BAGS),
        mu = new T.InstancedMesh(capG, mt.mush, BAGS * MS),
        m = new T.Matrix4(),
        D = { x: [], y: [], z: [], s: [], k: [], d: [] };
      let j = 0;
      for (const o of RK)
        for (const t of TIER)
          for (let w0 = 0; w0 < 4; w0++)
            for (let i = 0; i < RLN; i++) {
              const p = P(R[0].x + o + 0.5 + w0, RY + 0.5 + i, t + 0.65);
              m.makeRotationY(rnd() * 6.28);
              m.setPosition(p);
              a.setMatrixAt(j, m);
              m.setPosition(p.x, p.y + 0.5, p.z);
              b.setMatrixAt(j, m);
              m.setPosition(p.x, p.y + 0.64, p.z);
              c.setMatrixAt(j, m);
              for (let k = 0; k < MS; k++) {
                const w = k * 2.4 + rnd() * 0.6,
                  z = 0.37 * Math.sqrt((k + 0.4) / MS);
                D.x.push(p.x + Math.cos(w) * z);
                D.y.push(p.y + 0.48);
                D.z.push(p.z + Math.sin(w) * z);
                D.s.push(MS > 5 ? 0.085 + rnd() * 0.05 : 0.11 + rnd() * 0.05);
                D.k.push((i + rnd()) / RLN);
                D.d.push(rnd());
              }
              j++;
            }
      for (const o of [a, b, c, mu]) {
        o.frustumCulled = false;
        o.receiveShadow = o !== mu;
        nearG.add(o);
      }
      return { bags: [a, b, c], mu, D };
    })();
  let nearI = -1,
    nearD = -1;

  // ---------- passage below, machine gallery above it ----------
  for (let i = 0; i < 9; i++) L('mCor', [27 + i * 10.6, 22.6, 8.15], [30.8 + i * 10.6, 22.6, 8.15], 0.08, gal);
  for (const [x, y] of [
    [15.5, 5],
    [17, 13.4],
    [18, 17.6],
    [16, 22.6],
  ])
    L('mCor', [x, y, 12.3], [x + 3, y, 12.3], 0.08);
  L('mCor', [23.6, 13, 12.3], [23.6, 16, 12.3], 0.08);
  B('galv', 25.66, 20.5, 8.35, 88.6, 4.17, 0.2, gal);
  B('galv', 117.6, 20.5, 8.35, 2.07, 4.17, 0.2, gal);
  B('galv', 114.26, 20.5, 8.35, 3.4, 1.2, 0.2, gal);
  for (let i = 0; i < 2; i++) L('foil', [25.4, 20.85 + i * 0.5, 13.9], [118, 20.85 + i * 0.5, 13.9], 0.18, gal);
  B('galv', 25.4, 20.6, 12.4, 93, 0.9, 0.08, gal);
  for (const o of [0.15, 0.4, 0.65]) L('dark', [25.4, 20.6 + o, 12.52], [118, 20.6 + o, 12.52], 0.05, gal);
  // second way out: steps up to the gallery, along it, and down the front of the building
  for (const y of [22.2, 24.2]) L('rail', [118.6, y, 0.1], [114.6, y, 8.5], 0.09);
  for (let i = 0; i < 9; i++) B('galv', 118.2 - i * 0.42, 22.2, 0.8 + i * 0.9, 0.55, 2, 0.08);
  sign('WAY OUT 2: UP', 119.62, 23.2, 6.6, 2.6, 0.6, -HP, '#16803c', '#fff', 0, main);
  C('cyl', 'cloth', 119.2, 21, 2, 0.24, 1.5, 0.24);
  C('cone', 'dark', 119.2, 21, 2.9, 0.12, 0.3, 0.12);
  B('door', 25.22, 21.6, 13.1, 0.14, 2.8, 6.6);
  sign('WAY OUT 2', 25.18, 23, 20.2, 2.6, 0.5, -HP, '#16803c', '#fff', 0, main);
  for (const y of [23, 24.3]) L('rail', [-0.35, y, 0.2], [-0.35, y, 16.4], 0.07);
  for (let i = 0; i < 14; i++) L('rail', [-0.35, 23, 1 + i * 1], [-0.35, 24.3, 1 + i * 1], 0.05);
  const trol = (x, y, g = main) => {
    const o = (ge, m, a, b, c, d, e, f, rx = 0) => part(g, ge, m, ...P(x + a, y + b, c).toArray(), d, e, f, rx);
    for (const h of [0.7, 2.3, 3.9]) {
      o('cube', 'ss', 0, 0, h, 3.2, 0.06, 1.7);
      for (const a of [-0.8, 0.75]) crate(x + a - 0.67, y - 0.47, h + 0.05, 1, g);
    }
    for (const a of [-1.55, 1.55])
      for (const b of [-0.8, 0.8]) {
        o('cyl', 'ss', a, b, 2.6, 0.04, 4.6, 0.04);
        o('tyre', 'dark', a, b, 0.2, 0.14, 0.14, 0.25);
      }
  };
  trol(53, 21.6);
  trol(18.6, 9.4);

  // ---------- switch room ----------
  const ST = {
    chill: true,
    ahu: true,
    hum: false,
    fresh: true,
    lroom: false,
    lcor: true,
    cold: true,
    uv: true,
    cur: true,
    steam: false,
    gen: false,
    yard: false,
  };
  let warm = 0,
    gT = 0,
    pwr = true;
  const lampC = () => {
    const d = K.dark(),
      p = pwr;
    mt.mRoom.color.set(ST.lroom && p ? '#fffdf4' : '#9aa39f');
    mt.mCor.color.set(ST.lcor && p ? '#fffdf4' : '#9aa39f');
    mt.mUV.color.set(ST.uv && p ? '#8f7dff' : '#5b5870');
    mt.mYard.color.set(ST.yard && p ? '#fff4d8' : '#9aa39f');
    mt.gRed.color.set(ST.gen ? '#ff4a34' : '#4d1f1a');
    mt.gGrn.color.set(ST.gen ? '#1c3d26' : '#4dff86');
    for (const [l, k, day, nt] of PL) {
      l.intensity = ST[k] && p ? (d ? nt : day) : 0;
      l.visible = (d || day > 0) && (!K.lean() || (d && k == 'yard'));
    }
    K.touch();
  };
  const mk = (n, k, w, note, o = {}) => ({
    n,
    w,
    note,
    get: () => ST[k],
    set: v => {
      ST[k] = v;
      o.fx?.(v);
      lampC();
      show();
    },
    ...o,
  });
  const SW = [
    mk('Chiller', 'chill', 25000, 'Chiller on. Cold water goes to every room.', {
      fx: v => v || say('Chiller off. Watch the rooms warm up. Quality drops above about 20 °C.'),
    }),
    mk('Room air fans', 'ahu', 9000, 'Air fans on. The white tubes fill with air.', {
      fx: v => v || say('Air fans off. The tubes go flat and carbon dioxide builds up.'),
    }),
    mk('Humidifier', 'hum', 2200, 'Fine water mist keeps the air at 85 to 90% humidity.'),
    mk('Fresh air flaps', 'fresh', 300, 'Filtered fresh air on for rooms that are pinning or cropping.'),
    mk('Room lights', 'lroom', 1800, 'Mushrooms do not need light. Switch it on only for picking.'),
    mk('Passage lights', 'lcor', 500),
    mk('Cooler', 'cold', 1500, 'Cooler on, set to 3 °C.'),
    mk('Fly traps', 'uv', 90, 'Violet light pulls flies onto a glue sheet.'),
    mk('Air curtain', 'cur', 400, 'Air blows down across the entry door and keeps flies out.'),
    mk('Steam cook-out', 'steam', 600, 'Steam goes only to the room whose crop is finished.', { red: 1 }),
    mk('Yard light', 'yard', 100),
    mk('Power cut test', 'gen', 0, 'Government line is off. The generator starts by itself and takes over in about 10 seconds.', {
      red: 1,
      fx: v => {
        if (!v) gT = 0;
        pwUI?.();
      },
    }),
  ];
  let pwUI = null;
  board(main, 21.53, 13.5, 5.4, -HP, 'MUSHROOM FARM SWITCHBOARD', SW);
  B('steel', 13.45, 11.32, 2.3, 2.6, 0.45, 4.6);
  B('red', 14.4, 11.78, 3.1, 0.7, 0.06, 0.7);
  for (let i = 0; i < 3; i++) C('ball', ['red', 'shirt', 'green'][i], 14.25 + i * 0.5, 11.8, 5.6, 0.11, 0.11, 0.03);
  sign('MAIN PANEL', 14.75, 11.8, 6.35, 2.1, 0.4, 0, '#24201f', '#fff', 0, main);
  for (let i = 0; i < 5; i++) L('dark', [13.8 + i * 0.45, 11.55, 6.9], [13.8 + i * 0.45, 11.55, 12.5], 0.07);
  const cc = document.createElement('canvas');
  cc.width = 1024;
  cc.height = 640;
  const ct = new T.CanvasTexture(cc);
  ct.colorSpace = T.SRGBColorSpace;
  {
    const o = new T.Mesh(new T.PlaneGeometry(3.6, 2.25), new T.MeshBasicMaterial({ map: ct, toneMapped: false }));
    o.position.copy(P(18.4, 15.62, 5.4));
    o.rotation.y = Math.PI;
    main.add(o);
    B('dark', 16.5, 15.63, 4.2, 3.8, 0.07, 2.4);
  }
  const PL = [
    [45, 22.6, 7.7, 34, 'lcor', 3, 18],
    [92, 22.6, 7.7, 34, 'lcor', 3, 18],
    [17, 5, 10, 16, 'lcor', 5, 22],
    [17, 13.5, 10.5, 13, 'lcor', 5, 20],
    [6, 16, 10, 30, 'yard', 0, 60],
  ].map(([x, y, h, d, k, a, b]) => {
    const l = new T.PointLight('#fff4e0', 0, d, 1.5);
    l.position.copy(P(x, y, h));
    site.root.add(l);
    return [l, k, a, b];
  });
  for (const [y, h] of [
    [6, 16.5],
    [14.5, 6.5],
  ]) {
    const l = new T.PointLight('#fff6e6', 0, 24, 1.3);
    l.position.copy(P(R[0].c, y, h));
    l.dc = [y, h];
    site.root.add(l);
    PL.push([l, 'lroom', 16, 30]);
  }
  const lampsTo = r => {
    for (const [l] of PL) if (l.dc) l.position.copy(P(r.c, ...l.dc));
  };

  // ---------- roofs: everything falls inward to one steel gutter above the passage ----------
  B('conc', 0, 0, 12.5, 25.4, 25, 0.55, slab);
  for (const [x, y, w, d] of [
    [0, 0, 0.4, 25],
    [0, 0, 25.4, 0.35],
    [0, 24.65, 25.4, 0.35],
  ])
    B('wash', x, y, 13.05, w, d, 1.9, slab);
  sign('MUSHROOM FARM', -0.04, 11.4, 13.95, 12, 1.35, -HP, '#1d5f3a', '#fff', 0, slab);
  B('dark', 12, 12.2, 13.06, 1, 1, 0.03, slab);
  L('pvc', [12.5, 12.7, 12.4], [1.1, 12.7, 11.8], 0.14);
  L('pvc', [1.1, 12.7, 11.8], [1.1, 9.05, 11.8], 0.14);
  L('pvc', [1.1, 9.05, 11.8], [1.1, 9.05, 0.1], 0.14);
  B('puf', 25.33, 0, 21, 94.67, 25, 0.33, roofs);
  B('puf', 25.33, 0, 21.3, 94.67, 0.33, 4.1, roofs);
  B('puf', 25.33, 24.67, 21.3, 94.67, 0.33, 2.5, roofs);
  B('foam', 25.33, -0.04, 24.8, 94.67, 0.06, 0.6, roofs);
  for (let x = 25.33; x < 119.9; x += 13.52) {
    const w = Math.min(13.52, 120 - x);
    roof(x, 0.33, w, 20.5, 24.5, 22.35, 's', 'shW', roofs);
    roof(x, 22.7, w, 2, 22.35, 22.9, 's', 'shW', roofs);
  }
  for (const x of [25.36, 119.93]) {
    const e = new T.Mesh(
      new T.ShapeGeometry(
        new T.Shape(
          [
            [-12.2, 0],
            [12.4, 0],
            [12.4, 2.4],
            [9.6, 1.2],
            [8, 1.2],
            [-12.2, 3.9],
          ].map(p => new T.Vector2(...p)),
        ),
      ),
      mt.shW,
    );
    e.rotation.y = -HP;
    e.scale.x = 1;
    e.position.copy(P(x, 12.5, 21.3));
    roofs.add(e);
  }
  B('ss', 25.2, 20.5, 21.55, 94.8, 2.5, 0.08, roofs);
  for (const y of [20.5, 22.92]) B('ss', 25.2, y, 21.55, 94.8, 0.08, 0.75, roofs);
  for (let x = 26; x < 119; x += 7.6) L('steel', [x, 20.5, 22.3], [x, 23, 22.3], 0.05, roofs);
  L('pvc', [25.4, 21.7, 21.7], [24.9, 21.7, 21.4], 0.34, roofs);
  L('pvc', [24.9, 21.7, 21.4], [24.9, 21.7, 13.5], 0.34, slab);
  L('pvc', [24.9, 21.7, 13.5], [0.9, 21.7, 13.25], 0.34, slab);
  L('pvc', [0.95, 21.7, 12.6], [0.95, 21.7, 0.1], 0.3);
  const cfan = [];
  for (const y of [1.2, 6.9]) {
    B('steel', 14.8, y, 13.05, 5.4, 5.2, 0.4, slab);
    B('white', 14.9, y + 0.1, 13.45, 5.2, 5, 4.6, slab);
    for (let i = 0; i < 12; i++) {
      B('galv', 14.85, y + 0.4 + i * 0.38, 13.8, 0.06, 0.08, 3.8, slab);
      B('galv', 20.1, y + 0.4 + i * 0.38, 13.8, 0.06, 0.08, 3.8, slab);
    }
    for (const o of [1.4, 3.9]) {
      const g = new T.Group();
      g.position.copy(P(14.9 + o, y + 2.6, 18.12));
      slab.add(g);
      const ring = new T.Mesh(new T.TorusGeometry(1.1, 0.09, 8, 28), mt.dark);
      ring.rotation.x = HP;
      g.add(ring);
      const w = new T.Group();
      for (let i = 0; i < 4; i++) {
        const h = new T.Group(),
          q = new T.Mesh(new T.BoxGeometry(0.95, 0.05, 0.42), mt.black);
        q.position.x = 0.54;
        q.rotation.x = 0.45;
        h.rotation.y = i * HP;
        h.add(q);
        w.add(h);
      }
      g.add(w);
      cfan.push(w);
    }
  }
  for (const o of [0, 0.55]) {
    L('foil', [20.2, 4 + o, 13.9], [23.2 - o, 4 + o, 13.9], 0.18, slab);
    L('foil', [23.2 - o, 4 + o, 13.9], [23.2 - o, 20.85 + o, 13.9], 0.18, slab);
    L('foil', [23.2 - o, 20.85 + o, 13.9], [25.5, 20.85 + o, 13.9], 0.18, slab);
  }
  C('cyl', 'tank', 17.6, 18.3, 15.3, 2.2, 4.4, 2.2, 0, 0, 0, slab);
  C('cyl', 'tank', 17.6, 18.3, 17.7, 1, 0.5, 1, 0, 0, 0, slab);
  for (const r of R) {
    C('cyl', 'galv', r.c + 1.9, 23.75, 23.2, 0.42, 2.2, 0.42, 0, 0, 0, roofs);
    C('cone', 'galv', r.c + 1.9, 23.75, 24.6, 0.75, 0.6, 0.75, 0, 0, 0, roofs);
  }
  const smoke = puffs(roofs, [[8.6, 12, 24.6]], 9, { rise: 6, spread: 2.4, size: 3, life: 3000, op: 0.36, col: '#7b7d7e' }),
    steam = puffs(
      inner,
      R.flatMap(r => [
        [r.c, 5, 1],
        [r.c, 12, 1],
        [r.x + 1, 9, 3],
        [r.x + 14.4, 9, 3],
      ]),
      6,
      { rise: 15, spread: 2.4, size: 6, life: 4600, op: 0.4 },
    ),
    fog = puffs(
      inner,
      R.flatMap(r => [4, 10, 16].map(k => [r.c, k, 18.6])),
      6,
      { rise: -9, spread: 2.4, size: 4.6, life: 5600, op: 0.36 },
    );
  const nb = farmHouses(K, [
    [-1, -15, 26, 14.3, 21, 1],
    [27, -14, 30, 13.3, 11, 2],
    [60, -15, 27, 14.3, 21, 3],
    [89.5, -13.5, 31, 12.8, 11, 4],
    [2, 25.7, 24, 13, 10.5, 3],
    [29, 25.7, 33, 12, 10.5, 2],
    [65, 25.7, 26, 13, 10.5, 1],
    [94, 25.7, 27, 12, 10.5, 4],
    [121, -2, 15, 27, 11, 3],
  ]);

  // ---------- people ----------
  const lady = { woman: 1, coat: 'white', cap: 'sheetb', mask: 'white', top: 'white', leg: 'navy' },
    pcr = (mk, p) => {
      mk(p.up, 'cube', 'crate', 0.8, 0.75, 0, 0.75, 0.4, 1.05);
      for (let i = 0; i < 8; i++) mk(p.up, 'ball', 'mush', 0.6 + (i % 3) * 0.2, 0.98, -0.35 + (i % 4) * 0.23, 0.1, 0.09, 0.1);
    };
  const pickers = [0, 1, 2].map(i =>
    person({ x: 30, y: 5, dir: 90, pose: 'give', ...lady, skin: i % 2 ? 'skin2' : 'skin', prop: pcr }),
  );
  person({ x: 17, y: 4.1, dir: 180, pose: 'give', ...lady, h: 0.02 });
  person({ x: 17, y: 6.9, dir: 180, pose: 'give', ...lady, skin: 'skin2', h: 0.02 });
  person({ x: 17.1, y: 22.9, dir: 90, pose: 'give', top: 'white', coat: 'white', cap: 'white', leg: 'khaki', h: 0.02 });
  person({ x: -2.2, y: 9.9, dir: 100, pose: 'stand', top: 'shirt2', leg: 'khaki', skin: 'skin2', gamcha: 1 });
  person({ x: 11.2, y: 13.6, dir: 160, pose: 'give', top: 'shirt', leg: 'navy', helmet: 1 });
  const walkP = [
    person({
      x: 60,
      y: 21.9,
      pose: 'push',
      top: 'white',
      coat: 'white',
      cap: 'white',
      leg: 'navy',
      route: [
        [110, 21.9],
        [23.7, 21.9],
        [23.7, 9.6],
        [23.7, 21.9],
        [110, 21.9],
      ],
      prop: (mk, p) => {
        for (const h of [1.2, 2.6]) {
          mk(p.g, 'cube', 'ss', 2.9, h, 0, 2.6, 0.06, 1.5);
          for (const x of [2.3, 3.4]) mk(p.g, 'cube', 'crate', x, h + 0.3, 0, 0.95, 0.5, 1.3);
          for (let i = 0; i < 8; i++) mk(p.g, 'ball', 'mush', 2 + (i % 4) * 0.55, h + 0.58, i > 3 ? 0.3 : -0.3, 0.16, 0.13, 0.16);
        }
        for (const x of [1.7, 4.1])
          for (const z of [-0.7, 0.7]) {
            mk(p.g, 'cyl', 'ss', x, 1.6, z, 0.04, 2.8, 0.04);
            mk(p.g, 'tyre', 'dark', x, 0.2, z, 0.14, 0.14, 0.25);
          }
      },
    }),
    person({
      x: 40,
      y: 23.4,
      pose: 'push',
      top: 'shirt',
      coat: 'sheetb',
      cap: 'white',
      leg: 'khaki',
      ph: 0.5,
      route: [
        [6, 22.9],
        [100, 23.4],
        [6, 22.9],
      ],
      prop: (mk, p) => {
        mk(p.g, 'cube', 'galv', 2.9, 0.75, 0, 3, 0.1, 1.9);
        for (let i = 0; i < 6; i++) mk(p.g, 'bag', 'bagM', 1.95 + (i % 3) * 0.95, 1.5, i > 2 ? 0.47 : -0.47, 1, 1, 1);
        for (const x of [1.6, 4.2]) for (const z of [-0.8, 0.8]) mk(p.g, 'tyre', 'dark', x, 0.25, z, 0.2, 0.2, 0.3);
      },
    }),
  ];
  // picking lift: a platform that hangs on the stands and stops at any floor
  const lifts = [0, 1, 2].map(() => {
    const g = new T.Group();
    inner.add(g);
    const add = (m, X, Y, Z, a, b, c) => {
      const o = new T.Mesh(geo.cube, mt[m]);
      o.position.set(X, Y, Z);
      o.scale.set(a, b, c);
      o.castShadow = true;
      g.add(o);
    };
    add('ss', 0, -0.07, 0, 2.8, 0.12, 3.8);
    for (const X of [-1.35, 1.35])
      for (const Z of [-1.85, 1.85]) {
        add('rail', X, 1.75, Z, 0.08, 3.5, 0.08);
        add('dark', X * 1.12, 3.3, Z, 0.3, 0.34, 0.34);
      }
    for (const Z of [-1.85, 1.85]) for (const Y of [1.8, 3.4]) add('rail', 0, Y, Z, 2.7, 0.07, 0.07);
    return g;
  });

  // ---------- crop calendar ----------
  let day = 36,
    play = 0,
    sel = 1,
    busy = false;
  const DAYS = 60,
    SH = [0.5, 0.35, 0.15],
    HT = [4.95, 9.55, 2.65];
  const stage = d =>
    d < 14
      ? {
          n: 'Spawn run',
          t: 24,
          rh: 92,
          co: '10,000',
          x: 'White threads grow through the compost bags. The door stays shut and no fresh air is let in.',
          w: 'If green patches show, take that bag out in a closed sack at once.',
        }
      : d < 24
        ? {
            n: 'Casing, then case run',
            t: 24,
            rh: 92,
            co: '10,000',
            x: 'A 1.5 inch layer of clean, steamed cocopeat mix covers every bag. The threads climb up into it.',
            w: 'Raw soil here brings disease. Use only steamed casing.',
          }
        : d < 28
          ? {
              n: 'Cooling and fresh air',
              t: 19,
              rh: 90,
              co: '1,500',
              x: 'The room is cooled and fresh air is opened. This change tells the threads to make mushrooms.',
              w: 'Cool slowly, about 2 °C a day.',
            }
          : d < 32
            ? {
                n: 'Pins appear',
                t: 17,
                rh: 90,
                co: '1,200',
                x: 'Tiny white dots, called pins, cover the casing.',
                w: 'Do not spray water straight on the pins.',
              }
            : d < 56
              ? {
                  n: ['First flush', 'Second flush', 'Third flush'][((d - 32) / 8) | 0],
                  t: 17,
                  rh: 87,
                  co: '1,000',
                  x:
                    [
                      'The biggest crop, about half of the total.',
                      'About a third of the total crop.',
                      'The last and smallest crop.',
                    ][((d - 32) / 8) | 0] + ' Mushrooms are twisted out by hand while the caps are still closed.',
                  w: 'Pick, cool to about 4 °C within an hour, then pack.',
                }
              : d < 58
                ? {
                    n: 'Cook-out',
                    t: 65,
                    rh: 100,
                    co: '0',
                    x: 'The finished room is steamed to about 65 °C for 8 to 10 hours. This kills flies and disease before the old compost is moved.',
                    w: 'Nobody goes in. Lock the door while steam is on.',
                  }
                : {
                    n: 'Empty, wash, refill',
                    t: 28,
                    rh: 60,
                    co: '400',
                    x: 'Old compost leaves, the room and racks are washed, then 1,024 new bags come in.',
                    w: 'Old compost must leave the plot the same day.',
                  };
  const dayOf = i => (day - i * 10 + DAYS * 2) % DAYS,
    cum = p => Math.min(1, Math.max(0, (p - 0.55) / 0.45)),
    kg = d => {
      if (d < 32 || d >= 56) return 0;
      const f = ((d - 32) / 8) | 0,
        p = ((d - 32) % 8) / 8;
      return CROP * SH[f] * (cum(p + 0.125) - cum(p));
    };
  const temp = s => (s.t > 40 ? s.t : Math.round(s.t + warm * (33 - s.t) * 0.62));
  function mushrooms(m, D, d) {
    const A = m.instanceMatrix.array,
      pin = d >= 28 && d < 32,
      f = ((d - 32) / 8) | 0,
      p = ((d - 32) % 8) / 8,
      on = pin || (d >= 32 && d < 56);
    if (!on) return false;
    const dn = pin ? 1 : [1, 0.74, 0.42][f],
      g = pin ? 0.1 + 0.045 * (d - 28) : p < 0.55 ? 0.22 + 0.78 * (p / 0.55) : 1,
      ct = pin ? 0 : cum(p);
    for (let j = 0; j < D.x.length; j++) {
      const o = j * 16,
        s = D.d[j] > dn || D.k[j] < ct ? 0 : D.s[j] * g * (p < 0.55 || pin ? 0.75 + 0.5 * D.d[j] : 1.05);
      A[o] = A[o + 5] = A[o + 10] = s;
      A[o + 12] = D.x[j];
      A[o + 13] = D.y[j];
      A[o + 14] = D.z[j];
      A[o + 15] = 1;
    }
    m.instanceMatrix.needsUpdate = true;
    return true;
  }
  const skin = (sm, tm, d) => {
    const a = d < 3 ? 0 : d < 9 ? 1 : 2;
    if (sm.map !== TS[a]) {
      sm.map = TS[a];
      sm.needsUpdate = true;
    }
    const t = d < 14 ? TT[a] : d < 21 ? CT[0] : CT[1];
    if (tm.map !== t) {
      tm.map = t;
      tm.needsUpdate = true;
    }
  };
  let shown = [];
  function setDay(v) {
    day = (v + DAYS) % DAYS;
    let pk = 0;
    R.forEach((r, i) => {
      const d = dayOf(i);
      if (shown[i] !== d) {
        shown[i] = d;
        r.full = d < 58;
        skin(sideM[i], topM[i], d);
        r.crop = mushrooms(r.fmu, r.D, d);
      }
      if (!busy && kg(d) > 0 && pk < 3) {
        const w = pickers[pk],
          h = HT[pk],
          y = RY + 1.8 + cum(((d - 32) % 8) / 8) * (RLN - 3.6);
        w.g.position.copy(P(r.c - 0.35, y, h));
        w.g.rotation.y = Math.PI;
        w.g.visible = true;
        lifts[pk].position.copy(P(r.c, y, h));
        lifts[pk].visible = true;
        pk++;
      }
    });
    for (let i = pk; i < 3; i++) pickers[i].g.visible = lifts[i].visible = false;
    seen();
    K.shadow();
    show();
  }
  // draw the detailed bags only in the room you are in: keeps phones fast
  function seen() {
    const p = K.cam.position,
      x = p.x - site.ox,
      y = p.z - site.oy,
      open = !site.st.roof || site.roofT > 0.01 || !pw.visible,
      close = x > -14 && x < 134 && y > -1 && y < 26 && p.y < 21;
    inner.visible = open || close;
    K.indoor(close);
    let n = cutSel;
    if (close)
      for (const r of R) if (x > r.x - 0.5 && x < r.x + RW + 0.4 && y < PY + 4.6 && (y < PY + 0.3 || r.door.k > 0.02)) n = r.i;
    nearG.visible = inner.visible && n >= 0;
    if (n >= 0 && (n !== nearI || dayOf(n) !== nearD)) {
      nearI = n;
      nearD = dayOf(n);
      nearG.position.x = R[n].x - R[0].x;
      skin(nS, nT, nearD);
      const cr = mushrooms(near.mu, near.D, nearD);
      near.mu.visible = cr;
      near.bags.forEach(b => (b.visible = nearD < 58));
      K.touch();
    }
    for (const r of R) {
      const v = (open || close) && !(nearG.visible && r.i === nearI);
      r.far.forEach(b => (b.visible = v && r.full));
      r.fmu.visible = v && !!r.crop;
    }
  }
  let cutSel = -1;
  function text(c, s, x, y, z, col, a = 'left') {
    c.fillStyle = col;
    c.font = `700 ${z}px Mukta,system-ui,sans-serif`;
    c.textAlign = a;
    c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  let live = null;
  function show() {
    R.forEach((r, i) => {
      const s = stage(dayOf(i)),
        [c, t] = screens[i],
        g = c.getContext('2d');
      g.fillStyle = '#0c1a14';
      g.fillRect(0, 0, 640, 150);
      text(g, s.n, 18, 42, 44, '#ffffff');
      text(g, 'Day ' + (dayOf(i) + 1), 622, 42, 38, '#ffd777', 'right');
      text(g, temp(s) + ' °C   ' + s.rh + '%   ' + s.co + ' ppm', 18, 106, 42, temp(s) > 20 && s.t < 20 ? '#ff7a5c' : '#7dffad');
      t.needsUpdate = true;
    });
    const g = cc.getContext('2d');
    g.fillStyle = '#0a1512';
    g.fillRect(0, 0, 1024, 640);
    text(g, 'CLIMATE CONTROL', 30, 46, 44, '#fff');
    text(g, ST.chill && ST.ahu ? 'COOLING OK' : 'COOLING OFF', 994, 46, 40, ST.chill && ST.ahu ? '#7dffad' : '#ff6a4d', 'right');
    R.forEach((r, i) => {
      const s = stage(dayOf(i)),
        y = 132 + i * 84;
      g.fillStyle = i % 2 ? '#11231c' : '#152b22';
      g.fillRect(16, y - 40, 992, 80);
      text(g, 'Room ' + r.n, 36, y, 38, '#fff');
      text(g, s.n, 220, y, 34, '#cfe9da');
      text(g, temp(s) + ' °C', 860, y, 42, temp(s) > 20 && s.t < 20 ? '#ff7a5c' : '#7dffad', 'right');
      text(g, s.rh + '%', 990, y, 36, '#9ad7ff', 'right');
    });
    ct.needsUpdate = true;
    live?.();
    K.touch();
    tags.forEach((t, i) => {
      if (!t.o.visible) return;
      const d = dayOf(i),
        s = stage(d),
        k = Math.round(kg(d));
      t.set(
        'Room ' + (i + 1) + ' · day ' + (d + 1),
        k ? 'picking ' + k + ' kg' : s.n.split(',')[0].replace('Cooling and fresh air', 'Cooling'),
        k ? '#9a3a1e' : '#17261c',
      );
    });
  }

  const tags = R.map(r => {
    const t = farmTag(K, site.root, 14);
    t.o.position.copy(P(r.c, r.i % 2 ? 16 : 6, r.i % 2 ? 22.5 : 25.5));
    return t;
  });

  // ---------- what goes where ----------
  for (const r of R) {
    route(
      air,
      [
        [r.c, 20.4, 19.4],
        [r.c, 4, 19.4],
      ],
      '#35a7ff',
      0.14,
      5,
    );
    for (const y of [6, 12, 17])
      for (const o of [-1, 1])
        route(
          air,
          [
            [r.c, y, 18.7],
            [r.c + o * 1.2, y, 10],
            [r.c + o * 1.2, y, 1.2],
            [r.c + o * 6.9, y, 1.2],
            [r.c + o * 6.9, y, 18.5],
          ],
          '#7cc8ff',
          0.08,
          5,
        );
    route(
      air,
      [
        [r.c, 17, 0.8],
        [r.c, 19.6, 3],
        [r.c, 19.8, 9.8],
        [r.c, 21.5, 9.9],
        [r.c, 22.3, 15.4],
      ],
      '#f08a3c',
      0.12,
      5,
    );
    route(
      air,
      [
        [r.c + 1.9, 23.75, 25.6],
        [r.c + 1.9, 23, 19],
      ],
      '#1d8fe0',
      0.13,
      3,
    );
  }
  route(
    flowG,
    [
      [-10, 22.6, 0.6],
      [9, 22.6, 0.6],
      [60, 22.6, 0.6],
      [88.6 + 7.7, 22.6, 0.6],
      [88.6 + 7.7, 16, 0.6],
    ],
    '#a8641c',
    0.17,
    10,
  );
  route(
    flowG,
    [
      [110, 21.8, 0.9],
      [23.7, 21.8, 0.9],
      [23.7, 9, 0.9],
      [18, 8.6, 0.9],
      [14.6, 4.7, 3.4],
      [9.6, 4.7, 3.4],
    ],
    '#ffffff',
    0.17,
    12,
  );
  route(
    flowG,
    [
      [-8, 20.6, 0.5],
      [12, 21.7, 0.5],
      [19.3, 21.7, 0.5],
      [19.3, 18, 0.5],
    ],
    '#2b7de0',
    0.13,
    6,
  );
  route(
    flowG,
    [
      [R[4].c, 16, 0.6],
      [R[4].c, 23.4, 0.6],
      [14, 23.4, 0.6],
      [-9, 23.8, 0.6],
    ],
    '#d6402b',
    0.15,
    9,
  );
  for (let x = 30; x < 119; x += 11) {
    route(
      rainG,
      [
        [x, 1, 24.8],
        [x, 20.8, 22.6],
      ],
      '#0a3f9c',
      0.18,
      3,
    );
    route(
      rainG,
      [
        [x, 24.4, 23.2],
        [x, 22.6, 22.5],
      ],
      '#0a3f9c',
      0.16,
      1,
    );
  }
  route(
    rainG,
    [
      [119, 21.7, 22.2],
      [25.2, 21.7, 22],
      [24.9, 21.7, 14],
      [0.9, 21.7, 13.7],
      [0.9, 21.7, -0.1],
      [-10, 21.7, -0.2],
    ],
    '#1d8fe0',
    0.26,
    18,
  );
  route(
    rainG,
    [
      [3, 12.5, 13.4],
      [12.4, 12.5, 13.3],
      [1.1, 12.5, 12],
      [1.1, 9.05, 12],
      [1.1, 9.05, 0],
    ],
    '#0a3f9c',
    0.14,
    4,
  );
  route(
    gridR,
    [
      [-13.4, 31, 14.6],
      [-6, 19.5, 12.6],
      [-0.12, 9.05, 12],
      [-0.12, 9.05, 5],
      [0.3, 9.05, 10.4],
      [12.7, 9.05, 10.4],
      [12.7, 16.4, 10.4],
      [12.7, 16.4, 5],
    ],
    '#1d8fe0',
    0.2,
    9,
  );
  route(
    genR,
    [
      [9.9, 12, 3],
      [10.4, 13, 0.4],
      [12.7, 15.8, 0.4],
      [12.7, 16.4, 5],
    ],
    '#ff8a1f',
    0.22,
    5,
  );
  const useR = G();
  route(
    useR,
    [
      [12.7, 16.4, 5],
      [13.6, 14, 9],
      [14.8, 12, 6],
    ],
    '#ffd34d',
    0.16,
    3,
  );
  route(
    useR,
    [
      [14.8, 12, 6],
      [17.4, 11.6, 13.6],
      [17.4, 8, 14.6],
    ],
    '#ffd34d',
    0.16,
    3,
  );
  route(
    useR,
    [
      [14.8, 12, 6],
      [21, 13, 11.8],
      [25.6, 20.9, 12.7],
      [118, 20.9, 12.7],
    ],
    '#ffd34d',
    0.16,
    14,
  );
  for (const g of [air, flowG, rainG, gridR, genR, useR, dim]) g.visible = false;
  for (const w of walkP) w.g.visible = false;
  // measurements for the stand view
  {
    const x = R[0].x,
      y = RY + RLN + 0.15,
      sg = (t, X, h, w, k = 0.9, g = dim) => sign(t, X, y + 0.05, h, w, k, 0, '#17261c', '#fff', 0, g),
      ar = (a, b) => {
        L('cloth', a, b, 0.05, dim);
        for (const p of [a, b]) C('ball', 'cloth', ...p, 0.12, 0.12, 0.12, 0, 0, 0, dim);
      };
    for (const o of RK) {
      ar([x + o, y, 19.4], [x + o + 4, y, 19.4]);
      sg('4 bags = 4 ft', x + o + 2, 20.05, 4, 0.72);
    }
    ar([x + 6.1, y, 0.25], [x + 9.3, y, 0.25]);
    sg('3.2 ft', x + 7.7, 0.95, 2, 0.6);
    ar([x, y, 0.25], [x + 2.05, y, 0.25]);
    sg('2.1 ft', x + 1.05, 0.95, 1.7, 0.55);
    ar([x + 13.3, y, 0.25], [x + RW, y, 0.25]);
    sg('2.1 ft', x + 14.35, 0.95, 1.7, 0.55);
    ar([x + 6.45, y, TIER[2]], [x + 6.45, y, TIER[2] + 1.5]);
    sg('bag 1.5 ft', x + 7.8, TIER[2] + 0.95, 2.7, 0.8);
    ar([x + 8.95, y, TIER[4]], [x + 8.95, y, TIER[5]]);
    sg('2.3 ft a floor', x + 7.4, TIER[4] + 1.15, 2.9, 0.8);
    TIER.forEach((t, i) => {
      sg(String(i + 1), x + 1.55, t + 0.7, 0.8, 0.8);
    });
    sg('8 floors', x + 1.1, 19.4, 1.95, 0.55);
  }
  B('dark', -11.2, -12, -0.45, 1.6, 50, 0.12);
  B('conc', -11.5, -12, -0.5, 0.3, 50, 0.3);
  B('conc', -9.6, -12, -0.5, 0.3, 50, 0.3);

  // ---------- views ----------
  const F = on => {
      flowG.visible = on;
      walkP.forEach(w => (w.g.visible = on));
      K.shadow();
    },
    cut = n => {
      southW.visible = gal.visible = n < 1;
      pw.visible = n < 2;
      cutSel = n > 1 ? sel - 1 : -1;
      K.shadow();
    },
    sr = site.setRoof;
  site.setRoof = (on, n) => {
    sr(on);
    cut(on ? 0 : (n ?? 1));
  };
  const range = () =>
    `<label for="cd">Farm day <output id="co" for="cd"></output></label><input id="cd" type="range" min="1" max="60" value="${day + 1}">`;
  function bindDay(fn) {
    const i = $('cd');
    i.oninput = () => {
      play = 0;
      pb();
      setDay(+i.value - 1);
    };
    live = () => {
      if (!document.contains(i)) return (live = null);
      i.value = day + 1;
      $('co').textContent = day + 1 + ' of 60';
      fn?.();
    };
    live();
  }
  const pb = () => {
    const b = $('cp');
    if (!b) return;
    b.textContent = play ? 'Pause' : 'Play 60 days';
    b.setAttribute('aria-pressed', !!play);
  };
  function calendar() {
    site.setRoof(false);
    tags.forEach(t => (t.o.visible = true));
    site.near = 'cal';
    K.panel('Crop calendar', 'One room starts every 10 days, so you pick almost all year.', {
      ctl:
        range() +
        '<div class="row"><button id="cp" aria-pressed="false">Play 60 days</button></div><div class="line"><span><b id="ck"></b> picked today</span><span><b>' +
        Math.round((CROP * 6) / 60) +
        ' kg</b> average</span></div>',
      more: '<div class="rows" id="cr"></div><p>Tap a room to go inside. The kg figures are estimates for a skilled grower with all six rooms full.</p>',
    });
    $('cr').innerHTML = R.map(r => `<button><b>${r.n}</b><span></span><small></small></button>`).join('');
    [...$('cr').children].forEach(
      (b, i) =>
        (b.onclick = () => {
          K.reset();
          roomView(i + 1);
          K.mark(3);
        }),
    );
    $('cp').onclick = () => {
      play = play ? 0 : 1;
      pb();
      K.mini(!!play);
    };
    bindDay(() => {
      $('ck').textContent = Math.round(R.reduce((a, _, i) => a + kg(dayOf(i)), 0)) + ' kg';
      [...$('cr').children].forEach((b, i) => {
        const s = stage(dayOf(i)),
          k = Math.round(kg(dayOf(i)));
        b.children[1].textContent = s.n;
        b.children[2].textContent = (k ? k + ' kg' : 'day ' + (dayOf(i) + 1)) + ' · ' + temp(s) + ' °C';
      });
    });
    K.fly({ t: P(72, 11, 8), th: -0.2, ph: 0.62, s: [108, 52], near: 'cal' });
    show();
  }
  K.reset = () => api.reset();
  function roomView(n, close) {
    sel = n;
    const r = R[n - 1];
    site.setRoof(true);
    ST.lroom = true;
    lampsTo(r);
    lampC();
    K.panel('', '', {
      ctl:
        range() +
        `<div class="line"><span><b id="r1"></b> air</span><span><b id="r2"></b> humidity</span><span><b id="r3"></b> ppm CO₂</span></div><div class="row"><button id="rc">${close ? 'Step back' : 'Close-up'}</button><button id="rp">Previous</button><button id="rn">Next</button></div>`,
      more:
        '<p id="rw"></p><p>' +
        BAGS.toLocaleString('en-IN') +
        ' bags: 2 stands, 4 rows wide, 8 floors, 16 bags long. The lift platform hangs on the stands, because the top floor is 18 ft up.</p>',
    });
    $('rc').onclick = () => roomView(n, !close);
    $('rp').onclick = () => roomView(((n + 4) % 6) + 1);
    $('rn').onclick = () => roomView((n % 6) + 1);
    bindDay(() => {
      const s = stage(dayOf(n - 1));
      $('info').querySelector('h2').textContent = 'Room ' + n + ' · ' + s.n;
      $('info').querySelector('p').textContent = s.x;
      $('rw').textContent = s.w;
      $('r1').textContent = temp(s) + ' °C';
      $('r2').textContent = s.rh + '%';
      $('r3').textContent = s.co;
    });
    if (close) K.fly({ t: P(r.x + 4.9, 9, 4.05), th: HP - 0.3, ph: 1.12, r: 2.7 / K.fit(), fov: 50, near: 'room' });
    else K.fly({ t: P(r.c, 19.4, 5.4), th: 0, ph: 1.5, near: 'room' }, 1);
  }
  function stands() {
    sel = 1;
    const d0 = dayOf(0);
    if (d0 < 32 || d0 >= 54) setDay(36);
    site.setRoof(false, 2);
    dim.visible = true;
    nb.visible = false;
    seen();
    K.panel(
      'Your stands: 8 floors, 4 rows',
      'Front walls hidden. Each room has 2 stands. Each stand is 4 bags wide, 8 floors high and 16 bags long.',
      {
        ctl: `<div class="line"><span><b>${BAGS.toLocaleString('en-IN')}</b> bags a room</span><span><b>${((BAGS * KG) / 1000).toFixed(1)} t</b> compost</span><span><b>18 ft</b> stand height</span></div>`,
        more: `<ul><li><b>The room had to turn.</b> Two 4 ft stands need 8 ft. In the old 9.5 ft wide room, only 1.5 ft was left to walk. Now each room is 15.4 ft wide and 19.8 ft deep.</li><li><b>Four rows need a path on both sides,</b> because an arm reaches only 2 bags deep. The side paths are 2.1 ft, which is tight. The usual advice is 3 ft.</li><li><b>Height:</b> a 1.5 ft bag needs about 2.3 ft from floor to floor, or a hand cannot pick. So the room is 21 ft high.</li><li><b>Weight:</b> each stand carries about 6 tonnes. An engineer must design the stands, floor and foundation.</li></ul>`,
      },
    );
    K.fly({ t: P(R[0].c + 1, RY + RLN, 10.2), th: 0.12, ph: 1.44, s: [16.5, 21], near: 'cal' });
  }
  function power() {
    site.setRoof(false, 1);
    nb.visible = false;
    K.panel('Power supply', '', {
      ctl: '<div class="line"><span>Now on: <b id="ps"></b></span><span><b id="pl"></b> load</span></div><div class="row"><button id="pc" aria-pressed="false"></button></div>',
      more: '<ul><li><b>Government line:</b> a cable from the pole to your meter at the front. Ask the electricity office for a three-phase connection of about 45 kW. Ask if the present transformer can carry it, or if you must pay for your own.</li><li><b>Generator:</b> 62.5 kVA in a silent cover, in the loading bay. It can run the whole farm. At full load it burns about 10 to 12 litres of diesel an hour.</li><li><b>Changeover box:</b> switches between the two by itself. It also stops generator power from going back to the pole, which can kill a lineman.</li><li><b>Exhaust pipe</b> goes above the neighbours’ roofs.</li></ul>',
    });
    $('pc').onclick = () => {
      const q = SW[11];
      q.set(!q.get());
      if (q.get()) say(q.note);
    };
    pwUI = () => {
      const b = $('pc');
      if (!b) return (pwUI = null);
      b.textContent = ST.gen ? 'Bring government power back' : 'Cut the government power';
      b.setAttribute('aria-pressed', ST.gen);
      $('ps').textContent = !ST.gen ? 'government line' : pwr ? 'generator' : 'nothing, generator is starting';
      $('pl').textContent = (pwr ? SW.reduce((a, q) => a + (q.get() ? q.w : 0), 0) / 1000 : 0).toFixed(1) + ' kW';
      gridR.visible = !ST.gen;
      genR.visible = ST.gen && pwr;
      useR.visible = pwr;
      K.touch();
    };
    pwUI();
    K.fly({ t: P(3.5, 16.5, 7), th: -0.98, ph: 1.08, s: [47, 31], near: 'pw' });
  }
  const views = [
    ['Overview', () => home()],
    ['Your stands', stands],
    ['Crop calendar', calendar],
    ['Inside a room', () => roomView(sel)],
    ['Power supply', power],
    [
      'Switch room',
      () => {
        site.setRoof(true);
        K.panel('Mushroom switch room', 'Tap a switch on the wall and watch what it does.');
        K.fly({ t: P(21.5, 13.6, 5.3), th: -HP, ph: 1.5, s: [6.6, 3.4], max: 7.3, near: 'sw' });
      },
    ],
    [
      'Packing and cooler',
      () => {
        site.setRoof(false);
        site.coolDoor.goal = 1;
        K.panel(
          'Packing and cooler',
          'Mushrooms are weighed into 200 g boxes, cooled, and passed through the hatch to the vehicle.',
          {
            more:
              '<ul><li><b>Cooler:</b> 7 × 5 ft and 7.5 ft high, at 3 to 4 °C. It holds about 300 kg.</li><li><b>With 8 floors</b> all six rooms can give about ' +
              Math.round((CROP * 6) / 60) +
              ' kg a day, so it holds only about one day. Sell daily, or make the cooler bigger.</li><li><b>Tap the cooler door</b> to open or shut it.</li></ul>',
          },
        );
        K.fly({ t: P(18.6, 5.4, 2.4), th: 0.08, ph: 0.34, s: [13.5, 12.5], near: 'pack' });
      },
    ],
    [
      'Hygiene entry',
      () => {
        site.setRoof(true);
        K.panel('Hygiene entry', 'Every worker steps in the footbath, washes hands and puts on a clean coat.', {
          more: '<ul><li><b>Air curtain</b> and strip doors keep flies out.</li><li><b>Flies and dirty shoes</b> carry disease from room to room.</li><li><b>Work order each day:</b> youngest room first, oldest room last. Never go back.</li></ul>',
        });
        K.fly({ t: P(18.4, 22.5, 3.9), th: -1.52, ph: 1.4, r: 4.7 / K.fit(), fov: K.wide() ? 66 : 84, near: 'hyg' });
      },
    ],
    [
      'Air system',
      () => {
        site.setRoof(false, 2);
        air.visible = true;
        nb.visible = false;
        K.panel(
          'How the air works',
          'Cold air comes out of the white tube, falls down the middle path, passes through the stands and rises at the sides.',
          {
            more: '<ul><li><b>Air unit:</b> one for each room, in the gallery above the passage. A 12 tonne room needs about 3 to 4 tons of cooling.</li><li><b>Why not only fans:</b> cropping needs 16 to 18 °C. On a 38 °C day a fan only moves hot air.</li><li><b>8 floors make this harder.</b> Top bags get warm and bottom bags stay wet. The air tube must be designed for this height.</li><li><b>Fresh air</b> comes from the roof through a fine filter.</li></ul>',
          },
        );
        K.fly({ t: P(R[1].c, 11, 10), th: 0.3, ph: 1.12, s: [40, 24], near: 'air' });
      },
    ],
    [
      'Clean flow',
      () => {
        site.setRoof(false);
        F(true);
        K.panel(
          'Who and what moves where',
          'Brown: new compost in. White: mushrooms out. Blue: people. Red: old compost out after steaming.',
          {
            more: '<ul><li>All six doors open on one passage, so nobody crosses one room to reach another.</li><li>Move old compost only at the end of the day, in closed sacks, then wash the passage.</li></ul>',
          },
        );
        K.fly({ t: P(56, 13, 1), th: -0.16, ph: 0.62, s: [150, 44] });
      },
    ],
    [
      'Loading bay',
      () => {
        site.setRoof(false);
        K.panel(
          'Loading bay',
          'The vehicle backs in from the road. The generator and steam boiler stand here too, near the road for diesel and service.',
          {
            more: '<ul><li><b>Hatch:</b> packed boxes go straight into the vehicle.</li><li><b>Steam boiler:</b> steams each finished room at about 65 °C.</li></ul>',
          },
        );
        K.fly({ t: P(6, 12.5, 3), th: -0.95, ph: 0.92, s: [30, 24] });
      },
    ],
    [
      'Rain water',
      () => {
        site.setRoof(true);
        rainG.visible = true;
        K.panel(
          'Rain falls inward',
          'Both roof sides slope to one steel gutter inside your plot. It runs to the road end and down a pipe. No water goes to the neighbours.',
          {
            more: '<ul><li><b>High edges:</b> the outside walls stand about 1 ft above the roof, so even wind cannot push water over.</li><li><b>Where the gutter sits:</b> above the machine gallery, not above the mushrooms. If it leaks, the crop stays dry.</li><li><b>Size:</b> 2.5 ft wide and 8 inches deep. Clean it before every rainy season, because one blocked inside gutter can flood the building.</li></ul>',
          },
        );
        K.fly({ t: P(58, 14, 12), th: -0.42, ph: 0.74, s: [128, 58] });
      },
    ],
    [
      'Roofs off',
      () => {
        site.setRoof(false);
        K.fly({ t: P(60, 12.5, 4), th: -0.12, ph: 0.6, s: [128, 44] });
      },
    ],
    [
      'From above',
      () => {
        site.setRoof(false);
        K.fly({ t: P(60, 12.5, 0), th: 0, ph: 0.02, s: [154, 40] });
      },
    ],
    [
      'From the road',
      () => {
        site.setRoof(true);
        K.eye(-30, 13, 0);
      },
    ],
    [
      'Walk through',
      () => {
        site.setRoof(true);
        busy = true;
        setDay(day);
        const r = R[0];
        r.door.goal = 1;
        ST.lroom = true;
        lampsTo(r);
        lampC();
        K.tour(
          [
            [-14, 22.4],
            [10, 22.6],
            [24, 22.6],
            [r.c - 0.6, 22.6],
            [r.c, 20],
            [r.c, 3.4],
            [r.c, 19.6],
            [r.c + 0.8, 22.6],
            [113, 22.4],
          ],
          zones,
          5.5,
        );
      },
    ],
  ];
  const vi = n => views.findIndex(v => v[0] == n),
    op = n => () => site.nav.children[vi(n)].click();
  const roomZ = R.map(r => [
    'R' + r.n,
    'Room ' + r.n,
    '15.4 × 19.8 ft inside',
    [r.c, 9],
    26,
    20,
    'Two stands, 8 floors, 4 rows wide: 1,024 bags. Own door, own air unit, own temperature.',
    [r.x, 0.33, RW, 19.8],
    () => {
      K.reset();
      roomView(r.n);
      K.mark(vi('Inside a room'));
    },
  ]);
  const zones = [
    ...roomZ,
    [
      1,
      'Loading bay',
      '13 × 25 ft',
      [5, 6],
      20,
      11,
      'Vehicle, new compost bags, generator and steam boiler, all at the road end.',
      [0, 0, 13, 25],
      op('Loading bay'),
    ],
    [
      2,
      'Generator',
      '62.5 kVA',
      [5.5, 12],
      15,
      7,
      'Starts by itself when the government power goes.',
      [1, 10, 9, 4],
      op('Power supply'),
    ],
    [
      3,
      'Packing and cooler',
      '12 × 10.6 ft',
      [18.5, 5],
      19.5,
      10,
      'Weighing, packing and a walk-in cooler. A hatch passes boxes to the vehicle.',
      [13.33, 0.33, 12, 10.6],
      op('Packing and cooler'),
    ],
    [
      4,
      'Switch room',
      '8 × 4.4 ft',
      [17.4, 13.5],
      15,
      10,
      'All switches, main panel and the climate screen. It has its own door from the bay.',
      [13.33, 11.3, 8.2, 4.4],
      op('Switch room'),
    ],
    [
      5,
      'Hygiene entry',
      '8 × 4 ft',
      [17, 22.6],
      15,
      9,
      'Footbath, hand wash and clean coats. The change room and toilet are beside it.',
      [13.33, 20.5, 8.3, 4.2],
      op('Hygiene entry'),
    ],
    [
      6,
      'Clean passage',
      '4.2 ft wide',
      [76, 22.6],
      23.4,
      7,
      'Joins all six rooms, packing and the entry. Machines and pipes run in the gallery above it.',
      [21.9, 20.5, 98, 4.2],
    ],
  ];
  function home() {
    site.setRoof(true);
    K.fly({ t: P(56, 12.5, 8), th: -0.6, ph: 1, s: [128, 62] });
  }
  const checks = `<strong>Changed after your message</strong><ul>
<li><b>Rain now falls inward.</b> Both roof sides slope to one steel gutter over the passage. Nothing goes to the neighbours.</li>
<li><b>Buildings on three sides are shown,</b> so I put no door, window or pipe on those sides. Everything comes and goes by the road.</li>
<li><b>8 floors and 4 rows on each stand,</b> 2 stands in a room, with your bag of 1 ft × 1 ft × 1.5 ft.</li>
<li><b>Rooms turned and made wider.</b> Two 4 ft stands did not fit in a 9.5 ft room. Your side passage is back, and all six rooms still fit.</li>
<li><b>Government power line, meter and a 62.5 kVA generator</b> with automatic changeover.</li>
<li><b>Second way out:</b> steps at the far end go up to the gallery and down a ladder at the road. A door at the back is not possible with a building there.</li></ul>
<strong>Still needs your decision</strong><ul>
<li><b>Compost:</b> six rooms with 1,024 bags need about 450 tonnes a year. One tunnel can make about 270. That feeds 3 to 4 rooms. Build 3 rooms first, or plan a second tunnel.</li>
<li><b>Side paths are 2.1 ft.</b> The usual advice is 3 ft. With 5 rooms in place of 6, every path becomes 3.5 ft.</li>
<li><b>Building height is about 25 ft.</b> Ask the local office if this is allowed beside the houses.</li>
<li><b>Cooling:</b> a common rule gives about 10.7 tonnes of compost for a room of this size. You will put 12.3, so the cooling must be stronger.</li></ul>
<strong>Corrected from your first drawing</strong><ul><li>Length is 120 ft, not 110.</li><li>Rooms 5 and 6 no longer open into the compost and vehicle store.</li><li>The vehicle bay is at the road end.</li><li>Each room has an air unit, because fans cannot hold 16 to 18 °C in summer.</li><li>The cooler is 7.5 ft high, not 3 ft.</li></ul>
<strong>What I assumed</strong><p>60-day crop, 12 kg of compost in a bag and 18 kg of mushrooms from 100 kg of compost. A new grower often gets 12 to 15 kg at first. Loads, pipe sizes and diesel use are estimates.</p>
<p style="margin-top:10px"><strong>Guidance used</strong><br><a href="https://www.nios.ac.in/media/documents/vocational/mushroom_production_(revised)(618)/Lesson-11.pdf">Growing house design</a>, <a href="https://www.nios.ac.in/media/documents/vocational/mushroom_production_(revised)(618)/Lesson-03.pdf">button mushroom crop steps</a>, <a href="https://extension.psu.edu/ipm-in-mushroom-production-exclusion-techniques-for-pest-control">keeping pests out</a>.</p>`;
  let sec = 0;
  const api = {
    views,
    zones,
    sw: SW,
    ok: [
      [-28, -20, 28.6, 65],
      [0.9, 19.3, 12.4, 5],
      [10.4, 9.2, 2.4, 11],
      [0.9, 0.9, 1.6, 24],
      [12.8, 20.8, 106.4, 3.5],
      [22.2, 8.2, 2.9, 13],
      [16.6, 8.2, 8, 2.4],
      [12.8, 12.2, 8.2, 3],
      [18.2, 17.6, 2.2, 4],
      ...R.flatMap(r => [
        [r.x + 6.4, 1, 2.6, 20.6],
        [r.x + 0.5, 18.3, 14.4, 1.6],
        [r.x + 0.5, 1, 1.2, 18.6],
        [r.x + 13.7, 1, 1.2, 18.6],
        [r.x + 0.5, 0.7, 14.4, 1],
      ]),
    ],
    roofG: roofs,
    inner,
    sun: [0, -82.5, 85, 55],
    cx: 0,
    cz: -82.5,
    hw: 95,
    hd: 50,
    home,
    checks,
    checkName: 'Changes (6)',
    tog: [
      {
        n: 'Air flow',
        get: () => air.visible,
        set: v => {
          air.visible = v;
        },
      },
      { n: 'Movement', get: () => flowG.visible, set: F },
      {
        n: 'Neighbours',
        get: () => nb.visible,
        set: v => {
          nb.visible = v;
          K.shadow();
        },
      },
    ],
    power: w =>
      w ? 'This load needs a generator of about ' + Math.ceil(((w / 800) * 1.2) / 2.5) * 2.5 + ' kVA.' : 'Everything is off.',
    light(on) {
      ST.yard = on;
      ST.lcor = true;
      lampC();
    },
    reset() {
      air.visible = rainG.visible = gridR.visible = genR.visible = useR.visible = dim.visible = false;
      F(false);
      nb.visible = true;
      tags.forEach(t => (t.o.visible = false));
      site.coolDoor.goal = 0;
      play = 0;
      live = null;
      pwUI = null;
      cutSel = -1;
      R[0].door.goal = 0;
      if (busy) {
        busy = false;
        setDay(day);
      }
      if (ST.lroom) {
        ST.lroom = false;
        lampC();
      }
    },
    leave() {
      this.reset();
    },
    closed() {
      play = 0;
      live = null;
      pwUI = null;
    },
    tick(dt, now) {
      seen();
      if (ST.gen && !gT) gT = now;
      const p = !ST.gen || now - gT > 2600;
      if (p !== pwr) {
        pwr = p;
        lampC();
        show();
        pwUI?.();
      }
      const ah = ST.ahu && pwr,
        ch = ST.chill && pwr;
      if (!calm) {
        if (ah && gal.visible) {
          for (const f of fans) f.rotation.z += dt * 20;
          K.touch();
        }
        if (ch && slab.visible) {
          for (const f of cfan) f.rotation.y += dt * 14;
          K.touch();
        }
      }
      const want = ah ? 1 : 0.22;
      for (const d of ductM)
        if (Math.abs((d.k ?? 1) - want) > 0.004) {
          d.k = (d.k ?? 1) + (want - (d.k ?? 1)) * Math.min(1, dt * 2.2);
          d.geometry.type == 'CircleGeometry' ? d.scale.set(0.68, 0.68 * d.k, 1) : d.scale.set(1, 1, d.k);
          d.position.y = 19.4 + (1 - d.k) * 0.5;
          K.touch();
        }
      const w = ah && ch ? 0 : 1;
      if (Math.abs(warm - w) > 0.004) {
        warm += (w - warm) * Math.min(1, dt * (w ? 0.09 : 0.5));
        if (now - sec > 700) {
          sec = now;
          show();
        }
      }
      smoke.step(now, dt, ST.gen && pwr);
      steam.step(now, dt, ST.steam && pwr, j => {
        const d = dayOf((j / 4) | 0);
        return d >= 56 && d < 58;
      });
      fog.step(now, dt, ST.hum && ah, j => dayOf((j / 3) | 0) < 56);
      if (play) {
        play += dt;
        if (play > 1.7) {
          play = 1;
          setDay(day + 1);
        }
        K.touch();
      }
      if (flowG.visible) K.walkers(walkP, now, P);
      if (air.visible || flowG.visible || rainG.visible || gridR.visible || genR.visible || useR.visible) K.flow(now);
    },
  };
  setDay(36);
  lampC();
  return api;
};
