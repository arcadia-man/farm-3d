// ---------- people, jointed so they can work and walk ----------
geo.torso = new T.LatheGeometry(
  [
    [0, 0],
    [0.4, 0],
    [0.46, 0.25],
    [0.42, 0.75],
    [0.5, 1.25],
    [0.53, 1.5],
    [0.42, 1.72],
    [0.18, 1.86],
    [0, 1.88],
  ].map(p => new T.Vector2(...p)),
  20,
);
geo.skirt = new T.LatheGeometry(
  [
    [0.72, 0],
    [0.62, 0.6],
    [0.5, 1.3],
    [0.42, 1.75],
  ].map(p => new T.Vector2(...p)),
  20,
);
mt.saree.side = T.DoubleSide;
const poses = {
  stand: { t: [0.04, -0.04], k: [0, 0], a: [0.12, -0.05], e: [0.25, 0.2] },
  sweep: { b: -0.32, t: [0.35, -0.2], k: [-0.2, -0.1], a: [1.05, 0.7], e: [0.5, 0.6] },
  edge: { y: 1.55, b: -0.05, t: [1.45, 1.4], k: [-1.4, -1.35], a: [0.95, 0.9], e: [0.45, 0.5] },
  squat: { y: 1.02, b: -0.35, t: [1.75, 1.6], k: [-2.25, -2.2], a: [1.15, 1.1], e: [0.5, 0.55] },
  sit: { y: 1.55, b: 0, t: [1.5, 1.5], k: [-1.45, -1.45], a: [0.55, 0.5], e: [0.7, 0.8] },
  give: { b: -0.08, t: [0.05, -0.1], k: [0, 0], a: [1.15, 0.1], e: [0.35, 0.3] },
  push: { b: -0.2, t: [0.4, -0.35], k: [-0.15, -0.35], a: [0.85, 0.85], e: [0.45, 0.45] },
  head: { t: [0.3, -0.3], k: [-0.1, -0.3], a: [2.65, 2.65], e: [0.5, 0.5] },
  can: { t: [0.3, -0.3], k: [-0.1, -0.3], a: [0.02, -0.15], e: [0.05, 0.3] },
};
const folk = [];
function person(o, list = folk, root = DR) {
  const g = new T.Group(),
    mk = (p, ge, m, x, y, z, a, b, c) => {
      const q = new T.Mesh(geo[ge], mt[m]);
      q.position.set(x, y, z);
      q.scale.set(a, b, c);
      q.castShadow = !o.route;
      q.receiveShadow = true;
      p.add(q);
      return q;
    },
    pv = (p, x, y, z) => {
      const q = new T.Group();
      q.position.set(x, y, z);
      p.add(q);
      return q;
    };
  const sk = o.skin || 'skin',
    sh = o.top || 'shirt2',
    lg = o.leg || 'navy',
    hip = pv(g, 0, 2.85, 0),
    up = pv(hip, 0, 0, 0);
  mk(up, 'torso', sh, 0, -0.05, 0, 0.62, 1, 0.98);
  mk(up, 'cyl', sk, 0, 1.95, 0, 0.15, 0.3, 0.15);
  mk(up, 'ball', sk, 0.05, 2.36, 0, 0.28, 0.36, 0.25);
  mk(up, 'ball', sk, 0.32, 2.31, 0, 0.07, 0.09, 0.05);
  mk(up, 'ball', 'dark', -0.035, 2.47, 0, 0.29, 0.31, 0.275);
  for (const q of [-1, 1]) {
    mk(up, 'ball', sk, 0.02, 2.34, q * 0.25, 0.06, 0.09, 0.04);
    mk(up, 'ball', 'hoof', 0.3, 2.41, q * 0.1, 0.03, 0.03, 0.03);
    mk(up, 'ball', sh, 0, 1.52, q * 0.47, 0.2, 0.22, 0.2);
  }
  if (o.woman) {
    mk(up, 'ball', 'dark', -0.28, 2.3, 0, 0.18, 0.2, 0.18);
    mk(hip, 'skirt', sh, 0, -1.75, 0, 0.85, 1.05, 0.9);
    mk(up, 'ball', o.scarf || 'shirt', 0.0, 1.25, 0.1, 0.36, 0.62, 0.5);
  }
  if (o.gamcha) {
    mk(up, 'ball', 'cloth', 0, 2.55, 0, 0.33, 0.2, 0.3);
    mk(up, 'tyre', 'cloth', 0, 2.52, 0, 0.26, 0.24, 0.3).rotation.x = Math.PI / 2;
  }
  const T1 = [],
    K = [],
    A = [],
    E = [];
  for (const q of [-1, 1]) {
    const t = pv(hip, 0, 0, q * 0.22);
    mk(t, 'limb', lg, 0, -0.68, 0, 0.25, 1.42, 0.25);
    const k = pv(t, 0, -1.36, 0);
    mk(k, 'ball', lg, 0, 0, 0, 0.17, 0.17, 0.17);
    mk(k, 'limb', lg, 0, -0.62, 0, 0.17, 1.25, 0.17);
    mk(k, 'ball', sk, 0, -1.25, 0, 0.1, 0.12, 0.1);
    mk(k, 'ball', o.boot || 'hoof', 0.13, -1.38, 0, 0.32, 0.12, 0.15);
    T1.push(t);
    K.push(k);
    const a = pv(up, 0, 1.52, q * 0.56);
    mk(a, 'limb', sh, 0, -0.45, 0, 0.18, 0.92, 0.18);
    const e = pv(a, 0, -0.9, 0);
    mk(e, 'ball', sk, 0, 0, 0, 0.11, 0.11, 0.11);
    mk(e, 'limb', sk, 0, -0.4, 0, 0.115, 0.82, 0.115);
    mk(e, 'ball', sk, 0.02, -0.9, 0, 0.09, 0.15, 0.07);
    A.push(a);
    E.push(e);
  }
  const po = poses[o.pose || 'stand'];
  hip.position.y = po.y || 2.85;
  up.rotation.z = po.b || 0;
  for (const i of [0, 1]) {
    T1[i].rotation.z = po.t[i];
    K[i].rotation.z = po.k[i];
    A[i].rotation.z = po.a[i] - (po.b || 0) * 0.4;
    E[i].rotation.z = po.e[i];
  }
  if (o.coat) {
    mk(hip, 'skirt', o.coat, 0, -1.35, 0, 0.72, 0.85, 0.82);
    mk(up, 'cyl', o.coat, 0.33, 0.95, 0, 0.02, 1.5, 0.015);
  }
  if (o.cap) {
    mk(up, 'ball', o.cap, -0.02, 2.5, 0, 0.32, 0.32, 0.31);
    mk(up, 'cyl', o.cap, -0.01, 2.42, 0, 0.325, 0.06, 0.315);
  }
  if (o.mask) mk(up, 'ball', o.mask, 0.2, 2.24, 0, 0.15, 0.13, 0.17);
  if (o.helmet) {
    mk(up, 'ball', o.helmet, 0, 2.5, 0, 0.35, 0.3, 0.33);
    mk(up, 'cyl', o.helmet, 0.08, 2.5, 0, 0.42, 0.03, 0.36);
  }
  if (o.prop) o.prop(mk, { g, up, hip, hand: E });
  if (o.route) {
    const b = new T.Mesh(
      new T.CircleGeometry(0.8, 20),
      new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.28, depthWrite: false }),
    );
    b.rotation.x = -Math.PI / 2;
    b.position.y = 0.06;
    g.add(b);
  }
  g.position.copy(PP(o.x, o.y, o.h || 0.05));
  g.rotation.y = (-(o.dir || 0) * Math.PI) / 180;
  root.add(g);
  let L = 0;
  const seg = [];
  if (o.route)
    for (let i = 1; i < o.route.length; i++) {
      const a = o.route[i - 1],
        b = o.route[i],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      seg.push([L, d, a, b]);
      L += d;
    }
  const f = { o, g, T1, K, A, E, po, seg, L };
  list.push(f);
  return f;
}
const broom = (mk, p) => {
  const q = mk(p.g, 'cyl', 'wood', 1.15, 2, 0, 0.05, 4.4, 0.05);
  q.rotation.z = 0.42;
  const h = mk(p.g, 'cone', 'straw', 2.05, 0.35, 0, 0.4, 0.9, 0.55);
};
const cans = (mk, p) => {
  for (const e of p.hand) {
    mk(e, 'cyl', 'steel', 0, -1.55, 0, 0.36, 0.95, 0.36);
    mk(e, 'cyl', 'steel', 0, -1.02, 0, 0.2, 0.2, 0.2);
  }
};
const load = (m, a, b, c) => (mk, p) => mk(p.up, m == 'sil' ? 'ball' : 'cube', m, 0.05, 2.95 + b * 0.45, 0, a, b, c);
const bucket = (mk, p) => {
  mk(p.hand[1], 'cyl', 'blue', 0, -1.35, 0, 0.42, 0.75, 0.42);
};
// job numbers match JOBS below; `all` people also show in the ordinary views
person({ x: 69, y: 12.2, dir: 80, pose: 'sweep', top: 'shirt', leg: 'khaki', gamcha: 1, prop: broom, job: 0 });
person({ x: 54, y: 12.2, dir: 80, pose: 'sweep', top: 'shirt', leg: 'khaki', gamcha: 1, prop: broom, job: -2, all: 1 });
person({
  x: 75.5,
  y: 12,
  dir: 90,
  pose: 'push',
  top: 'green',
  leg: 'navy',
  skin: 'skin2',
  prop: (mk, p) => {
    const q = mk(p.g, 'cyl', 'wood', 1.3, 1.8, 0, 0.05, 4.4, 0.05);
    q.rotation.z = 0.5;
    mk(p.g, 'cube', 'steel', 2.35, 0.2, 0, 0.12, 0.5, 1.5);
  },
  job: 0,
});
const milker = person({
  x: 68.5,
  y: 17,
  dir: 180,
  pose: 'squat',
  top: 'shirt2',
  leg: 'khaki',
  job: 1,
  all: 1,
  h: 0.17,
  boot: 'dark',
});
person({
  x: 7.4,
  y: 13.4,
  dir: 90,
  pose: 'can',
  top: 'shirt2',
  leg: 'navy',
  prop: cans,
  job: 2,
  route: [
    [44, 12.4],
    [13, 12.4],
    [7.4, 13.4],
    [7.4, 16.4],
  ],
});
person({ x: 4.5, y: 22.4, dir: 180, pose: 'give', top: 'kurta', leg: 'kurta', job: 2, all: 1, h: 0.3 });
person({
  x: -1.9,
  y: 21.6,
  dir: -8,
  pose: 'give',
  top: 'saree',
  woman: 1,
  leg: 'saree',
  scarf: 'shirt',
  job: 2,
  all: 1,
  prop: bucket,
});
person({ x: -3.8, y: 19.4, dir: 20, top: 'green', leg: 'khaki', skin: 'skin2', job: 2, all: 1, prop: bucket });
person({
  x: 49,
  y: 23.6,
  pose: 'head',
  top: 'shirt',
  leg: 'khaki',
  gamcha: 1,
  prop: load('sil', 0.85, 0.4, 0.85),
  job: 3,
  route: [
    [53, 23.6],
    [103, 23.6],
    [53, 23.6],
  ],
});
person({ x: 36.9, y: 23.35, dir: 0, top: 'shirt2', pose: 'push', leg: 'navy', job: 3 });
person({
  x: 14,
  y: 13,
  pose: 'head',
  top: 'shirt2',
  leg: 'khaki',
  prop: load('straw', 1.1, 1.1, 2.1),
  job: 4,
  route: [
    [9.6, 9],
    [14.4, 12.6],
    [14.4, 18.4],
  ],
});
person({ x: 9.2, y: 6.6, dir: 60, pose: 'give', top: 'shirt', leg: 'navy', gamcha: 1, job: 4 });
person({ x: -10.6, y: 7.5, dir: 180, pose: 'sit', top: 'green', leg: 'khaki', h: 2.45, skin: 'skin2', job: 4 });
person({ x: 81, y: 23.5, dir: -90, pose: 'give', top: 'white', leg: 'navy', job: 5, all: 1 });
person({ x: 77.2, y: 23.6, dir: -20, top: 'kurta', leg: 'kurta', skin: 'skin2', gamcha: 1, job: 5, all: 1 });
person({ x: 88.2, y: 7.6, dir: -70, pose: 'give', top: 'saree', woman: 1, leg: 'saree', job: 5, all: 1, h: 0.3, prop: bucket });
person({ x: 96.35, y: 7, dir: 155, pose: 'sit', top: 'kurta', leg: 'navy', h: 0.62, job: 6, room: 1 });
person({
  x: 88,
  y: 12.5,
  dir: 20,
  top: 'shirt',
  leg: 'khaki',
  gamcha: 1,
  pose: 'give',
  job: 6,
  prop: (mk, p) => mk(p.hand[0], 'ball', 'lamp', 0.05, -1.1, 0, 0.14, 0.14, 0.14),
});
person({
  x: 99.4,
  y: 12.1,
  dir: -90,
  pose: 'give',
  top: 'green',
  leg: 'khaki',
  job: -9,
  fog: 1,
  prop: (mk, p) => mk(p.up, 'ball', 'white', 0.24, 2.27, 0, 0.15, 0.15, 0.18),
});
// machinery is built round its own origin, then parked
{
  const q = (ge, m, ...a) => part(parked, ge, m, ...a.concat(Array(9 - a.length).fill(0)));
  q('cube', 'red', 2.2, 3.25, 0, 4, 1.25, 1.7);
  q('ball', 'red', 2.2, 3.85, 0, 2, 0.38, 0.85);
  q('cube', 'dark', 4.25, 3.2, 0, 0.1, 1.2, 1.4);
  for (let i = 0; i < 5; i++) q('cube', 'steel', 4.31, 2.8 + i * 0.22, 0, 0.05, 0.06, 1.3);
  for (const z of [-0.55, 0.55]) q('ball', 'lamp', 4.3, 3.65, z, 0.1, 0.16, 0.16);
  q('cube', 'dark', 0.8, 2.3, 0, 5.4, 0.8, 1);
  q('cube', 'red', -1.2, 3.05, 0, 2, 0.5, 2.3);
  q('cube', 'dark', -1.35, 3.6, 0, 1.2, 0.35, 1.3);
  q('cube', 'dark', -1.95, 4.2, 0, 0.25, 1.1, 1.3);
  for (const z of [-1, 1]) {
    q('tyre', 'dark', -1.6, 2.15, z * 2, 1.55, 1.55, 1.8);
    q('cyl', 'shirt', -1.6, 2.15, z * 2, 1, 0.45, 1, Math.PI / 2);
    q('cyl', 'red', -1.6, 2.15, z * 2, 0.35, 0.6, 0.35, Math.PI / 2);
    for (let k = 0; k < 20; k++) {
      const a = (k * Math.PI) / 10;
      q('cube', 'hoof', -1.6 + Math.cos(a) * 2.08, 2.15 + Math.sin(a) * 2.08, z * 2, 0.2, 0.16, 1, 0, 0, a + Math.PI / 2);
    }
    q('tyre', 'dark', 3.4, 1.3, z * 1.6, 0.95, 0.95, 1.1);
    q('cyl', 'shirt', 3.4, 1.3, z * 1.6, 0.6, 0.4, 0.6, Math.PI / 2);
    q('cube', 'red', -1.6, 4.2, z * 1.95, 2.4, 0.15, 1);
    q('cube', 'red', -0.45, 3.7, z * 1.95, 0.15, 1.1, 1);
  }
  rod(parked, 'dark', V(2.9, 4, 0.5), V(2.9, 6.3, 0.5), 0.11);
  rod(parked, 'dark', V(0.1, 3.5, 0), V(-0.4, 4.7, 0), 0.06);
  q('tyre', 'dark', -0.4, 4.7, 0, 0.45, 0.45, 0.2, 0, Math.PI / 2);
  const t = (ge, m, ...a) => part(trolley, ge, m, ...a.concat(Array(9 - a.length).fill(0)));
  t('cube', 'blue', 0, 2.6, 0, 11, 0.3, 6);
  for (const z of [-1, 1]) {
    t('cube', 'blue', 0, 3.4, z * 2.95, 11, 1.5, 0.12);
    t('tyre', 'dark', 0.8, 1.45, z * 2.5, 1.05, 1.05, 1.2);
    t('cyl', 'shirt', 0.8, 1.45, z * 2.5, 0.65, 0.5, 0.65, Math.PI / 2);
  }
  t('cube', 'blue', -5.45, 3.4, 0, 0.12, 1.5, 6);
  t('cube', 'steel', -6.8, 2.2, 0, 3, 0.3, 0.4);
  for (let h = 0; h < 3; h++)
    for (let i = 0; i < 4; i++)
      for (let k = 0; k < 2; k++)
        if (!(h == 2 && i > 1)) {
          const b = box(trolley, 'straw', 0, 0, 0, 2.45, 2.7, 1.5);
          b.position.set(-4 + i * 2.55, 3.55 + h * 1.55, k * 2.8 - 1.4);
        }
  trolley.position.copy(P(5.7, 7.5));
  trolley.visible = false;
  const c = (ge, m, ...a) => part(cart, ge, m, ...a.concat(Array(9 - a.length).fill(0)));
  c('cube', 'green', 0, 1.2, 0, 4, 0.15, 2);
  for (const z of [-1, 1]) {
    c('cube', 'green', 0, 1.75, z * 0.97, 4, 1.1, 0.07);
    c('tyre', 'dark', 0.2, 0.75, z * 1.1, 0.55, 0.55, 0.5);
    c('cyl', 'steel', 0.2, 0.75, z * 1.1, 0.32, 0.18, 0.32, Math.PI / 2);
    rod(cart, 'steel', V(-2, 1.5, z * 0.7), V(-3.4, 2.9, z * 0.6), 0.06);
  }
  for (const x of [-1.97, 1.97]) c('cube', 'green', x, 1.75, 0, 0.07, 1.1, 2);
  c('ball', 'sil', 0, 2.05, 0, 1.9, 0.75, 0.92);
}
function park(job) {
  const d = job == 4;
  parked.position.copy(d ? P(-8.6, 7.5, 0) : P(6.2, 4, 0));
  parked.rotation.y = d ? Math.PI : 0;
  trolley.visible = d;
  cart.position.copy(job == 3 ? P(41.2, 23.35, 0.05) : P(18, 8, 0));
  cart.rotation.y = 0;
}
park();
