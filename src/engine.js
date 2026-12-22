const $ = i => document.getElementById(i),
  T = window.THREE;
let R;
try {
  R = new T.WebGLRenderer({ canvas: $('c'), antialias: true });
} catch (e) {
  $('load').textContent =
    'This browser could not start 3D graphics. Try opening the page in Chrome or Safari with hardware acceleration on.';
  throw e;
}
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
R.shadowMap.autoUpdate = false;
R.toneMapping = T.ACESFilmicToneMapping;
R.toneMappingExposure = 1.05;
const S = new T.Scene(),
  DR = new T.Group();
S.add(DR);
const cam = new T.PerspectiveCamera(42, 1, 0.2, 1500);
S.fog = new T.Fog('#cfe2e6', 260, 900);
let hemi;
S.add((hemi = new T.HemisphereLight('#dcefff', '#a08e6c', 1.35)));
const sun = new T.DirectionalLight('#fff0d2', 3.4);
sun.position.set(-55, 85, 70);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.12;
Object.assign(sun.shadow.camera, { left: -85, right: 85, top: 55, bottom: -55, near: 10, far: 260 });
S.add(sun, sun.target);
function aimSun(x, z, w, d, k = 1) {
  sun.target.position.set(x, 0, z);
  sun.position.set(x - 55 * k, 85 * k, z + 70 * k);
  Object.assign(sun.shadow.camera, { left: -w, right: w, top: d, bottom: -d, far: 260 * k });
  sun.shadow.camera.updateProjectionMatrix();
  R.shadowMap.needsUpdate = true;
}

// ---------- textures, drawn in code. Each repeats every `ft` feet. ----------
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function tex(w, h, ft, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  t.ft = ft;
  return t;
}
const speck = (g, w, h, n, cols, s = 2) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[(rnd() * cols.length) | 0];
    g.fillRect(rnd() * w, rnd() * h, s * rnd() + 1, s * rnd() + 1);
  }
};
const brickT = tex(768, 768, 4, (g, w, h) => {
  g.scale(3, 3);
  w = h = 256;
  g.fillStyle = '#b5a797';
  g.fillRect(0, 0, w, h);
  for (let r = 0; r < 16; r++)
    for (let k = -1; k < 6; k++) {
      g.fillStyle = `hsl(${12 + rnd() * 8},${42 + rnd() * 12}%,${40 + rnd() * 10}%)`;
      g.fillRect(k * 51.2 + (r % 2) * 25.6 + 1, r * 16 + 1, 49, 14);
      g.fillStyle = '#ffffff14';
      g.fillRect(k * 51.2 + (r % 2) * 25.6 + 1, r * 16 + 1, 49, 2);
      g.fillStyle = '#00000022';
      g.fillRect(k * 51.2 + (r % 2) * 25.6 + 1, r * 16 + 13, 49, 2);
    }
});
const concT = tex(1024, 1024, 10, (g, w, h) => {
  g.fillStyle = '#b9b6ad';
  g.fillRect(0, 0, w, h);
  speck(g, w, h, 26000, ['#b2afa6', '#c1beb5', '#aca9a0'], 3);
  for (let i = 0; i < 30; i++) {
    const x = rnd() * w,
      y = rnd() * h,
      q = 60 + rnd() * 120,
      k = g.createRadialGradient(x, y, 0, x, y, q);
    k.addColorStop(0, rnd() > 0.5 ? '#8a867c22' : '#e0ddd422');
    k.addColorStop(1, '#0000');
    g.fillStyle = k;
    g.fillRect(x - q, y - q, 2 * q, 2 * q);
  }
});
const sheetT = tex(64, 64, 2, (g, w, h) => {
  const q = g.createLinearGradient(0, 0, w, 0);
  ['#4d7f97', '#8fbdd0', '#6b9db4', '#3f6f86', '#4d7f97'].forEach((c, i) => q.addColorStop(i / 4, c));
  g.fillStyle = q;
  g.fillRect(0, 0, w, h);
});
const strawT = tex(256, 256, 4, (g, w, h) => {
  g.fillStyle = '#cfa955';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) {
    g.strokeStyle = ['#e6c97c', '#b88d3c', '#f0dc9d', '#9c7630'][(rnd() * 4) | 0];
    g.beginPath();
    const x = rnd() * w,
      y = rnd() * h;
    g.moveTo(x, y);
    g.lineTo(x + rnd() * 34 - 17, y + rnd() * 8 - 4);
    g.stroke();
  }
});
const silT = tex(256, 256, 5, (g, w, h) => {
  g.fillStyle = '#8f8a3c';
  g.fillRect(0, 0, w, h);
  speck(g, w, h, 9000, ['#b5a94f', '#6f7030', '#c9bb62', '#7f7a36'], 5);
});
const blotch = (g, w, h, n, cols, a, b) => {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w,
      y = rnd() * h,
      q = a + rnd() * b,
      c = cols[(rnd() * cols.length) | 0];
    for (const ox of [-w, 0, w])
      for (const oy of [-h, 0, h]) {
        if (x + ox < -q || x + ox > w + q || y + oy < -q || y + oy > h + q) continue;
        const k = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q);
        k.addColorStop(0, c);
        k.addColorStop(1, c.slice(0, 7) + '00');
        g.fillStyle = k;
        g.fillRect(x + ox - q, y + oy - q, 2 * q, 2 * q);
      }
  }
};
const grassT = tex(1024, 1024, 70, (g, w, h) => {
  g.fillStyle = '#7c9150';
  g.fillRect(0, 0, w, h);
  blotch(g, w, h, 70, ['#93a05a66', '#66804488', '#a59a6a55', '#5f783c77'], 40, 150);
  for (let i = 0; i < 30000; i++) {
    g.strokeStyle = ['#8fa85a', '#647f3b', '#a3b26c', '#71893f', '#9a9560'][(rnd() * 5) | 0];
    g.beginPath();
    const x = rnd() * w,
      y = rnd() * h;
    g.moveTo(x, y);
    g.lineTo(x + rnd() * 5 - 2.5, y - 2 - rnd() * 5);
    g.stroke();
  }
});
const cropT = tex(256, 256, 8, (g, w, h) => {
  g.fillStyle = '#66683c';
  g.fillRect(0, 0, w, h);
  speck(g, w, h, 2500, ['#747544', '#5a5b34'], 3);
  for (let i = 0; i < 4; i++)
    for (let k = 0; k < 900; k++) {
      g.strokeStyle = ['#7f9a45', '#93ac52', '#64823a', '#b3b45c'][(rnd() * 4) | 0];
      g.beginPath();
      const x = rnd() * w,
        y = i * 64 + 32 + (rnd() + rnd() - 1) * 24;
      g.moveTo(x, y);
      g.lineTo(x + rnd() * 8 - 4, y - 3 - rnd() * 8);
      g.stroke();
    }
});
// leaf and crop cards: pictures of leaves with holes between them
const card = (w, h, draw) => {
  const t = tex(w, h, 0, draw);
  t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
  return t;
};
const leafT = card(256, 256, (g, w, h) => {
  for (let i = 0; i < 150; i++) {
    const a = rnd() * 6.28,
      q = Math.sqrt(rnd()) * 104,
      x = 128 + Math.cos(a) * q,
      y = 128 + Math.sin(a) * q;
    g.save();
    g.translate(x, y);
    g.rotate(rnd() * 6.28);
    const l = 11 + rnd() * 9;
    g.fillStyle = `hsl(${84 + rnd() * 24},${34 + rnd() * 18}%,${24 + rnd() * 24}%)`;
    g.beginPath();
    g.moveTo(-l, 0);
    g.quadraticCurveTo(0, -l * 0.62, l, 0);
    g.quadraticCurveTo(0, l * 0.62, -l, 0);
    g.fill();
    g.strokeStyle = '#ffffff22';
    g.beginPath();
    g.moveTo(-l, 0);
    g.lineTo(l, 0);
    g.stroke();
    g.restore();
  }
});
const bladeT = tip =>
  card(256, 256, (g, w, h) => {
    for (let i = 0; i < 46; i++) {
      const x = 20 + rnd() * 216,
        t = x + (rnd() - 0.5) * 90,
        y = 20 + rnd() * 110;
      g.strokeStyle = `hsl(${74 + rnd() * 22},${38 + rnd() * 16}%,${30 + rnd() * 22}%)`;
      g.lineWidth = 2.5 + rnd() * 3;
      g.beginPath();
      g.moveTo(x, 256);
      g.quadraticCurveTo(x, (y + 256) / 2, t, y);
      g.stroke();
      if (tip && i % 2) {
        g.strokeStyle = tip;
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(t, y);
        g.lineTo(t + (t - x) * 0.12, y - 24);
        g.stroke();
      }
    }
  });
const roadT = tex(256, 256, 16, (g, w, h) => {
  g.fillStyle = '#6b6a68';
  g.fillRect(0, 0, w, h);
  speck(g, w, h, 7000, ['#777572', '#5f5e5c', '#84817d'], 3);
  blotch(g, w, h, 8, ['#4f4e4c55', '#8a867e44'], 20, 60);
});
const coatT = tex(256, 128, 1, (g, w, h) => {
  g.fillStyle = '#f3efe6';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#201d1c';
  for (let i = 0; i < 11; i++) {
    const x = rnd() * w,
      y = 20 + rnd() * 90;
    for (let k = 0; k < 6; k++)
      for (const o of [-w, 0, w]) {
        g.beginPath();
        g.ellipse(x + o + rnd() * 30 - 15, y + rnd() * 22 - 11, 10 + rnd() * 14, 8 + rnd() * 11, rnd() * 3, 0, 7);
        g.fill();
      }
  }
});
const tileT = tex(256, 256, 2, (g, w, h) => {
  g.fillStyle = '#c2d3d6';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++)
    for (let k = 0; k < 2; k++) {
      g.fillStyle = (i + k) % 2 ? '#eaf3f4' : '#dcebee';
      g.fillRect(i * 128 + 3, k * 128 + 3, 122, 122);
    }
});
const M = o => new T.MeshStandardMaterial({ roughness: 0.9, ...(typeof o == 'string' ? { color: o } : o) });
const mt = {
  brick: M({ map: brickT, bumpMap: brickT, bumpScale: 1.2 }),
  conc: M({ map: concT }),
  wash: M('#efe6d2'),
  sheet: M({ map: sheetT, bumpMap: sheetT, bumpScale: 2, roughness: 0.5, metalness: 0.05, side: T.DoubleSide }),
  straw: M({ map: strawT }),
  sil: M({ map: silT }),
  steel: M({ color: '#8d979b', roughness: 0.42, metalness: 0.55 }),
  dark: M('#33312f'),
  wood: M('#7b5433'),
  door: M('#2f6f62'),
  blue: M('#22628c'),
  tank: M({ color: '#1f2326', roughness: 0.5 }),
  tarp: M({ color: '#26282a', roughness: 0.55 }),
  red: M('#b8321f'),
  green: M('#3f7d3a'),
  leaf: M('#5f8c3c'),
  leaf2: M('#74994a'),
  skin: M('#9a6244'),
  shirt: M('#e9b43a'),
  shirt2: M('#3f78a8'),
  pink: M('#dba08f'),
  horn: M('#d8cba8'),
  hoof: M('#2a2624'),
  hf: M({ map: coatT }),
  jersey: M('#a4683a'),
  black: M('#24201f'),
  muck: M('#59431f'),
  pvc: M({ color: '#eef1f0', roughness: 0.35 }),
  water: M({ color: '#3d93bd', roughness: 0.08 }),
  mat: M('#5b564e'),
  cloth: M('#c9372c'),
  lamp: new T.MeshBasicMaterial({ color: '#fffbe8' }),
  lMilk: new T.MeshBasicMaterial({ color: '#fff' }),
  lSafe: new T.MeshBasicMaterial({ color: '#fff' }),
  lRest: new T.MeshBasicMaterial({ color: '#a33' }),
  lRoom: new T.MeshBasicMaterial({ color: '#fff' }),
  tile: M({ map: tileT, roughness: 0.25 }),
  ceram: M({ color: '#fbfbf8', roughness: 0.15 }),
  sheetb: M('#7fa9c9'),
  chrome: M({ color: '#dfe5e8', roughness: 0.12, metalness: 0.9 }),
  mirror: M({ color: '#b9d3de', roughness: 0.05, metalness: 0.2 }),
  skin2: M('#80502f'),
  saree: M('#b3275e'),
  kurta: M('#e8e2d2'),
  navy: M('#27374f'),
  khaki: M('#8b7a55'),
  white: M('#f7f7f3'),
  tuft: M({ map: bladeT('#c9b86a'), alphaTest: 0.45, side: T.DoubleSide }),
  flower: M({ map: bladeT('#e2c531'), alphaTest: 0.45, side: T.DoubleSide }),
  lf1: M({ map: leafT, alphaTest: 0.4, side: T.DoubleSide }),
  lf2: M({ map: leafT, color: '#c9d8a0', alphaTest: 0.4, side: T.DoubleSide }),
  lf3: M({ map: leafT, color: '#8fa878', alphaTest: 0.4, side: T.DoubleSide }),
  bark: M('#6b5844'),
  // floors get their own materials so they can turn see-through
  fPath: M({ map: concT, color: '#e9e2d0' }),
  fYard: M({ map: concT, color: '#c9c6bd' }),
  fFeed: M({ map: concT, color: '#f3dfb0' }),
  fStall: M({ map: concT, color: '#a9b6a4' }),
  fIn: M({ map: concT, color: '#d3d6d8' }),
  earth: M({ map: grassT }),
  road: M({ map: roadT }),
  crop: M({ map: cropT }),
};
mt.clear = new T.MeshStandardMaterial({
  color: '#e9f6fb',
  transparent: true,
  opacity: 0.55,
  roughness: 0.2,
  side: T.DoubleSide,
  depthWrite: false,
});
const rh = y => (y < 12.5 ? 19.5 - 0.256 * y : 16.4 + 0.149 * (y - 12.9)); // roof height over plan y
const floors = ['fPath', 'fYard', 'fFeed', 'fStall', 'fIn', 'earth', 'road', 'crop'].map(k => mt[k]);

// ---------- builders. Plan feet: x east from the road, y south from the north edge, h up. ----------
let ROOT = S;
const G = () => {
    const g = new T.Group();
    ROOT.add(g);
    return g;
  },
  env = G();
ROOT = DR;
const main = G(),
  roofs = G(),
  cows = G(),
  under = G(),
  drain = G(),
  move = G(),
  rain = G(),
  rainTop = G(),
  crops = new T.Group(),
  bk2 = G(),
  gh2 = G(),
  gh3 = G(),
  front = G(),
  yd = G(),
  gear = G(),
  parked = G(),
  cart = G(),
  trolley = G();
S.add(crops);
const mkP =
    (ox, oy) =>
    (x, y, h = 0) =>
      new T.Vector3(x + ox, h, y + oy),
  P = mkP(-60, -12.5);
let PP = P,
  BID = 'dairy'; // PP is the plot being built now
function box(g, m, x, y, h, w, d, t, sh = true) {
  // west/north/bottom corner, then size
  const b = new T.BoxGeometry(w, t, d),
    mm = mt[m],
    ft = mm.map && mm.map.ft;
  if (ft) {
    const u = b.attributes.uv,
      dim = [
        [d, t],
        [d, t],
        [w, d],
        [w, d],
        [w, t],
        [w, t],
      ];
    for (let i = 0; i < 24; i++) {
      const q = dim[i >> 2];
      u.setXY(i, (u.getX(i) * q[0]) / ft, (u.getY(i) * q[1]) / ft);
    }
  }
  const o = new T.Mesh(b, mm);
  o.position.copy(PP(x + w / 2, y + d / 2, h + t / 2));
  o.castShadow = sh;
  o.receiveShadow = true;
  g.add(o);
  return o;
}
// small repeated parts are instanced
const inst = new Map(),
  geo = {
    ball: new T.SphereGeometry(1, 20, 14),
    cyl: new T.CylinderGeometry(1, 1, 1, 12),
    cone: new T.ConeGeometry(1, 1, 10),
    cube: new T.BoxGeometry(1, 1, 1),
    tyre: new T.TorusGeometry(1, 0.36, 8, 18),
    limb: new T.CylinderGeometry(1, 0.62, 1, 14),
    tuft: (() => {
      const a = [],
        u = [],
        ix = [];
      for (let k = 0; k < 3; k++) {
        const c = Math.cos(k * 1.047),
          z = Math.sin(k * 1.047),
          i = k * 4;
        a.push(-c, -0.5, -z, c, -0.5, z, c, 0.5, z, -c, 0.5, -z);
        u.push(0, 0, 1, 0, 1, 1, 0, 1);
        ix.push(i, i + 1, i + 2, i, i + 2, i + 3);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(a, 3));
      g.setAttribute(
        'normal',
        new T.Float32BufferAttribute(
          a.map((_, i) => (i % 3 == 1 ? 1 : 0)),
          3,
        ),
      );
      g.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
      g.setIndex(ix);
      return g;
    })(),
    leaf: new T.PlaneGeometry(1, 1),
    disc: new T.CircleGeometry(1, 20),
  };
function put(g, ge, m, mat) {
  const k = g.id + ge + m;
  if (!inst.has(k)) inst.set(k, { g, ge, m, a: [] });
  inst.get(k).a.push(mat);
}
const base = new T.Matrix4();
const part = (g, ge, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, B = base) =>
  put(
    g,
    ge,
    m,
    B.clone().multiply(
      new T.Matrix4().compose(
        new T.Vector3(x, y, z),
        new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)),
        new T.Vector3(sx, sy, sz),
      ),
    ),
  );
const UP = new T.Vector3(0, 1, 0);
function rod(g, m, a, b, r, B = base, ge = 'cyl') {
  const d = b.clone().sub(a);
  put(
    g,
    ge,
    m,
    B.clone().multiply(
      new T.Matrix4().compose(
        a.clone().add(b).multiplyScalar(0.5),
        new T.Quaternion().setFromUnitVectors(UP, d.clone().normalize()),
        new T.Vector3(r, d.length(), r),
      ),
    ),
  );
}
const post = (g, x, y, h, r = 0.16, h0 = 0) => rod(g, 'steel', PP(x, y, h0), PP(x, y, h), r);
const V = (x, y, z) => new T.Vector3(x, y, z);
// sloping sheet roof over a plan rectangle; dir = side the water runs to
function roof(x, y, w, d, hi, lo, dir, mm = 'sheet', g0 = roofs) {
  const g = new T.BufferGeometry(),
    h = (e, s) => (dir == 's' ? (s ? lo : hi) : dir == 'n' ? (s ? hi : lo) : e ? hi : lo);
  const a = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ].map(([e, s]) => PP(x + e * w, y + s * d, h(e, s)));
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      a.flatMap(v => v.toArray()),
      3,
    ),
  );
  g.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      dir == 'w' ? [0, 0, 0, w / 2, d / 2, w / 2, d / 2, 0] : [0, 0, w / 2, 0, w / 2, d / 2, 0, d / 2],
      2,
    ),
  );
  g.setIndex([0, 2, 1, 0, 3, 2]);
  g.computeVertexNormals();
  const o = new T.Mesh(g, mt[mm]);
  o.castShadow = mm != 'clear';
  o.receiveShadow = true;
  g0.add(o);
  const n = Math.max(2, Math.round((dir == 'w' ? w : d) / 3.2));
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    dir == 'w'
      ? rod(g0, 'steel', PP(x + f * w, y, lo + (hi - lo) * f - 0.15), PP(x + f * w, y + d, lo + (hi - lo) * f - 0.15), 0.09)
      : rod(
          g0,
          'steel',
          PP(x, y + f * d, h(0, 0) + (h(0, 1) - h(0, 0)) * f - 0.15),
          PP(x + w, y + f * d, h(0, 0) + (h(0, 1) - h(0, 0)) * f - 0.15),
          0.09,
        );
  }
}
function sign(txt, x, y, h, w, t, ry, bg, fg, flat, g0 = main) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = Math.round((512 * t) / w);
  const g = c.getContext('2d');
  if (bg) {
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, c.height);
  }
  g.fillStyle = fg;
  g.font = `800 ${c.height * 0.62}px Mukta,system-ui,sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(txt, 256, c.height * 0.54, 490);
  const tx = new T.CanvasTexture(c);
  tx.colorSpace = T.SRGBColorSpace;
  const o = new T.Mesh(new T.PlaneGeometry(w, t), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: !flat }));
  o.position.copy(PP(x, y, h));
  o.rotation.set(flat ? -Math.PI / 2 : 0, flat ? 0 : ry, flat ? ry : 0);
  g0.add(o);
  return o;
}
