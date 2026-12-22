// ---------- areas: the dairy is built at start, the other two when first opened ----------
// Add a new area here, and its script file in index.html.
//   button: text on the button      name: label in the All view      build: function that makes it (see README.md)
//   at:     world position of the plot's north-west corner [x, z]    middle: world position of its centre [x, z]
const AREAS = {
  mushroom: { button: 'Mushroom', name: 'Mushroom farm', build: K => buildMushroom(K), at: [-60, -95], middle: [0, -82.5] },
  compost: { button: 'Compost', name: 'Compost yard', build: K => buildCompost(K), at: [-60, 60], middle: [-25, 95] },
};
const D = {
  id: 'dairy',
  root: DR,
  ox: -60,
  oy: -12.5,
  cx: 0,
  cz: 0,
  hw: 90,
  hd: 50,
  sun: [0, 0, 85, 55],
  ok,
  click: clickD,
  sw: SWD,
  nav: navD,
  pinD,
  order: [1, 2, 3, 0, 5, 6, 11, 9, 8, 4, 10, 7, 12].map(i => pins[i]),
  showPins: () => st.pins && job < 0 && front.visible && yd.visible && !fogT && cur.near != 'milk',
  home: () => navD.children[0].click(),
  leave() {
    endJob();
    for (const k of ['under', 'rain', 'move', 'cool', 'net']) if (st[k]) set(k, false);
    SX.fans = SX.spray = false;
    if (fogT || fogV) fogStop();
    if (MK.on) milk(false);
    if (tank.on) mixer(false);
    if (stage > 1) expand(1);
    cows.visible = front.visible = yd.visible = parked.visible = true;
    job = -1;
    crew();
  },
  light: on => {
    LS.lMilk = LS.lSafe = LS.lRoom = on;
    LS.lRest = false;
    lamps();
  },
};
let cur = D;
const SITES = { dairy: D };
function puffs(root, pts, n, o) {
  const a = pts.flatMap(([x, y, h], j) =>
    Array.from({ length: n }, (_, i) => {
      const q = new T.Sprite(
        new T.SpriteMaterial({
          map: ft,
          color: o.col || '#f4f8f9',
          fog: false,
          toneMapped: false,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        }),
      );
      q.visible = false;
      root.add(q);
      return { o: q, p: PP(x, y, h), f: (i + rnd() * 0.6) / n, a: rnd() * 6.28, j };
    }),
  );
  let pow = 0;
  return {
    step(now, dt, on, mask) {
      pow += ((on ? 1 : 0) - pow) * Math.min(1, dt * 2);
      const v = pow > 0.02;
      for (const m of a) {
        const w = v && (!mask || mask(m.j));
        m.o.visible = w;
        if (!w) continue;
        const k = (m.f + (calm ? 0 : now / o.life)) % 1,
          z = k * o.spread;
        m.o.position.set(m.p.x + Math.cos(m.a) * z, m.p.y + k * o.rise, m.p.z + Math.sin(m.a) * z);
        m.o.scale.setScalar(o.size * (0.35 + k));
        m.o.material.opacity = o.op * pow * Math.sin(Math.PI * Math.min(1, 0.08 + k * 0.92)) * (dark ? 0.4 : 1);
      }
      if (v && !calm) dirty = 2;
      return v;
    },
  };
}
function make(id) {
  if (SITES[id]) return;
  const [ox, oy] = AREAS[id].at;
  PP = mkP(ox, oy);
  BID = id;
  ROOT = new T.Group();
  S.add(ROOT);
  const q = {
    id,
    root: ROOT,
    ox,
    oy,
    P: PP,
    click: [],
    hinges: [],
    folk: [],
    roofT: 0,
    roofGoal: 0,
    st: { roof: true, pins: true },
    nav: document.createElement('div'),
    pinD: document.createElement('div'),
    near: '',
    light() {},
    leave() {},
    closed() {},
  };
  q.setRoof = on => {
    q.st.roof = on;
    q.roofGoal = on ? 0 : 1;
    if (cur === q) $('t-roof').setAttribute('aria-pressed', on);
  };
  q.toggle = k => {
    if (k == 'roof') q.setRoof(!q.st.roof);
    if (k == 'pins') {
      q.st.pins = !q.st.pins;
      $('t-pins').setAttribute('aria-pressed', q.st.pins);
      dirty = 2;
    }
    if (k == 'night') {
      ambient(!dark);
      q.light(dark);
    }
  };
  q.showPins = () => q.st.pins && !q.near;
  const K = {
    q,
    cam,
    T,
    S,
    V,
    UP,
    M,
    mt,
    tex,
    card,
    speck,
    blotch,
    rnd,
    geo,
    G,
    P: PP,
    box,
    part,
    rod,
    post,
    put,
    roof,
    sign,
    loft,
    route,
    poses,
    loadProp: load,
    broom,
    calm,
    fit,
    gt,
    ft,
    $,
    puffs,
    say,
    flow,
    walkers,
    mkP,
    person: o => person(o, q.folk, q.root),
    board: (...a) => board(q.click, ...a),
    hit: (...a) => hit(q.click, ...a),
    indoor: on => {
      hemi.groundColor.set(on ? '#b4b8b2' : '#a08e6c');
    },
    wide: () => innerWidth > 700,
    dark: () => dark,
    lean: () => lean,
    touch: () => {
      dirty = 2;
    },
    shadow: () => {
      R.shadowMap.needsUpdate = true;
      dirty = 2;
    },
    fly: (v, eye) => {
      q.near = v.near || '';
      v = { ...v };
      if (v.s) {
        const f = free(),
          H = innerHeight,
          k = Math.tan(((v.fov || 42) * Math.PI) / 360);
        let r = Math.max((v.s[1] * H) / f.h, (v.s[0] * H) / f.w) / 2 / k;
        if (v.max && r > v.max) {
          v.fov = Math.min(98, (Math.atan((k * r) / v.max) * 360) / Math.PI);
          r = v.max;
        }
        v.r = Math.min(r, 440) / fit();
      }
      fly(v, eye);
      goal();
    },
    eye: (x, y, h, ph = 1.62) => fly({ t: q.P(x, y, 5.4), th: -((h * Math.PI) / 180) - Math.PI / 2, ph }, 1),
    tour: (path, Z1, sp) => tourOn(path, q.P, Z1, sp),
    setPins: () => {
      dirty = 2;
    },
    panel(h, p, { ctl = '', more = '', warn = '' } = {}) {
      info(h, '', p);
      $('xp').innerHTML =
        ctl +
        (more
          ? `<details class="more"${!ctl && innerWidth > 1300 ? ' open' : ''}><summary>Details</summary>${more}</details>`
          : '');
      $('xp').hidden = !(ctl || more);
      if (warn) {
        $('chkline').textContent = warn;
        $('chkline').hidden = false;
      }
    },
    mini: on => mini(on),
    mark: i => mark(i),
  };
  Object.assign(q, AREAS[id].build(K));
  flush();
  q.views.forEach(([n, f], i) => {
    const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => {
      $('info').hidden = true;
      $('chk').open = false;
      q.reset?.();
      f();
      mark(i);
      goal();
    };
    q.nav.append(b);
  });
  q.order = q.zones.map(z => {
    const b = document.createElement('button');
    b.innerHTML = '<b></b><span></span>';
    b.firstChild.textContent = z[0];
    b.lastChild.textContent = z[1];
    b.setAttribute('aria-label', z[1]);
    b.onclick = () => {
      if (z[8]) return z[8]();
      const [x, y, w, d] = z[7];
      q.setRoof(false);
      info(z[1], z[2], z[6]);
      K.fly({ t: q.P(x + w / 2, y + d / 2, 3), th: -0.35, ph: 0.7, s: [Math.max(26, w * 1.25), Math.max(22, d * 1.2)] });
    };
    q.pinD.append(b);
    const [x, y] = z[3];
    return { b, on: q.P(x, y, z[4]), off: q.P(x, y, z[5]) };
  });
  q.nav.hidden = q.pinD.hidden = true;
  $('views').append(q.nav);
  $('pins').append(q.pinD);
  PP = P;
  BID = 'dairy';
  ROOT = DR;
  SITES[id] = q;
  ambient(dark);
}
const A = {
  id: 'all',
  root: new T.Group(),
  cx: 0,
  cz: 20,
  hw: 130,
  hd: 140,
  sun: [8, 18, 120, 135, 1.9],
  click: [],
  ok: [],
  ox: 0,
  oy: 0,
  nav: document.createElement('div'),
  pinD: document.createElement('div'),
  near: '',
  st: { pins: true },
  roofT: 0,
  roofGoal: 0,
  roofG: new T.Group(),
  sw: [],
  hinges: [],
  tick() {},
  leave() {},
  closed() {},
  showPins: () => true,
  toggle(k) {
    if (k == 'night') {
      ambient(!dark);
      A.light();
    }
  },
  light() {
    for (const q of Object.values(SITES)) if (q !== A) q.light(dark);
  },
  home() {
    goal();
    info(
      'Three areas, one farm',
      '',
      'Tap an area to open it. Distances between the plots are only for this picture, so tell me the real positions. The compost yard should stay away from the growing rooms, on the side the wind blows towards.',
    );
    const w = innerWidth > 700;
    fly({ t: w ? V(-6, 0, 20) : V(-2, 0, 22), th: w ? -0.72 : -0.2, ph: w ? 0.86 : 0.6, r: w ? 300 : 455 / fit() });
  },
};
A.order = [['dairy', 'Dairy', 0, 0], ...Object.entries(AREAS).map(([id, a]) => [id, a.name, ...a.middle])].map(
  ([id, n, x, z], i) => {
    const b = document.createElement('button');
    b.innerHTML = '<b></b>';
    b.firstChild.textContent = i + 1;
    b.append(n);
    b.onclick = () => enter(id);
    A.pinD.append(b);
    const p = V(x, 26, z);
    return { b, on: p, off: p };
  },
);
A.nav.hidden = A.pinD.hidden = true;
$('views').append(A.nav);
$('pins').append(A.pinD);
SITES.all = A;
function enter(id) {
  if (cur.id == id) return cur.home();
  const need = id == 'all' ? Object.keys(AREAS) : [id];
  if (need.every(k => SITES[k])) return swap(id);
  $('load').textContent = 'Building this area…';
  $('load').hidden = false;
  setTimeout(() => {
    need.forEach(make);
    $('load').hidden = true;
    swap(id);
  }, 50);
}
function swap(id) {
  lean = id == 'all';
  S.fog.near = id == 'all' ? 480 : 260;
  S.fog.far = id == 'all' ? 1400 : 900;
  cur.leave();
  hemi.groundColor.set('#a08e6c');
  tour = null;
  held.clear();
  cur = SITES[id];
  const all = id == 'all';
  for (const [k, q] of Object.entries(SITES)) {
    if (q !== A) q.root.visible = all || q === cur;
    if (q.inner) q.inner.visible = !all;
    q.nav.hidden = q.pinD.hidden = q !== cur;
    $('s-' + k).setAttribute('aria-pressed', q === cur);
  }
  if (all) {
    set('roof', true);
    roofT = roofGoal = 0;
    roofs.position.y = 0;
    roofs.visible = true;
    for (const k in AREAS) {
      const q = SITES[k];
      q.setRoof(true);
      q.roofT = 0;
      q.roofG.position.y = 0;
      q.roofG.visible = true;
    }
  }
  aimSun(...cur.sun);
  document.body.classList.toggle('x', cur !== D);
  $('t-roof').hidden = all;
  $('swp').hidden = !cur.sw.length;
  $('t-pins').hidden = all;
  $('t-roof').setAttribute('aria-pressed', cur === D ? st.roof : !!cur.st.roof);
  $('t-pins').setAttribute('aria-pressed', cur.st ? cur.st.pins : st.pins);
  $('ckd').hidden = cur !== D;
  $('ckx').hidden = cur === D;
  $('ckx').innerHTML = cur.checks || '';
  $('chk').hidden = all;
  $('chk').open = $('swp').open = false;
  $('chk').querySelector('summary').textContent = cur === D ? 'Plan checks (14)' : cur.checkName || '';
  $('xt').hidden = !cur.tog;
  $('xt').innerHTML = '';
  for (const t of cur.tog || []) {
    const b = document.createElement('button');
    b.textContent = t.n;
    b.setAttribute('aria-pressed', !!t.get());
    b.onclick = () => {
      t.set(!t.get());
      dirty = 2;
    };
    t.b = b;
    $('xt').append(b);
  }
  rows();
  cur.light(dark);
  $('info').hidden = true;
  try {
    history.replaceState(null, '', id == 'dairy' ? location.pathname + location.search : '#' + id);
  } catch (e) {}
  $('views').scrollLeft = 0;
  cur.home();
  goal();
}
// one button for each area, made from the list
for (const [k, n] of [['dairy', 'Dairy'], ...Object.entries(AREAS).map(([k, a]) => [k, a.button]), ['all', 'All']]) {
  const b = document.createElement('button');
  b.id = 's-' + k;
  b.textContent = n;
  b.setAttribute('aria-pressed', k == 'dairy');
  b.onclick = () => enter(k);
  $('site').append(b);
}
// the Switches list mirrors the wall board of the open area
function rows() {
  const d = $('swp').lastElementChild;
  d.innerHTML = '';
  for (const q of cur.sw) {
    const b = document.createElement('button');
    b.innerHTML = '<i></i><span></span><small></small>';
    b.children[1].textContent = q.n;
    b.children[2].textContent = q.w >= 1000 ? (q.w / 1000).toFixed(1) + ' kW' : q.w + ' W';
    b.onclick = () => flip(q);
    q.row = b;
    q._ = null;
    d.append(b);
  }
  const p = document.createElement('p');
  p.id = 'swt';
  d.append(p);
}
function syncSw() {
  let ch = false;
  for (const q of cur.sw) {
    const on = !!q.get();
    if (q._ === on) continue;
    q._ = on;
    ch = true;
    q.row?.setAttribute('aria-pressed', on);
    if (q.rock) {
      q.rock.rotation.x = on ? 0.3 : -0.3;
      q.lm.color.set(on ? '#35ff78' : '#5a1f1a');
    }
  }
  for (const t of cur.tog || []) {
    const on = !!t.get();
    if (t._ !== on) {
      t._ = on;
      t.b?.setAttribute('aria-pressed', on);
    }
  }
  if (ch) {
    dirty = 2;
    const w = cur.sw.reduce((a, q) => a + (q._ ? q.w : 0), 0),
      p = $('swt');
    if (p)
      p.textContent = cur.off?.()
        ? 'Power is cut. Nothing is running.'
        : 'Running now: ' +
          (w / 1000).toFixed(1) +
          ' kW. ' +
          (cur.power
            ? cur.power(w)
            : w
              ? 'A 5 kWh battery bank would last about ' + (4 / (w / 1000)).toFixed(1) + ' hours.'
              : 'Everything is off.');
  }
}
for (const a of ['chk', 'swp'])
  $(a).addEventListener('toggle', () => {
    if ($(a).open) $(a == 'chk' ? 'swp' : 'chk').open = false;
  });
rows();
set('under', false);
set('move', false);
set('rain', false);
set('cool', false);
set('net', false);
netDraw();
night(false);
level(0.6);
mixer(false);
$('tk').hidden = true;
$('jobn').hidden = $('chkline').hidden = true;
crew();
window.farm = {
  goal,
  snap() {
    goal();
    ox = gx;
    oy = gy;
  },
  R,
  enter,
  SITES,
  milk,
  milkView,
  SX,
  get cur() {
    return cur;
  },
  expand,
  exView,
  fogRun,
  mixer,
  level,
  tick,
  doJob,
  night,
  roomView,
  c,
  fin() {
    if (tw) tw.k = 0.9999;
    netK = netGoal;
    netDraw();
    roofT = roofGoal + (roofGoal ? -0.001 : 0.001);
    for (const h of cur.hinges || []) h.k = h.goal;
    if (cur !== D) cur.roofT = cur.roofGoal + (cur.roofGoal ? -0.001 : 0.001);
  },
  stop: 0,
  tour: s => {
    if (tour) tour.s = s;
  },
};
requestAnimationFrame(function f(n) {
  if (!farm.stop) tick(n);
  requestAnimationFrame(f);
});
$('load').hidden = true;
const byHash = () => {
  const h = location.hash.slice(1);
  if (SITES[h] || AREAS[h]) {
    if (cur.id != h) enter(h);
  }
};
byHash();
addEventListener('hashchange', byHash);
document.fonts?.ready.then(() => {
  for (const q of Object.values(SITES)) q.order.forEach(p => (p.b._w = 0));
  dirty = 2;
});
// keep the picture centred when the text panel changes size
new ResizeObserver(() => goal()).observe($('info'));
