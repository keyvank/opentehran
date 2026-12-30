import * as T from './vendor/three.module.min.js';
import { Batch, mats, mesh } from './scenery.js';
import { height, drape } from './terrain.js';
import { arch, beam, plaque } from './architecture.js';
import { sites, malls, covers, world } from './sites.js';
import { mall } from './malls.js';
import { pedestrians } from './pedestrians.js';
import { places } from './places.js';
import { ashrafiPlaces } from './ashrafi-plan.js';
import { rampPlaces } from './ramp-plan.js';
import { lakePlaces } from './chitgar-plan.js';
import { miladPlaces } from './milad-plan.js';
import { regions, regionOf } from './destinations/regions.js';
import { tarashtPlaces } from './tarasht-plan.js';
import { saadatPlaces } from './saadat-plan.js';
import { velenjakPlaces } from './velenjak-plan.js';
import { universities } from './campus-plan.js';
import { closestStation } from './transit.js';
import { dialog, fold } from './metro.js';
import { $, esc, dist, point, approx, type, icon } from './hud.js';

export function dome(b, x, z, y, r, tile = 'faience') {
  const profile = [
    [0.78, 0],
    [0.85, 0.44],
    [1, 0.77],
    [0.98, 1.05],
    [0.88, 1.29],
    [0.67, 1.48],
    [0.35, 1.66],
    [0.03, 1.96],
  ];
  const v = (a, j) => [
    x + Math.cos(a) * r * profile[j][0],
    y + r * profile[j][1],
    z + Math.sin(a) * r * profile[j][0],
  ];
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24,
      u = a + Math.PI / 24;
    for (let j = 1; j < profile.length; j++)
      b.quad(j === 1 ? 'cobalt' : tile, v(a, j - 1), v(u, j - 1), v(u, j), v(a, j), 0.5, 1, i * 0.5);
  }
  b.box('goldLight', x, y + r * 1.86, z, 0.13, r * 0.49, 0.13);
  b.box('green', x + 0.49, y + r * 2.15, z, 1.04, 0.61, 0.046);
}
function theater(s, root, b) {
  const p = (a, r) => [r * Math.sin(a), r * Math.cos(a)];
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24,
      d = a + Math.PI / 24;
    b.wall('bond', p(a, 21), p(d, 21), 0, 13, 1, 5);
    b.wall('faience', p(a, 21.1), p(d, 21.1), 8, 3);
    b.wall('ivory', p(a, 25), p(d, 25), 13, 1.6);
    const [x, z] = p(a, 23);
    for (const dir of [-1, 1]) {
      const [u, v] = p(a + dir * 0.25, 24.8);
      beam(b, 'stoneRose', [x, 0, z], [u, 13, v], 0.52, 0.68);
    }
  }
  const roof = mesh(root, new T.CylinderGeometry(25, 25, 0.5, 48), mats.stoneRose, 0, 14.4, 0);
  roof.castShadow = true;
  b.box('glass', 0, 0, 21, 13, 5, 1);
}
function stadium(b) {
  const p = (i, t) => [
    Math.cos((i * Math.PI) / 64) * (102 + 33 * t),
    t * 32,
    Math.sin((i * Math.PI) / 64) * (137 + 37 * t),
  ];
  for (let i = 0; i < 128; i++) {
    for (let j = 0; j < 20; j++) {
      const mat = i % 8 === 0 ? 'limestone' : j % 7 === 0 ? 'ivory' : j < 10 ? 'trainBlue' : 'red';
      b.quad(mat, p(i, j / 20), p(i + 1, j / 20), p(i + 1, (j + 1) / 20), p(i, (j + 1) / 20));
    }
    const [x, , z] = p(i, 1);
    b.box('slab', x, -0.4, z, 4, 32.4, 4);
    if (i % 16 === 0) {
      b.box('metal', x, 32, z, 1, 18, 1);
      b.box('whiteLamp', x, 48, z, 12, 4, 4);
    }
  }
  b.floor('grass', 0, 0, 180, 244, 0.15, 9);
  for (const j of [-1, 1]) {
    b.floor('lines', 34 * j, 0, 0.2, 105, 0.18);
    b.floor('lines', 0, 52.5 * j, 68, 0.2, 0.18);
    b.box('white', 0, 2.45, 52 * j, 7.3, 0.16, 0.17);
    for (const k of [-1, 1]) b.box('white', 3.65 * k, 0, 52 * j, 0.15, 2.45, 0.16);
  }
  b.floor('lines', 0, 0, 68, 0.2, 0.18);
}
function monument(s, root) {
  const b = new Batch(),
    { w, d, id, name } = s,
    fa = places.find((p) => p[0] === name)?.[1];
  if (id === 'theater') theater(s, root, b);
  else if (id === 'stadium') stadium(b);
  else if (id === 'bazaar') {
    for (let j = -8; j <= 8; j++) {
      const z = j * 6;
      arch(b, 'bond', 0, 2.85, z, 3.8, 3, 0.65, 1.3);
      for (const side of [-1, 1]) {
        b.box('bond', 9.4 * side, 0, z, 11, 7.5, 6.1);
        b.wall('packets', [3.89 * side, z - 2.7], [3.89 * side, z + 2.7], 0.18, 2.64);
        b.box('walnut', 3.62 * side, 0.12, z, 0.68, 0.91, 4.7);
        b.box('faience', 3.85 * side, 2.93, z, 0.35, 0.77, 5.93);
      }
      b.box('goldLight', 0, 4.91, z, 0.42, 0.49, 0.42);
    }
    b.floor('bond', 0, 0, 10, 102, 6.5, 3);
    b.floor('porcelain', 0, 0, 7.8, 102, 0.14, 3);
  } else if (id === 'gate') {
    for (const side of [-1, 1]) {
      b.box('bond', side * 12, 0, 0, 16, 10, 6);
      b.box('faience', side * 12, 8, 3.05, 16, 1.33, 0.18);
      for (let j = 0; j < 3; j++) {
        b.box('teal', side * (5 + j * 7), 0, 3.24, 1, 11, 1);
        b.box('bronze', side * (5 + j * 7), 11, 3.24, 1.43, 0.5, 1.4);
      }
    }
    b.box('bond', 0, 8.5, 0, 14, 5, 6);
    arch(b, 'faience', 0, 4, 3.3, 4, 4.67, 0.88, 1.48);
  } else if (id === 'iwan') {
    b.box('bond', 0, -0.2, -4, w * 2, 16.3, 2 * d - 8);
    for (const side of [-1, 1]) {
      b.box('bond', side * 18, 0, d - 4, 22, 16, 8);
      for (let j = 0; j < 4; j++) b.box('glass', side * (13 + j * 4), 2, d, 1.6, 9, 0.21);
    }
    b.box('iron', 0, 0, d - 7.94, 14, 13, 0.4);
    b.box('bond', 0, 13, d - 3.8, 14, 3, 7.6);
    for (let j = 0; j < 8; j++)
      arch(b, j % 2 ? 'brick' : 'bond', 0, 1.75, d + 0.05 * j, 6 + j * 0.29, 11.44 + j * 0.29, 0.37);
  } else {
    const modern = ['modern', 'white', 'railway', 'books', 'loom'].includes(id);
    const h = modern ? 13 : id === 'palace' ? 15 : 11;
    const stone = modern ? 'ivory' : id === 'clock' ? 'jade' : 'bond';
    b.box(stone, 0, -0.3, 0, w * 2, h + 0.3, 2 * d);
    b.box('limestone', 0, h, 0, 2 * w + 1.6, 0.72, 2 * d + 1.6);
    const bays = Math.floor(w / 4.5);
    for (let i = -bays; i <= bays; i++) {
      const x = (2 * w * i) / (2 * bays + 1);
      for (let j = 0; j < 2; j++) {
        const y = 0.42 + j * h * 0.48;
        b.box('glass', x, y, d, modern ? 3.4 : 2.39, h * 0.36, 0.32);
        if (!modern) {
          arch(b, 'faience', x, y + h * 0.28, d + 0.32, 1.21, 1.36, 0.34, 1.33);
          b.box('walnut', x, y, d + 0.38, 0.09, h * 0.35, 0.07);
        }
      }
      if (i !== bays) b.box(stone, x + 1.88, 0, d + 0.44, 0.51, h, 1.1);
    }
    if (id === 'palace') {
      for (const j of [-1, 1]) {
        const x = j * 14;
        b.box('bond', x, 12, d - 3, 10, 15, 8);
        for (let i = 0; i < 3; i++) {
          b.box('faience', x, 14 + 4 * i, d + 1, 10, 1.12, 0.4);
          for (let k = -1; k <= 1; k++) b.box('glass', x + 2.62 * k, 15 + 4 * i, d + 1, 2.1, 2.71, 0.19);
        }
        b.box('bronze', x, 26.8, d - 3, 12, 0.87, 10);
      }
      b.box('faience', 0, 14, d + 1, 20, 4, 0.6);
      b.box('bond', 0, 17, d, 4, 5, 3);
      b.floor('azure', 0, d + 13, 11, 17, 0.14);
    }
    if (id === 'shrine') {
      dome(b, 0, -3, h, 10, 'bronze');
      for (const x of [-19, 19]) {
        b.box('faience', x, 0, d, 2, 27, 2);
        dome(b, x, d, 27, 1.55, 'bronze');
      }
    }
    if (id === 'loom')
      for (let x = -w; x < w; x += 1.34) beam(b, 'ivory', [x, 1, d + 3], [x, h, d + 0.72], 0.44, 0.55);
    if (id === 'wind')
      for (let x = -21; x <= 21; x += 10) {
        b.box('stoneRose', x, h, 0, 9, 5, 12);
        b.box('slate', x, h + 0.52, 6, 7, 3.82, 0.14);
        b.quad(
          'stoneRose',
          [x - 4.5, h + 5, 6],
          [x + 4.5, h + 5, 6],
          [x + 4.5, h + 7, -7],
          [x - 4.5, h + 7, -7],
        );
      }
    if (id === 'books') {
      b.quad('grass', [-w, h + 1, d], [w, h + 1, d], [w, 0.45, -2 * d], [-w, 0.45, -2 * d], 24, 9);
    }
    if (id === 'white' || id === 'railway' || id === 'garden') {
      b.box('ivory', 0, h - 1, d + 2, 24, 1.4, 6);
      for (const x of [-11, -7, -3, 3, 7, 11]) b.box('ivory', x, 0, d + 4, 0.72, h, 0.72);
    }
  }
  if (fa && id !== 'stadium')
    plaque(root, 0, id === 'gate' ? 11 : 4.7, d + 1.47, 6.4, 1.29, fa, name, '#224447', '#ffdf9a');
  b.finish(root);
}
function build(site, scene) {
  const group = new T.Group();
  (site.h ? mall : monument)(site, group);
  // Rotate before splitting floor triangles along the terrain grid. Vertical
  // elements follow their own bases rather than a single centre elevation.
  group.position.set(site.x, 0, site.z);
  for (const m of group.children) {
    if (m.position.lengthSq()) {
      const [x, z] = world(site, m.position.x, m.position.z);
      m.position.set(x - site.x, m.position.y + height(x, z), z - site.z);
      m.rotation.y += site.angle;
      continue;
    }
    m.geometry.rotateY(site.angle);
    if (
      [mats.mallTile, mats.mallStone, mats.grass, mats.porcelain, mats.azure, mats.lines].includes(
        m.material,
      )
    ) {
      drape(m.geometry, site.x, site.z);
    } else {
      const p = m.geometry.attributes.position;
      for (let i = 0; i < p.count; i++)
        p.setY(i, p.getY(i) + height(site.x + p.getX(i), site.z + p.getZ(i)));
      m.geometry.computeVertexNormals();
    }
    if ([mats.bond, mats.ivory, mats.cladding, mats.stoneRose, mats.granite].includes(m.material))
      m.castShadow = true;
  }
  scene.add(group);
  return group;
}
export function attractions(game) {
  $('sights').onclick = () => guide(game);
  const shoppers = new T.Group();
  game.scene.add(shoppers);
  const lanes = [];
  for (const s of malls) {
    if (s.id === 'iran') {
      for (const sign of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
          const x = 161 + sign * (2 + (i % 3));
          lanes.push([...world(s, x, 190 - i * 27), ...world(s, x, 136 - i * 27), 0.21]);
        }
        lanes.push([...world(s, sign * 5, 38), ...world(s, sign * 5, -47), 0.21]);
        for (let i = -5; i < 3; i++)
          lanes.push([
            ...world(s, i * 50, 43 + sign * 2),
            ...world(s, i * 50 + 56, 43 + sign * 2),
            0.21,
          ]);
      }
    } else {
      for (const sign of [-1, 1])
        for (const x of [1.9, 3.55, 9.82, 11.3, 13]) {
          lanes.push([...world(s, x * sign, -s.d + 4), ...world(s, x * sign, s.d - 2), 0.21]);
        }
    }
  }
  let crowd;
  pedestrians(shoppers, [], lanes, [0, 0]).then((update) => {
    crowd = update;
    game.dirty = true;
  });
  return (x, z, t) => {
    shoppers.visible = malls.some((s) => covers(s, x, z, 65));
    if (shoppers.visible) crowd?.(x, z, t);
    for (const site of sites) {
      const near = covers(site, x, z, 405);
      if (near && !site.group) site.group = build(site, game.scene);
      if (site.group) site.group.visible = near;
    }
    return shoppers.visible;
  };
}
export function guide(game, initial = 'Highlights') {
  const d = dialog(
    game,
    'Tehran · راهنمای شهر',
    `<div class="sightFilters">
      <input id="sightSearch" placeholder="Find attractions · جستجو" aria-label="Find attractions" dir="auto">
      <select id="sightArea" aria-label="Browse new areas">
        <option value="">All areas · همهٔ مناطق</option>
        ${regions.map(({ id, name, fa, plan }) =>
          `<option value="${id}">${esc(name)} · ${esc(fa)} (${plan.places.length})</option>`).join('')}
      </select>
    </div>
    <div id="categories" class="lineChips"></div><div class="guideList" id="sightList"></div>`,
  );
  const tabs = {
    Highlights: () => true,
    'New places': p => !!regionOf(p),
    Venues: p => !!regionOf(p)?.venue,
    Cafés: p => p[4] === 'cafe',
    Restaurants: p => p[4] === 'food',
    Theaters: p => p[4] === 'theater',
    Milad: p => miladPlaces.includes(p),
    Squares: (p) => p[4] === 'square' || p[0].endsWith(' Square'),
    Chitgar: (p) => lakePlaces.includes(p),
    Ramps: (p) => rampPlaces.includes(p) || p === ashrafiPlaces[2],
    Ashrafi: (p) => ashrafiPlaces.includes(p) || ['Punak Square', 'Second Sadeghiyeh Square'].includes(p[0]),
    Universities: (p) => universities.includes(p),
    Velenjak: (p) => velenjakPlaces.includes(p) || p[0] === 'Palladium Mall',
    'Saadat Abad': (p) => saadatPlaces.includes(p),
    Tarasht: (p) => tarashtPlaces.includes(p),
    Tajrish: (p) => dist(point(p), [2700, -11700]) < 500,
    Malls: (p) => p[4] === 'shop',
    Museums: (p) => p[4] === 'museum',
    Outdoors: (p) => ['lake', 'park', 'mountain', 'fair', 'view'].includes(p[4]),
  };
  let filter = initial;
  const area = $('sightArea');
  const order = [
    ...miladPlaces.map(p => p[0]),
    ...regions.map(({ plan }) => plan.places[0][0]),
    ...universities.slice(0, 4).map((p) => p[0]),
    'Chamran Expressway',
    'Velenjak Entrance · Chamran',
    'Moghaddas Ardebili Street',
    'Kaj Square',
    'Farhang Square',
    'Sharif Technology Tower',
    'Tarasht',
    'Tajrish Square',
    'Tajrish Bazaar',
    'Imamzadeh Saleh',
    'Qods Square',
    ...malls.map((s) => s.name),
    'Golestan Palace',
    'Tabiat Bridge',
  ];
  const rank = (p) => (order.includes(p[0]) ? order.indexOf(p[0]) : order.length);
  const all = places.filter((p) => p[4] !== 'street' || regionOf(p)).sort((a, b) => rank(a) - rank(b));
  const render = () => {
    const query = fold($('sightSearch').value);
    const el = $('sightList');
    el.replaceChildren();
    const group = regions.find(r => r.id === area.value);
    const list = group ? group.plan.places :
      filter === 'Squares' ? [...all].sort((a, b) => a[0].localeCompare(b[0])) : all;
    el.scrollTop = 0;
    for (const p of list) {
      const region = regionOf(p);
      if (!tabs[filter](p) || !fold(p[0] + p[1] + (p[6] || '') +
        (region ? region.name + region.fa : '')).includes(query)) continue;
      const s = closestStation(...point(p)),
        row = document.createElement('div');
      row.innerHTML = `<button>${icon(type(p)[0])}<span>${esc(p[0])}<small>${esc(p[1])}</small></span></button><button title="Metro directions">${icon('train-front')}<span>${esc(s.en)}<small>${approx(dist(s.door, point(p)))} from station</small></span></button>`;
      row.firstChild.onclick = () => {
        d.close();
        game.jump(point(p));
        game.toast(p[0] + ' · ' + p[1]);
      };
      if (p[5] && (region || p[4] === 'square' || tabs.Ramps(p) || tabs.Ashrafi(p) || tabs.Chitgar(p) || miladPlaces.includes(p))) {
        const caption = document.createElement('small');
        caption.textContent = p[5];
        row.firstChild.querySelector('span').append(caption);
      }
      row.lastChild.onclick = () => game.metro.planner(s);
      el.append(row);
    }
    if (!el.children.length) el.textContent = 'No matching destinations';
    for (const b of $('categories').children) b.ariaPressed = String(b.textContent === filter);
  };
  for (const title of Object.keys(tabs)) {
    const b = document.createElement('button');
    b.textContent = title;
    b.onclick = () => {
      area.value = '';
      filter = title;
      render();
    };
    $('categories').append(b);
  }
  for (const [id,label,code] of [
    ['showVenues','3D venues · مکان‌ها','study-'],
    ['showMalls','3D malls · مراکز خرید','malls'],
  ]) {
    const studies = document.createElement('button');
    studies.textContent = label;
    studies.id = id;
    studies.onclick = async () => {
      const { showMall } = await import('./mall-sections/viewer.js');
      if (d.open && studies.isConnected) showMall(game,code);
    };
    $('categories').prepend(studies);
  }
  area.onchange = () => {
    filter = area.value ? 'New places' : 'Highlights';
    $('sightSearch').value = '';
    render();
  };
  $('sightSearch').oninput = render;
  render();
}
