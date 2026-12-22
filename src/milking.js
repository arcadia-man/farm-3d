// ---------- portable bucket milking machine, drawn at the cow that stands at x = 67 ----------
const MK = { on: false, cow: 5, l: 0, t: 0, goal: 9.2, done: 0, b: 0 },
  mkG = G();
mt.hose = new T.MeshStandardMaterial({ color: '#dcebf0', transparent: true, opacity: 0.5, roughness: 0.1 });
mt.milk = M({ color: '#fffdf4', roughness: 0.4 });
const cups = [],
  drops2 = [];
let milkCurve, mkFill;
{
  const X = 68.35,
    Y = 12.85,
    q = (ge, m, x, y, h, a, b, c, rx = 0, ry = 0, rz = 0) => part(mkG, ge, m, ...P(x, y, h).toArray(), a, b, c, rx, ry, rz),
    HP = Math.PI / 2,
    R1 = (m, a, b, k) => rod(mkG, m, P(...a), P(...b), k);
  // trolley frame, wheels, handle
  for (const y of [-0.55, 0.55]) {
    R1('red', [X - 1.1, Y + y, 0.5], [X + 1.05, Y + y, 0.5], 0.045);
    R1('red', [X + 1.05, Y + y, 0.5], [X + 1.35, Y + y, 3.05], 0.045);
  }
  for (const x of [-1.1, 0, 1.05]) R1('red', [X + x, Y - 0.55, 0.5], [X + x, Y + 0.55, 0.5], 0.045);
  R1('dark', [X + 1.35, Y - 0.55, 3.05], [X + 1.35, Y + 0.55, 3.05], 0.06);
  R1('red', [X + 1.2, Y - 0.55, 1.9], [X + 1.2, Y + 0.55, 1.9], 0.035);
  q('cube', 'steel', X, Y, 0.53, 2.1, 0.04, 1.1);
  for (const y of [-0.72, 0.72]) {
    q('tyre', 'dark', X + 0.7, Y + y, 0.42, 0.32, 0.32, 0.4);
    q('cyl', 'steel', X + 0.7, Y + y, 0.42, 0.16, 0.12, 0.16, HP);
    q('tyre', 'dark', X - 0.95, Y + y * 0.72, 0.16, 0.11, 0.11, 0.2);
    R1('steel', [X - 0.95, Y + y * 0.72, 0.2], [X - 0.95, Y + y * 0.72, 0.5], 0.03);
  }
  // motor with cooling fins, belt guard, vacuum pump, silencer tank, gauge
  q('cyl', 'blue', X + 0.55, Y + 0.24, 0.92, 0.27, 0.72, 0.27, 0, 0, HP);
  for (let i = 0; i < 7; i++) q('cyl', 'blue', X + 0.3 + i * 0.085, Y + 0.24, 0.92, 0.3, 0.022, 0.3, 0, 0, HP);
  q('cyl', 'dark', X + 0.95, Y + 0.24, 0.92, 0.24, 0.1, 0.24, 0, 0, HP);
  q('cube', 'blue', X + 0.55, Y + 0.24, 1.26, 0.3, 0.16, 0.24);
  q('cyl', 'green', X + 0.5, Y - 0.28, 0.86, 0.22, 0.5, 0.22, 0, 0, HP);
  q('cube', 'shirt', X + 0.17, Y, 0.92, 0.1, 0.62, 0.98);
  q('cyl', 'steel', X + 0.75, Y - 0.28, 1.25, 0.09, 0.5, 0.09);
  q('cyl', 'green', X + 0.85, Y, 1.62, 0.17, 0.95, 0.17, HP);
  q('cyl', 'white', X + 1.1, Y - 0.36, 2.25, 0.16, 0.06, 0.16, 0, 0, HP);
  q('cyl', 'steel', X + 1.13, Y - 0.36, 2.25, 0.18, 0.05, 0.18, 0, 0, HP);
  R1('steel', [X + 0.85, Y - 0.36, 1.7], [X + 1.08, Y - 0.36, 2.1], 0.03);
  q('cube', 'red', X + 1.05, Y - 0.36, 2.29, 0.012, 0.1, 0.012, 0.6);
  // steel bucket, 25 litres, clear lid, pulsator
  const bx = X - 0.58;
  q('cyl', 'chrome', bx, Y, 1.04, 0.46, 0.98, 0.46);
  q('cyl', 'chrome', bx, Y, 0.58, 0.48, 0.06, 0.48);
  q('cyl', 'chrome', bx, Y, 1.5, 0.48, 0.05, 0.48);
  q('limb', 'chrome', bx, Y, 1.66, 0.3, 0.28, 0.3, Math.PI);
  q('limb', 'chrome', bx, Y, 1.6, 0.46, 0.18, 0.46, Math.PI);
  q('cyl', 'hose', bx, Y, 1.83, 0.33, 0.07, 0.33);
  q('cyl', 'dark', bx, Y, 1.79, 0.34, 0.03, 0.34);
  for (const y of [-0.44, 0.44]) R1('chrome', [bx, Y + y, 1.42], [bx, Y + y * 0.8, 2.08], 0.025);
  R1('chrome', [bx, Y - 0.36, 2.08], [bx, Y + 0.36, 2.08], 0.035);
  q('cube', 'dark', bx + 0.1, Y + 0.02, 1.96, 0.26, 0.17, 0.2);
  q('cube', 'shirt', bx + 0.1, Y + 0.02, 2.06, 0.12, 0.04, 0.1);
  q('cyl', 'chrome', bx - 0.17, Y + 0.1, 1.93, 0.045, 0.16, 0.045);
  q('cyl', 'chrome', bx - 0.05, Y - 0.18, 1.93, 0.045, 0.16, 0.045);
  box(mkG, 'black', bx - 0.09, Y - 0.5, 0.64, 0.18, 0.05, 0.84);
  mkFill = new T.Mesh(geo.cube, mt.milk);
  mkFill.position.copy(P(bx, Y - 0.505, 0.7));
  mkG.add(mkFill);
  // claw and four cups on the teats
  q('ball', 'hose', 67, 16.83, 0.72, 0.17, 0.13, 0.17);
  q('cyl', 'chrome', 67, 16.83, 0.66, 0.15, 0.1, 0.15);
  q('ball', 'milk', 67, 16.83, 0.68, 0.12, 0.06, 0.12);
  for (const x of [-0.16, 0.16])
    for (const y of [-0.18, 0.17]) {
      const a = P(67 + x * 0.55, 16.83 + y * 0.6, 0.78),
        b = P(67 + x, 16.83 + y, 1.05),
        e = P(67 + x, 16.83 + y, 1.72);
      rod(mkG, 'black', a, b, 0.035);
      const g = new T.Group();
      g.position.copy(b);
      mkG.add(g);
      for (const [m, r0, h, y0] of [
        ['chrome', 0.075, 0.56, 0.3],
        ['black', 0.085, 0.1, 0.6],
        ['black', 0.055, 0.12, -0.02],
      ]) {
        const o = new T.Mesh(geo.cyl, mt[m]);
        o.scale.set(r0, h, r0);
        o.position.y = y0;
        o.castShadow = true;
        g.add(o);
      }
      cups.push(g);
    }
  const tube = (m, pts, k) => {
    const cu = new T.CatmullRomCurve3(pts.map(p => P(...p))),
      o = new T.Mesh(new T.TubeGeometry(cu, 48, k, 9), mt[m]);
    o.castShadow = m != 'hose';
    o.receiveShadow = true;
    mkG.add(o);
    return cu;
  };
  milkCurve = tube(
    'hose',
    [
      [67.02, 16.78, 0.66],
      [67.5, 16.2, 0.3],
      [68.05, 15.4, 0.16],
      [68.1, 14.3, 0.2],
      [67.75, 13.4, 0.9],
      [bx - 0.12, Y + 0.3, 1.9],
      [bx - 0.17, Y + 0.1, 2.02],
    ],
    0.055,
  );
  for (const e of [0.04, -0.05])
    tube(
      'black',
      [
        [67.05 + e, 16.75, 0.78],
        [67.62 + e, 16.15, 0.38],
        [68.2 + e, 15.4, 0.24],
        [68.28 + e, 14.3, 0.3],
        [68.02 + e, 13.4, 1.05],
        [bx + 0.1 + e * 2, Y + 0.2, 2.02],
      ],
      0.024,
    );
  tube(
    'black',
    [
      [bx - 0.05, Y - 0.18, 2.02],
      [bx + 0.25, Y - 0.35, 2.3],
      [X + 0.35, Y - 0.42, 2.1],
      [X + 0.72, Y - 0.3, 1.75],
    ],
    0.05,
  );
  tube(
    'black',
    [
      [X + 0.5, Y + 0.5, 0.9],
      [X + 1.3, Y + 0.75, 0.3],
      [X + 2.6, Y + 0.6, 0.06],
      [X + 4.4, Y - 1.4, 0.06],
    ],
    0.03,
  );
  for (let i = 0; i < 9; i++) {
    const o = new T.Mesh(geo.ball, mt.milk);
    o.scale.setScalar(0.04);
    o.visible = false;
    mkG.add(o);
    drops2.push(o);
  }
  hit(clickD, mkG, X, Y, 1.3, 2.8, 1.6, 2.8, () => (MK.on || cur.near == 'milk' ? milk(!MK.on) : milkView()), 60);
}
function milkUI() {
  $('ml').textContent = MK.l.toFixed(1) + ' L';
  $('mt').textContent = MK.done + ' of 15';
  $('mb').textContent = MK.on ? 'Stop' : MK.l > 0 && MK.t >= 1 ? 'Milked' : 'Start milking';
  $('mb').disabled = !MK.on && MK.t >= 1;
  $('mb').setAttribute('aria-pressed', MK.on);
  const h = Math.max(0.01, 0.8 * Math.min(1, MK.b / 25));
  mkFill.scale.set(0.1, h, 0.02);
  mkFill.position.y = 0.66 + h / 2;
}
function milk(v) {
  if (v && MK.t >= 1) milkNext();
  MK.on = v;
  for (const o of drops2) o.visible = false;
  if (!v) {
    $('mv').textContent = '0 kPa';
    cups.forEach(g => g.scale.set(1, 1, 1));
  }
  milkUI();
  dirty = 2;
}
function milkNext() {
  if (MK.b > 16) {
    MK.b = 0;
    say('Bucket emptied into the milk can.');
  }
  MK.on = false;
  MK.cow = (MK.cow + 1) % 15;
  if (MK.done >= 15) MK.done = 0;
  MK.t = 0;
  MK.l = 0;
  MK.goal = 7.6 + ((MK.cow * 37) % 30) / 10;
  const dx = (MK.cow - 5) * 4;
  mkG.position.x = dx;
  milker.g.position.x = P(68.5 + dx, 0).x;
  R.shadowMap.needsUpdate = true;
  milkUI();
}
function milkTick(dt, now) {
  if (!MK.on) return;
  MK.t = Math.min(1, MK.t + dt / 16);
  const f = MK.t,
    e = f * f * (3 - 2 * f),
    l = MK.goal * e;
  MK.b += l - MK.l;
  MK.l = l;
  const p = Math.sin(now * 0.00628);
  if (!calm)
    cups.forEach((g, i) => {
      const k = 1 + 0.09 * (i % 2 ? p : -p);
      g.scale.set(k, 1, k);
    });
  drops2.forEach((o, i) => {
    o.visible = f > 0.05 && f < 0.96;
    o.position.copy(milkCurve.getPoint((i / 9 + now / 1500) % 1));
  });
  $('mv').textContent = 45 + Math.round(p) + ' kPa';
  if (f >= 1) {
    MK.done++;
    MK.on = false;
    milk(false);
    say('Milk flow has stopped. ' + MK.goal.toFixed(1) + ' litres. Close the vacuum, take off the cups, dip the teats.');
  }
  milkUI();
  dirty = 2;
}
flush();
function flush() {
  for (const { g, ge, m, a } of inst.values()) {
    const o = new T.InstancedMesh(geo[ge], mt[m], a.length);
    a.forEach((q, i) => o.setMatrixAt(i, q));
    o.receiveShadow = ge != 'leaf';
    o.frustumCulled = false;
    o.castShadow = ge != 'tuft' && !mt[m].transparent && !mt[m].isMeshBasicMaterial;
    g.add(o);
  }
  inst.clear();
}
let sky;
{
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 1024;
  const g = c.getContext('2d'),
    q = g.createLinearGradient(0, 0, 0, 1024);
  q.addColorStop(0, '#3f8fc4');
  q.addColorStop(0.38, '#a9d3e6');
  q.addColorStop(0.5, '#e4ece6');
  q.addColorStop(1, '#cfe2e6');
  g.fillStyle = q;
  g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 34; i++) {
    const x = rnd() * 2048,
      y = 290 + rnd() * 170,
      k = (y - 200) / 260,
      n = 14 + rnd() * 16;
    for (let j = 0; j < n; j++) {
      const a = x + ((rnd() + rnd() - 1) * 150) / k ** 0.3,
        b = y + (rnd() - 0.6) * 20,
        z = 18 + rnd() * 34,
        h = g.createRadialGradient(a, b, 0, a, b, z);
      h.addColorStop(0, '#ffffff30');
      h.addColorStop(1, '#ffffff00');
      g.fillStyle = h;
      for (const o of [0, -2048, 2048]) {
        g.save();
        g.translate(o, 0);
        g.fillRect(a - z, b - z, 2 * z, 2 * z);
        g.restore();
      }
    }
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  sky = new T.Mesh(
    new T.SphereGeometry(1000, 24, 24),
    new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, toneMapped: false }),
  );
  S.add(sky);
  const e = new T.Scene();
  e.add(new T.Mesh(new T.SphereGeometry(50, 24, 24), new T.MeshBasicMaterial({ map: t, side: T.BackSide })));
  const f = new T.Mesh(new T.CircleGeometry(49, 24), new T.MeshBasicMaterial({ color: '#8c9468' }));
  f.rotation.x = -Math.PI / 2;
  f.position.y = -3;
  e.add(f);
  const pm = new T.PMREMGenerator(R);
  S.environment = pm.fromScene(e, 0.03).texture;
  for (const k in mt) mt[k].envMapIntensity = 0.55;
}
// plan x, y, height, reach, milking-time strength, night-rest strength, colour
const LT = [
  [55, 16.8, 9.8, 40, 46, 6],
  [69, 16.8, 9.8, 40, 46, 6],
  [83, 16.8, 9.8, 40, 46, 6],
  [98, 16.8, 9.8, 40, 46, 6],
  [111.8, 10, 9.8, 36, 44, 5],
  [31, 12.4, 9.2, 34, 30, 14],
  [4, 4, 13, 46, 110, 60],
  [5, 20, 8.4, 13, 26, 0, 1],
  [96.6, 6.6, 8, 11, 20, 9, 1],
  [96, 1.8, 7.6, 7, 12, 0, 1],
  [83.5, 5, 8, 13, 16, 0, 1],
  [102, 6.5, 8.6, 12, 16, 0, 1],
];
const LC = ['lMilk', 'lMilk', 'lMilk', 'lMilk', 'lMilk', 'lSafe', 'lSafe', 'lRoom', 'lRoom', 'lRoom', 'lRoom', 'lRoom'],
  LS = { lMilk: false, lSafe: false, lRest: false, lRoom: false };
const bulbs = LT.map(([x, y, h, d]) => {
  const l = new T.PointLight('#fff1d6', 0, d, 1.5);
  l.visible = false;
  l.position.copy(P(x, y, h));
  DR.add(l);
  return l;
});
const gt = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d'),
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, '#fff');
  q.addColorStop(0.25, '#ffffff66');
  q.addColorStop(1, '#fff0');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
const halos = glow.map(([k, p]) => {
  const o = new T.Sprite(
    new T.SpriteMaterial({
      map: gt,
      color: k == 'lRest' ? '#ff4a30' : '#ffe9bd',
      transparent: true,
      opacity: 0.65,
      blending: T.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  );
  o.scale.setScalar(k == 'lRest' ? 2.4 : 3.2);
  o.position.copy(p);
  o.k = k;
  o.visible = false;
  DR.add(o);
  return o;
});
let dark = false,
  mode = 'milk',
  lean = false;
function ambient(on) {
  dark = on;
  sun.intensity = on ? 0.28 : 3.4;
  sun.color.set(on ? '#a9c0ff' : '#fff0d2');
  hemi.intensity = on ? 0.2 : 1.35;
  for (const k in mt) mt[k].envMapIntensity = on ? 0.05 : 0.55;
  sky.material.color.set(on ? '#131c34' : '#fff');
  netM.forEach(m => m.color.set(on ? '#5d666b' : '#dfeee6'));
  S.fog.color.set(on ? '#111a2c' : '#cfe2e6');
  $('t-night').setAttribute('aria-pressed', on);
  R.shadowMap.needsUpdate = true;
  dirty = 2;
}
function lamps() {
  bulbs.forEach((l, i) => {
    const q = LT[i],
      k = LC[i],
      dim = LS.lRest && !LS.lMilk;
    let v = 0,
      col = '#fff1d6';
    if (dark) {
      if (k == 'lMilk') {
        if (LS.lMilk) v = q[4];
        else if (LS.lRest) {
          v = q[5];
          col = '#ff5236';
        }
      } else if (LS[k]) v = dim && q[5] ? q[5] : dim && k == 'lRoom' ? 0 : q[4];
    }
    l.intensity = v;
    l.visible = dark && (!lean || i == 0 || i == 2 || i == 5 || i == 6);
    l.color.set(col);
  });
  for (const k in LS)
    mt[k].color.set(k == 'lRest' ? (LS[k] ? '#ff5a40' : '#7d2a22') : LS[k] ? '#fffaf0' : dark ? '#4a4f55' : '#dfe3e3');
  halos.forEach(o => (o.visible = dark && LS[o.k]));
  dirty = 2;
}
function night(on, m = mode) {
  mode = m;
  st.night = on;
  ambient(on);
  $('lm').setAttribute('aria-pressed', m == 'milk');
  $('lr').setAttribute('aria-pressed', m == 'rest');
  LS.lMilk = on && m == 'milk';
  LS.lSafe = LS.lRoom = on;
  LS.lRest = on && m == 'rest';
  lamps();
}
// drifting mist
const ft = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d'),
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, '#ffffffcc');
  q.addColorStop(0.5, '#ffffff80');
  q.addColorStop(1, '#ffffff00');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
const mist = FN.flatMap(([x, y, h]) =>
  Array.from({ length: 12 }, (_, i) => {
    const o = new T.Sprite(
      new T.SpriteMaterial({
        map: ft,
        color: '#f1f8fb',
        fog: false,
        toneMapped: false,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    o.visible = false;
    DR.add(o);
    return { o, p: P(x, y, h), f: i / 12, a: rnd() * 6.28 };
  }),
);
const SX = { fans: false, spray: false, pump: false, chill: true };
let fogV = false,
  fogT = 0;
function fogStep(now) {
  const t = calm ? 6 : (now - fogT) / 1000,
    pow = t < 12 ? Math.min(1, t / 2.5) : Math.max(0, 1 - (t - 12) / 7);
  for (const m of mist) {
    const k = (m.f + (calm ? 0.3 : now / 4200)) % 1,
      q = 0.6 + k * 3.2;
    m.o.visible = pow > 0;
    m.o.position.set(
      m.p.x + Math.cos(m.a) * q,
      m.p.y - 0.5 - k * 5.5,
      m.p.z + Math.sin(m.a) * q * 0.7 + (m.p.z < 0 ? k * 1.6 : 0),
    );
    m.o.scale.setScalar(2 + k * 8);
    m.o.material.opacity = 0.55 * pow * Math.sin(Math.PI * Math.min(1, 0.12 + k * 0.88)) * (dark ? 0.35 : 1);
  }
  const msg =
    t < 12
      ? 'Misting for about 1 minute. Everyone stays out.'
      : t < 19
        ? 'Stay out 20 to 30 minutes while the mist settles.'
        : 'Done. Fans on, uncover feed and water, wipe udders before milking.';
  if ($('chkline').textContent != msg) $('chkline').textContent = msg;
  if (t >= 19) {
    fogT = 0;
    $('fb').textContent = 'Start mist';
    $('fb').setAttribute('aria-pressed', false);
    mist.forEach(m => (m.o.visible = false));
    crew();
  }
  dirty = 2;
}
function fogStop() {
  fogV = false;
  if (fogT) {
    fogT = 0;
    crew();
  }
  mist.forEach(m => (m.o.visible = false));
  $('fb').textContent = 'Start mist';
  $('fb').setAttribute('aria-pressed', false);
}
function fogRun() {
  SX.fans = false;
  if (fogT) {
    fogT = 0;
    mist.forEach(m => (m.o.visible = false));
    $('chkline').textContent = 'Stopped.';
  } else fogT = performance.now();
  $('fb').textContent = fogT ? 'Stop mist' : 'Start mist';
  $('fb').setAttribute('aria-pressed', !!fogT);
  crew();
}
// sprinkler droplets
const spray = (() => {
  const a = [],
    n = 70;
  for (const [x, y] of noz)
    for (let i = 0; i < n; i++) {
      const w = rnd() * 6.283,
        q = Math.sqrt(rnd()),
        p = P(x, y);
      a.push([p.x, p.z, Math.cos(w) * q * 3.9, Math.sin(w) * q * 2.3, rnd()]);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(a.length * 6), 3));
  const o = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#2a9df0', transparent: true, opacity: 0.9 }));
  o.frustumCulled = false;
  o.visible = false;
  DR.add(o);
  o.step = t => {
    const q = g.attributes.position.array;
    a.forEach(([x, z, dx, dz, f], i) => {
      const k = (f + t * 1.3) % 1,
        k2 = Math.min(1, k + 0.07),
        y = v => 8 - 3.6 * v * v - 0.2 * v;
      q.set([x + dx * k, y(k), z + dz * k, x + dx * k2, y(k2), z + dz * k2], i * 6);
    });
    g.attributes.position.needsUpdate = true;
  };
  return o;
})();
// falling rain
const drops = (() => {
  const n = 1700,
    a = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const x = rnd() * 170 - 85,
      y = rnd() * 50,
      z = rnd() * 80 - 40;
    a.set([x, y, z, x - 0.15, y + 1.7, z], i * 6);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(a, 3));
  const o = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#4f86a8', transparent: true, opacity: 0.55 }));
  o.frustumCulled = false;
  S.add(o);
  return o;
})();
