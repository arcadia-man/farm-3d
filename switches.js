// ---------- wall switch boards: rockers that can be tapped ----------
const hitM = new T.MeshBasicMaterial(),
  clickD = [];
function hit(list, g0, x, y, h, w, d, t, fn, far) {
  const o = new T.Mesh(new T.BoxGeometry(w, t, d), hitM);
  o.position.copy(PP(x, y, h));
  o.visible = false;
  o.userData = { fn, far };
  g0.add(o);
  list.push(o);
  return o;
}
let sayT = 0;
function say(t) {
  $('toast').textContent = t;
  $('toast').hidden = false;
  clearTimeout(sayT);
  sayT = setTimeout(() => ($('toast').hidden = true), 4200);
}
function flip(q) {
  const v = !q.get();
  q.set(v);
  if (q.note && v) say(q.note);
  dirty = 2;
}
function board(list, g0, x, y, h, ry, title, sw, cols = 6) {
  const cw = 0.68,
    rh = 0.95,
    W = cols * cw + 0.3,
    H = Math.ceil(sw.length / cols) * rh + 0.62,
    g = new T.Group();
  g.position.copy(PP(x, y, h));
  g.rotation.y = ry;
  g0.add(g);
  const add = (p, ge, m, X, Y, Z, a, b, c) => {
    const q = new T.Mesh(geo[ge], m);
    q.position.set(X, Y, Z);
    q.scale.set(a, b, c);
    q.receiveShadow = true;
    p.add(q);
    return q;
  };
  add(g, 'cube', mt.steel, 0, 0, 0.06, W + 0.14, H + 0.14, 0.14);
  add(g, 'cube', mt.ceram, 0, 0, 0.1, W, H, 0.14);
  const k = document.createElement('canvas');
  k.width = 2048;
  k.height = Math.round((2048 * H) / W);
  const c = k.getContext('2d'),
    u = 2048 / W;
  c.fillStyle = '#e9ece6';
  c.fillRect(0, 0, 2048, k.height);
  c.fillStyle = '#1d3a2a';
  c.fillRect(0, 0, 2048, 0.4 * u);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = '#fff';
  c.font = `700 ${0.2 * u}px Mukta,system-ui,sans-serif`;
  c.fillText(title, 1024, 0.21 * u);
  sw.forEach((q, i) => {
    const X = -W / 2 + 0.15 + cw * ((i % cols) + 0.5),
      Y = H / 2 - 0.46 - rh * ((i / cols) | 0),
      cx = (X + W / 2) * u,
      cy = (H / 2 - Y) * u;
    c.fillStyle = '#fff';
    c.fillRect(cx - 0.31 * u, cy + 0.02 * u, 0.62 * u, 0.9 * u);
    c.fillStyle = '#17261c';
    c.font = `700 ${0.108 * u}px Mukta,system-ui,sans-serif`;
    const ws = q.n.split(' '),
      L = [''];
    for (const w of ws) {
      const t = (L[L.length - 1] + ' ' + w).trim();
      if (c.measureText(t).width > 0.6 * u && L[L.length - 1]) L.push(w);
      else L[L.length - 1] = t;
    }
    L.slice(0, 2).forEach((t, j) => c.fillText(t, cx, cy + (0.67 + j * 0.125 + (L.length < 2 ? 0.06 : 0)) * u, 0.61 * u));
    add(g, 'cube', mt.dark, X, Y - 0.34, 0.19, 0.3, 0.42, 0.05);
    const rock = new T.Group();
    rock.position.set(X, Y - 0.34, 0.215);
    g.add(rock);
    add(rock, 'cube', q.red ? mt.red : mt.black, 0, 0, 0.02, 0.2, 0.31, 0.09);
    add(rock, 'cube', mt.white, 0, 0.1, 0.068, 0.018, 0.07, 0.004);
    const lm = new T.MeshBasicMaterial({ color: '#5a1f1a' });
    add(g, 'ball', lm, X, Y - 0.085, 0.185, 0.042, 0.042, 0.03);
    q.rock = rock;
    q.lm = lm;
    q._ = null;
    const o = new T.Mesh(new T.BoxGeometry(cw, rh, 0.3), hitM);
    o.position.set(X, Y - 0.45, 0.2);
    o.visible = false;
    o.userData = { fn: () => flip(q), far: 26 };
    g.add(o);
    list.push(o);
  });
  const t = new T.CanvasTexture(k);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  const pl = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshStandardMaterial({ map: t, roughness: 0.6 }));
  pl.position.z = 0.173;
  pl.receiveShadow = true;
  g.add(pl);
  for (const X of [-W / 2 + 0.4, 0, W / 2 - 0.4]) add(g, 'cyl', mt.pvc, X, H / 2 + 1.6, 0.06, 0.06, 3.2, 0.06);
  return g;
}
const SWD = [
  {
    n: 'Cow fans',
    w: 1500,
    get: () => SX.fans,
    set: v => {
      if (v && fogT) return say('The mist is still running. Start the fans when it has settled.');
      SX.fans = v;
    },
  },
  {
    n: 'Sprinklers',
    w: 370,
    get: () => SX.spray,
    set: v => {
      SX.spray = v;
      coolT = 0;
      if (!v) spray.visible = false;
      else if (!SX.fans) {
        SX.fans = true;
        say('Fans started too. Water without air makes the shed humid and does not cool the cows.');
      }
    },
  },
  {
    n: 'Mosquito mist',
    w: 90,
    note: 'Fans stopped and people sent out. The mist runs, then settles.',
    get: () => !!fogT,
    set: v => {
      if (v != !!fogT) fogRun();
    },
  },
  { n: 'Fly net', w: 200, get: () => st.net, set: v => set('net', v) },
  { n: 'Milking machine', w: 560, get: () => MK.on, set: v => milk(v) },
  {
    n: 'Water pump',
    w: 750,
    note: 'Pump on: borewell water is filling the roof tank.',
    get: () => SX.pump,
    set: v => {
      SX.pump = wp.visible = v;
    },
  },
  {
    n: 'Milking lights',
    w: 320,
    get: () => LS.lMilk,
    set: v => {
      LS.lMilk = v;
      lamps();
      seeDark(v);
    },
  },
  {
    n: 'Night lamps',
    w: 28,
    get: () => LS.lRest,
    set: v => {
      LS.lRest = v;
      lamps();
      seeDark(v);
    },
  },
  {
    n: 'Path and yard',
    w: 80,
    get: () => LS.lSafe,
    set: v => {
      LS.lSafe = v;
      lamps();
      seeDark(v);
    },
  },
  {
    n: 'Room lights',
    w: 60,
    get: () => LS.lRoom,
    set: v => {
      LS.lRoom = v;
      lamps();
      seeDark(v);
    },
  },
  {
    n: 'Milk chiller',
    w: 700,
    get: () => SX.chill,
    set: v => {
      SX.chill = v;
      if (!v) say('Chiller off. Milk should be cooled to 4 °C soon after milking.');
    },
  },
  {
    n: 'Slurry mixer',
    w: 1500,
    red: 1,
    note: 'Danger: poisonous gas. The shop is emptied. Stay out for 30 minutes after it stops.',
    get: () => tank.on,
    set: v => mixer(v),
  },
];
const seeDark = v => {
  if (v && !dark) say('Light is on. Tap Night to see it work.');
};
// pump and switch room, 6 x 10 ft
board(clickD, main, 102.05, 0.42, 5.25, 0, 'DAIRY SWITCHBOARD', SWD);
box(main, 'shirt2', 102.7, 0.6, 0, 1.7, 1, 0.5);
for (let i = 0; i < 2; i++) {
  box(main, 'dark', 102.8 + i * 0.8, 0.7, 0.5, 0.68, 0.8, 0.8);
  for (const q of [0.18, 0.5])
    part(main, 'cyl', i ? 'red' : 'steel', ...P(102.8 + i * 0.8 + q, 0.95, 1.36).toArray(), 0.045, 0.12, 0.045);
}
rod(main, 'cloth', P(104.2, 3.2, 1.1), P(104.2, 3.2, 2.3), 0.2);
part(main, 'cone', 'dark', ...P(104.2, 3.2, 2.42).toArray(), 0.1, 0.25, 0.1);
sign('Keep dry', 104.44, 5.2, 6.2, 1.5, 0.5, -Math.PI / 2, '#c9372c', '#ffffff');
const wp = G();
route(
  wp,
  [
    [102, 5, -5],
    [102, 5, 1.9],
    [104, 5, 1.9],
    [104.2, 3, 3],
    [104.2, 3, 12],
    [101.4, 2.8, 14],
  ],
  WA,
  0.09,
  8,
);
wp.visible = false;
