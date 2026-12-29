import * as T from './vendor/three.module.min.js';
import { Batch, graphic, mats, lambert } from './scenery.js';
import { interiorMaterials, plan, furnish } from './interiors.js';

const panesFor = (w) => Math.max(3, 1 + 2 * Math.round((w - 2.2) / 4.4));
const colors = {
  bank: '#105787',
  cafe: '#65332a',
  restaurant: '#8f2421',
  greengrocer: '#247548',
  florist: '#753951',
  pharmacy: '#169f8c',
  bakery: '#b26528',
  car_repair: '#204378',
  metro: '#103263',
};
const shops = [
  ['سوپرمارکت', 'convenience'],
  ['آبمیوه و بستنی', 'beverages'],
  ['قهوه و شکلات', 'cafe'],
  ['لوازم خانگی', 'electronics'],
  ['خشکبار', 'greengrocer'],
  ['نان سنگک', 'bakery'],
  ['لوازم یدکی', 'car_parts'],
  ['رستوران ایرانی', 'restaurant'],
  ['چاپ و تکثیر', 'copyshop'],
  ['کتاب‌فروشی', 'books'],
  ['شیرینی و آجیل', 'confectionery'],
  ['خدمات موبایل', 'electronics'],
];

function atlas(names) {
  const rows = Math.ceil(names.length / 4);
  const map = graphic(3072, rows * 124, (c, w, h) => {
    for (let i = 0; i < names.length; i++) {
      const [text, kind] = names[i];
      c.save();
      c.translate((i % 4) * 768, Math.floor(i / 4) * 124);
      c.fillStyle =
        colors[kind] || ['#20425a', '#aa3632', '#1b5557', '#28324a', '#7f2826', '#186677'][i % 6];
      c.fillRect(0, 0, 768, 124);
      const g = c.createLinearGradient(0, 0, 0, 124);
      g.addColorStop(0, '#0008');
      g.addColorStop(0.24, '#ffffff0d');
      g.addColorStop(0.88, '#fff0');
      g.addColorStop(1, '#0007');
      c.fillStyle = g;
      c.fillRect(0, 0, 768, 124);
      c.fillStyle = kind === 'bank' ? '#ffc34f' : '#eee5d9';
      c.fillRect(12, 110, 744, 3);
      c.shadowColor = '#080c14';
      c.shadowBlur = 5;
      c.shadowOffsetY = 3;
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = '800 66px Vazir, Inter';
      c.fillStyle = '#fffbec';
      c.fillText(text, 384, 57, 582);
      c.font = '800 35px Inter';
      c.fillStyle = '#ffcc63';
      c.fillText('✦', 52, 61);
      c.fillText('✦', 716, 61);
      c.restore();
    }
  });
  mats.signs = lambert(0xffffff, map, { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.21 });
  return rows;
}

function glassKind(kind, i) {
  if (['marketplace', 'greengrocer', 'confectionery', 'bakery', 'florist', 'yes'].includes(kind))
    return 0;
  if (['car_repair', 'car_parts', 'hardware'].includes(kind)) return 6;
  if (['beverages', 'cafe', 'restaurant', 'fast_food'].includes(kind)) return 4;
  if (['pharmacy', 'convenience', 'supermarket', 'department_store'].includes(kind)) return 8;
  if (['bank', 'insurance', 'notary', 'estate_agent', 'travel_agency'].includes(kind)) return 14;
  return [2, 10, 12][i % 3];
}

function windowPanel(batch, key, left, right, bottom, top, depth, index, rows) {
  const x = index % 4,
    y = Math.floor(index / 4);
  batch.quad(
    key,
    [left, bottom, depth],
    [right, bottom, depth],
    [right, top, depth],
    [left, top, depth],
  );
  const uv = batch.parts[key].uv;
  const u = x / 4 + 0.001,
    U = (x + 1) / 4 - 0.001,
    V = 1 - y / rows - 0.002,
    v = 1 - (y + 1) / rows + 0.002;
  uv.splice(-8, 8, u, v, U, v, U, V, u, V);
}

// Each frontage is built in a local frame, then added to a spatial batch.
// The front is +Z, the back of the shop is -Z.
function building(b, w, kind, id, rows, seed, levels) {
  const h = 4.7 + levels * 3.35,
    half = w / 2;
  const stone = seed % 2 ? 'stucco' : 'cladding';
  b.box(stone, 0, 3.54, -7.3, w, h - 3.49, 10);
  b.box('plaster', 0, 0.04, -11.65, w, 3.55, 1.3);
  b.floor('tile', 0, -5.47, w, 11.38, 0.276, 2.38);
  b.floor('plaster', 0, -5.57, w, 11.16, 3.53, 3.64);
  b.floor('shadow', 0, -0.26, 2.45, 1.7, 0.29);
  b.wall('entry', [-0.7, 0.097], [0.7, 0.097], 2.766, 0.367);
  b.wall('exit', [0.7, -0.19], [-0.7, -0.19], 2.766, 0.367);
  windowPanel(b, 'signs', -w * 0.398, w * 0.398, 2.49, 3.38, -10.97, id, rows);
  for (const s of [-1, 1]) {
    b.box('plaster', s * (half - 0.109), 0.04, -6.607, 0.218, 3.54, 9.2);
    b.box('walnut', s * (half - 0.181), 0.26, -6.606, 0.19, 0.243, 9.11);
  }
  b.box(stone, 0, 4.14, -1.23, w, h - 4.1, 2.44);
  b.box('granite', 0, 0.08, -1.15, w, 0.19, 3.54);
  for (const s of [-1, 1]) {
    b.box(stone, s * (half - 0.19), 0.1, -0.97, 0.38, 4.04, 2.65);
    b.box('iron', s * (half - 0.43), 0.24, -0.12, 0.09, 3, 0.18);
  }
  b.box('iron', 0, 3.24, -0.75, w, 0.22, 2.68);
  b.box(stone, 0, 4.41, -0.37, w, 0.24, 1.62);
  b.box('iron', 0, 3.51, 0.19, w, 0.94, 0.34);
  windowPanel(b, 'signs', -half + 0.04, half - 0.04, 3.49, 4.45, 0.38, id, rows);
  const base = glassKind(kind, seed);
  {
    // Odd pane count keeps the doorway and walkable aperture centred.
    const panes = panesFor(w);
    for (let i = 0; i < panes; i++) {
      const x = -half + 0.32 + ((w - 0.64) * i) / panes,
        u = x + (w - 0.64) / panes;
      b.box('iron', x, 0.25, -0.08, 0.079, 3.06, 0.14);
      b.box('chrome', x + 0.033, 0.25, 0.014, 0.025, 3, 0.067);
      b.box('iron', (x + u) / 2, 2.72, -0.06, u - x, 0.072, 0.15);
      if (i !== Math.floor(panes / 2)) {
        windowPanel(b, 'displays', x, u, 0.3, 2.727, -0.685, base + (i > panes / 2 ? 1 : 0), 4);
        b.box('walnut', (x + u) / 2, 0.28, -0.866, u - x, 2.47, 0.344);
        b.wall('reflect', [x, -0.045], [u, -0.045], 0.27, 2.41);
        b.box('granite', (x + u) / 2, 0.23, 0, u - x, 0.21, 0.23);
      } else {
        b.wall('reflect', [u - 0.13, -1.6], [u - 0.13, -0.11], 0.28, 2.406);
        b.box('chrome', u - 0.13, 0.28, -1.597, 0.052, 2.406, 0.066);
        b.box('chrome', u - 0.185, 1.04, -1.44, 0.063, 0.527, 0.065);
        b.box('iron', u - 0.11, 0.28, 0.05, 0.083, 2.45, 0.21);
        b.box('chrome', u - 0.27, 1.08, 0.16, 0.045, 0.66, 0.07);
      }
    }
    if (kind === 'bank') {
      b.box('cladding', -half + 1, 0.26, 0.23, 1.22, 2.22, 0.93);
      b.box('iron', -half + 1, 0.87, 0.71, 0.88, 1.31, 0.1);
      b.box('glass', -half + 1, 1.47, 0.78, 0.62, 0.416, 0.05);
      b.box('chrome', -half + 1, 1.18, 0.88, 0.69, 0.07, 0.29);
      b.box('iron', -half + 1, 2.63, 0.37, 1.86, 0.13, 1.45);
    } else if (seed % 3 === 0 || base === 0 || base === 4) {
      for (let j = 0; j < 12; j++) {
        const x = -half + 0.1 + ((w - 0.2) / 12) * j,
          u = x + (w - 0.2) / 12;
        const color = j % 2 === 0 ? 'canopy' : 'curb';
        b.quad(color, [x, 3.45, 0.25], [u, 3.45, 0.25], [u, 2.96, 1.76], [x, 2.96, 1.76]);
        b.wall(color, [x, 1.76], [u, 1.76], 2.74, 0.22);
      }
      for (const s of [-1, 1]) b.box('metal', s * (half - 0.14), 0.12, 1.63, 0.054, 2.85, 0.054);
    }
  }
  if (!levels) return;
  const type = ['balcony', 'office', 'office', 'tileglass'][seed % 4];
  const floors = type === 'office' ? 3 : type === 'balcony' ? 2 : 2;
  b.wall(
    type,
    [-half, 0.033],
    [half, 0.033],
    4.7,
    levels * 3.35,
    Math.max(1, Math.round(w / 12)),
    levels / floors,
  );
  for (let i = 1; i <= levels; i++) {
    b.box(stone, 0, 4.69 + i * 3.35, -0.03, w, 0.105, 0.36);
    if ((i + seed) % 3 === 1) {
      const a = half * 0.63;
      b.box('curb', a, 4.89 + (i - 1) * 3.35, 0.34, 0.97, 0.72, 0.44);
      for (let j = 0; j < 7; j++)
        b.box('iron', a, 5 + (i - 1) * 3.35 + j * 0.067, 0.57, 0.72, 0.02, 0.025);
      b.box('metal', a + 0.55, 4.82 + (i - 1) * 3.35, 0.22, 0.036, 1.66, 0.08);
    }
  }
  b.box('cladding', 0, h, -0.25, w + 0.07, 0.42, 0.82);
  b.box('stucco', -w * 0.135, h, -5.7, w * 0.52, 2.42, 3.56);
  b.box('metal', w * 0.22, h, -5, 0.05, 4.6, 0.05);
  b.box('chrome', w * 0.22, h + 4.4, -5, 1.53, 0.036, 0.04);
  b.box('chrome', w * 0.28, h, -3, 1.33, 1.07, 1.38);
}

export function addressSites(stores, roads) {
  const sites = [];
  function row(start, end, z, slope, north, advance, hi) {
    const axis = Math.atan(slope);
    for (let i = 0; i < advance.length; i++) {
      const w = (end - start) / advance.length,
        x = start + (i + 0.5) * w;
      const sign = advance[i];
      const depth = z + (x - start) * slope;
      let id = stores.length + sign;
      if (typeof sign === 'string') {
        id = -1;
        let best = Infinity;
        for (const [j, [px, pz, title]] of stores.entries()) {
          if (title !== sign || sites.some((s) => s.id === j)) continue;
          const d = Math.hypot(x - px, depth - pz);
          if (d < best) {
            best = d;
            id = j;
          }
        }
      }
      if (id < 0) continue;
      sites.push({
        x,
        z: depth,
        w: w + 0.02,
        angle: (north ? Math.PI : 0) - axis,
        id,
        levels: hi ? 1 + ((((i * 3 + Math.floor(x)) % 4) + 4) % 4) : 0,
      });
    }
  }
  row(397, 451, 16.3, -0.022, true, ['بانک سپه', 'بانک پارسیان', 'پیشگامان پرواز', 'بانک ملی'], true);
  row(491, 556, 11.4, -0.024, true, [10, 7, 9, 'ایران فیلم', 2, 1], true);
  row(556, 644, 9.84, -0.015, true, [4, 3, 0, 6, 9, 10, 7], true);
  row(
    662,
    826,
    9.65,
    -0.022,
    true,
    [
      'دفتر اسناد رسمی‌ ۲۰۰۴ تهران',
      'شیرینی دیلمون',
      3,
      5,
      0,
      1,
      'گل فروشی یاس',
      9,
      'چاپ بنرعارف',
      10,
      'بانک شهر',
      4,
      7,
      9,
      3,
    ],
    true,
  );
  row(390, 477, -37, 0.002, false, [6, 2, 3, 0, 1, 7, 'مجموعه تبلیغاتی پارسیان'], true);
  // Keep the passage to the mapped Ostad Moein door (local x=598.7)
  // between the last two shops, without dropping any businesses.
  row(490, 591, -38.5, -0.029, false, [0, 'بیمه ایران', 3, 8, 7, 6, 9, 2, 3, 10], true);
  row(606, 625, -41.86, -0.029, false, [7, 2], true);
  row(
    628,
    710,
    -45.5,
    -0.003,
    false,
    ['بیمه دی شعبه ممتاز غرب تهران', 5, 'بانک تجارت', 'بانک سپه', 9, 6, 2, 7],
    true,
  );
  row(722, 823, -43.1, -0.024, false, [2, 6, 11, 0, 9, 10, 6, 4, 0], true);
  row(-447, -377, -17, -0.03, false, [4, 0, 'بازارچه میدان آزادی', 1, 5, 7, 9, 10], false);
  row(
    311,
    377,
    -72,
    0.4,
    false,
    ['خشکبار آزادی', 6, 'تعمیرگاه مرکزی سایپا و پارس خودرو شماره ۳'],
    false,
  );
  // Give isolated mapped businesses their own street-facing frontage.
  for (const [id, [px, pz]] of stores.entries()) {
    if (sites.some((s) => s.id === id) || sites.some((s) => Math.hypot(s.x - px, s.z - pz) < 9))
      continue;
    let best = 60,
      site;
    for (const [path, width, , kind] of roads) {
      if (kind === 'busway') continue;
      for (let j = 1; j < path.length; j++) {
        const [x, z] = path[j - 1],
          dx = path[j][0] - x,
          dz = path[j][1] - z;
        const t = Math.min(1, Math.max(0, ((px - x) * dx + (pz - z) * dz) / (dx * dx + dz * dz || 1)));
        const a = x + t * dx,
          b = z + t * dz,
          d = Math.hypot(px - a, pz - b);
        if (d > best || d < 1) continue;
        const k = (width / 2 + 3.45) / d;
        site = {
          x: a + (px - a) * k,
          z: b + (pz - b) * k,
          angle: Math.atan2(a - px, b - pz),
          id,
          w: 7.85,
          levels: 0,
        };
        best = d;
      }
    }
    sites.push(site || { x: px, z: pz, angle: 0, id, w: 8, levels: 1 });
  }
  return sites;
}

function transit(b) {
  // Line 4 station: separate sign fascia and entrance, with a projecting
  // yellow box sign and the characteristic split grey stone surround.
  const x = -472,
    z = -16;
  b.box('granite', x, 0.09, z - 4, 12, 5, 7);
  b.box('iron', x, 0.1, z - 0.55, 8.2, 3.36, 0.41);
  b.wall('metroHall', [x - 4, z - 0.28], [x + 4, z - 0.28], 0.16, 3.37);
  for (let i = 0; i < 5; i++) b.box('metal', x + (i - 2) * 1.5, 0.12, z - 0.05, 0.068, 3.45, 0.09);
  b.box('cladding', x, 0.12, z - 2.8, 11, 4.5, 4.7);
  b.wall('metro', [x - 5, z + 0.18], [x + 5, z + 0.18], 3.7, 1.95);
  b.box('cladding', x, 3.5, z - 0.53, 10, 0.22, 1.61);
  for (const s of [-1, 1]) b.box('granite', x + s * 4.5, 0.1, z - 0.08, 0.73, 3.51, 0.84);
  b.box('metal', x + 6.6, 0.1, z + 1, 0.14, 4.6, 0.14);
  b.box('iron', x + 6.6, 4.45, z + 1, 1.33, 1.29, 1.21);
  b.wall('metroLogo', [x + 5.96, z + 1.62], [x + 7.24, z + 1.62], 4.47, 1.23);
  // Passenger shelters and sheltered taxi ranks.
  for (const [a, d, n] of [
    [-156, -272, 5],
    [39, -276.7, 5],
    [-422, -167, 4],
    [-178, -318, 5],
    [510, -10, 3],
  ]) {
    for (let i = 0; i < n; i++) {
      const u = a + i * 5.25;
      b.box('metal', u, 0.06, d, 0.113, 3.53, 0.113);
      b.box('metal', u + 5.14, 0.06, d, 0.113, 3.53, 0.113);
      b.box('chrome', u + 2.6, 3.48, d, 5.25, 0.126, 3.44);
      b.box('rail', u + 2.6, 3.49, d + 1.68, 5.25, 0.39, 0.11);
      b.box('iron', u + 2.6, 0.55, d, 4.2, 0.12, 0.58);
      b.box('metal', u + 2.6, 2.994, d, 5.201, 0.097, 0.083);
      b.box('chrome', u + 2.6, 3.349, d + 0.51, 2.45, 0.096, 0.27);
      b.box('light', u + 2.6, 3.312, d + 0.51, 2.29, 0.047, 0.197);
      b.box('rail', u + 2.6, 0.788, d - 0.271, 4.2, 0.346, 0.081);
      if (i % 2 === 1) {
        b.wall('reflect', [u + 0.086, d - 0.42], [u + 5.063, d - 0.42], 0.24, 2.78);
        for (const y of [1.32, 1.42]) b.box('rail', u + 2.6, y, d - 0.413, 5, 0.063, 0.071);
      }
      for (const side of [-1, 1]) b.box('chrome', u + 2.6 + side * 1.63, 0, d, 0.12, 0.55, 0.49);
    }
  }
}

export function storefronts(parent, { stores, roads }, maps) {
  interiorMaterials(maps);
  for (const [key, map] of Object.entries({
    balcony: maps.balcony,
    office: maps.office,
    tileglass: maps.tileglass,
    metro: maps.metro,
    metroLogo: maps['metro-logo'],
    metroHall: maps.hall,
  }))
    mats[key] = lambert(0xffffff, map);
  mats.displays = new T.MeshBasicMaterial({ map: maps.displays, side: T.DoubleSide, color: 0xbbbdc5 });
  mats.reflect = new T.MeshStandardMaterial({
    color: 0x445462,
    metalness: 0.78,
    roughness: 0.18,
    transparent: true,
    opacity: 0.32,
    side: T.DoubleSide,
    depthWrite: false,
  });
  const names = [
    ...stores.map((p) => [p[2], p[3]]),
    ...shops,
    ['خیابان آزادی', 'metro'],
    ['میدان آزادی', 'metro'],
    ['پایانه تاکسی شهید نظری', 'metro'],
    ['پایانه آزادی', 'metro'],
  ];
  const rows = atlas(names);
  const sites = addressSites(stores, roads),
    cells = new Map();
  for (const [i, s] of sites.entries()) {
    const { x, z, angle, id, w, levels } = s;
    const key = Math.floor(x / 105) + ':' + Math.floor(z / 105);
    if (!cells.has(key)) cells.set(key, { b: new Batch(), group: new T.Group(), x, z });
    const b = cells.get(key).b;
    const part = new Batch();
    building(part, w, names[id][1], id, rows, i + 1, levels);
    s.name = names[id][0];
    s.base = glassKind(names[id][1], i + 1);
    s.door = (w - 0.64) / (2 * panesFor(w));
    plan(s);
    s.c = Math.cos(angle);
    s.sn = Math.sin(angle);
    for (const [k, { pos, uv, idx }] of Object.entries(part.parts)) {
      const buf = (b.parts[k] ??= { pos: [], uv: [], idx: [] });
      const start = buf.pos.length / 3;
      for (let j = 0; j < pos.length; j += 3) {
        buf.pos.push(
          x + s.c * pos[j] + s.sn * pos[j + 2],
          pos[j + 1],
          z - s.sn * pos[j] + s.c * pos[j + 2],
        );
      }
      buf.uv.push(...uv);
      buf.idx.push(...idx.map((v) => v + start));
    }
  }
  for (const c of cells.values()) {
    c.b.finish(c.group);
    delete c.b;
    parent.add(c.group);
  }
  const b = new Batch();
  transit(b);
  for (const [x, z, i] of [
    [423, 8, 0],
    [646, 6, 0],
    [317, -34, 1],
    [-407, -8, 1],
  ]) {
    b.box('metal', x, 0.12, z, 0.094, 3.92, 0.094);
    const w = i < 2 ? 2.45 : 4.15;
    b.box('iron', x, 3.25, z, w, 0.73, 0.11);
    windowPanel(b, 'signs', x - w / 2, x + w / 2, 3.26, 3.97, z + 0.064, names.length - 4 + i, rows);
    windowPanel(b, 'signs', x + w / 2, x - w / 2, 3.26, 3.97, z - 0.064, names.length - 4 + i, rows);
  }
  b.finish(parent);
  const locate = (x, z, margin = 0) =>
    sites.find((s) => {
      const dx = x - s.x,
        dz = z - s.z;
      if (Math.abs(dx) > 25 || Math.abs(dz) > 25) return false;
      const depth = dx * s.sn + dz * s.c;
      return (
        depth < margin &&
        depth > -11 - margin &&
        Math.abs(dx * s.c - dz * s.sn) < s.w * 0.5 - 0.2 + margin
      );
    });
  return {
    sites,
    locate,
    blocked(x, z, drive = false) {
      if (Math.abs(x + 472) < 5 && Math.abs(z + 20) < 4) return true;
      return sites.some((s) => {
        const dx = x - s.x,
          dz = z - s.z;
        if (Math.abs(dx) > 25 || Math.abs(dz) > 25) return false;
        const d = dx * s.sn + dz * s.c,
          u = dx * s.c - dz * s.sn;
        if (d > 0.34 || d < -12.48 || Math.abs(u) > s.w * 0.5 + 0.046) return false;
        if (drive || d < -10.71 || Math.abs(u) > s.w * 0.5 - 0.51) return true;
        if (d > -1.35 && Math.abs(u) > s.door - 0.241) return true;
        if (d > -1.81 && u > s.door - 0.345 && u < s.door + 0.16) return true;
        return s.fixtures.some(
          ([, a, b, w, h]) => Math.abs(u - a) < w * 0.5 + 0.25 && Math.abs(d - b) < h * 0.5 + 0.24,
        );
      });
    },
    update(x, z) {
      for (const c of cells.values()) c.group.visible = Math.hypot(x - c.x, z - c.z) < 475;
      for (const s of sites) {
        const distance = Math.hypot(x - s.x, z - s.z);
        if (distance < 24 && !s.room) s.room = furnish(s, parent);
        if (s.room) {
          s.room.visible = distance < 27;
          if (distance > 75) {
            parent.remove(s.room);
            s.room.children.forEach((m) => {
              m.geometry.dispose();
              if (m.isInstancedMesh) m.dispose();
            });
            s.room = null;
          }
        }
      }
    },
  };
}
