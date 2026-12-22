// ---------- zones, text from the plan ----------
const Z = [
  [
    1,
    'Yard',
    '15 × 15 ft',
    7,
    10,
    8,
    'Open to the road. The silage trolley reverses straight into the bunker mouth, bale trolleys park beside the fodder door, and the tractor parks here.',
    [0, 0, 15, 15],
  ],
  [
    2,
    'Silage bunker',
    '63 × 10 ft, 15 ft high',
    46,
    5,
    20,
    'Under the joined roof. The mouth faces the yard. Holds about 175 t. The floor slopes to a sump at the front.',
    [15, 0, 63, 10],
  ],
  [
    3,
    'Dry fodder',
    '35 × 10 ft, 15 ft high',
    28,
    20,
    18.5,
    'Wide door at the yard corner for bales. The east door opens straight onto the feed alley. Holds about 5 to 6 months of bales, with a feed aisle along the south wall.',
    [10, 15, 35, 10],
  ],
  [
    4,
    'Shop and slurry tank',
    '10 × 10 ft',
    5,
    20,
    12.5,
    'Milk chiller and shop on top, sealed slurry tank of about 20 m³ below. No openings into the shop, vent pipe above the roof, pump-out lid outside in the yard.',
    [0, 15, 10, 10],
  ],
  [
    5,
    'Path and drain',
    '5 ft wide',
    66,
    12.5,
    1.5,
    'The easy-to-clean path behind the cows. The joined roof covers it, so no rain falls here. Dung goes through a covered gutter into its own pipe.',
    [15, 10, 90, 5],
  ],
  [
    6,
    'South cow row',
    '15 stalls, 4 × 6 ft each',
    77,
    18,
    14.5,
    'Heads to the wall, tails to the path. The old cross-lane at the west end is now stall 15.',
    [45, 15, 60, 6],
  ],
  [
    7,
    'East cow row',
    '5 stalls, 4 × 6 ft each',
    113,
    8,
    14.5,
    'Heads to the east wall, tails to the east leg of the path. With five stalls the feed alley runs clear round the corner.',
    [110, 0, 6, 21],
  ],
  [
    8,
    'East leg of path',
    '5 ft wide',
    107.5,
    5,
    1.5,
    'The path turns north at the corner, with its own gutter.',
    [105, 0, 5, 21],
  ],
  [
    9,
    'Concentrate and calves',
    '15 × 10 ft',
    84.5,
    5,
    13,
    'One to two months of concentrate (about 3 to 6 t) on one side, a calf room on the other.',
    [78, 0, 15, 10],
  ],
  [10, 'Stay room and washroom', '6 × 10 ft', 96, 5, 13, 'Bed, table and laptop, with a door to the washroom.', [93, 0, 6, 10]],
  [
    11,
    'Pump and switch room',
    '6 × 10 ft',
    102,
    4,
    17,
    'Borewell, pump, inverter, batteries and the main switchboard.',
    [99, 0, 6, 10],
  ],
  [
    12,
    'Feed alley',
    '4 ft wide',
    84,
    23.2,
    11.6,
    'Runs along the south and east walls and is fed through the fodder store. It never meets dung, so it stays clean. A trough takes nearly half the width.',
    [45, 21, 75, 4],
  ],
  [13, 'Feed alley, east end', '4 ft wide', 118, 12, 11.6, 'The end of the feed alley, along the east wall.', [116, 0, 4, 21]],
];
let keepMini = false;
const mini = on => {
  $('info').classList.toggle('mini', on);
  const b = $('imin');
  b.textContent = on ? 'More' : 'Less';
  b.setAttribute('aria-label', on ? 'Show more text' : 'Show less text');
};
$('imin').onclick = () => mini(!$('info').classList.contains('mini'));
function info(h, s, p) {
  $('xp').hidden = $('mk').hidden = true;
  $('fg').hidden = $('nt').hidden = $('ex').hidden = $('sv').hidden = true;
  $('lplan').hidden = $('tk').hidden = true;
  $('jobn').hidden = $('chkline').hidden = true;
  $('info').hidden = false;
  if (!keepMini) mini(false);
  $('info').querySelector('h2').textContent = h;
  $('info').querySelector('p').textContent = s ? s + '. ' + p : p;
}
$('info').querySelector(':scope>button').onclick = () => {
  $('info').hidden = true;
  if (cur === D) {
    if (job >= 0) {
      endJob();
      mark();
    }
  } else cur.closed?.();
};
const pinD = document.createElement('div');
$('pins').append(pinD);
const pins = Z.map(z => {
  const b = document.createElement('button');
  b.innerHTML = '<b></b><span></span>';
  b.firstChild.textContent = z[0];
  b.lastChild.textContent = z[1];
  b.setAttribute('aria-label', z[1]);
  if (z[0] == '!') b.className = 'bad';
  b.onclick = () => {
    if (z[0] == 10) return roomView();
    if (z[0] == 11) return swView();
    if (z[0] == 4) return tankView();
    info(z[1], z[2], z[6]);
    const [x, y, w, d] = z[7];
    go({
      t: P(x + w / 2, y + d / 2, 3),
      th: z[0] == 7 || z[0] == 13 || z[0] == '!' ? 0.75 : -0.35,
      ph: 0.72,
      r: Math.max(40, w * 1.25),
    });
    if ([3, 6, 7, 9, 10, 11, 12, 13, '!'].includes(z[0])) set('roof', false);
  };
  pinD.append(b);
  const p = P(z[3], z[4], z[5]);
  return { b, on: V(p.x, p.x > -50 ? 18.6 : p.y, p.z), off: V(p.x, p.y > 9 ? 5 : p.y, p.z) };
});

// ---------- camera ----------
let c = { t: P(56, 12.5, 2), th: -0.62, ph: 1.02, r: 120, fov: 42, eye: 0 },
  tw = null,
  tour = null,
  dirty = 2,
  roofT = 0,
  roofGoal = 0;
const st = { roof: true, net: false, cool: false, night: false, rain: false, under: false, move: false, pins: true },
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fit = () => Math.max(1, 1.68 / cam.aspect);
function go(v, eye = 0) {
  cur.near = '';
  if (stage > 1) expand(1);
  if (!cows.visible) {
    cows.visible = true;
    R.shadowMap.needsUpdate = true;
  }
  if (fogV) {
    fogStop();
    crew();
  }
  yd.visible = parked.visible = true;
  if (!front.visible) {
    front.visible = true;
    crew();
  }
  fly(v, eye);
}
function fly(v, eye = 0) {
  tour = null;
  mark();
  const e = { fov: eye ? 68 : 42, eye, ...v };
  if (!eye) e.r *= fit();
  else e.r = 0.1;
  let dt = (e.th - c.th) % (2 * Math.PI);
  if (dt > Math.PI) dt -= 2 * Math.PI;
  if (dt < -Math.PI) dt += 2 * Math.PI;
  e.th = c.th + dt;
  tw = { a: { ...c, t: c.t.clone() }, b: e, k: 0 };
  c.eye = eye;
  ui();
}
// eye-level: heading h in plan terms, 0 = east, 90 = south
const eye = (x, y, h, ph = 1.62) => go({ t: P(x, y, 5.4), th: -((h * Math.PI) / 180) - Math.PI / 2, ph }, 1);
const set = (k, on) => {
  st[k] = on;
  $('t-' + k).setAttribute('aria-pressed', on);
  if (k == 'roof') roofGoal = on ? 0 : 1;
  if (k == 'rain' || k == 'roof') {
    rain.visible = drops.visible = st.rain;
    rainTop.visible = st.rain && st.roof;
  }
  if (k == 'under') {
    drain.visible = on;
    under.visible = on;
    crops.visible = !on;
    for (const m of floors) {
      m.transparent = on;
      m.opacity = on ? 0.28 : 1;
      m.depthWrite = !on;
      m.needsUpdate = true;
    }
  }
  if (k == 'move') move.visible = on;
  if (k == 'net') {
    netGoal = on ? 1 : 0;
    $('nb').textContent = on ? 'Roll up net' : 'Lower net';
    $('nb').setAttribute('aria-pressed', on);
  }
  if (k == 'cool') {
    SX.fans = SX.spray = on;
    coolT = 0;
    if (!on) spray.visible = false;
  }
  R.shadowMap.needsUpdate = true;
  dirty = 2;
};
for (const k in st)
  $('t-' + k).onclick = () => {
    if (cur !== D) return cur.toggle(k);
    if (k == 'night') {
      night(!dark, 'milk');
      if (dark && job < 0) lights();
      else if (!$('lplan').hidden) $('info').hidden = true;
      return;
    }
    set(k, !st[k]);
    if (st[k] && k == 'under')
      info(
        'Drains',
        'Brown shows dung and urine, purple shows washroom waste',
        'Dung runs from the gutter behind the cows into a pipe buried under the 5 ft path, then into the slurry tank below the shop. Washroom waste has its own pipe to a septic tank under the yard. Rain water enters neither.',
      );
    if (st[k] && k == 'rain') rainInfo();
    if (st[k] && k == 'move')
      info(
        'Movement',
        'Orange is silage in, yellow is bales in',
        'Green is feed going out along the wall-side alley. White is milk going to the shop chiller.',
      );
  };
function lights() {
  info('How the lights work', '', 'Two settings: bright for milking, very dim for the night so the cows can rest.');
  $('info').querySelector('p').textContent = 'Two settings: bright for milking, very dim red at night so the cows can rest.';
  $('lplan').hidden = false;
}
$('lm').onclick = () => night(true, 'milk');
$('lr').onclick = () => night(true, 'rest');
const man = () => folk.find(f => f.o.room);
function inside(x, y, h, ph, rr, m, ...t) {
  set('roof', false);
  go({ t: P(x, y, h), th: -0.05, ph, r: (rr * Math.min(fit(), 1.9)) / fit() });
  front.visible = false;
  man().g.visible = true;
  R.shadowMap.needsUpdate = true;
  mark(4);
  info(...t);
}
const roomView = () =>
  inside(
    innerWidth > 700 ? 94.4 : 96,
    innerWidth > 700 ? 5.6 : 7.6,
    1.8,
    0.55,
    17.5,
    2,
    'Stay room with washroom inside',
    '6 × 10 ft, as in your sketch, front wall hidden',
    'Bed on the left, 3 ft passage on the right with the entrance. Bathroom door at the far end of the passage. Commode on the left, tap, shower and bucket on the right. The table folds down from the rack at the foot of the bed.',
  );
function tankView() {
  set('roof', false);
  if (!st.under) set('under', true);
  go({
    t: P(4.5, innerWidth > 700 ? 11.5 : 16, innerWidth > 700 ? -1 : -8),
    th: -2.3,
    ph: 1.33,
    r: (29 * Math.min(fit(), 2)) / fit(),
  });
  for (const m of floors) m.opacity = 0.07;
  yd.visible = parked.visible = false;
  R.shadowMap.needsUpdate = true;
  mark(5);
  info('Slurry tank', '', '');
  $('info').querySelector('p').textContent = 'Ground made see-through. Move the slider to see the gauge work.';
  $('tk').hidden = false;
  level(tank.f);
}
$('tl').oninput = e => level(e.target.value / 100);
$('tm').onclick = () => mixer(!tank.on);
// expansion stages: cows, silage weeks and slurry follow the same simple sums as the plan checks
const EX = [
  [1, 20, 'Today: 20 cows. The bunker holds about 175 t of silage, close to a year of feed. The tank fills in about 15 days.'],
  [
    2,
    27,
    'Add 7 cows, 27 in total, inside your own plot. The back half of the bunker becomes a north row that shares the same path, gutter and roof. Silage drops to about 85 t, roughly 4 months, so fill it after each crop. Feed for this row has to cross the path, so wash the crossing first. The tank fills in about 11 days.',
  ],
  [
    3,
    44,
    'Only if you get the land behind. Each new 8 ft bay adds 4 cows. Four bays give about 44 cows. The five east stalls move into the rows so the path can run on. A second slurry tank is a must.',
  ],
];
let stage = 1;
function expand(n) {
  stage = n;
  bk2.visible = n < 2;
  gh2.visible = n > 1;
  gh3.visible = n > 2;
  for (const [k] of EX) $('e' + k).setAttribute('aria-pressed', k == n);
  $('et').textContent = EX[n - 1][2];
  R.shadowMap.needsUpdate = true;
  dirty = 2;
}
function exView(n) {
  set('roof', false);
  const w = innerWidth > 700;
  go(
    n == 3
      ? { t: w ? P(104, 16, 2) : P(122, 34, 0), th: -0.3, ph: 0.8, r: w ? 100 : 62 }
      : { t: w ? P(56, 14, 3) : P(63, 24, 0), th: -0.3, ph: 0.66, r: w ? 64 : 40 },
  );
  expand(n);
  info('Room to grow', '', '');
  $('info').querySelector('p').textContent = 'Tap a stage to see it. Blue parts are future building on new land.';
  $('ex').hidden = false;
}
for (const k of [1, 2, 3])
  $('e' + k).onclick = () => {
    exView(k);
    mark(10);
  };
const svView = () => {
  set('roof', false);
  set('under', true);
  const w = innerWidth > 700;
  go({ t: w ? P(72, 15, 1) : P(82, 24, 0), th: -0.3, ph: 0.68, r: w ? 66 : 40 });
  cows.visible = false;
  R.shadowMap.needsUpdate = true;
  info(
    'Shared services',
    'Build once, use for everything',
    'Yellow marks the shared tray above and the shared trench below. The cows are hidden so you can see both.',
  );
  $('sv').hidden = false;
};
const netView = () => {
  set('roof', false);
  set('net', true);
  go(innerWidth > 700 ? { t: P(76, 17, 5), th: -0.42, ph: 1, r: 56 } : { t: P(82, 24, 0), th: -0.42, ph: 1, r: 36 });
  info(
    'Fly and wasp net',
    'Down at night, rolled up in the day',
    'Four roll-up nets close the open sides of the cow shed. Tap the button to roll them up or down.',
  );
  $('nt').hidden = false;
};
$('nb').onclick = () => set('net', !st.net);
const fogView = () => {
  set('roof', false);
  go(innerWidth > 700 ? { t: P(76, 16, 4), th: -0.4, ph: 0.8, r: 58 } : { t: P(80, 24, 2), th: -0.4, ph: 0.8, r: 36 });
  fogV = true;
  crew();
  info('Mosquito mist', 'One switch, whole farm', 'Cold water-based mist through fixed pipes. Tap Start mist to see it spread.');
  $('chkline').textContent = 'Everyone stays out while it runs, except the cows.';
  $('chkline').hidden = $('fg').hidden = false;
};
$('fb').onclick = fogRun;
const coolInfo = () => {
  info(
    'Fans and sprinklers',
    'For hot days',
    'Four 36-inch fans blow along the cows. Nozzles 8 ft up, every 8 ft, wet the cows’ backs in large drops, not a mist. The fans then dry them, which is what cools the cow.',
  );
  $('chkline').hidden = false;
};
const rainInfo = () =>
  info(
    'Rain goes through pipes',
    'One joined roof, no gap over the path',
    'Both sides slope to a 1 ft wide box gutter above the 5 ft path. Six pipes run down the wall to a clean-water pipe under the path, then to the road drain. Nothing falls freely, so the path and dung gutter stay free of rain.',
  );
// a working day: time, title, what happens, what to check, camera
const JOBS = [
  [
    '5:00 am',
    'Cleaning',
    'Two people push dung into the gutter behind the cows and wash the path.',
    'The path is wet every day, so give it a rough, non-slip finish.',
    [67, 13.4, 3],
    -1.63,
    1.3,
    13,
    1,
  ],
  [
    '5:30 am',
    'Milking',
    'The milker washes the teats, puts on the four cups and lets the bucket machine work. One cow takes about 5 to 7 minutes.',
    '15 cows with one bucket take about 1.5 hours. A second bucket nearly halves that.',
    [68.1, 15.2, 1.7],
    -2.72,
    1.16,
    5.8,
    1,
  ],
  [
    '6:30 am',
    'Milk to the shop',
    'Milk is carried down the path to the chiller. Customers buy from the road side and never enter the farm.',
    'From the far cows it is a walk of about 110 ft with full cans. A small trolley would help.',
    [7, 15, 3],
    -1.0,
    0.95,
    46,
  ],
  [
    '7:30 am',
    'Feeding',
    'The cart comes through the fodder store and stops at its door, so feed never crosses the dung path. One person carries feed along the wall and fills the trough.',
    'Only about 2 ft is left to walk in beside the trough, so a cart will not fit.',
    [63, 22.6, 2.6],
    -1.5,
    1.23,
    16.6,
    1,
  ],
  [
    '11:00 am',
    'Bales arrive',
    'The trolley backs into the yard and bales go straight through the fodder door.',
    'Tractor and trolley need about 24 ft and the yard is 15 ft, so the tractor stands on the road.',
    [4, 10, 3],
    -0.95,
    0.85,
    52,
  ],
  [
    '4:00 pm',
    'Vet and calves',
    'The vet reaches the cow’s head from the feed alley. Calves are fed in their room.',
    'The vet cannot get behind a cow without going round by the path. Leave gaps to step through.',
    [80.4, 22.9, 3.9],
    1.5,
    1.3,
    8.8,
    1,
  ],
  [
    '9:00 pm',
    'Night watch',
    'One person checks the cows while the other is in the stay room, which has its own washroom.',
    'The net is down to keep out mosquitoes and flies. Fans stay on, and dim red lamps let the cows rest.',
    [93, 11, 3],
    -0.3,
    0.66,
    40,
  ],
];
let job = -1;
function crew() {
  folk.forEach(
    f => (f.g.visible = fogT ? false : fogV ? !!f.o.fog : (job < 0 ? !!f.o.all : f.o.job == job) && !(tank.on && f.o.x < 10)),
  );
  park(job);
  mkG.visible = (job < 0 || job == 1) && !fogT && !fogV;
  R.shadowMap.needsUpdate = true;
  dirty = 2;
}
function endJob() {
  $('jobn').hidden = true;
  $('chkline').hidden = true;
  if (job < 0) return;
  if (job == 6) SX.fans = false;
  job = -1;
  night(false);
  set('net', false);
  crew();
}
function doJob(i) {
  job = (i + JOBS.length) % JOBS.length;
  const [t, n, a, b, p, th, ph, r, near] = JOBS[job];
  set('roof', !!near);
  set('net', job == 6);
  SX.fans = job == 6;
  milk(job == 1);
  night(job < 2 || job == 6, job == 6 ? 'rest' : 'milk');
  crew();
  go({ t: P(...p), th, ph, r: near ? r / fit() : r, fov: near ? 62 : 42 });
  mark(1);
  info(t + ' · ' + n, '', a);
  $('info').querySelector('p').textContent = a;
  $('chkline').textContent = b;
  $('chkline').hidden = $('jobn').hidden = false;
  $('jc').textContent = job + 1 + ' of ' + JOBS.length;
}
$('jp').onclick = () => doJob(job - 1);
$('jx').onclick = () => doJob(job + 1);
function milkView() {
  set('roof', true);
  const dx = (MK.cow - 5) * 4;
  go({
    t: P(innerWidth > 700 ? 69.3 + dx : 67.9 + dx, 15.3, innerWidth > 700 ? 1.5 : 0.4),
    th: -2.72,
    ph: 1.12,
    r: 6.6 / fit(),
    fov: innerWidth > 700 ? 58 : 76,
  });
  cur.near = 'milk';
  mark(2);
  info(
    'Bucket milking machine',
    '',
    'One person can move it from cow to cow. Not a parlour: just a pump, four cups and a steel bucket. The 6-minute milking is speeded up here.',
  );
  $('mk').hidden = false;
  milkUI();
}
$('mb').onclick = () => milk(!MK.on);
$('mn').onclick = () => {
  milkNext();
  if (cur.near == 'milk') milkView();
  milk(true);
};
function swView() {
  set('roof', true);
  go({
    t: P(102.05, 0.6, innerWidth > 700 ? 5.05 : 4.4),
    th: 0.02,
    ph: 1.5,
    r: (innerWidth > 700 ? 6.1 : 8.6) / fit(),
    fov: innerWidth > 700 ? 48 : 62,
  });
  mark(3);
  info(
    'Dairy switch room',
    '',
    'Every machine has its own switch. Tap a switch on the wall, or use the Switches list at the top from any view.',
  );
}
const views = [
  [
    'Overview',
    () => {
      set('roof', true);
      go({ t: P(56, 12.5, 2), th: -0.62, ph: 1.02, r: 112 });
    },
  ],
  ['A day at work', () => doJob(0)],
  ['Milking machine', milkView],
  ['Switch room', swView],
  ['Stay room', roomView],
  ['Slurry tank', tankView],
  [
    'Night lights',
    () => {
      set('roof', false);
      night(true, 'milk');
      go(innerWidth > 700 ? { t: P(54, 16, 2), th: -0.3, ph: 0.72, r: 92 } : { t: P(60, 62, 2), th: -0.3, ph: 0.72, r: 92 });
      lights();
    },
  ],
  [
    'Fans and sprinklers',
    () => {
      set('roof', false);
      set('cool', true);
      go({ t: P(67, 18.5, 5), th: -0.55, ph: 0.95, r: 44 });
      coolInfo();
    },
  ],
  ['Mosquito mist', fogView],
  ['Fly net', netView],
  ['Expansion', () => exView(1)],
  ['Shared services', svView],
  [
    'Rain water',
    () => {
      set('roof', true);
      set('rain', true);
      rainInfo();
      go({ t: P(52, 15, 2), th: -0.42, ph: 0.7, r: 112 });
    },
  ],
  [
    'Inside, roofs off',
    () => {
      set('roof', false);
      go({ t: P(58, 13, 0), th: -0.12, ph: 0.62, r: 122 });
    },
  ],
  [
    'From above',
    () => {
      set('roof', false);
      go({ t: P(60, 12.5, 0), th: 0, ph: 0.02, r: 118 });
    },
  ],
  [
    'From the road',
    () => {
      set('roof', true);
      eye(-27, 10, 4);
    },
  ],
  ['Walk through', () => startTour()],
  [
    'Behind the cows',
    () => {
      set('roof', true);
      eye(47, 12.3, 3);
    },
  ],
  [
    'Feed alley',
    () => {
      set('roof', true);
      eye(47, 23.7, -3);
    },
  ],
  [
    'Below ground',
    () => {
      set('roof', false);
      set('under', true);
      go({ t: P(34, 16, -2), th: -0.45, ph: 1.22, r: 74 });
    },
  ],
];
const navD = document.createElement('div');
$('views').append(navD);
views.forEach(([n, f], i) => {
  const b = document.createElement('button');
  b.textContent = n;
  b.id = 'v' + i;
  b.setAttribute('aria-pressed', i == 0);
  b.onclick = () => {
    for (const k of ['under', 'rain', 'move', 'cool']) if (st[k]) set(k, false);
    if (i != 1) endJob();
    if (i != 1 && dark && !(i > 14)) night(false);
    $('info').hidden = true;
    $('chk').open = false;
    f();
    mark(i);
  };
  navD.append(b);
});
function mark(i = -1) {
  [...cur.nav.children].forEach((b, k) => b.setAttribute('aria-pressed', k == i));
}
function ui() {
  $('walk').hidden = !c.eye;
  dirty = 2;
}
// guided walk, in plan feet
const path = [
  [-14, 8],
  [8, 8.5],
  [14.4, 13],
  [14.4, 18.5],
  [20, 23.35],
  [46, 23.4],
  [104, 23.4],
  [107.4, 21],
  [107.4, 13],
  [60, 13],
  [16.5, 13],
];
function startTour() {
  go({ ...c, t: c.t.clone(), r: c.r / fit() });
  endJob();
  set('roof', true);
  tourOn(path, P, Z);
}
function tourOn(path, TP, TZ, sp = 5) {
  c.eye = 1;
  tw = null;
  const seg = [];
  let L = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    seg.push([L, d, a, b]);
    L += d;
  }
  tour = { s: 0, L, seg, P: TP, Z: TZ, sp };
  ui();
}
const at = s => {
  const q = tour.seg.find(q => s <= q[0] + q[1]) || tour.seg[tour.seg.length - 1],
    k = Math.min(1, Math.max(0, (s - q[0]) / q[1]));
  return [q[2][0] + (q[3][0] - q[2][0]) * k, q[2][1] + (q[3][1] - q[2][1]) * k];
};
// free walking stays on real floor space
const ok = [
  [-28, -20, 28.6, 65],
  [0.6, 0.8, 14.4, 13.6],
  [14, 10.6, 95.4, 3.8],
  [15, 1.2, 8, 7.6],
  [17, 22.4, 30, 1.9],
  [45.6, 22.9, 73.5, 1.3],
  [117.9, 0.9, 1.2, 23.3],
  [105.6, 0.9, 3.8, 23.3],
  [10.8, 13, 7, 11],
  [10.8, 15.6, 8.5, 8.6],
];
const can = (x, y) => cur.ok.some(([a, b, w, d]) => x >= a && x <= a + w && y >= b && y <= b + d);
function step(d) {
  const { ox, oy } = cur,
    x = c.t.x - ox,
    y = c.t.z - oy,
    nx = x - Math.sin(c.th) * d,
    ny = y - Math.cos(c.th) * d;
  if (can(nx, ny) || !can(x, y)) {
    c.t.x = nx + ox;
    c.t.z = ny + oy;
  } else if (can(nx, y)) c.t.x = nx + ox;
  else if (can(x, ny)) c.t.z = ny + oy;
}
const held = new Set(),
  keys = { ArrowUp: 'f', w: 'f', ArrowDown: 'b', s: 'b', ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r' };
const hold = m => {
  held.add(m);
  tw = tour = null;
  mark();
};
addEventListener('keydown', e => {
  const m = keys[e.key];
  if (m && !e.metaKey && !e.ctrlKey) {
    hold(m);
    e.preventDefault();
  }
});
addEventListener('keyup', e => held.delete(keys[e.key]));
addEventListener('blur', () => held.clear());
document.querySelectorAll('[data-m]').forEach(b => {
  b.onpointerdown = () => hold(b.dataset.m);
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => held.delete(b.dataset.m);
  b.oncontextmenu = e => e.preventDefault();
  b.onclick = e => {
    if (!e.detail) {
      hold(b.dataset.m);
      setTimeout(() => held.delete(b.dataset.m), 250);
    }
  };
});
const pt = new Map(),
  cv = $('c');
let gap = 0,
  mx = 0,
  my = 0;
cv.onpointerdown = e => {
  cv.setPointerCapture(e.pointerId);
  pt.set(e.pointerId, [e.clientX, e.clientY]);
  gap = 0;
  tw = null;
  $('chk').open = false;
  tap = pt.size == 1 ? [e.clientX, e.clientY, performance.now()] : null;
  if (tour) {
    tour = null;
  }
  if (!cur.keepMark) mark();
};
let tap = null;
const ray = new T.Raycaster(),
  aim = e => {
    ray.setFromCamera({ x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 }, cam);
    return ray.intersectObjects(cur.click, false).find(h => h.distance < (h.object.userData.far || 48));
  };
cv.onpointerup = cv.onpointercancel = e => {
  pt.delete(e.pointerId);
  gap = 0;
  if (
    tap &&
    e.type == 'pointerup' &&
    Math.hypot(e.clientX - tap[0], e.clientY - tap[1]) < 7 &&
    performance.now() - tap[2] < 450
  ) {
    const h = aim(e);
    if (h) {
      h.object.userData.fn();
      dirty = 2;
    }
  }
  tap = null;
};
cv.oncontextmenu = e => e.preventDefault();
const pan = (dx, dy) => {
  if (c.eye) return;
  const k = c.r * 0.0011,
    s = Math.sin(c.th),
    q = Math.cos(c.th);
  c.t.x += -dx * k * q - dy * k * s;
  c.t.z += dx * k * s - dy * k * q;
  c.t.x = Math.max(cur.cx - cur.hw, Math.min(cur.cx + cur.hw, c.t.x));
  c.t.z = Math.max(cur.cz - cur.hd, Math.min(cur.cz + cur.hd, c.t.z));
};
const zoom = f => {
  if (c.eye) step((1 - f) * 12);
  else c.r = Math.max(4, Math.min(460, c.r * f));
  dirty = 2;
};
cv.onpointermove = e => {
  const p = pt.get(e.pointerId);
  if (!p) {
    if (e.pointerType == 'mouse') cv.style.cursor = aim(e) ? 'pointer' : '';
    return;
  }
  const dx = e.clientX - p[0],
    dy = e.clientY - p[1];
  p[0] = e.clientX;
  p[1] = e.clientY;
  if (pt.size > 1) {
    const [a, b] = [...pt.values()],
      g = Math.hypot(a[0] - b[0], a[1] - b[1]),
      x = (a[0] + b[0]) / 2,
      y = (a[1] + b[1]) / 2;
    if (gap) {
      zoom(gap / g);
      pan(x - mx, y - my);
    }
    gap = g;
    mx = x;
    my = y;
  } else if (e.buttons & 2 || e.shiftKey) pan(dx, dy);
  else {
    const s = c.eye ? -0.0035 : 0.006;
    c.th -= dx * s;
    c.ph = Math.max(0.02, Math.min(c.eye ? 2.6 : st.under ? 1.7 : 1.5, c.ph - dy * s));
  }
  dirty = 2;
};
cv.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    tw = tour = null;
    mark();
    zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.002));
  },
  { passive: false },
);

// free part of the screen: the picture is centred there, so a panel never sits on the action
function free() {
  const W = innerWidth,
    H = innerHeight,
    a = $('top').getBoundingClientRect(),
    v = $('views').getBoundingClientRect(),
    p = $('info');
  let x = 0,
    y = a.bottom + 4,
    w = W,
    b = v.top - 6;
  if (!p.hidden) {
    const q = p.getBoundingClientRect();
    if (W > 900 && q.width < W * 0.55) {
      x = q.right + 8;
      w = W - x;
    } else b = q.top - 6;
  }
  return { x, y, w: Math.max(150, w), h: Math.max(130, b - y) };
}
let ox = 0,
  oy = 0,
  gx = 0,
  gy = 0;
function goal() {
  if (cur === D) {
    gx = gy = 0;
    return;
  }
  const f = free();
  gx = f.x + f.w / 2 - innerWidth / 2;
  gy = f.y + f.h / 2 - innerHeight / 2;
  if (c.eye) gy *= 0.6;
  dirty = 2;
}
function size() {
  const w = innerWidth,
    h = innerHeight;
  R.setSize(w, h, false);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
  dirty = 2;
}
addEventListener('resize', () => {
  size();
  goal();
});
R.setSize(innerWidth, innerHeight, false);
cam.aspect = innerWidth / innerHeight;
cam.updateProjectionMatrix();
c.r *= fit();
cv.addEventListener('webglcontextrestored', () => {
  R.shadowMap.needsUpdate = true;
  dirty = 6;
});
const pv = new T.Vector3();
function draw() {
  cam.fov = c.fov;
  if (ox || oy) cam.setViewOffset(innerWidth, innerHeight, -ox, -oy, innerWidth, innerHeight);
  else cam.clearViewOffset();
  cam.updateProjectionMatrix();
  const s = Math.sin(c.ph);
  cam.position.set(c.t.x + c.r * s * Math.sin(c.th), c.t.y + c.r * Math.cos(c.ph), c.t.z + c.r * s * Math.cos(c.th));
  cam.lookAt(c.t);
  R.render(S, cam);
  const on = !c.eye && cur.showPins(),
    off = cur === D ? roofT > 0.5 : cur.roofT > 0.5,
    W = innerWidth,
    H = innerHeight,
    used = [];
  $('pins').hidden = !on;
  if (on)
    for (const { b, on: p1, off: p2 } of cur.order) {
      pv.copy(off ? p2 : p1);
      pv.project(cam);
      const x = ((pv.x + 1) * W) / 2,
        y = ((1 - pv.y) * H) / 2;
      b._w = b._w && b._W == W ? b._w : b.offsetWidth;
      b._W = W;
      const hw = b._w / 2 + 2;
      const free = v => !used.some(u => Math.abs(u[0] - x) < u[2] + hw && Math.abs(u[1] - v) < 34),
        yy = [y, y - 17, y + 17, y - 34, y + 34, y - 51, y + 51].find(free);
      if (yy === undefined || pv.z > 1) {
        b.style.visibility = 'hidden';
        continue;
      }
      used.push([x, yy, hw]);
      b.style.transform = `translate(${x}px,${yy}px) translate(-50%,-50%)`;
      b.style.visibility = '';
    }
}
let last = 0;
function tick(now, force) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  if (tw) {
    tw.k = calm ? 1 : Math.min(1, tw.k + dt / 1.3);
    const e = tw.k < 0.5 ? 4 * tw.k ** 3 : 1 - (-2 * tw.k + 2) ** 3 / 2,
      { a, b } = tw;
    c.t.lerpVectors(a.t, b.t, e);
    for (const k of ['th', 'ph', 'r', 'fov']) c[k] = a[k] + (b[k] - a[k]) * e;
    if (tw.k == 1) tw = null;
    dirty = 2;
  }
  if (tour) {
    tour.s += dt * tour.sp;
    const p = at(tour.s),
      q = at(Math.min(tour.L, tour.s + 5)),
      dx = q[0] - p[0],
      dy = q[1] - p[1];
    c.t.copy(tour.P(p[0], p[1], 5.4));
    c.r = 0.1;
    c.ph = 1.6;
    c.fov = 68;
    if (Math.hypot(dx, dy) > 0.6) {
      let g = Math.atan2(-dx, -dy) - c.th;
      g = Math.atan2(Math.sin(g), Math.cos(g));
      c.th += tour.s < dt * 6 ? g : g * Math.min(1, dt * 3.2);
    }
    const z = tour.Z.find(z => {
      const [x, y, w, d] = z[7];
      return p[0] >= x && p[0] <= x + w && p[1] >= y && p[1] <= y + d;
    });
    if (z && tour.z != z) {
      tour.z = z;
      info(z[1], z[2], z[6]);
    }
    if (tour.s >= tour.L) {
      tour = null;
      mark();
    }
    dirty = 2;
  }
  if (held.size) {
    if (held.has('l')) c.th += dt * 1.5;
    if (held.has('r')) c.th -= dt * 1.5;
    if (c.eye) {
      if (held.has('f')) step(dt * 7);
      if (held.has('b')) step(-dt * 7);
    } else zoom(held.has('f') ? 1 - dt : held.has('b') ? 1 + dt : 1);
    dirty = 2;
  }
  if (cur === D) tickD(dt, now);
  else {
    const q = cur;
    if (q.roofT != q.roofGoal) {
      q.roofT = calm ? q.roofGoal : q.roofGoal > q.roofT ? Math.min(1, q.roofT + dt * 1.6) : Math.max(0, q.roofT - dt * 1.6);
      q.roofG.position.y = q.roofT * q.roofT * 45;
      q.roofG.visible = q.roofT < 1;
      R.shadowMap.needsUpdate = true;
      dirty = 2;
    }
    q.tick(dt, now);
  }
  for (const h of cur.hinges || [])
    if (h.k != h.goal) {
      h.k = calm ? h.goal : h.goal > h.k ? Math.min(1, h.k + dt * 1.8) : Math.max(0, h.k - dt * 1.8);
      const e = h.k * h.k * (3 - 2 * h.k);
      if (h.slide) h.g.position[h.slide] = h.at + h.by * e;
      else h.g.rotation.y = h.at + h.by * e;
      R.shadowMap.needsUpdate = true;
      dirty = 2;
    }
  if (Math.abs(gx - ox) + Math.abs(gy - oy) > 0.5) {
    const k = calm ? 1 : Math.min(1, dt * 6);
    ox += (gx - ox) * k;
    oy += (gy - oy) * k;
    dirty = 2;
  }
  syncSw();
  if (dirty > 0 || force) {
    dirty--;
    draw();
  }
}
function walkers(list, now, WP) {
  for (const f of list)
    if (f.seg.length && f.g.visible) {
      const s = (calm ? 0.4 * f.L : now * 0.0032 + (f.o.ph || 0) * f.L) % f.L,
        e = f.seg.find(e => s <= e[0] + e[1]) || f.seg[0],
        k = (s - e[0]) / e[1],
        [, , a, b] = e;
      f.g.position.copy(WP(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0.05));
      f.g.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
      const w = Math.sin(s * 2.3);
      for (const i of [0, 1]) {
        const v = i ? -w : w;
        f.T1[i].rotation.z = v * 0.45;
        f.K[i].rotation.z = -Math.max(0, 0.15 - v * 0.55);
        if (f.o.pose == 'can') f.A[i].rotation.z = -v * 0.12;
      }
      if (!calm) dirty = 2;
    }
}
function flow(now) {
  for (const q of runners)
    if (q.g.visible && q.s == cur.id) {
      const s = (q.f * q.L + (calm ? 0 : now * 0.006)) % q.L,
        e = q.seg.find(e => s <= e[0] + e[1]) || q.seg[0];
      q.o.position.lerpVectors(e[2], e[3], (s - e[0]) / e[1]);
      q.o.quaternion.setFromUnitVectors(UP, pv.copy(e[3]).sub(e[2]).normalize());
    }
  if (!calm) dirty = 2;
}
function tickD(dt, now) {
  if (roofT != roofGoal) {
    roofT = calm ? roofGoal : roofGoal > roofT ? Math.min(1, roofT + dt * 1.6) : Math.max(0, roofT - dt * 1.6);
    roofs.position.y = roofT * roofT * 45;
    roofs.visible = roofT < 1;
    R.shadowMap.needsUpdate = true;
    dirty = 2;
  }
  if (netK != netGoal) {
    netK = calm ? netGoal : netGoal > netK ? Math.min(1, netK + dt / 3) : Math.max(0, netK - dt / 3);
    netDraw();
  }
  if (fogT) fogStep(now);
  if (SX.spray) {
    coolT = coolT || now;
    const w = (now - coolT) % 16000 < 7000 || calm;
    spray.visible = w;
    if (w) spray.step(now / 1000);
    if (!calm) dirty = 2;
    if (st.cool && job < 0) {
      const m = w ? 'Now: sprinklers on, 1 to 3 minutes' : 'Now: sprinklers off, fans dry the cows for the rest of 15 minutes';
      if ($('chkline').textContent != m) $('chkline').textContent = m;
    }
  } else if (spray.visible) spray.visible = false;
  if (SX.fans && !calm) {
    for (const [g, k] of spin) g.rotation[k] += dt * 17;
    dirty = 2;
  }
  milkTick(dt, now);
  if (tank.on) {
    if (!calm) {
      tank.prop.rotation.z += dt * 9;
      tank.swirl.rotation.y += dt * 1.1;
      dirty = 2;
    }
  }
  if (st.rain) {
    const a = drops.geometry.attributes.position,
      q = a.array,
      d = calm ? 0 : dt * 48;
    for (let i = 0; i < q.length; i += 6) {
      let y = q[i + 1] - d;
      if (y < 0) y += 50;
      q[i + 1] = y;
      q[i + 4] = y + 1.7;
    }
    a.needsUpdate = true;
    dirty = 2;
  }
  if (job >= 0 && !tw) walkers(folk, now, P);
  if (st.under || st.move || st.rain || SX.pump) flow(now);
}
