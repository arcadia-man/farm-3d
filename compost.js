// Compost yard, 70 x 70 ft. Raw stores on the north, one covered lane, bunkers and tunnel on the south.
// Plan feet: x runs east from the road, y runs south from the north edge, h is height.
window.buildCompost = K => {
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
    tunF = G(),
    tunT = G(),
    cleanT = G(),
    plantT = G(),
    air = G(),
    flowG = G(),
    rainG = G(),
    loader = G(),
    gridR = G();
  const B = (m, x, y, h, w, d, t, g = main, sh = true) => box(g, m, x, y, h, w, d, t, sh),
    C = (ge, m, x, y, h, a, b, c, rx = 0, ry = 0, rz = 0, g = main) =>
      part(g, ge, m, ...P(x, y, h).toArray(), a, b, c, rx, ry, rz),
    L = (m, a, b, r, g = main) => rod(g, m, P(...a), P(...b), r),
    HP = Math.PI / 2;

  // ---------- surfaces ----------
  const straws = (g, w, h, n, cols, a0, a1) => {
    for (let i = 0; i < n; i++) {
      g.strokeStyle = cols[(rnd() * cols.length) | 0];
      g.lineWidth = 0.7 + rnd() * 1.3;
      g.beginPath();
      const x = rnd() * w,
        y = rnd() * h,
        a = rnd() * 6.3,
        l = a0 + rnd() * a1;
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
  };
  const heapT = (bg, cols, dots) =>
    tex(512, 512, 5, (g, w, h) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      blotch(g, w, h, 26, ['#00000022', '#ffffff10'], 30, 90);
      straws(g, w, h, 7000, cols, 4, 16);
      if (dots) speck(g, w, h, dots, ['#e9e4d8', '#cfc6b4'], 3);
    });
  const wetT = tex(1024, 1024, 18, (g, w, h) => {
    g.fillStyle = '#8f8a7e';
    g.fillRect(0, 0, w, h);
    speck(g, w, h, 22000, ['#88837789', '#99948789', '#7d786c89'], 3);
    blotch(g, w, h, 26, ['#5f594b44', '#6a624f33', '#a29c8e33'], 40, 150);
    straws(g, w, h, 500, ['#b99a55', '#8a6d3a', '#d3b56a'], 4, 14);
  });
  const pufT = tex(512, 512, 6.6, (g, w, h) => {
    g.fillStyle = '#edf1ef';
    g.fillRect(0, 0, w, h);
    for (const x of [0, 256]) {
      g.fillStyle = '#b9c3c1';
      g.fillRect(x, 0, 4, h);
      g.fillStyle = '#fff';
      g.fillRect(x + 4, 0, 3, h);
      for (let i = 1; i < 4; i++) {
        g.fillStyle = '#e3e9e7';
        g.fillRect(x + i * 64, 0, 2, h);
      }
    }
  });
  const baleT = tex(512, 256, 3.9, (g, w, h) => {
    g.fillStyle = '#c39c4e';
    g.fillRect(0, 0, w, h);
    straws(g, w, h, 4200, ['#dcbc6e', '#a57f38', '#eed391', '#8d6a2c', '#cfab5b'], 8, 30);
    for (const y of [62, 190]) {
      g.fillStyle = '#5b4a22aa';
      g.fillRect(0, y, w, 5);
      g.fillStyle = '#e9e2c8';
      g.fillRect(0, y, w, 2);
    }
  });
  const corT = tex(64, 64, 2, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, 0);
    ['#3f6b5a', '#8fbfa9', '#6a9c87', '#34594b', '#3f6b5a'].forEach((c, i) => q.addColorStop(i / 4, c));
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
  });
  Object.assign(mt, {
    puf: mt.puf || M({ map: pufT, roughness: 0.42 }),
    epoxyC: M({ color: '#8fa89b', roughness: 0.3 }),
    ss: mt.ss || M({ color: '#d6dcde', roughness: 0.24, metalness: 0.75 }),
    galv: mt.galv || M({ color: '#aeb8ba', roughness: 0.5, metalness: 0.12 }),
    yel: M({ color: '#e0a51c', roughness: 0.42 }),
    foil: mt.foil || M({ color: '#1c2022', roughness: 0.7 }),
    foam: mt.foam || M('#2f6f9e'),
    lane: M({ map: wetT, roughness: 0.55 }),
    bale: M({ map: baleT }),
    c0: M({ map: heapT('#a9813a', ['#cfa650', '#8a672a', '#dfbd6d', '#6f5121']) }),
    c1: M({ map: heapT('#7d5a2c', ['#a77d40', '#5d421e', '#c09650', '#4a3417']) }),
    c2: M({ map: heapT('#5d4123', ['#80603a', '#432d17', '#97744a', '#352311']) }),
    c3: M({ map: heapT('#432e1b', ['#64492c', '#2f1f12', '#785a38', '#231710']) }),
    c4: M({ map: heapT('#3b2819', ['#5a4129', '#2a1c11', '#6d5134'], 1500) }),
    man: M({ map: heapT('#6b5a44', ['#87755b', '#4e4030', '#9a896c', '#3d3125', '#c7b58f'], 900) }),
    peat: M({ map: heapT('#3d2a1e', ['#573f2d', '#2a1c13']) }),
    sackW: M({ color: '#eceade', roughness: 0.85 }),
    sackB: M({ color: '#dfe7ee', roughness: 0.8 }),
    bagC: M({ color: '#4a3524', roughness: 0.5 }),
    strip2: new T.MeshStandardMaterial({
      color: '#e6eecb',
      transparent: true,
      opacity: 0.3,
      roughness: 0.1,
      side: T.DoubleSide,
      depthWrite: false,
    }),
    glass2: new T.MeshStandardMaterial({
      color: '#cfe6ee',
      transparent: true,
      opacity: 0.28,
      roughness: 0.05,
      depthWrite: false,
    }),
    flame: new T.MeshBasicMaterial({ color: '#ff9a3c' }),
    yL: new T.MeshBasicMaterial({ color: '#fff' }),
    yC: new T.MeshBasicMaterial({ color: '#fff' }),
    yU: new T.MeshBasicMaterial({ color: '#9d8cff' }),
    sheetG: M({ map: corT, bumpMap: corT, bumpScale: 1.5, roughness: 0.5, side: T.DoubleSide }),
  });
  const heap = (m, x, y, h, w, d, t, g, { front = 0, back = 0, side = 0, rough = 0.35 } = {}) => {
    const n = Math.ceil(w * 1.6),
      k = Math.ceil(d * 1.6),
      b = new T.BoxGeometry(w, t, d, n, Math.ceil(t * 1.2), k),
      p = b.attributes.position,
      u = b.attributes.uv,
      N = b.attributes.normal,
      no = (X, Y, Z) =>
        Math.sin(X * 1.7 + Y * 0.9 + x) * Math.cos(Z * 1.9 - Y * 0.7 + y) * 0.55 +
        Math.sin(X * 4.3 + Z * 3.7 + Y * 2.9) * 0.3 +
        Math.sin(X * 9.1 - Z * 8.3 + Y * 6.1) * 0.15;
    for (let i = 0; i < p.count; i++) {
      const X = p.getX(i),
        Y = p.getY(i),
        Z = p.getZ(i),
        f = (Y + t / 2) / t,
        hs = Math.min(1, front ? (d / 2 - Z * -1 - 0) / front + 0.02 : 1, back ? (d / 2 - Z) / back + 0.02 : 1),
        ws = side ? Math.min(1, (w / 2 - Math.abs(X)) / side + 0.02) : 1,
        H = t * Math.min(hs, ws) * f;
      const q = no(X, Y, Z) * rough * (f > 0.02 ? 1 : 0);
      const a = Math.abs(N.getY(i)) > 0.5 ? [X, Z] : Math.abs(N.getX(i)) > 0.5 ? [Z, Y] : [X, Y];
      u.setXY(i, a[0] / 5, a[1] / 5);
      p.setXYZ(
        i,
        X + (Math.abs(X) > w / 2 - 0.01 ? 0 : q * 0.4),
        -t / 2 + Math.max(0, H + q * f),
        Z + (Z < -d / 2 + 0.01 ? q * 0.5 : 0),
      );
    }
    b.computeVertexNormals();
    const o = new T.Mesh(b, mt[m]);
    o.position.copy(P(x + w / 2, y + d / 2, h + t / 2));
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  };

  // ---------- ground, boundary, gates ----------
  B('lane', 0, 0, -0.6, 70, 70, 0.6, main, false);
  B('fYard', -13, 33, -0.6, 13, 34, 0.55, main, false);
  const wall = (m, x, y, w, d, t, h = 0, g = main) => B(m, x, y, h, w, d, t, g),
    BW = [
      [0, 0, 70, 0.75],
      [0, 0.75, 0.75, 34.45],
      [0, 50.1, 0.75, 5.4],
      [0, 64.5, 0.75, 4.75],
      [69.25, 0.75, 0.75, 68.5],
      [0, 69.25, 70, 0.75],
    ];
  for (const [x, y, w, d] of BW) {
    wall('brick', x, y, w, d, 9);
    B('conc', x - 0.05, y - 0.05, 9, w + 0.1, d + 0.1, 0.2);
  }
  for (const y of [35.2, 50]) B('brick', -0.15, y, 0, 1.1, 1, 11);
  for (const y of [35.2, 50]) B('conc', -0.3, y - 0.1, 11, 1.4, 1.2, 0.3);
  const gate = (x, y, len, dir) => {
    const g = new T.Group();
    g.position.copy(P(x, y, 0.25));
    main.add(g);
    const a = (X, Y, w, h, t = 0.14) => {
      const o = new T.Mesh(geo.cube, mt.green);
      o.position.set(0, Y, X * dir);
      o.scale.set(t, h, w);
      o.castShadow = true;
      g.add(o);
    };
    a(len / 2, 0.1, len, 0.16);
    a(len / 2, 7.6, len, 0.16);
    a(len / 2, 3.9, len, 0.12);
    for (let i = 0; i <= 8; i++) a((i * len) / 8, 3.85, 0.1, 7.5, 0.08);
    return g;
  };
  gate(0.4, 36.3, 6.7, 1).rotation.y = -1.45;
  gate(0.4, 49.9, 6.7, -1).rotation.y = 1.45;
  sign('COMPOST YARD', -0.14, 24, 6.6, 11, 1.4, -HP, '#5a3d1c', '#fff', 0, main);
  sign('No smoking. No open flame.', -0.14, 10, 6.4, 9, 0.9, -HP, '#b8321f', '#fff', 0, main);
  // platform scale at the gate
  B('steel', 2, 37.2, 0.01, 6.5, 5, 0.1);
  B('dark', 2.2, 37.4, 0.1, 6.1, 4.6, 0.03);
  L('steel', [1.6, 37, 0], [1.6, 37, 4], 0.07);
  B('dark', 1.3, 36.95, 4, 0.7, 0.15, 0.5);
  sign('0412 kg', 1.65, 37.13, 4.25, 0.62, 0.32, 0, '#0d2015', '#5dff8b', 0, main);

  // ---------- stores on the north ----------
  wall('conc', 11.25, 0.75, 0.6, 33.2, 8);
  wall('brick', 58.6, 0.75, 0.6, 33.2, 12);
  wall('brick', 11.25, 0.75, 0.6, 33.2, 4.5, 8);
  for (const x of [0.75, 11.25, 27.3, 43, 58.6, 68.7])
    for (const y of [1, 17, 33.6]) L('steel', [x + 0.25, y, 0], [x + 0.25, y, y < 2 ? 21.4 : y < 20 ? 19.7 : 17.4], 0.2);
  heap('man', 1, 1, 0, 10, 15, 5.6, main, { front: 0, back: 4.5, side: 1.2, rough: 0.5 });
  heap('man', 2.4, 22.4, 0, 5.6, 5, 2.3, main, { front: 2, back: 2, side: 1.8, rough: 0.4 });
  {
    const bw = 3.86,
      bd = 2.9,
      bh = 1.95,
      x0 = 12.35,
      y0 = 1.7,
      nx = 12,
      ny = 10,
      nz = 8,
      top = (i, j) => Math.max(2, Math.min(nz, j < 7 ? nz - (i > 9 && j > 4 ? 2 : 0) : nz - (j - 6) * 2 - (i % 5 == 0 ? 1 : 0)));
    B('bale', x0, y0, 0, nx * bw, 6 * bd, nz * bh - 0.3);
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const t = top(i, j);
        for (let k = 0; k < t; k++) {
          const vis =
            k == t - 1 ||
            j == ny - 1 ||
            (j + 1 < ny && top(i, j + 1) <= k) ||
            (i && top(i - 1, j) <= k) ||
            (i < nx - 1 && top(i + 1, j) <= k);
          if (vis)
            C(
              'bale',
              'bale',
              x0 + (i + 0.5) * bw + rnd() * 0.12,
              y0 + (j + 0.5) * bd + rnd() * 0.14,
              (k + 0.5) * bh,
              bw * 0.985,
              bh * 0.97,
              bd * 0.97,
              0,
              (rnd() - 0.5) * 0.03,
              0,
            );
        }
      }
  }
  geo.bale = (() => {
    const b = new T.BoxGeometry(1, 1, 1),
      u = b.attributes.uv;
    for (let i = 0; i < 24; i++) {
      const f = i >> 2;
      u.setXY(i, u.getX(i) * (f == 0 || f == 1 ? 0.74 : 1), u.getY(i) * (f == 2 || f == 3 ? 1.4 : 1));
    }
    return b;
  })();
  for (let i = 0; i < 26; i++)
    C('cube', 'straw', 13 + rnd() * 44, 31.5 + rnd() * 3, 0.05, 0.5 + rnd(), 0.05, 0.3 + rnd() * 0.5, 0, rnd() * 3);
  const sacks = (m, x, y, nx, ny, n) => {
    B('wood', x - 0.1, y - 0.1, 0.1, nx * 2.7 + 0.2, ny * 1.75 + 0.2, 0.3);
    for (let k = 0; k < n; k++)
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < ny; j++)
          C(
            'ball',
            m,
            x + (i + 0.5) * 2.7 + rnd() * 0.1,
            y + (j + 0.5) * 1.75,
            0.62 + k * 0.44,
            1.42,
            0.28,
            0.92,
            0,
            (rnd() - 0.5) * 0.1,
          );
  };
  sacks('sackW', 60.2, 2, 3, 3, 8);
  sacks('sackW', 60.2, 9, 3, 2, 5);
  sacks('sackB', 60.4, 19.5, 2, 3, 5);
  sign('GYPSUM', 64.6, 1.3, 7.2, 4, 0.8, 0, '#24201f', '#fff', 0, main);
  for (let i = 0; i < 7; i++) {
    L('steel', [59.6 + i * 1.5, 18.4, 0], [59.6 + i * 1.5, 18.4, 6], 0.05);
  }
  L('steel', [59.3, 18.4, 6], [69, 18.4, 6], 0.06);
  L('steel', [59.3, 18.4, 3], [69, 18.4, 3], 0.05);
  sign('UREA: keep dry, keep locked', 63.8, 18.3, 4.6, 5.4, 0.7, 0, '#22628c', '#fff', 0, main);
  B('steel', 66.3, 19.4, 0, 2.6, 6, 0.12);
  B('steel', 66.3, 19.4, 3, 2.6, 6, 0.12);
  B('steel', 66.3, 19.4, 5.6, 2.6, 6, 0.12);
  for (const y of [19.4, 25.3]) for (const x of [66.3, 68.8]) L('steel', [x, y, 0], [x, y, 6.6], 0.06);
  for (let i = 0; i < 4; i++) {
    C('cyl', 'blue', 67.6, 20.3 + i * 1.4, 3.75, 0.42, 1.2, 0.42);
    C('cyl', 'red', 67.6, 20.3 + i * 1.4, 0.7, 0.42, 1.1, 0.42);
  }
  for (let i = 0; i < 4; i++) {
    L('wood', [60 + i * 0.55, 33.2, 0.1], [59.5 + i * 0.55, 32.4, 5.2], 0.05);
    B(i % 2 ? 'steel' : 'dark', 59.85 + i * 0.55, 33.05, 0.05, 0.5, 0.1, 0.8);
  }
  // fire points
  const ext = (x, y) => {
    C('cyl', 'red', x, y, 2.4, 0.24, 1.4, 0.24);
    C('cone', 'dark', x, y, 3.25, 0.12, 0.3, 0.12);
  };
  for (const [x, y] of [
    [11.55, 34.3],
    [58.9, 34.3],
    [37.9, 51.7],
    [58.9, 51.6],
  ])
    ext(x, y);
  for (const x of [27.55, 43.25]) {
    B('red', x - 0.7, 33.9, 2.2, 1.9, 0.55, 2.2);
    C('tyre', 'dark', x + 0.25, 34.5, 3.3, 0.62, 0.62, 0.6);
    L('red', [x + 0.25, 33.9, 0], [x + 0.25, 33.9, 2.2], 0.1);
  }
  L('red', [0.95, 34.6, 8.4], [58.9, 34.6, 8.4], 0.12);

  // ---------- bunkers: soaking, phase 1, phase 1, turning ----------
  const BX = [47.05, 38.55, 30.05, 21.55],
    Y0 = 52,
    YB = 64;
  for (const x of [21.05, 29.55, 38.05, 46.55, 55.05]) wall('conc', x, Y0 - 0.2, 0.5, 12.2, 10);
  wall('conc', 21.05, YB, 34.5, 0.5, 10);
  for (const x of BX)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 10; j++) C('cyl', 'dark', x + 1.1 + i * 1.93, Y0 + 1 + j * 1.15, 0.03, 0.09, 0.05, 0.09);
  B('dark', 21, 51.1, 0.01, 34.6, 0.55, 0.04);
  for (let i = 0; i < 58; i++) B('steel', 21.1 + i * 0.59, 51.1, 0.03, 0.08, 0.55, 0.05);
  ['0 · Soaking', '1 · Phase 1', '2 · Phase 1', '3 · Turning'].forEach((t, i) =>
    sign(
      'BUNKER ' + t,
      BX[i] + 4,
      51.73,
      9.2,
      6.4,
      0.86,
      Math.PI,
      ['#22628c', '#5a3d1c', '#5a3d1c', '#7a5a18'][i],
      '#fff',
      0,
      main,
    ),
  );
  // stop logs hold the open front
  const logs = BX.map((x, i) => {
    const g = new T.Group();
    main.add(g);
    for (let k = 0; k < 5; k++) {
      const o = new T.Mesh(geo.cube, mt.wood);
      o.position.copy(P(x + 4, Y0 - 0.02, 0.55 + k * 0.86));
      o.scale.set(8, 0.8, 0.2);
      o.castShadow = o.receiveShadow = true;
      g.add(o);
    }
    return g;
  });
  const HH = [7.6, 8.4, 8.2, 7.6],
    heaps = HH.map((t, i) => heap('c' + i, BX[i] + 0.05, 52.2, 0, 7.9, 11.7, t, main, { rough: 0.6 - i * 0.05 }));
  // alley behind the bunkers: blowers, floor ducts, leachate pit
  const wheels = [];
  const blower = (x, y, h, s, g = main) => {
    B('conc', x - 1.3 * s, y - 1 * s, h, 2.6 * s, 2 * s, 0.35, g);
    C('cyl', 'foam', x, y, h + 1.55 * s, 1.1 * s, 0.85 * s, 1.1 * s, HP, 0, 0, g);
    C('cube', 'foam', x + 0.7 * s, y, h + 2.45 * s, 0.9 * s, 0.9 * s, 0.8 * s, 0, 0, 0, g);
    C('cyl', 'dark', x, y + 0.95 * s, h + 1.3 * s, 0.45 * s, 1.1 * s, 0.45 * s, HP, 0, 0, g);
    const w = new T.Group();
    w.position.copy(P(x, y - 0.46 * s, h + 1.55 * s));
    g.add(w);
    const r = new T.Mesh(new T.TorusGeometry(0.62 * s, 0.07 * s, 8, 24), mt.dark);
    w.add(r);
    const v = new T.Group();
    for (let i = 0; i < 6; i++) {
      const o = new T.Mesh(geo.cube, mt.steel);
      o.scale.set(0.1 * s, 0.55 * s, 0.05);
      o.position.set(Math.sin(i * 1.047) * 0.3 * s, Math.cos(i * 1.047) * 0.3 * s, 0);
      o.rotation.z = -i * 1.047;
      v.add(o);
    }
    w.add(v);
    return v;
  };
  for (const i of [1, 2, 3]) {
    const x = BX[i] + 3.2;
    wheels.push(blower(x, 66.7, 0, 1));
    L('galv', [x + 0.7, 66.7, 2.9], [x + 2.2, 66.7, 2.9], 0.4);
    L('galv', [x + 2.2, 66.7, 2.9], [x + 2.2, 65.4, 1], 0.4);
    L('galv', [x + 2.2, 65.4, 1], [x + 2.2, 63.8, 0.1], 0.4);
  }
  B('conc', 46.7, 64.8, 0.01, 8.6, 4.2, 0.35);
  B('water', 47.1, 65.2, 0.2, 7.8, 3.4, 0.1);
  C('cube', 'muck', 51, 66.9, 0.31, 7.8, 0.02, 3.4);
  for (let i = 0; i < 16; i++) B('steel', 47 + i * 0.5, 65.1, 0.36, 0.07, 3.6, 0.06);
  C('cyl', 'foam', 53.9, 68.2, 1, 0.35, 1.2, 0.35, 0, 0, HP);
  C('cyl', 'foam', 54.8, 68.2, 1, 0.5, 0.35, 0.5, 0, 0, HP);
  L('pvc', [54.8, 68.2, 1.4], [54.8, 68.2, 10.6], 0.12);
  L('pvc', [54.8, 68.2, 10.6], [51, 63.2, 10.6], 0.12);
  L('pvc', [51, 63.2, 10.6], [51, 53.6, 10.6], 0.12);
  for (let i = 0; i < 5; i++) L('pvc', [51, 54.5 + i * 2, 10.6], [51, 54.5 + i * 2, 10.1], 0.06);
  sign('BROWN WATER PIT', 51, 69.2, 3.4, 4.6, 0.7, Math.PI, '#59431f', '#fff', 0, main);
  const drip = puffs(
    inner,
    Array.from({ length: 5 }, (_, i) => [51, 54.5 + i * 2, 10]),
    7,
    { rise: -2.6, spread: 1.4, size: 1.5, life: 900, op: 0.5, col: '#8a6a3c' },
  );

  // ---------- pasteurising tunnel ----------
  const TX = 12.35;
  B('puf', TX, Y0, 0, 0.35, 12.35, 11);
  B('puf', TX + 8.35, Y0, 0, 0.35, 12.35, 11);
  B('conc', TX + 0.35, Y0, 0, 8, 12.35, 0.15);
  B('puf', TX, Y0 + 12, 8.2, 8.7, 0.35, 2.8);
  for (const x of [TX, TX + 7.15]) B('puf', x, Y0 + 12, 0, 1.5, 0.35, 8.2);
  for (let i = 0; i < 26; i++) B('conc', TX + 0.4, Y0 + 0.35 + i * 0.45, 1.35, 7.9, 0.3, 0.28, main);
  for (let i = 0; i < 4; i++) B('conc', TX + 1.2 + i * 2, Y0 + 0.3, 0.1, 0.3, 11.4, 1.25);
  B('puf', TX, Y0 - 0.02, 8.6, 8.7, 0.35, 2.4, tunF);
  B('puf', TX, Y0 - 0.02, 0, 0.4, 0.35, 8.6, tunF);
  B('puf', TX + 8.3, Y0 - 0.02, 0, 0.4, 0.35, 8.6, tunF);
  sign('TUNNEL · Phase 2', TX + 4.35, Y0 - 0.06, 9.9, 6.6, 0.9, Math.PI, '#8f2f1c', '#fff', 0, tunF);
  B('puf', TX, Y0, 11, 8.7, 12.35, 0.4, tunT);
  const mkDoor = (x, y, w, h, sgn, by) => {
    const g = new T.Group();
    g.position.copy(P(x, y, 0.1));
    main.add(g);
    const a = (m, X, Y, Z, A, b, c) => {
      const o = new T.Mesh(geo.cube, mt[m]);
      o.position.set(X, Y, Z);
      o.scale.set(A, b, c);
      o.castShadow = o.receiveShadow = true;
      g.add(o);
    };
    a('puf', (sgn * w) / 2, h / 2, 0, w - 0.05, h, 0.35);
    a('ss', (sgn * w) / 2, 0.6, -0.19, w - 0.2, 1, 0.02);
    a('ss', (sgn * w) / 2, 0.6, 0.19, w - 0.2, 1, 0.02);
    for (const z of [-0.24, 0.24]) a('ss', sgn * (w - 0.35), 4, z, 0.14, 1.6, 0.1);
    for (const Y of [1.2, h - 1.2]) a('steel', sgn * 0.2, Y, -0.2, 0.5, 0.25, 0.08);
    const o = { g, at: 0, by, k: 0, goal: 0 };
    site.hinges.push(o);
    return o;
  };
  const dA = [mkDoor(TX + 0.4, Y0 + 0.15, 3.95, 8.5, 1, 1.75), mkDoor(TX + 8.3, Y0 + 0.15, 3.95, 8.5, -1, -1.75)],
    dB = mkDoor(TX + 1.5, Y0 + 12.17, 5.65, 8.1, 1, -1.6);
  const tun = (on, b) => {
    if (on && b && dA[0].goal) say('Shut the front door first. Both doors must never be open together.');
    else if (on && !b && dB.goal) say('Shut the back door first. Both doors must never be open together.');
    else {
      if (b) dB.goal = on;
      else dA.forEach(d => (d.goal = on));
      say(
        on
          ? b
            ? 'Clean door open: finished compost comes out here.'
            : 'Loading door open: compost from bunker 3 goes in here.'
          : 'Tunnel door shut.',
      );
    }
  };
  hit(main, TX + 0.4, Y0 - 0.3, 0.1, 8, 0.9, 8.5, () => tun(dA[0].goal ? 0 : 1, 0), 60);
  hit(main, TX + 1.55, Y0 + 11.9, 0.1, 5.6, 0.8, 8, () => tun(dB.goal ? 0 : 1, 1), 40);
  const tunC = heap('c4', TX + 0.4, Y0 + 0.45, 1.63, 7.9, 11.3, 6.4, main, { rough: 0.25 });
  for (const [y, h] of [
    [54, 5],
    [58, 4],
    [61, 6],
  ])
    L('chrome', [TX + 4 + (y % 3), y, h], [TX + 4 + (y % 3), y, 8.6], 0.04);
  B('ss', TX + 1.2, Y0 + 4.4, 11.4, 6.2, 4.6, 2.7, tunT);
  wheels.push(blower(TX + 4, Y0 + 10.4, 11.4, 0.95, tunT));
  L('galv', [TX + 4, Y0 + 8.9, 13], [TX + 4, Y0 + 10, 13], 0.6, tunT);
  B('white', TX + 1.4, Y0 + 1.2, 11.4, 2.4, 2.4, 2, tunT);
  B('galv', TX + 1.35, Y0 + 1.15, 11.7, 2.5, 0.05, 1.4, tunT);
  L('galv', [TX + 2.6, Y0 + 3.5, 12.5], [TX + 2.6, Y0 + 4.6, 12.5], 0.5, tunT);
  B('galv', TX + 5.4, Y0 + 1.4, 11.4, 1.8, 1.8, 1.4, tunT);
  for (let i = 0; i < 4; i++) B('dark', TX + 5.38, Y0 + 1.35, 11.6 + i * 0.28, 1.84, 0.05, 0.1, tunT);
  L('galv', [TX + 8, Y0 + 9.6, 12], [TX + 8, Y0 + 9.6, 11], 0.5, tunT);
  L('cloth', [62.8, 61, 8.6], [62.8, 61, 11.9], 0.12);
  L('cloth', [62.8, 61, 11.9], [62.8, 55.6, 11.9], 0.12);
  L('cloth', [62.8, 55.6, 11.9], [TX + 7.15, 55.6, 11.9], 0.12);
  C('tyre', 'red', 24.5, 55.6, 12.35, 0.36, 0.36, 0.5, HP);
  L('steel', [24.5, 55.6, 11.9], [24.5, 55.6, 12.35], 0.05);
  sign('Fresh-air filter', TX + 2.6, Y0 + 1.12, 13.1, 2.3, 0.35, Math.PI, '#fff', '#1d3a2a', 0, tunT);

  // ---------- clean spawning and bagging room ----------
  B('epoxyC', 0.75, 52.35, 0, 11.6, 16.9, 0.04, main, false);
  B('epoxyC', 12.3, 64.4, 0, 8.4, 4.85, 0.04, main, false);
  B('puf', 0.75, Y0, 0, 2.25, 0.35, 11);
  B('puf', 3, Y0, 0, 5.5, 0.35, 3.6);
  B('puf', 3, Y0, 7, 5.5, 0.35, 4);
  B('puf', 8.5, Y0, 0, 3.85, 0.35, 11);
  B('glass2', 3, Y0 + 0.12, 3.6, 5.5, 0.1, 3.4, main, false);
  B('puf', 20.7, 64.35, 0, 0.35, 4.9, 11);
  B('puf', 0.76, 52.3, 9.2, 0.12, 16.9, 1.8);
  B('puf', 0.75, 64.35, 11, 20.3, 4.9, 0.35, cleanT);
  B('puf', 0.75, Y0, 11, 11.6, 12.35, 0.35, cleanT);
  B('conc', -0.06, 55.3, 9.2, 0.87, 9.4, 1.5);
  for (const y of [55.2, 64.3]) B('brick', -0.06, y, 0, 0.87, 0.4, 9.3);
  for (let i = 0; i < 15; i++) B('galv', -0.24, 55.6, 9.2 - i * 0.09, 0.2, 8.7, 0.08);
  C('cyl', 'galv', -0.1, 59.95, 9.6, 0.42, 8.7, 0.42, HP);
  sign('CLEAN GATE: finished bags only', -0.3, 59.95, 10.4, 8.4, 0.95, -HP, '#1d5f3a', '#fff', 0, main);
  for (let i = 0; i < 22; i++) B('strip2', 0.8 + (i % 2) * 0.05, 55.7 + i * 0.39, 0.1, 0.03, 0.43, 8.9, main, false);
  B('foam', 1, 56, 0.04, 1.5, 8, 0.1);
  const tb = (x, y, w, d) => {
    B('ss', x, y, 2.9, w, d, 0.1);
    for (const a of [0.1, w - 0.2]) for (const b of [0.1, d - 0.2]) B('ss', x + a, y + b, 0, 0.1, 0.1, 2.9);
    B('ss', x + 0.1, y + 0.1, 0.8, w - 0.2, d - 0.2, 0.05);
  };
  tb(8.2, 57.4, 3.6, 6.4);
  const heapC = heap('c4', 8.4, 57.7, 3, 3.2, 3.7, 0.7, inner, { front: 0.8, back: 0.8, side: 0.7, rough: 0.12 });
  B('ss', 8.6, 61.8, 3, 1.2, 1.2, 0.2);
  B('dark', 8.6, 62.9, 3, 0.9, 0.08, 0.7);
  sign('12.0 kg', 9.05, 62.89, 3.35, 0.7, 0.3, Math.PI, '#0d2015', '#5dff8b', 0, main);
  C('cyl', 'bagC', 9.2, 62.4, 3.85, 0.44, 1.2, 0.44);
  // bags appear one by one while a batch is being packed
  const NB = 60,
    bagA = new T.InstancedMesh(new T.CylinderGeometry(0.47, 0.44, 1.25, 12), mt.bagC, NB),
    bagW = new T.InstancedMesh(new T.CylinderGeometry(0.485, 0.475, 0.12, 12), mt.white, NB);
  {
    const m = new T.Matrix4();
    for (let i = 0; i < NB; i++) {
      const k = (i / 20) | 0,
        a = i % 5,
        b = ((i % 20) / 5) | 0;
      m.setPosition(P(2.6 + a * 1.0, 64.7 + b * 1.0, 0.88 + k * 1.32));
      bagA.setMatrixAt(i, m);
      m.setPosition(P(2.6 + a * 1.0, 64.7 + b * 1.0, 1.5 + k * 1.32));
      bagW.setMatrixAt(i, m);
    }
    for (const o of [bagA, bagW]) {
      o.castShadow = o.receiveShadow = true;
      o.frustumCulled = false;
      main.add(o);
    }
  }
  B('wood', 2, 64.2, 0.05, 5.2, 4.6, 0.2);
  B('white', 9.7, 52.6, 0, 2.4, 2.2, 6.2);
  B('steel', 10.85, 54.82, 3, 0.08, 0.1, 1);
  sign('SPAWN 2 °C', 10.9, 54.83, 5.3, 1.8, 0.4, 0, '#22628c', '#fff', 0, main);
  sacks('sackB', 3.2, 52.7, 2, 1, 4);
  sign('Cocopeat casing, steamed', 5.9, 52.42, 7.6, 4.6, 0.6, 0, '#1d5f3a', '#fff', 0, main);
  B('ss', 4.6, 57.6, 9.3, 2.6, 2.6, 1.7, cleanT);
  B('white', 4.8, 57.8, 9.25, 2.2, 2.2, 0.06, cleanT);
  L('yC', [2, 63.4, 10.8], [10, 63.4, 10.8], 0.09);
  L('yC', [3, 55.6, 10.8], [8, 55.6, 10.8], 0.09);
  L('yC', [13.6, 66.8, 10.8], [19.6, 66.8, 10.8], 0.09);
  for (const y of [55.4, 60.4]) L('yU', [12, y, 9.4], [12, y + 2.4, 9.4], 0.07);
  B('ss', 10.9, 66.2, 0, 1.1, 2.4, 3);

  // ---------- control room, boiler, water ----------
  const PX = 58.7,
    PW = 10.55;
  B('conc', PX, Y0, 0, PW, 17.25, 0.15);
  wall('wash', PX, Y0, PW, 0.35, 10);
  for (const [a, b] of [
    [52.35, 53.2],
    [56.2, 58.6],
    [61.6, 64],
    [67, 69.25],
  ])
    wall('wash', PX, a, 0.35, b - a, 10);
  for (const [a, b] of [
    [53.2, 3],
    [58.6, 3],
    [64, 3],
  ])
    B('wash', PX, a, 7, 0.35, b, 3);
  for (const y of [57.8, 63.2]) wall('wash', PX + 0.35, y, PW - 0.35, 0.35, 10);
  B('conc', PX - 0.2, Y0 - 0.2, 10, PW + 0.2, 17.6, 0.4, plantT);
  // boiler
  C('cyl', 'galv', 66.4, 60.6, 3.3, 1.55, 4.6, 1.55, 0, 0, HP);
  for (const x of [64.6, 66.4, 68.2]) C('cyl', 'ss', x, 60.6, 3.3, 1.58, 0.12, 1.58, 0, 0, HP);
  C('cyl', 'dark', 64.02, 60.6, 3.3, 1.3, 0.14, 1.3, 0, 0, HP);
  C('cyl', 'flame', 63.93, 60.6, 2.9, 0.42, 0.05, 0.42, 0, 0, HP);
  for (const x of [65, 67.8]) B('steel', x, 59.4, 0.15, 0.3, 2.4, 1.7);
  L('galv', [67.6, 60.6, 4.8], [67.6, 60.6, 25.6], 0.36);
  C('cyl', 'galv', 67.6, 60.6, 26.1, 0.62, 0.9, 0.62);
  C('cone', 'galv', 67.6, 60.6, 26.8, 0.75, 0.5, 0.75);
  for (let i = 0; i < 9; i++)
    C('cube', 'steel', 67.6 + Math.cos(i * 0.7) * 0.62, 60.6 + Math.sin(i * 0.7) * 0.62, 26.1, 0.05, 0.8, 0.05);
  L('cloth', [65.4, 60.6, 4.8], [65.4, 60.6, 8.6], 0.12);
  L('cloth', [65.4, 60.6, 8.6], [62.8, 61, 8.6], 0.12);
  C('cyl', 'white', 64.6, 60, 5.2, 0.25, 0.06, 0.25, 0, 0, HP);
  C('tyre', 'red', 65.4, 60.35, 6.6, 0.28, 0.28, 0.4);
  sign('BOILER: trained person only', PX - 0.07, 60.1, 8.2, 3, 0.55, -HP, '#b8321f', '#fff', 0, main);
  // water
  C('cyl', 'tank', 66.6, 66.4, 3, 2.1, 5.7, 2.1);
  C('cyl', 'tank', 66.6, 66.4, 6.1, 1, 0.5, 1);
  C('cyl', 'foam', 63.4, 65.6, 0.8, 0.35, 1.1, 0.35, 0, 0, HP);
  L('blue', [63.4, 65.6, 1], [63.4, 65.6, 8.9], 0.09);
  L('blue', [63.4, 65.6, 8.9], [61.6, 65.6, 8.9], 0.09);
  L('blue', [61.6, 65.6, 8.9], [61.6, 51.2, 8.9], 0.09);
  L('blue', [61.6, 51.2, 8.9], [20.9, 51.2, 10.7], 0.09);
  for (const x of [51, 20.9]) L('blue', [x, 51.2, x > 30 ? 9.4 : 10.65], [x, 51.2, 3.2], 0.07);
  for (let i = 0; i < 14; i++)
    C('tyre', 'blue', 20.9 + Math.sin(i * 2.4) * 0.03, 51, 2.4 + i * 0.04, 0.55 - i * 0.01, 0.55 - i * 0.01, 0.35, 0, 0, 0);
  // control desk and screen
  B('wood', 62.5, 52.5, 2.6, 5, 1.8, 0.12);
  for (const x of [62.6, 67.2]) B('steel', x, 52.6, 0, 0.1, 1.6, 2.6);
  B('dark', 64.2, 52.7, 2.72, 1.6, 0.1, 1.1);
  const cc = document.createElement('canvas');
  cc.width = 1024;
  cc.height = 560;
  const ct = new T.CanvasTexture(cc);
  ct.colorSpace = T.SRGBColorSpace;

  // ---------- switches ----------
  const ST = {
    b1: false,
    b2: false,
    b3: false,
    tun: true,
    stm: false,
    fresh: true,
    boil: false,
    leach: false,
    water: false,
    clean: true,
    uv: false,
    yard: false,
    fire: false,
    cut: false,
  };
  const lampC = () => {
    const d = K.dark(),
      on = !ST.cut;
    mt.yL.color.set(ST.yard && on ? '#fff6df' : '#a4aaa5');
    mt.yC.color.set(ST.clean && on ? '#fffdf6' : '#9aa39f');
    mt.yU.color.set(ST.uv ? '#8f7dff' : '#5b5870');
    mt.flame.color.set(ST.boil ? '#ffab4a' : '#2a1c14');
    for (const [l, k, a, b] of PL) {
      l.intensity = ST[k] && on ? (d ? b : a) : 0;
      l.visible = (d || a > 0) && (!K.lean() || (d && b > 100));
    }
    K.touch();
  };
  const mk = (n, k, w, note, o = {}) => ({
    n,
    w,
    note,
    get: () => ST[k],
    set: v => {
      if (o.no) {
        const m = o.no(v);
        if (m) return say(m);
      }
      ST[k] = v;
      o.fx?.(v);
      lampC();
      show();
    },
    ...o,
  });
  const SW = [
    ...[1, 2, 3].map(i =>
      mk(
        'Bunker ' + i + ' blower',
        'b' + i,
        1500,
        'Air goes up through the floor pipes of bunker ' + i + '. A timer runs it a few minutes in every hour.',
      ),
    ),
    mk('Tunnel blower', 'tun', 3700, 'Air goes round and round through the compost.', {
      fx: v => v || say('Tunnel blower off. The middle overheats and the good microbes die. It must run day and night.'),
    }),
    mk('Boiler', 'boil', 800, 'Boiler lit. Wait for pressure before opening steam.', {
      red: 1,
      fx: v => {
        if (!v && ST.stm) ST.stm = false;
      },
    }),
    mk('Steam to tunnel', 'stm', 50, 'Steam goes into the tunnel to reach 58 °C.', {
      red: 1,
      no: v => v && !ST.boil && 'Light the boiler first.',
    }),
    mk('Fresh air flap', 'fresh', 100, 'Filtered fresh air on. It brings the tunnel down to 48 °C and clears the ammonia smell.'),
    mk('Leachate pump', 'leach', 750, 'Dark water from the pit goes back over the straw. Nothing leaves the plot.'),
    mk('Water pump', 'water', 750, 'Clean water to the soaking bunker and the wash hose.'),
    mk('Clean-room air', 'clean', 1100, 'Filtered air and lights in the bagging room.'),
    mk('UV lamp', 'uv', 160, 'UV on. Everyone has left the room.', {
      no: v =>
        v &&
        crew.some(p => p.g.visible) &&
        (crew.forEach(p => (p.g.visible = false)),
        K.shadow(),
        (ST.uv = true),
        'UV burns eyes and skin, so the workers left the room first.'),
      fx: v => {
        if (!v) (crew.forEach(p => (p.g.visible = true)), K.shadow());
      },
    }),
    mk('Yard lights', 'yard', 300),
    mk('Fire pump test', 'fire', 3700, 'Fire pump running. Test the hose every month.', { red: 1 }),
    mk('Power cut test', 'cut', 0, 'Power is off and there is no generator here, so every blower stops.', { red: 1 }),
  ];
  board(main, 69.12, 55.1, 5.5, -HP, 'COMPOST YARD SWITCHBOARD', SW, 7);
  {
    const o = new T.Mesh(new T.PlaneGeometry(3.7, 2.02), new T.MeshBasicMaterial({ map: ct, toneMapped: false }));
    o.position.copy(P(66.5, 57.75, 5.6));
    o.rotation.y = Math.PI;
    main.add(o);
    B('dark', 64.6, 57.76, 4.53, 3.8, 0.06, 2.14);
  }
  const PL = [
    [14, 43, 14, 46, 'yard', 0, 120],
    [38, 43, 14, 46, 'yard', 0, 120],
    [59, 43, 14, 40, 'yard', 0, 90],
    [30, 20, 18, 44, 'yard', 0, 60],
    [6.6, 60, 9.4, 22, 'clean', 5, 34],
    [16.5, 66.8, 9.4, 12, 'clean', 2, 10],
    [65, 55, 9, 12, 'yard', 0, 12],
  ].map(([x, y, h, d, k, a, b]) => {
    const l = new T.PointLight('#fff0d6', 0, d, 1.5);
    l.position.copy(P(x, y, h));
    site.root.add(l);
    return [l, k, a, b];
  });
  for (const x of [8, 26, 44, 60]) {
    L('yL', [x, 43, 15.4], [x + 4, 43, 15.4], 0.12);
    L('yL', [x, 20, 18], [x + 3, 20, 18], 0.1);
  }
  L('yL', [63.5, 55, 9.9], [66.5, 55, 9.9], 0.07);

  // ---------- roofs: both fall inward to one gutter over the front of the stores ----------
  for (let i = 0; i < 6; i++) {
    const a = 0.4 + i * 11.53,
      b = i < 5 ? 9.6 : 11.55;
    for (const [X, w, m] of i < 5
      ? [
          [a, b, 'sheetG'],
          [a + b, 1.93, 'clear'],
        ]
      : [[a, b, 'sheetG']]) {
      roof(X, 0.5, w, 33.4, 21.7, 18.1, 's', m, roofs);
      roof(X, 35.7, w, 33.8, 18.1, 21.7, 's', m, roofs);
    }
  }
  B('ss', 0.3, 33.6, 17.25, 69.4, 2.4, 0.08, roofs);
  for (const y of [33.6, 35.92]) B('ss', 0.3, y, 17.25, 69.4, 0.08, 0.75, roofs);
  for (let x = 3; x < 69; x += 6) L('steel', [x, 33.6, 18], [x, 36, 18], 0.05, roofs);
  // sheet sides above the wall: no splash and less smell towards the houses
  B('sheetG', 0.3, 0.25, 9.2, 69.4, 0.07, 13.1, roofs);
  B('sheetG', 0.3, 69.68, 9.2, 69.4, 0.07, 13.1, roofs);
  B('sheetG', 69.68, 0.3, 9.2, 0.07, 69.4, 8.6, roofs);
  for (const [a, d, h] of [
    [0.3, 17, 3.6],
    [53, 16.7, 3.6],
    [17.3, 8, 1.6],
    [45, 8, 1.6],
  ])
    B('sheetG', 69.68, a, 17.8, 0.07, d, h, roofs);
  for (const x of [8, 24, 40, 56])
    for (const y of [4, 65.8]) {
      C('cyl', 'galv', x, y, 22, 0.75, 1.2, 0.75, 0, 0, 0, roofs);
      C('ball', 'ss', x, y, 23.1, 1, 0.85, 1, 0, 0, 0, roofs);
      for (let i = 0; i < 8; i++)
        C(
          'cube',
          'galv',
          x + Math.cos(i * 0.785) * 0.95,
          y + Math.sin(i * 0.785) * 0.95,
          23.1,
          0.05,
          1.1,
          0.22,
          0,
          -i * 0.785,
          0,
          roofs,
        );
    }
  L('steel', [0.6, 34.75, 17.1], [69.4, 34.75, 17.1], 0.18, roofs);
  L('steel', [0.6, 51.3, 19.4], [69.4, 51.3, 19.4], 0.16, roofs);
  for (const x of [0.95, 11.5, 27.55, 43.25, 58.85, 68.95]) {
    L('steel', [x, 1, 21.4], [x, 33.8, 17.8], 0.11, roofs);
    L('steel', [x, 35.7, 17.8], [x, 69, 21.4], 0.11, roofs);
  }
  for (const x of [12.5, 29.8, 46.8, 58.4, 69]) L('steel', [x, 51.6, 0], [x, 51.6, 19.4], 0.19);
  for (const x of [2, 21, 38.4, 58.4, 69]) L('steel', [x, 68.9, 0], [x, 68.9, 21.2], 0.16);
  L('pvc', [1.1, 34.75, 17.2], [1.1, 34.75, 0.1], 0.32);
  farmPole(K, main, [-13.4, 21], [-0.15, 35.7, 14.2], false);
  L('steel', [-0.15, 35.7, 11], [-0.15, 35.7, 14.6], 0.1);
  B('galv', -0.5, 35.35, 4.3, 0.34, 0.72, 1.5);
  B('mirror', -0.53, 35.45, 4.9, 0.04, 0.5, 0.5);
  sign('METER', -0.54, 35.7, 4.55, 0.6, 0.22, -HP, '#22628c', '#fff', 0, main);
  L('dark', [-0.3, 35.7, 5.8], [-0.15, 35.7, 14], 0.06);
  L('dark', [0, 35.5, 16.9], [60.5, 35.5, 16.9], 0.09, roofs);
  const nb = farmHouses(K, [
    [-1, -15, 31, 14.4, 21, 2],
    [31, -14, 40, 13.4, 11, 1],
    [70.6, -2, 14, 33, 11, 4],
    [70.6, 33, 15, 37, 21, 3],
    [1, 70.7, 33, 12, 10.5, 4],
    [35, 70.7, 36, 13, 10.5, 1],
  ]);
  const chim = puffs(roofs, [[67.6, 60.6, 27.2]], 9, { rise: 7, spread: 2.6, size: 3.2, life: 3200, op: 0.32, col: '#9a9b9a' }),
    steamB = puffs(
      inner,
      [1, 2, 3].flatMap(i => [
        [BX[i] + 2, 55, 8],
        [BX[i] + 6, 58, 8],
        [BX[i] + 3.5, 61.5, 8],
      ]),
      6,
      { rise: 6.5, spread: 2, size: 3.8, life: 4200, op: 0.3 },
    ),
    steamT = puffs(tunT, [[TX + 6.3, Y0 + 2.3, 13]], 7, { rise: 3.4, spread: 1.3, size: 2, life: 2600, op: 0.45 }),
    jet = puffs(inner, [[27.55, 35.2, 4]], 18, { rise: 5, spread: 7, size: 2.2, life: 900, op: 0.6, col: '#e6f4fb' }),
    wet = puffs(
      inner,
      [
        [51, 51.6, 4],
        [51, 53.4, 9],
      ],
      8,
      { rise: -1.6, spread: 1.8, size: 1.6, life: 800, op: 0.5, col: '#dff0f8' },
    ),
    spr = puffs(
      inner,
      [
        [TX + 4, Y0 + 3, 1],
        [TX + 4, Y0 + 9, 1],
      ],
      7,
      { rise: 9, spread: 2, size: 3, life: 3000, op: 0.35 },
    );

  // ---------- small yellow loader ----------
  {
    const q = (ge, m, x, y, z, a, b, c, rx = 0, ry = 0, rz = 0) => part(loader, ge, m, x, y, z, a, b, c, rx, ry, rz);
    q('cube', 'yel', -2.1, 2.6, 0, 3.3, 1.7, 2.7);
    q('cube', 'dark', -2.1, 1.55, 0, 5, 0.5, 1.9);
    q('cube', 'dark', -3.78, 2.6, 0, 0.06, 1.2, 2);
    q('cube', 'yel', 0.9, 2.3, 0, 1.5, 1.2, 1.9);
    for (const z of [-0.6, 0.6]) q('cyl', 'lamp', -3.8, 3.2, z, 0.14, 0.06, 0.14, 0, 0, HP);
    for (const x of [-0.9, 1]) for (const z of [-1.15, 1.15]) q('cyl', 'dark', x - 0.1, 4.9, z, 0.07, 3.4, 0.07);
    q('cube', 'yel', 0, 6.65, 0, 2.7, 0.16, 2.8);
    q('cube', 'black', -0.55, 3.6, 0, 1, 0.25, 1.3);
    q('cube', 'black', -1, 4.3, 0, 0.22, 1.3, 1.3);
    L2(1.1, 3.2, 0, 0.65, 4.3, 0);
    q('tyre', 'black', 0.62, 4.35, 0, 0.42, 0.42, 0.35, 0, HP, 0.5);
    for (const x of [-2.6, 1.2])
      for (const z of [-1.5, 1.5]) {
        q('tyre', 'dark', x, 1.25, z, 0.92, 0.92, 1.35);
        q('cyl', 'yel', x, 1.25, z * 1.03, 0.55, 0.6, 0.55, HP);
        q('cyl', 'dark', x, 1.25, z * 1.25, 0.16, 0.3, 0.16, HP);
      }
    for (const z of [-0.75, 0.75]) {
      rod(loader, 'yel', V(0.9, 3.1, z), V(3.4, 2.5, z), 0.17);
      rod(loader, 'yel', V(3.4, 2.5, z), V(4.6, 1.1, z), 0.17);
      rod(loader, 'chrome', V(1.3, 2.1, z), V(3.1, 2.3, z), 0.09);
    }
    q('cube', 'yel', 4.55, 1, 0, 0.14, 1.9, 4.2);
    q('cube', 'yel', 5.3, 0.12, 0, 1.6, 0.12, 4.2);
    for (const z of [-2.06, 2.06]) q('cube', 'yel', 5.15, 0.85, z, 1.3, 1.5, 0.1);
    for (let i = 0; i < 8; i++) q('cone', 'steel', 6.2, 0.14, -1.85 + i * 0.53, 0.1, 0.4, 0.1, 0, 0, -HP);
    q('cyl', 'red', 0.4, 7, 0, 0.18, 0.4, 0.18);
    q('cyl', 'dark', -2.9, 4.2, 0.8, 0.08, 1.6, 0.08);
    function L2(a, b, c, d, e, f) {
      rod(loader, 'black', V(a, b, c), V(d, e, f), 0.06);
    }
    const o = new T.Mesh(new T.SphereGeometry(1, 16, 10), mt.c2);
    o.scale.set(0.85, 0.75, 1.9);
    o.position.set(5.2, 0.8, 0);
    o.castShadow = true;
    loader.add(o);
  }
  const LP = { x: 24, y: 43, a: -HP },
    driver = person({ x: 0, y: 0, h: 0, dir: 0, pose: 'sit', top: 'shirt', leg: 'khaki', helmet: 1, skin: 'skin2' });
  loader.add(driver.g);
  driver.g.position.set(-0.55, 2.15, 0);
  driver.g.rotation.y = 0;
  loader.position.copy(P(LP.x, LP.y, 0));
  loader.rotation.y = LP.a;

  // ---------- people ----------
  person({
    x: 44,
    y: 49.4,
    dir: 120,
    pose: 'sweep',
    top: 'shirt2',
    leg: 'khaki',
    mask: 'white',
    gamcha: 1,
    skin: 'skin2',
    prop: K.broom,
  });
  person({
    x: 16.5,
    y: 38.6,
    dir: 0,
    pose: 'head',
    top: 'pink',
    leg: 'khaki',
    mask: 'white',
    gamcha: 1,
    prop: K.loadProp('bale', 1.9, 1.1, 1.5),
  });
  person({ x: 63.2, y: 35.6, dir: 200, pose: 'stand', top: 'shirt', leg: 'navy', helmet: 1 });
  person({ x: 60.2, y: 57, dir: 0, pose: 'give', top: 'shirt2', leg: 'navy', h: 0.15 });
  const crew = [
    person({
      x: 7.4,
      y: 59.4,
      dir: 0,
      pose: 'give',
      top: 'white',
      coat: 'white',
      cap: 'sheetb',
      mask: 'white',
      leg: 'navy',
      woman: 1,
    }),
    person({
      x: 7.4,
      y: 62.4,
      dir: 0,
      pose: 'give',
      top: 'white',
      coat: 'white',
      cap: 'white',
      mask: 'white',
      leg: 'khaki',
      skin: 'skin2',
    }),
    person({
      x: 17.4,
      y: 66.9,
      dir: 180,
      pose: 'push',
      top: 'white',
      coat: 'white',
      cap: 'white',
      mask: 'white',
      leg: 'khaki',
      prop: (mk, p) => {
        mk(p.g, 'cube', 'ss', 2.6, 1.9, 0, 2.6, 1.4, 2);
        mk(p.g, 'ball', 'c4', 2.6, 2.7, 0, 1.2, 0.5, 0.9);
        for (const x of [1.6, 3.6]) for (const z of [-0.8, 0.8]) mk(p.g, 'tyre', 'dark', x, 0.3, z, 0.24, 0.24, 0.35);
      },
    }),
  ];
  const truck = farmTruck(K);
  truck.position.copy(P(-7.4, 59.9, -0.05));
  truck.rotation.y = Math.PI;
  const walkP = [
    person({
      x: 20,
      y: 40,
      pose: 'can',
      top: 'shirt',
      leg: 'khaki',
      mask: 'white',
      route: [
        [14, 38],
        [24, 50.2],
        [34, 50.4],
        [52, 50.4],
        [54, 40],
        [20, 38],
      ],
    }),
  ];

  // ---------- batch tracker ----------
  let day = 12,
    play = 0;
  const STEPS = [
    [
      0,
      2,
      'Soaking in bunker 0',
      '2.4 t of straw is wetted for two days and mixed with 1.2 t of chicken manure.',
      'Dark water drains to the pit and is pumped back. Never let it run to the road or field.',
    ],
    [
      2,
      5,
      'Phase 1 in bunker 1',
      'Air from the floor feeds the microbes and the heap heats itself to 75 to 80 °C.',
      'No fire is needed. If it stays cold, it is too wet or needs more air.',
    ],
    [
      5,
      8,
      'Phase 1 in bunker 2',
      'The loader empties bunker 1 into bunker 2. The outside goes to the middle, so all of it gets hot. Gypsum is added.',
      'Turn it every 2 to 3 days.',
    ],
    [
      8,
      11,
      'Last turning in bunker 3',
      'Now it is dark brown and soft, and it still smells of ammonia.',
      'Workers wear masks here. The smell means it is not ready for spawn.',
    ],
    [
      11,
      18,
      'Tunnel: pasteurising',
      'First 58 to 59 °C for 4 to 6 hours to kill pests. Then about 48 °C for some days, until the ammonia smell is gone. Then it cools to 25 °C.',
      'Do not cross 60 °C for long. It kills the good microbes too.',
    ],
    [
      18,
      20,
      'Spawning and bagging',
      'It leaves by the clean back door. Spawn is mixed in and about 512 bags of 12 kg are filled. That fills one stand in a mushroom room.',
      'Clean coats, washed hands, no one from the dirty side.',
    ],
  ];
  const stepOf = d => (STEPS.findIndex(s => d < s[1]) < 0 ? 5 : STEPS.findIndex(s => d < s[1])),
    ease = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));
  const temp = d =>
      d < 2
        ? ease(30, 46, d / 2)
        : d < 11
          ? ease(48, 78, ((d - 2) % 3) / 1.1)
          : d < 11.8
            ? ease(50, 58.5, (d - 11) / 0.8)
            : d < 12.1
              ? 58.5
              : d < 12.8
                ? ease(58.5, 48, (d - 12.1) / 0.7)
                : d < 17
                  ? 48
                  : d < 18
                    ? ease(48, 25, d - 17)
                    : 25,
    wt = d => (d < 2 ? ease(6, 11.4, d / 1.5) : d < 11 ? ease(11.4, 8, (d - 2) / 9) : d < 18 ? ease(8, 6, (d - 11) / 6) : 6);
  const nh = d => (d < 2 ? 'Low' : d < 11 ? 'Strong' : d < 14 ? 'Strong' : d < 16.5 ? 'Falling' : 'Gone');
  function text(c, s, x, y, z, col, a = 'left') {
    c.fillStyle = col;
    c.font = `700 ${z}px Mukta,system-ui,sans-serif`;
    c.textAlign = a;
    c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  let live = null,
    occ = {},
    moving = 0,
    follow = false,
    focusS = -1;
  const tag = farmTag(K, site.root, 7.6);
  tag.o.position.copy(P(10, 58, 14));
  const spot = s => (s < 4 ? [BX[s] + 4, 57, 11.6] : s == 4 ? [TX + 4.3, 52, 12.6] : [4.6, 58.5, 8.4]);
  function place() {
    const ds = [day - 10, day, day + 10].filter(d => d >= 0 && d < 20);
    occ = {};
    const fill = [0, 0, 0, 0, 0, 0];
    moving = 0;
    for (const d of ds) {
      const s = stepOf(d),
        k = Math.min(1, (d - STEPS[s][0]) / 0.55);
      occ[s] = d;
      fill[s] = Math.max(fill[s], s ? k : ease(0.35, 1, d / 1.5));
      if (k < 1 && s > 0) {
        fill[s - 1] = Math.max(fill[s - 1], 1 - k);
        if (d === day) moving = k;
      }
    }
    heaps.forEach((h, i) => {
      const f = fill[i];
      h.visible = f > 0.03;
      logs[i].visible = f > 0.6;
      h.scale.y = Math.max(0.05, f);
      h.position.y = (HH[i] / 2) * h.scale.y;
    });
    const q = (1 - 0.16 * Math.min(1, Math.max(0, ((occ[4] ?? 11) - 11) / 6))) * Math.max(0.05, fill[4]);
    tunC.visible = fill[4] > 0.03;
    tunC.scale.y = q;
    tunC.position.y = 1.63 + 3.2 * q;
    const n = occ[5] != null ? Math.round(NB * Math.min(1, (occ[5] - 18) / 1.8)) : NB;
    bagA.count = bagW.count = n;
    heapC.visible = occ[5] != null && occ[5] < 19.9;
  }
  function setDay(d) {
    day = Math.max(0, Math.min(19.99, d));
    place();
    const s = stepOf(day),
      a = s > 0 ? spot(Math.min(4, s - 1))[0] : 36,
      b = s < 5 ? spot(s)[0] : 33;
    if (s < 5 && moving > 0) {
      const w = 0.5 - 0.5 * Math.cos(moving * Math.PI * 6);
      LP.tx = a + (b - a) * w;
      LP.ty = 44.6;
    } else {
      LP.tx = s < 5 ? b : 33;
      LP.ty = s < 5 ? 42.5 : 41;
    }
    ST.b1 = s == 1;
    ST.b2 = s == 2;
    ST.b3 = s == 3;
    ST.leach = s == 0;
    ST.boil = ST.stm = s == 4 && day < 12.6;
    ST.tun = occ[4] != null;
    tag.set(
      'Day ' + (Math.floor(day) + 1) + ' · ' + Math.round(temp(day)) + ' °C',
      [
        'Soaking',
        'Phase 1',
        'Phase 1, turned',
        'Last turning',
        day < 12.1 ? 'Killing pests' : day < 17 ? 'Cleaning ammonia' : 'Cooling down',
        'Spawn and bagging',
      ][s],
      ['#22628c', '#8a3b1c', '#8a3b1c', '#7a5a18', '#8f2f1c', '#1d5f3a'][s],
    );
    const t = spot(s);
    tag.o.position.copy(P(t[0], t[1], t[2]));
    if (follow && s !== focusS) focus(s);
    lampC();
    K.shadow();
    show();
  }
  function show() {
    const g = cc.getContext('2d');
    g.fillStyle = '#0a1512';
    g.fillRect(0, 0, 1024, 560);
    text(g, 'BATCH TEMPERATURE', 30, 46, 44, '#fff');
    text(g, ST.tun ? 'TUNNEL AIR ON' : 'TUNNEL AIR OFF', 994, 46, 34, ST.tun ? '#7dffad' : '#ff9a7a', 'right');
    ['Soaking', 'Bunker 1', 'Bunker 2', 'Bunker 3', 'Tunnel', 'Bagging'].forEach((n, i) => {
      const y = 118 + i * 76,
        o = occ[i];
      g.fillStyle = i % 2 ? '#11231c' : '#152b22';
      g.fillRect(16, y - 36, 992, 72);
      text(g, n, 36, y, 36, '#fff');
      text(g, o == null ? 'empty' : 'day ' + Math.floor(o + 1), 420, y, 32, o == null ? '#6f877c' : '#cfe9da');
      text(g, o == null ? '' : Math.round(temp(o)) + ' °C', 990, y, 40, '#ffd777', 'right');
    });
    ct.needsUpdate = true;
    live?.();
    K.touch();
  }
  const chart = () => {
    let p = '';
    for (let i = 0; i <= 160; i++) {
      const d = i / 8;
      p += (i ? 'L' : 'M') + (d * 14 + 26).toFixed(1) + ' ' + (86 - temp(Math.min(19.99, d)) * 0.92).toFixed(1);
    }
    return `<svg id="ch" viewBox="0 0 320 112" role="img" aria-label="Temperature of the batch over 20 days" style="width:100%;margin-top:6px"><g fill="currentColor" font-size="10" opacity=".75"><text x="0" y="${86 - 80 * 0.92 + 3}">80°</text><text x="0" y="${86 - 50 * 0.92 + 3}">50°</text><text x="0" y="${86 - 20 * 0.92 + 3}">20°</text><text x="26" y="106">day 0</text><text x="${26 + 11 * 14 - 10}" y="106">tunnel</text><text x="280" y="106">day 20</text></g><g stroke="currentColor" opacity=".16">${[80, 50, 20].map(t => `<path d="M26 ${86 - t * 0.92}H306"/>`).join('')}<path d="M${26 + 154} 8V92M${26 + 252} 8V92"/></g><path d="${p}" fill="none" stroke="#b8321f" stroke-width="2.2"/><circle id="cd2" r="5" fill="#b8321f" stroke="#fff" stroke-width="2"/></svg>`;
  };

  // ---------- how things move ----------
  for (const i of [1, 2, 3]) {
    const x = BX[i] + 4;
    for (const a of [-2, 0, 2])
      route(
        air,
        [
          [x + a, 65, 0.4],
          [x + a, 58, 0.4],
          [x + a, 57.8, 9.4],
        ],
        '#35a7ff',
        0.12,
        3,
      );
  }
  for (const a of [-2.2, 0, 2.2])
    route(
      air,
      [
        [TX + 4.3 + a, 60, 0.8],
        [TX + 4.3 + a, 57.5, 1.2],
        [TX + 4.3 + a, 57.4, 9.4],
      ],
      '#35a7ff',
      0.12,
      3,
    );
  route(
    air,
    [
      [TX + 4.3, 57.4, 9.8],
      [TX + 4.3, 57.4, 12.6],
      [TX + 4.3, 62.6, 12.8],
      [TX + 8, 62.6, 12.4],
      [TX + 8, 62.6, 0.9],
      [TX + 4.3, 61, 0.8],
    ],
    '#f08a3c',
    0.13,
    7,
  );
  route(
    air,
    [
      [62.8, 61, 11.9],
      [62.8, 55.6, 11.9],
      [TX + 7, 55.6, 11.9],
      [TX + 7, 58, 12.4],
    ],
    '#d6402b',
    0.14,
    14,
  );
  route(
    flowG,
    [
      [36, 31, 1],
      [36, 41, 1],
      [51, 43, 1],
      [51, 56, 8.2],
      [42.6, 49, 1],
      [42.6, 58, 8.8],
      [34, 49, 1],
      [34, 58, 8.8],
      [25.5, 49, 1],
      [25.5, 58, 8.2],
      [TX + 4.3, 49, 1],
      [TX + 4.3, 58, 8.2],
    ],
    '#a8641c',
    0.18,
    16,
  );
  route(
    flowG,
    [
      [6, 14, 1],
      [6, 39, 1],
      [47, 42.4, 1],
    ],
    '#59431f',
    0.16,
    8,
  );
  route(
    flowG,
    [
      [TX + 4.3, 58, 8.2],
      [TX + 4.3, 66.8, 1],
      [9.6, 65.4, 1],
      [9.8, 59.6, 3.8],
      [6.6, 60, 1],
      [-9, 60, 1],
    ],
    '#35c06a',
    0.18,
    11,
  );
  for (let x = 5; x < 68; x += 9) {
    route(
      rainG,
      [
        [x, 1, 22],
        [x, 33.8, 18.4],
      ],
      '#0a3f9c',
      0.18,
      4,
    );
    route(
      rainG,
      [
        [x, 69, 22],
        [x, 35.8, 18.4],
      ],
      '#0a3f9c',
      0.18,
      4,
    );
  }
  route(
    rainG,
    [
      [69, 34.75, 18],
      [1.1, 34.75, 17.8],
      [1.1, 34.75, 0.1],
      [-10, 34.75, -0.1],
    ],
    '#1d8fe0',
    0.26,
    14,
  );
  route(
    rainG,
    [
      [21.5, 51.4, 0.2],
      [55.2, 51.4, 0.2],
      [56.8, 53, 0.2],
      [56.8, 66.8, 0.2],
      [52, 66.8, 0.4],
    ],
    '#59431f',
    0.18,
    8,
  );
  route(
    gridR,
    [
      [-13.4, 21, 24],
      [-6, 28.5, 17.8],
      [-0.15, 35.7, 14.4],
      [-0.3, 35.7, 5],
      [0, 35.5, 16.9],
      [60.5, 35.5, 16.9],
      [64, 51, 11],
      [68.8, 54, 6],
    ],
    '#1d8fe0',
    0.2,
    14,
  );
  air.visible = flowG.visible = rainG.visible = gridR.visible = false;
  walkP[0].g.visible = false;
  B('dark', -11.2, -6, -0.45, 1.6, 84, 0.12);
  B('conc', -11.5, -6, -0.5, 0.3, 84, 0.3);
  B('conc', -9.6, -6, -0.5, 0.3, 84, 0.3);
  sign('70 ft', -6, 35, -0.02, 7, 2.6, HP, '', '#ffffff', 1, main);

  // ---------- views ----------
  const F = on => {
      flowG.visible = on;
      K.shadow();
    },
    cut = on => {
      tunF.visible = !on;
      dA.forEach(d => (d.g.visible = !on));
      K.shadow();
    },
    tops = on => {
      tunT.visible = cleanT.visible = plantT.visible = on;
      K.shadow();
    },
    th0 = Math.PI;
  // the camera walks with the batch, so the work is always in front of you
  function focus(s) {
    focusS = s;
    const t = spot(s);
    cut(s == 4);
    tunT.visible = s != 5;
    cleanT.visible = s != 5;
    if (s < 5)
      K.fly({
        t: P(t[0] + (s == 4 ? 0.5 : s ? 2.5 : -1), 54, s == 4 ? 6.4 : 5),
        th: th0 - 0.24,
        ph: s == 4 ? 1.02 : 0.88,
        s: [s == 4 ? 21 : 27, s == 4 ? 18 : 17],
        near: 'cal',
      });
    else K.fly({ t: P(9.4, 60.6, 2), th: 0.3, ph: 0.52, s: [21, 17], near: 'cal' });
    K.mark(1);
  }
  function batch() {
    site.setRoof(false);
    tops(true);
    follow = true;
    focusS = -1;
    tag.o.visible = true;
    nb.visible = false;
    K.panel('Follow one batch', '', {
      ctl: `<label for="bd">Batch day <output id="bo" for="bd"></output></label><input id="bd" type="range" min="0" max="19.9" step=".1" value="${day}"><div class="row"><button id="bp" aria-pressed="false">Play 20 days</button><button id="bn">Next step</button></div>`,
      more: `<div class="line"><span><b id="b1"></b> inside heap</span><span><b id="b2"></b></span><span>ammonia smell: <b id="b3"></b></span></div><p id="bw"></p>${chart()}<p>One batch makes about 6 tonnes, or 512 bags. That fills one stand. A full mushroom room needs two batches. Other bunkers show the batch before or after this one.</p>`,
    });
    const i = $('bd'),
      pb = () => {
        const b = $('bp');
        if (!b) return;
        b.textContent = play ? 'Pause' : 'Play 20 days';
        b.setAttribute('aria-pressed', !!play);
      };
    site.pb = pb;
    i.oninput = () => {
      play = 0;
      pb();
      setDay(+i.value);
    };
    $('bp').onclick = () => {
      play = play ? 0 : 1;
      if (play && day > 19.8) setDay(0);
      pb();
      K.mini(!!play);
    };
    $('bn').onclick = () => {
      play = 0;
      pb();
      const s = stepOf(day);
      setDay(STEPS[(s + 1) % 6][0] + 0.8);
    };
    live = () => {
      if (!document.contains(i)) return (live = null);
      const s = STEPS[stepOf(day)];
      i.value = day;
      $('bo').textContent = Math.floor(day) + 1 + ' of 20';
      $('b1').textContent = Math.round(temp(day)) + ' °C';
      $('b2').textContent = wt(day).toFixed(1) + ' t';
      $('b3').textContent = nh(day).toLowerCase();
      $('bw').textContent = s[4];
      $('info').querySelector('h2').textContent = s[2];
      $('info').querySelector('p').textContent = s[3];
      $('cd2').setAttribute('cx', 26 + day * 14);
      $('cd2').setAttribute('cy', 86 - temp(day) * 0.92);
    };
    setDay(day);
  }
  const views = [
    ['Overview', () => home()],
    ['Follow a batch', batch],
    [
      'Soaking',
      () => {
        site.setRoof(false);
        setDay(0.9);
        K.panel(
          'Soaking and brown water',
          'Straw is wetted here for two days. The brown water that runs out is full of food for the microbes.',
          {
            more: '<ul><li><b>Front drain</b> catches every drop from all four bunkers.</li><li><b>Pit behind</b> stores it, and a pump sends it back over the straw. Nothing leaves your plot.</li><li><b>Safety:</b> keep the steel cover on the pit, because children and animals can fall in.</li></ul>',
          },
        );
        K.fly({ t: P(51, 58, 4), th: th0 - 0.4, ph: 0.8, s: [22, 19] });
      },
    ],
    [
      'Phase 1 bunkers',
      () => {
        site.setRoof(false);
        setDay(3.4);
        air.visible = true;
        K.panel(
          'Phase 1: bunkers 1, 2 and 3',
          'Air is pushed up through holes in the floor. Microbes heat the heap to 75 to 80 °C on their own.',
          {
            more: '<ul><li><b>Size is right:</b> 8 × 12 × 10 ft holds one batch, filled to about 8 ft.</li><li><b>Each bunker has a blower</b> in the passage behind.</li><li><b>Every 3 days</b> the loader moves the heap to the next bunker. That is also the turning.</li></ul>',
          },
        );
        K.fly({ t: P(34, 57, 4), th: th0 - 0.2, ph: 0.82, s: [34, 21] });
      },
    ],
    [
      'Pasteurising tunnel',
      () => {
        site.setRoof(false);
        setDay(12);
        cut(true);
        air.visible = true;
        K.panel(
          'Pasteurising tunnel, front cut open',
          'Blue air goes up through the compost and orange air comes back to the blower. Red is steam from the boiler.',
          {
            more: '<ul><li><b>Two doors:</b> dirty side in front, clean side at the back. They are never open together.</li><li><b>Raised slotted floor</b> lets air reach all of the compost.</li><li><b>Steam only starts it.</b> After that the compost keeps itself warm and fresh air controls it.</li></ul>',
          },
        );
        K.fly({ t: P(TX + 4.6, 55, 6.5), th: th0 - 0.34, ph: 1.12, s: [17, 17], near: 'tun' });
      },
    ],
    [
      'Clean bagging room',
      () => {
        site.setRoof(false);
        tops(false);
        setDay(18.9);
        K.panel(
          'Clean spawning and bagging',
          'Finished compost comes through the back door, gets spawn mixed in, and is packed in 12 kg bags.',
          {
            more: '<ul><li><b>Now on the road corner,</b> with its own gate. Clean bags go straight to the vehicle and never cross the dirty lane.</li><li><b>Filtered air</b> blows in, so dust and flies stay out.</li></ul>',
          },
        );
        K.fly({ t: P(8.6, 60.8, 1.5), th: 0.2, ph: 0.44, s: [24, 18], near: 'clean' });
      },
    ],
    [
      'Boiler and water',
      () => {
        site.setRoof(false);
        tops(false);
        ST.boil = true;
        lampC();
        K.panel(
          'Boiler and water',
          'The chimney goes above the roof and has a spark catcher. It stands about 25 ft from the straw.',
          {
            more: '<ul><li><b>Water:</b> one batch drinks about 7,000 to 8,000 litres. The tank holds 5,000, so refill it during soaking.</li><li><b>Boiler law:</b> ask the maker if this size needs registration, and use only a trained operator.</li></ul>',
          },
        );
        K.fly({ t: P(64.5, 60.6, 3), th: -HP + 0.2, ph: 0.46, s: [21, 17], near: 'plant' });
      },
    ],
    [
      'Power supply',
      () => {
        site.setRoof(true);
        gridR.visible = true;
        nb.visible = false;
        K.panel(
          'Power supply',
          'A cable comes from the government pole to the meter at the gate, then under the roof to the switch room. No generator here, as you asked.',
          {
            more: '<ul><li><b>Load:</b> about 15 kW when everything runs. Ask for a three-phase connection.</li><li><b>Weak point:</b> the tunnel blower must run day and night for 7 days. If the power stays off for some hours in that week, the batch can spoil. If this plot is near the mushroom farm, one cable from that generator can cover it.</li></ul>',
          },
        );
        K.fly({ t: P(14, 37, 10), th: -1.12, ph: 1.12, s: [60, 34], near: 'pw' });
      },
    ],
    [
      'Switch room',
      () => {
        setDay(12);
        site.setRoof(true);
        tops(true);
        ST.yard = ST.yard || K.dark();
        lampC();
        K.panel('Compost switch room', 'Tap a switch on the wall and watch what it does.');
        K.fly({ t: P(69, 55.2, 5.2), th: -HP, ph: 1.5, s: [6.6, 3.4], max: 9.4, near: 'sw' });
      },
    ],
    [
      'Dirty to clean',
      () => {
        site.setRoof(false);
        tops(false);
        F(true);
        K.panel(
          'Dirty side and clean side',
          'Brown is raw material and hot compost. Green is clean compost after the tunnel. The two never meet.',
          {
            more: '<ul><li>The compost starts at the far end and comes one step nearer to the road each time.</li><li>Dirty tools, boots and the loader stay on the lane side.</li></ul>',
          },
        );
        K.fly({ t: P(33, 42, 2), th: -0.3, ph: 0.56, s: [82, 62] });
      },
    ],
    [
      'Stores',
      () => {
        site.setRoof(false);
        K.panel('How much each store holds', 'Straw for 9 to 10 months, chicken manure for more than 3 months.', {
          more: '<ul><li><b>Straw, 46 × 33 ft, 16 ft high:</b> about 70 tonnes. That is for one batch every 10 days.</li><li><b>Chicken manure:</b> three months is only about 11 tonnes. It needs 10 × 15 ft, not 20 × 40.</li><li><b>Gypsum and urea:</b> about 85 kg and 43 kg for each batch. Urea is behind a lock.</li><li><b>Fire:</b> brick walls on both sides of the straw, two hose points, no wiring inside.</li></ul>',
        });
        K.fly({ t: P(35, 18, 5), th: -0.2, ph: 0.76, s: [78, 40] });
      },
    ],
    [
      'Rain and drains',
      () => {
        site.setRoof(true);
        rainG.visible = true;
        K.panel(
          'Rain falls inward',
          'Both roofs slope to one steel gutter in the middle. It runs to the road end and down a pipe by the gate. Nothing goes to the neighbours.',
          {
            more: '<ul><li><b>High edges:</b> sheets close the sides from the wall to the roof, so wind cannot push rain over.</li><li><b>Steam and smell</b> leave by the round roof fans at the high edges.</li><li><b>Brown water</b> goes only to the pit.</li><li>Clean the gutter before the rainy season.</li></ul>',
          },
        );
        K.fly({ t: P(34, 36, 14), th: -0.62, ph: 0.74, s: [98, 74] });
      },
    ],
    [
      'Roofs off',
      () => {
        site.setRoof(false);
        tops(false);
        K.fly({ t: P(35, 35, 0), th: -0.3, ph: 0.55, s: [82, 66] });
      },
    ],
    [
      'From above',
      () => {
        site.setRoof(false);
        tops(false);
        K.fly({ t: P(35, 35, 0), th: 0, ph: 0.02, s: [76, 74] });
      },
    ],
    [
      'From the road',
      () => {
        site.setRoof(true);
        tops(true);
        K.eye(-30, 46, 1);
      },
    ],
    [
      'Walk through',
      () => {
        site.setRoof(true);
        tops(true);
        K.tour(
          [
            [-13, 43],
            [8, 43],
            [20, 40],
            [33, 42],
            [44, 46],
            [54, 44],
            [57, 47],
            [57, 55],
            [61.6, 54.8],
            [57, 54.6],
            [57, 47],
            [40, 41],
            [14, 40],
            [-4, 43],
          ],
          zones,
          5.5,
        );
      },
    ],
  ];
  const op = n => () => site.nav.children[views.findIndex(v => v[0] == n)].click();
  const zones = [
    [
      1,
      'Straw store',
      '46 × 33 ft',
      [35, 15],
      22,
      17,
      'About 70 tonnes in bales. Brick walls on both sides slow a fire.',
      [11.85, 0.75, 46.7, 33],
    ],
    [
      2,
      'Chicken manure',
      '10.5 × 33 ft',
      [6, 14],
      22,
      8,
      'Three months need about 11 tonnes. The front part is for mixing and for parking the loader.',
      [0.75, 0.75, 10.5, 33],
    ],
    [3, 'Dry materials', '10 × 33 ft', [64, 16], 22, 8, 'Gypsum, locked urea, tools and spare parts.', [59.2, 0.75, 10, 33]],
    [
      4,
      'Working lane',
      '18 ft wide',
      [34, 43],
      20,
      5,
      'Mixing, turning and loader movement. 18 ft leaves room for a small loader to turn.',
      [0.75, 34, 68.5, 18],
    ],
    ...[
      ['Soaking', 'Straw is wetted for two days. Brown water is pumped back over it.', 'Soaking'],
      ['Bunker 1', 'Phase 1, first three days at 75 to 80 °C.', 'Phase 1 bunkers'],
      ['Bunker 2', 'Phase 1, next three days. Gypsum is added.', 'Phase 1 bunkers'],
      ['Bunker 3', 'Last turning before the tunnel.', 'Phase 1 bunkers'],
    ].map(([n, t, v], i) => ['B' + i, n, '8 × 12 ft', [BX[i] + 4, 58], 21.5, 11.5, t, [BX[i] - 0.3, 52, 8.5, 12], op(v)]),
    [
      5,
      'Tunnel',
      '8 × 12 ft inside',
      [TX + 4.3, 58],
      21.5,
      15.5,
      'Pasteurises the compost. Front door from the dirty lane, back door to the clean room.',
      [12.3, 52, 8.7, 12],
      op('Pasteurising tunnel'),
    ],
    [
      6,
      'Clean bagging',
      '11 × 17 ft',
      [6.5, 61],
      21.5,
      11.5,
      'Spawn is mixed in and bags are filled. Own gate on the road.',
      [0.75, 52, 11.5, 17],
      op('Clean bagging room'),
    ],
    [
      7,
      'Switch room',
      '10 × 5.5 ft',
      [64, 55],
      21.5,
      11,
      'All switches and the temperature screen.',
      [58.7, 52, 10.5, 6],
      op('Switch room'),
    ],
    [
      8,
      'Boiler and water',
      '10 × 11 ft',
      [64, 64],
      22,
      11,
      'Steam for the tunnel and a 5,000 litre tank.',
      [58.7, 58, 10.5, 11],
      op('Boiler and water'),
    ],
    [
      9,
      'Blowers and pit',
      '35 × 4.5 ft',
      [38, 67],
      21.8,
      4,
      'Three blowers for the bunkers and the brown water pit. Reached by a 3 ft passage.',
      [21, 64.5, 37.5, 4.6],
    ],
  ];
  function home() {
    site.setRoof(true);
    tops(true);
    K.fly({ t: P(34, 37, 8), th: -0.72, ph: 0.98, s: [104, 70] });
  }
  const checks = `<strong>Changed after your message</strong><ul>
<li><b>Rain now falls inward.</b> Both roofs slope to one steel gutter in the middle, then down a pipe at the road.</li>
<li><b>Buildings on three sides are shown.</b> So the south gate is gone. The clean gate is now on the road, beside the main gate.</li>
<li><b>The bunker order is turned around.</b> Work starts at the far end and finishes at the clean room near the road.</li>
<li><b>Government power line and meter</b> at the gate. No generator, as you asked.</li>
<li><b>Follow a batch:</b> the camera moves with the compost, and the day and heat float above it.</li></ul>
<strong>Still needs your decision</strong><ul>
<li><b>Smell and neighbours:</b> this is the biggest risk now. Phase 1 smells strongly of ammonia for about 9 days in every batch, and houses touch this plot. Ask the local office and the neighbours before you spend money here.</li>
<li><b>One tunnel is not enough for six full rooms.</b> It makes about 270 tonnes a year. Six rooms with 8 floors need about 450. Build 3 rooms first, or plan a second tunnel.</li>
<li><b>Fire:</b> 70 tonnes of straw beside houses needs the fire office’s advice.</li></ul>
<strong>Corrected from your first drawing</strong><ul><li>Walls now have thickness, so the stores are 33 ft deep.</li><li>Boiler, water and control rooms no longer stick into the lane.</li><li>Bagging is in a closed clean room, and the tunnel has two doors.</li><li>Manure store smaller, straw store bigger. Cocopeat is on the clean side.</li><li>Blowers, brown water pit and fire points added.</li></ul>
<strong>What I assumed</strong><p>For 1 batch: 2.4 t straw, 1.2 t chicken manure, 85 kg gypsum, 43 kg urea, giving about 6 t of ready compost. Days, weights and temperatures are typical figures, not promises. Get equipment sizes checked by a compost engineer.</p>
<p style="margin-top:10px"><strong>Guidance used</strong><br><a href="https://www.nios.ac.in/media/documents/vocational/mushroom_production_(revised)(618)/Lesson-11.pdf">Bunker and tunnel design</a>, <a href="https://www.nios.ac.in/media/documents/vocational/mushroom_production_(revised)(618)/Lesson-03.pdf">compost making steps</a>.</p>`;
  setDay(12);
  loader.position.copy(P(LP.tx, LP.ty, 0));
  return {
    views,
    zones,
    sw: SW,
    ok: [
      [-26, 30, 27.5, 38],
      [0.9, 34.6, 68, 16.6],
      [1.6, 17.5, 9, 18],
      [60, 27, 8.6, 8],
      [55.7, 50, 2.8, 18.6],
      [57.5, 53.5, 8, 3.2],
      [21.4, 64.8, 24, 4],
    ],
    roofG: roofs,
    inner,
    sun: [-25, 95, 60, 56],
    cx: -25,
    cz: 95,
    hw: 55,
    hd: 55,
    home,
    checks,
    checkName: 'Changes (5)',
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
    off: () => ST.cut,
    power: w => (w ? 'All of this comes from the government line.' : 'Everything is off.'),
    light(on) {
      ST.yard = on;
      lampC();
    },
    reset() {
      air.visible = rainG.visible = gridR.visible = false;
      F(false);
      cut(false);
      tops(true);
      nb.visible = true;
      tag.o.visible = false;
      follow = false;
      play = 0;
      live = null;
    },
    leave() {
      this.reset();
    },
    closed() {
      play = 0;
      live = null;
    },
    tick(dt, now) {
      const pw = !ST.cut,
        on = [ST.b1, ST.b2, ST.b3, ST.tun];
      if (!calm && pw)
        wheels.forEach((w, i) => {
          if (on[i]) {
            w.rotation.z -= dt * 16;
            K.touch();
          }
        });
      steamB.step(now, dt, true, j => {
        const i = ((j / 3) | 0) + 1;
        return occ[i] != null && heaps[i].visible;
      });
      steamT.step(now, dt, pw && ST.tun && ST.fresh && occ[4] != null);
      spr.step(now, dt, ST.stm);
      chim.step(now, dt, ST.boil);
      drip.step(now, dt, pw && ST.leach);
      wet.step(now, dt, pw && ST.water);
      jet.step(now, dt, pw && ST.fire);
      const g = P(LP.tx ?? 24, LP.ty ?? 43, 0),
        p = loader.position,
        dx = g.x - p.x,
        dz = g.z - p.z,
        dd = Math.hypot(dx, dz);
      if (dd > 0.05) {
        const v = Math.min(dd, dt * (play ? 46 : 16));
        p.x += (dx / dd) * v;
        p.z += (dz / dd) * v;
        K.touch();
        if (dd - v < 0.06) K.shadow();
      }
      if (play) {
        play += dt;
        setDay(day + dt * (moving > 0 ? 0.16 : 0.55));
        if (day >= 19.98) {
          play = 0;
          site.pb?.();
        }
        K.touch();
      }
      if (air.visible || flowG.visible || rainG.visible || gridR.visible) K.flow(now);
    },
  };
};
