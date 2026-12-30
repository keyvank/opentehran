import { CityMap, View, clamp } from './city.js';
import { Hud, $, icon, esc, approx, name, coord, point, dist, type } from './hud.js';
import { places, kinds } from './places.js';
import { Explore } from './explore.js';
import { guide } from './sights.js';
import { regions } from './destinations/regions.js';
import { branchPlace } from './venues/index.js';
import { miladPlaces } from './milad-plan.js';
import { WorkMap } from './work-map.js';
import { loadAtlas } from './cell-atlas.js';
import { loadRoofTones } from './roof-tones.js';
import { bridges, loadBridges } from './bridges.js';
import { loadTerrain, elevation } from './terrain.js';
import { board } from './contributors.js';
import { loadTransit, stations, closestStation } from './transit.js';

for (const el of document.querySelectorAll('[data-icon]')) {
  el.innerHTML = icon(el.dataset.icon);
  if (el.title) el.ariaLabel = el.title;
}
const v = new View(),
  city = new CityMap($('city'), v, refresh);
const read = (k, fallback) => {
  try {
    return JSON.parse(localStorage[k]) ?? fallback;
  } catch {
    return fallback;
  }
};
const store = (k, data) => {
  try {
    localStorage[k] = JSON.stringify(data);
  } catch {
    toast('Storage unavailable');
  }
};
const state = {
  player: [4350, 130],
  angle: -0.85,
  dest: null,
  mode: 'drive',
  segment: 0,
  route: null,
  trip: null,
  saved: read('bookmarks', []),
};
const hud = new Hud(city, state, select);
const work = (hud.work = new WorkMap(hud, refresh, closeMenus, visitCell));
async function visitCell(id, [x, z, heading, pitch]) {
  if (!game) return select([id, '', x, z, 'place']);
  if (game.loading) return;
  const p = [x, z];
  if (await game.jump(p, { p, heading, pitch, grid:true })) {
    if (work.active) work.toggle();
    toast(id);
  }
}
const tasks = board(hud, state, v, modal, select, refresh, toast);
let frame,
  toastTimer,
  revision = 0,
  searchId = 0,
  game;
const mobile = () => v.w < 710;
function refresh() {
  if (game?.active) return;
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = null;
      city.draw();
      hud.draw();
    });
}
function resize() {
  v.resize();
  if (work.active) work.fit();
  v.update();
  city.resize();
  hud.resize();
  refresh();
}
function toast(msg) {
  clearTimeout(toastTimer);
  $('toast').textContent = msg;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => ($('toast').hidden = true), 2800);
}
function fit() {
  if (!state.dest) return;
  const pts = [state.player, point(state.dest), ...(state.route?.line || [])];
  const range = (i) => [Math.min(...pts.map((p) => p[i])), Math.max(...pts.map((p) => p[i]))];
  const [x0, x1] = range(0),
    [y0, y1] = range(1);
  const h = mobile() ? Math.max(150, v.h - 362) : Math.max(180, v.h - 260);
  const w = Math.max(150, v.w - (mobile() ? 115 : 480));
  v.scale = Math.max((x1 - x0) / w, (y1 - y0) / h, 1);
  v.pitch = v.heading = 0;
  v.x = (x0 + x1) / 2 - v.scale * (mobile() ? -10 : 75);
  v.y = (y0 + y1) / 2 + v.scale * (mobile() ? 74 : 0);
  refresh();
}
function overview() {
  if (work.active && work.gridActive) return work.grid.fit(true);
  v.x = -2500;
  v.y = -1620;
  v.pitch = v.heading = 0;
  v.scale = Math.max(42600 / v.w, 33500 / v.h);
  refresh();
}
function center() {
  if (work.active && work.gridActive) return work.grid.pick(state.player, true);
  [v.x, v.y] = state.player;
  v.scale = Math.min(3, v.scale);
  if (!state.trip && state.dest && mobile()) v.y += v.scale * 86;
  if (state.trip) state.trip.follow = true;
  refresh();
}
function zoom(factor, x, y) {
  const [dx, dy] = v.workOffset || [0, 0];
  v.zoomAt(x ?? v.w / 2 + dx, y ?? v.h / 2 + dy, v.scale * factor);
  if (work.active && work.gridActive) work.grid.full = v.scale >= v.workScale;
  refresh();
}
function tilt() {
  if (!city.renderer) return toast('3D requires WebGL 2');
  v.pitch = v.pitch ? 0 : 0.88;
  if (v.pitch && v.scale > 4) v.scale = 2.2;
  refresh();
}
function chooseMode(mode) {
  if (mode === state.mode) return;
  state.mode = mode;
  select(state.dest, false);
}
function duration(seconds) {
  const m = Math.max(1, Math.round(seconds / 60));
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}
function savedIndex() {
  return state.saved.findIndex((p) => state.dest && dist(point(p), point(state.dest)) < 1);
}
function save() {
  const i = savedIndex();
  if (i < 0) state.saved.unshift(state.dest);
  else state.saved.splice(i, 1);
  $('save').classList.toggle('on', i < 0);
  store('bookmarks', state.saved);
  toast(i < 0 ? 'Saved to bookmarks' : 'Bookmark removed');
  refresh();
}
function clear() {
  revision++;
  state.dest = null;
  state.route = null;
  state.segment = 0;
  $('card').hidden = true;
  closeMenus();
  refresh();
}
async function select(p, refit = true) {
  if (work.active) work.toggle();
  closeMenus();
  if (state.trip) return;
  const id = ++revision;
  Object.assign(state, { dest: p, route: null, segment: 0 });
  $('card').hidden = false;
  $('title').textContent = name(p);
  $('pin').querySelector('span').textContent = name(p);
  const isMilad = name(p) === 'Milad Tower';
  document.querySelector('.photo').classList.toggle('milad', isMilad);
  const label = p[5] || (p[4] === 'place' ? coord(point(p)) : `${type(p)[2]} · Tehran`);
  const station = closestStation(...point(p));
  $('subtitle').textContent =
    `${label} · ${Math.round(elevation(...point(p)))} m ASL` +
    (station && p[4] !== 'metro'
      ? ` · Metro: ${station.en} (${approx(dist(point(p), station.door))})`
      : '');
  $('save').classList.toggle('on', savedIndex() >= 0);
  for (const mode of ['walk', 'drive']) $(mode).classList.toggle('on', state.mode === mode);
  $('start').disabled = true;
  $('stats').innerHTML = '<small>Finding route…</small>';
  refresh();
  try {
    const r = await fetch('/api/route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: state.player, to: point(p), mode: state.mode }),
    });
    if (!r.ok) throw Error(await r.text());
    const route = await r.json();
    if (id !== revision) return;
    if (route.line.length < 2 || !route.metres) throw Error('Already here');
    state.player = route.line[0];
    state.route = route;
    state.angle = bearing(
      state.player,
      route.line.find((a) => dist(a, state.player) > 75) || route.line.at(-1),
    );
    $('stats').innerHTML =
      `${icon('clock-3')}${duration(route.seconds)}<span></span>${icon('route')}${approx(route.metres)}`;
    $('start').disabled = false;
  } catch (e) {
    if (id !== revision) return;
    $('stats').innerHTML = `<small>${esc(e.message)}</small>`;
  }
  if (refit && !work.active) fit();
  refresh();
}
function bearing(p, q) {
  return Math.atan2(q[0] - p[0], p[1] - q[1]);
}
function travel() {
  const r = state.route;
  if (!r) return;
  if (work.active) work.toggle();
  const cumulative = [0];
  for (let i = 1; i < r.line.length; i++)
    cumulative.push(cumulative[i - 1] + dist(r.line[i], r.line[i - 1]));
  state.trip = { progress: 0, cumulative, rate: 4, follow: true, paused: false };
  $('card').hidden = true;
  document.body.classList.add('travel');
  $('guidance').hidden = $('trip').hidden = false;
  $('trip').innerHTML = `<div><b></b><small></small></div>
    <button id="rate" title="Simulation speed">4×</button>
    <button id="pause" title="Pause or resume">${icon('pause')}</button>
    <button id="stop" title="End navigation">${icon('x')}</button>`;
  $('rate').onclick = () => {
    const t = state.trip;
    t.rate = { 1: 4, 4: 16, 16: 64, 64: 1 }[t.rate];
    $('rate').textContent = t.rate + '×';
  };
  $('pause').onclick = () => {
    const t = state.trip;
    t.paused = !t.paused;
    $('pause').innerHTML = icon(t.paused ? 'play' : 'pause');
  };
  $('stop').onclick = () => endTrip(false);
  v.pitch = city.renderer?.domElement ? 0.85 : 0;
  v.scale = state.mode === 'drive' ? 1.12 : 0.52;
  v.heading = state.angle;
  tick(performance.now());
}
function endTrip(arrive) {
  const dest = state.dest;
  state.trip = null;
  $('guidance').hidden = $('trip').hidden = true;
  document.body.classList.remove('travel');
  v.pitch = v.heading = 0;
  clear();
  if (arrive) {
    toast(`Arrived at ${name(dest)}`);
    if (game) game.jump(point(dest));
    else center();
  } else select(dest);
}
function tick(now) {
  const t = state.trip,
    r = state.route;
  if (!t) return;
  const elapsed = Math.min(0.25, (now - (t.last || now)) / 1000);
  t.last = now;
  if (!t.paused) {
    t.progress += (elapsed * t.rate * r.metres) / Math.max(1, r.seconds);
    if (t.progress >= t.cumulative.at(-1)) {
      state.player = r.line.at(-1);
      endTrip(true);
      return;
    }
    while (t.cumulative[state.segment + 1] <= t.progress) state.segment++;
    const i = state.segment,
      a = r.line[i],
      b = r.line[i + 1];
    const u = (t.progress - t.cumulative[i]) / (t.cumulative[i + 1] - t.cumulative[i]);
    state.player = a.map((n, j) => n + (b[j] - n) * u);
    let look = i + 1;
    while (look < r.line.length - 1 && t.cumulative[look] < t.progress + 16) look++;
    const delta = bearing(state.player, r.line[look]) - state.angle;
    state.angle += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, elapsed * 6);
    if (t.follow) {
      v.heading = state.angle;
      const offset = v.scale * v.h * 0.16;
      v.x = state.player[0] + Math.sin(v.heading) * offset;
      v.y = state.player[1] - Math.cos(v.heading) * offset;
    }
    const step = r.steps.find((step) => step.at > t.progress + 1) || r.steps.at(-1);
    const glyph = {
      left: 'corner-up-left',
      right: 'corner-up-right',
      straight: 'arrow-up',
      arrive: 'flag',
    }[step.turn];
    const metres = Math.max(0, r.metres - t.progress);
    $('guidance').innerHTML =
      `${icon(glyph)}<div><b>${approx(Math.max(0, step.at - t.progress))}</b><small>${esc(step.street)}</small></div>`;
    $('trip').querySelector('b').textContent =
      `${duration((r.seconds * metres) / r.metres)} · ${approx(metres)}`;
    $('trip').querySelector('small').textContent = `Simulation · ${name(state.dest)}`;
    refresh();
  }
  requestAnimationFrame(tick);
}

function closeMenus() {
  $('panel').hidden = $('results').hidden = $('popup').hidden = $('clear').hidden = true;
  for (const key of ['menu', 'layers']) $(key).classList.remove('active');
  $('query').blur();
  $('query').value = '';
  searchId++;
  $('searchBox').querySelector('kbd').hidden = false;
}
function popup(point, x, y) {
  closeMenus();
  const el = $('popup');
  el.innerHTML = `<small>${coord(point)} · ${Math.round(elevation(...point))} m ASL</small><button class="option" id="set">${icon('map-pin')} Set waypoint</button>
    <button class="option" id="spawn">${icon('navigation')} Move player here</button>`;
  el.hidden = false;
  el.style.left = clamp(x, 10, v.w - el.offsetWidth - 12) + 'px';
  el.style.top = clamp(y, 10, v.h - el.offsetHeight - 12) + 'px';
  $('set').onclick = () => select(['Custom waypoint', '', ...point, 'place']);
  $('spawn').onclick = () => {
    state.player = point;
    closeMenus();
    if (game) return game.jump(point);
    if (state.dest) select(state.dest);
    else refresh();
  };
}
function modal(title, body) {
  closeMenus();
  const d = $('dialog');
  d.innerHTML = `<h2>${esc(title)}<button class="round" title="Close">${icon('x')}</button></h2>${body}`;
  d.querySelector('button').onclick = () => d.close();
  d.showModal();
}
function controls() {
  const list = [
    ['Pan map', 'Drag · W A S D'],
    ['Zoom', 'Scroll · pinch · + / −'],
    ['Set waypoint', 'Click or tap'],
    ['Move player', 'Right-click · long press'],
    ['Rotate', 'Q / E · right-drag'],
    ['Tilt map', '3'],
    ['Center player', 'C'],
    ['Back to world', 'M'],
    ['District work map', 'H'],
    ['Grid heatmap · 256 × 256', 'Shift+H'],
    ['Fit route', 'F'],
    ['Search places', '/'],
    ['Pause simulation', 'Space'],
    ['Close / stop', 'Esc'],
  ];
  const gameKeys = [
    ['Azadi neighborhood tour', 'V'],
    ['Highway, bridge & tunnel drives', 'B'],
    ['Metro planner', 'T'],
    ['Enter, board, get off or ride the Milad elevator', 'X'],
    ['City guide & shopping', 'J'],
    ['Day · sunset · night', 'N'],
    ['District work map', 'H'],
    ['Grid heatmap · 256 × 256', 'Shift+H'],
    ['Drive or walk', 'W A S D · arrows'],
    ['Get in / out of car', 'F'],
    ['Next vehicle', 'G'],
    ['Look around', 'Drag'],
    ['Brake · sprint', 'Space · Shift'],
    ['Strafe on foot', 'Q / E'],
    ['Change camera · driver’s seat in Pride, Samand and 206', 'C'],
    ['Reset to Azadi Square', 'R'],
    ['City map', 'M · Esc'],
  ];
  modal(
    'Controls',
    (game?.active ? gameKeys : list)
      .map(([l, k]) => `<div class="item">${l} <kbd>${k}</kbd></div>`)
      .join(''),
  );
}
function credits() {
  modal(
    'OpenTehran',
    `<p>Tehran, Iran · ${city.renderer ? 'Three.js WebGL 2' : 'Canvas compatibility mode'}</p>
  <p>Map & routing © <a target="_blank" rel="noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> (ODbL), via Geofabrik. Relief from AWS Terrain Tiles.</p>
  <p>Building footprints: OpenStreetMap and Microsoft Global ML Building Footprints (<a href="/assets/CDLA-Permissive-2.0.txt">CDLA Permissive 2.0</a> and ODbL). Height estimates adapted from DLR World Settlement Footprint 3D (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Building colours contain modified Copernicus Sentinel data 2026. <a href="/assets/city-credits.txt">Sources and street photographs</a></p>
  <p>Ferrari 458 Italia by <a href="https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6">vicent091036</a> via Three.js, simplified with custom materials. Mountains adapted from <a href="https://commons.wikimedia.org/wiki/File:Tochal_and_Milad_Tower_from_Chitgar_Park.jpg">xiquinhosilva</a> (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>). Sky and surfaces by Poly Haven.</p>
  <p>Milad Tower photo: <a target="_blank" rel="noreferrer" href="https://commons.wikimedia.org/wiki/File:Tehran_end-year_traffic,_19_March_2018_(13961228001006636570840100161167_81764)_(cropped).jpg">Soheil Sahranavard / Fars Media Corporation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cropped and color graded.</p>
  <p><a href="/assets/azadi/credits.txt" target="_blank" rel="noreferrer">Azadi Square photographs, textures and licenses</a></p>
  <p><a href="/assets/city-credits.txt" target="_blank" rel="noreferrer">Metro, roads, attractions, Tajrish and photographic skies</a></p>
  <p><a href="/assets/tajrish/credits.txt" target="_blank" rel="noreferrer">Tajrish market and square photographs and materials</a></p>
  <p><a href="/assets/universities/credits.txt" target="_blank" rel="noreferrer">University signage and architectural photographs</a></p>
  <p>Routes, heights and times are estimates for exploring the simulated world.</p>`,
  );
}
function option(el, text, glyph, fn, key) {
  const b = document.createElement('button');
  b.innerHTML = `${icon(glyph)}${esc(text)}${key ? `<b>${key}</b>` : ''}`;
  b.onclick = fn;
  el.append(b);
  return b;
}
function panelToggle(key) {
  const on = $(key).classList.contains('active');
  closeMenus();
  if (on) return;
  $(key).classList.add('active');
  const el = $('panel');
  el.hidden = false;
  el.innerHTML = '';
  return el;
}
function layers() {
  const el = panelToggle('layers');
  if (!el) return;
  el.innerHTML = '<h4>Map layers</h4>';
  option(el, 'Grid heatmap · 256 × 256', 'layers', () => work.toggle(true), 'Shift+H');
  option(el, 'District work map', 'layers', () => work.toggle(false), 'H');
  for (const [k, text, g] of [
    ['labels', 'Labels', 'map'],
    ['terrain', 'Terrain', 'mountain'],
    ['elevation', 'Elevation', 'mountain-snow'],
    ['bridges', `Highlight bridges · ${bridges.length.toLocaleString('en-US')}`, 'route'],
    ['metro', 'Tehran Metro · 7 lines + airports', 'train-front'],
    ['buildings', 'Buildings', 'building-2'],
  ]) {
    const b = option(el, text, g, () => {
      b.classList.toggle('checked', (city.layers[k] = !city.layers[k]));
      $('heightKey').hidden = !city.layers.elevation;
      $('bridgeKey').hidden = !city.layers.bridges;
      $('mapKey').hidden = !city.layers.elevation && !city.layers.bridges;
      refresh();
    });
    b.classList.toggle('checked', city.layers[k]);
    b.innerHTML += '<span class="toggle"></span>';
  }
  el.insertAdjacentHTML('beforeend', '<hr><h4>Legend</h4>');
  const categories = new Set();
  for (const [glyph, color, category] of Object.values(kinds)) {
    if (categories.has(category)) continue;
    categories.add(category);
    const b = option(el, category, glyph, () => {
      if (hud.hidden.has(category)) hud.hidden.delete(category);
      else hud.hidden.add(category);
      b.classList.toggle('checked', !hud.hidden.has(category));
      refresh();
    });
    b.classList.toggle('checked', !hud.hidden.has(category));
    b.innerHTML = `<span class="dot" style="background:${color}">${icon(glyph)}</span>${category}<span class="toggle"></span>`;
  }
}
function menu() {
  const el = panelToggle('menu');
  if (!el) return;
  option(el, 'Full city', 'map', () => {
    overview();
    closeMenus();
  });
  option(el, 'World tasks', 'users', tasks);
  option(el, 'Grid heatmap · 256 × 256', 'layers', () => work.toggle(true), 'Shift+H');
  option(el, 'District work map', 'layers', () => work.toggle(false), 'H');
  if (state.dest)
    option(
      el,
      'Fit route',
      'route',
      () => {
        fit();
        closeMenus();
      },
      'F',
    );
  if (state.route)
    option(el, 'Simulate route', 'play', () => {
      closeMenus();
      travel();
    });
  option(
    el,
    'Bookmarks',
    'bookmark',
    () => {
      el.innerHTML = '<h4>Bookmarks</h4>';
      if (!state.saved.length)
        el.innerHTML += '<p>Use the bookmark button on a waypoint to save it here.</p>';
      for (const p of state.saved) option(el, name(p), type(p)[0], () => select(p));
    },
    state.saved.length,
  );
  option(el, 'Controls', 'keyboard', controls);
  option(el, 'Map credits', 'info', credits);
  option(el, 'About OpenTehran', 'globe', () => location.assign('/'));
}
const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[\W_]+/gu, (match) => match.replace(/[^\u0600-\u06ff]/g, ''))
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک');
async function search() {
  const q = $('query').value.trim(),
    id = ++searchId;
  const el = $('results');
  const list = [
    ...hud.custom,
    ...places,
    ...stations.filter((s) => s.street).map((s) => s.place),
  ].filter((p) => [p[0], p[1], p[6] || ''].some((a) => normalize(a).includes(normalize(q))));
  if (q) {
    const text = normalize(q);
    for (const b of bridges) {
      if (![b.en, b.fa, `bridge ${b.id}`].some((n) => normalize(n).includes(text))) continue;
      const title = b.en || b.fa || `Bridge ${b.id}`;
      if (list.some((p) => name(p) === title)) continue;
      const p = b.line[Math.floor(b.line.length / 2)];
      list.push([title, b.fa, ...p, 'view', `${b.kind} · OSM ${b.id}`]);
      if (list.length > 16) break;
    }
    try {
      const results = await fetch(`/api/search?q=${encodeURIComponent(q)}&x=${v.x}&y=${v.y}`).then((r) =>
        r.json(),
      );
      if (id !== searchId) return;
      for (const p of results)
        if (!list.some((a) => normalize(name(a)) === normalize(name(p)))) list.push(p);
    } catch {
      toast('Could not search the local index');
    }
  }
  if (id !== searchId) return;
  el.innerHTML = `<h4>${q ? 'Search results' : 'Popular places'}</h4>`;
  if (!list.length) el.innerHTML += '<p>No matching places</p>';
  for (const p of list.slice(0, q ? 14 : 7)) {
    const b = document.createElement('button'),
      [g, col, cat] = type(p);
    b.innerHTML = `<span class="dot" style="background:${col}">${icon(g)}</span><span>${esc(name(p))}<small>${esc((p[0] && p[1]) || cat)}</small></span><b>${approx(dist(state.player, point(p)))}</b>`;
    b.onclick = () => select(p);
    el.append(b);
  }
  el.hidden = false;
}
const input = $('query');
input.onfocus = () => {
  $('panel').hidden = $('popup').hidden = true;
  for (const key of ['menu', 'layers']) $(key).classList.remove('active');
  $('searchBox').querySelector('kbd').hidden = true;
  $('clear').hidden = false;
  search();
};
input.oninput = search;
input.onkeydown = (e) => {
  if (e.key === 'Enter') $('results').querySelector('button')?.click();
  if (e.key === 'ArrowDown') $('results').querySelector('button')?.focus();
};
$('results').onkeydown = (e) => {
  if (e.key === 'ArrowDown') e.target.nextElementSibling?.focus();
  if (e.key === 'ArrowUp')
    (e.target.previousElementSibling?.matches('button')
      ? e.target.previousElementSibling
      : input
    ).focus();
};
const actions = {
  home: () => {
    closeMenus();
    overview();
  },
  layers,
  menu,
  clear: closeMenus,
  close: clear,
  save,
  destination: fit,
  pin: fit,
  start: () => {
    if (!game) return travel();
    if (game.drive !== (state.mode === 'drive')) game.toggle();
    game.resume();
  },
  drive: () => chooseMode('drive'),
  walk: () => chooseMode('walk'),
  return: () => game?.resume(),
  gamehelp: controls,
  fast: () => game?.jump(point(state.dest)),
  credits,
  shortcuts: controls,
  tilt,
  north: () => {
    v.heading = 0;
    if (state.trip) state.trip.follow = false;
    refresh();
  },
  plus: () => zoom(0.62),
  minus: () => zoom(1 / 0.62),
  locate: center,
};
for (const [id, fn] of Object.entries(actions)) $(id).onclick = fn;

const map = $('map'),
  pointers = new Map();
let gesture;
map.oncontextmenu = (e) => e.preventDefault();
map.onpointerdown = (e) => {
  if (e.target.closest('button')) return;
  const dismiss = !$('popup').hidden || !$('results').hidden || !$('panel').hidden;
  closeMenus();
  const pt = [e.clientX, e.clientY];
  pointers.set(e.pointerId, pt);
  map.setPointerCapture(e.pointerId);
  gesture = { pt, time: performance.now(), moved: pointers.size > 1 || dismiss, right: e.button === 2 };
  map.classList.add('moving');
};
map.onpointermove = (e) => {
  const prev = pointers.get(e.pointerId);
  if (!prev) return;
  const pt = [e.clientX, e.clientY];
  const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)?.[1];
  pointers.set(e.pointerId, pt);
  if (dist(gesture.pt, pt) > 4) gesture.moved = true;
  if (!gesture.moved) return;
  if (state.trip) state.trip.follow = false;
  if (other) {
    zoom(
      dist(prev, other) / Math.max(1, dist(pt, other)),
      (pt[0] + other[0]) / 2,
      (pt[1] + other[1]) / 2,
    );
  } else if (gesture.right && !(work.active && work.gridActive)) {
    v.heading -= (pt[0] - prev[0]) * 0.008;
  } else {
    const a = v.ground(...prev),
      b = v.ground(...pt);
    v.x += a[0] - b[0];
    v.y += a[1] - b[1];
  }
  refresh();
};
map.onpointerup = map.onpointercancel = (e) => {
  if (!pointers.delete(e.pointerId) || pointers.size) return;
  map.classList.remove('moving');
  if (e.type === 'pointercancel' || gesture.moved || state.trip) return;
  if (work.active) return work.pick(v.ground(...gesture.pt));
  const pt = v.ground(...gesture.pt).map(Math.round);
  if (city.layers.metro && !gesture.right) {
    const station = stations.find((s) => s.street && dist(gesture.pt, v.project(...s.p)) < 12);
    if (station) return select(station.place, mobile());
  }
  if (Math.abs(pt[0]) > 30200 || Math.abs(pt[1]) > 23600) return toast('Outside the Tehran map');
  if (gesture.right || performance.now() - gesture.time > 500) popup(pt, ...gesture.pt);
  else select(['Custom waypoint', '', ...pt, 'place'], mobile());
};
map.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 12 : 1) * 0.0019, -0.75, 0.75)), e.clientX, e.clientY);
  },
  { passive: false },
);
window.addEventListener('keydown', (e) => {
  if (game?.active || $('dialog').open || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') {
    if (work.active) {
      work.toggle();
      return;
    }
    if (state.trip) endTrip(false);
    else if (!$('results').hidden || !$('panel').hidden || !$('popup').hidden || e.target === input)
      closeMenus();
    else if (game) {
      e.stopImmediatePropagation();
      game.resume();
    } else clear();
    return;
  }
  if (e.target === input || e.target.closest('#results, #gridId')) return;
  const key = e.key.toLowerCase();
  if (key === 'h' && !state.trip) {
    if (!e.repeat) work.toggle(e.shiftKey);
    return;
  }
  if (e.target === $('workMode')) return;
  if (state.trip && e.code === 'Space') {
    e.preventDefault();
    $('pause').click();
    return;
  }
  if (work.active && work.gridActive) {
    if (key === 'f') return work.grid.fit(false);
    if (['q', 'e', '3'].includes(key)) return;
  }
  if (work.active && key === 'm' && game) {
    e.stopImmediatePropagation();
    work.toggle();
    game.resume();
    return;
  }
  const moves = {
    w: [0, -1],
    a: [-1, 0],
    s: [0, 1],
    d: [1, 0],
    arrowup: [0, -1],
    arrowdown: [0, 1],
    arrowleft: [-1, 0],
    arrowright: [1, 0],
  };
  if (moves[key]) {
    if (state.trip) state.trip.follow = false;
    const [dx, dy] = moves[key];
    [v.x, v.y] = v.ground(v.w / 2 + dx * 65, v.h / 2 + dy * 65);
    refresh();
  } else if (key === 'q' || key === 'e') {
    v.heading += key === 'q' ? -0.13 : 0.13;
    refresh();
  } else if (key === '3') tilt();
  else if (key === 'c') center();
  else if (key === '-' || key === '+') zoom(key === '-' ? 1.3 : 1 / 1.3);
  else if (!state.trip) {
    if (key === '/') {
      e.preventDefault();
      input.focus();
    }
    if (key === 'm') {
      e.stopImmediatePropagation();
      game ? game.resume() : overview();
    }
    if (key === 'f') fit();
    if (key === '?') controls();
  }
});
window.addEventListener('resize', resize);

async function init() {
  await Promise.all([loadTransit(), loadAtlas(), loadRoofTones()]);
  const destination = location.hash.slice(1);
  const region = regions.find(r => r.id === destination);
  const arrival = branchPlace(destination) ?? region?.plan.places[0];
  let mapLoaded;
  v.scale = Math.max(9150 / v.h, 12400 / v.w);
  v.x = 340;
  v.y = -2250;
  v.update();
  city.resize();
  hud.resize();
  if (city.renderer) {
    game = new Explore(
      state,
      hud,
      () => {
        if (work.active) work.toggle();
        $('toast').hidden = true;
        if (!mapLoaded) {
          $('splash').hidden = false;
          mapLoaded = city.load().then(() => {
            $('splash').hidden = true;
            refresh();
          });
        }
        state.mode = game.drive ? 'drive' : 'walk';
        if (game.metro?.inside) city.layers.metro = true;
        v.pitch = v.heading = 0;
        if (state.dest) select(state.dest);
        else {
          clear();
          v.x = game.x;
          v.y = game.z;
          v.scale = Math.min(23, Math.max(11, 17200 / v.w));
        }
        refresh();
      },
      toast,
    );
    await game.load();
    window.addEventListener('keydown', (e) => {
      if (
        game.active &&
        e.key.toLowerCase() === 'h' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.repeat &&
        !$('dialog').open
      ) {
        game.pause();
        work.toggle(e.shiftKey);
      }
    });
  } else {
    $('gridVisit').textContent = 'Set waypoint';
    $('return').hidden = $('fast').hidden = true;
    await Promise.all([city.load(), loadTerrain(), loadBridges()]);
    if (destination !== 'map' && destination !== 'tasks')
      await select(arrival ?? places[0], mobile());
    toast('WebGL 2 is unavailable. Showing the city map.');
  }
  if (destination === 'tasks' || destination === 'map') {
    game?.pause();
    await mapLoaded;
    if (destination === 'tasks') await tasks();
  } else if (game && destination === 'milad') {
    const entrance = miladPlaces[3];
    await game.jump(point(entrance));
  } else if (game && destination === 'discover') {
    guide(game, 'New places');
  } else if (game && destination === 'venues') {
    guide(game, 'Venues');
  } else if (game && (destination === 'malls' || /^(M\d{3}|study-[isne]\d\d)$/.test(destination))) {
    const { showMall } = await import('./mall-sections/viewer.js');
    await showMall(game,destination);
  } else if (game && arrival) {
    await game.jump(point(arrival));
  }
  refresh();
  requestAnimationFrame(() => ($('splash').hidden = true));
}
init().catch((e) => {
  console.error(e);
  $('splash').lastChild.textContent = 'Cannot load the map. Refresh to retry.';
});
