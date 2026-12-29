import * as T from './vendor/three.module.min.js';
import { Batch, mats, graphic, lambert, inside } from './scenery.js';
import { beam, display } from './architecture.js';
import { height } from './terrain.js';
import { dome } from './sights.js';
import { saadatBlock } from './saadat-fronts.js';
import { faculty } from './beheshti.js';
import { onCampus } from './velenjak-plan.js';
import { roof } from './cells/street-houses.js';
import { roofTone } from './roof-tones.js';

const tenants = [
  'نانوایی سنگکی',
  'دیزی سرای طرشت',
  'لوازم التحریر',
  'سوپرمارکت طرشت',
  'کافه دانشجو',
  'میوه و تره‌بار',
  'لبنیات سنتی',
  'کتاب و فتوکپی',
];
function finishes() {
  mats.tarashtSigns = lambert(
    0xffffff,
    graphic(1024, 1024, (ctx, w, h) => {
      ctx.direction = 'rtl';
      ctx.font = 'bold 94px Vazir';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < tenants.length; i++) {
        const y = (i * h) / 8;
        ctx.fillStyle = ['#842d1d', '#204c4b', '#304977', '#e5cc94'][i % 4];
        ctx.fillRect(0, y, w, h / 8);
        ctx.fillStyle = i % 4 === 3 ? '#3e2e24' : '#fff4d8';
        ctx.fillRect(13, y + 8, w - 26, 3);
        ctx.fillRect(13, y + 117, w - 26, 3);
        ctx.fillText(tenants[i], w / 2, y + 59, 918);
      }
    }),
    { emissive: 0x151210 },
  );
  mats.faculty = lambert(0xb1674f, mats.stucco.map);
  mats.sandBrick = lambert(0xdfbc8f, mats.bond.map);
  mats.tarashtOchre = lambert(0xe4b350, mats.stucco.map);
  mats.tarashtBlind = lambert(0x536069, mats.shutter.map);
  for (const [name, columns, rows] of [
    ['office', 4, 3],
    ['balcony', 2, 2],
  ]) {
    const glow = graphic(512, 512, (c) => {
      c.fillStyle = '#000';
      c.fillRect(0, 0, 512, 512);
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < columns; i++) {
          if ((j * 5 + i * 3) % 7 > 2) continue;
          const w = 512 / columns,
            h = 512 / rows,
            x = i * w,
            y = j * h;
          for (const a of [0.18, 0.51]) {
            c.fillStyle = (j + i) % 2 ? '#ac8661' : '#c6af8b';
            c.fillRect(x + a * w, y + 0.28 * h, 0.29 * w, 0.37 * h);
          }
        }
    });
    mats['tar' + name] = lambert(0xf9f2e7, mats[name].map, { emissiveMap: glow, emissive: 0xffffff });
  }
  mats.tarashtAC = lambert(
    0xffffff,
    graphic(192, 144, (c, w, h) => {
      c.fillStyle = '#dedbd4';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#494b4e';
      c.beginPath();
      c.arc(70, 72, 61, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#c6c4bd';
      c.lineWidth = 2;
      for (let r = 9; r < 62; r += 5) {
        c.beginPath();
        c.arc(70, 72, r, 0, Math.PI * 2);
        c.stroke();
      }
      c.fillStyle = '#881f19';
      c.fillRect(145, 16, 30, 9);
      for (let i = 0; i < 9; i++) {
        c.fillStyle = '#696968';
        c.fillRect(142, 62 + i * 7, 38, 2);
      }
    }),
  );
}

function retail(b, p, l, k) {
  const u = l / 2,
    w = Math.min(l - 0.48, 8.35),
    a = u - w / 2,
    t = u + w / 2;
  for (let i = 0; i < 3; i++) {
    const left = a + (i * w) / 3,
      right = left + w / 3;
    const end = (d) => {
      const [x, , z] = p(d, 0.11, 0);
      return [x, z];
    };
    display(b, end(left), end(right), 0.06 + p(0, 0, 0)[1], 2.65, [3, 6, 9, 13, 5, 0, 7, 10][k]);
    const [x, y, z] = p(left, 0.19, -0.4);
    b.box('iron', x, y, z, 0.097, 3.55, 0.097);
  }
  b.quad('reflect', p(a, 0.15, 0), p(t, 0.15, 0), p(t, 0.15, 2.77), p(a, 0.15, 2.77));
  b.quad('tarashtSigns', p(a, 0.26, 2.63), p(t, 0.26, 2.63), p(t, 0.26, 3.54), p(a, 0.26, 3.54));
  const v = (7 - k) / 8;
  b.parts.tarashtSigns.uv.splice(-8, 8, 0, v, 1, v, 1, v + 0.125, 0, v + 0.125);
  const cloth = k % 2 ? 'canopy' : 'rail';
  b.quad(cloth, p(a, 1.44, 2.48), p(t, 1.44, 2.48), p(t, 0.26, 2.73), p(a, 0.26, 2.73));
  beam(b, cloth, p(a, 1.44, 2.41), p(t, 1.44, 2.41), 0.042, 0.16);
  for (const d of [a, t]) beam(b, 'metal', p(d, 0.17, 2.04), p(d, 1.43, 2.46), 0.045);
}

function frontage(b, p, l, h, levels, seed, campus, dorm, front) {
  const band = (key, u, v, y, depth, tall, offset = 0) =>
    beam(b, key, p(u, offset, y), p(v, offset, y), depth, tall);
  const panel = (key, u, v, y, top, d) =>
    b.quad(key, p(u, d, y), p(v, d, y), p(v, d, top), p(u, d, top));
  const base = 3.63;
  const dy = (h - base) / (levels - 1);
  const trim = campus ? 'faculty' : seed % 2 ? 'cladding' : 'stucco';
  if (campus || dorm) {
    const count = Math.ceil(l / 5.4);
    for (let i = 0; i < count; i++) {
      const u = (i * l) / count + 0.28,
        v = ((i + 1) * l) / count - 0.18;
      const [x, y, z] = p(u, 0, -1);
      b.box(trim, x, y, z, 0.62, h + 1.26, 0.66);
      for (let j = 0; j < levels; j++) {
        const low = j ? base + (j - 1) * dy : 0,
          top = low + (j ? dy : base) - 0.47;
        panel('glass', u + 0.18, v, low + 0.9, top, 0.09);
        for (let n = 1; n < 4; n++) {
          const [a, t, c] = p(u + ((v - u) * n) / 4, 0.14, low + 0.87);
          b.box('iron', a, t, c, 0.066, top - low - 0.84, 0.067);
        }
        band(trim, u, v, top, 0.62, 0.18, 0.13);
      }
    }
  } else if (front) {
    const m = l * 0.54;
    for (let j = 0; j < levels - 1; j++) {
      const y = base + j * dy;
      band(trim, 0.02, l - 0.02, y, 0.24, 0.14);
      if (seed % 3 === 0 || (j % 2 === 0 && levels >= 10)) {
        const left = m - 1.72,
          right = m + 1.72;
        band('curb', left, right, y + 0.035, 1.01, 0.185, 0.42);
        for (const z of [0.3, 1.06]) band('iron', left, right, y + z, 0.059, 0.059, 0.9);
        for (let i = 0; i <= 11; i++) {
          const [x, t, z] = p(left + (i * (right - left)) / 11, 0.9, y + 0.107);
          b.box('iron', x, t, z, 0.032, 0.95, 0.032);
        }
        if ((seed + j) % 3 === 1) {
          band('brick', left + 0.36, left + 1.48, y + 0.32, 0.284, 0.32, 0.68);
          band('leaf', left + 0.32, left + 1.57, y + 0.58, 0.42, 0.26, 0.68);
        }
      }
      if ((seed + j) % 4 === 0) {
        band('steel', 0.48, 1.46, y + 0.58, 0.57, 0.72, 0.24);
        panel('tarashtAC', 0.48, 1.46, y + 0.22, y + 0.94, 0.54);
        beam(b, 'iron', p(0.49, 0.29, y + 0.15), p(0.49, 0.06, y - 0.08), 0.035);
      }
    }
  }
  if (!front) return;
  if (!campus && !dorm && seed % 3 === 1) retail(b, p, l, seed % 8);
  else {
    const key = campus ? 'glass' : 'tarashtBlind';
    panel(key, 0.36, 4.22, -0.72, 2.76, 0.062);
    for (const d of [0.31, 4.28, 5.86]) {
      const [x, y, z] = p(d, 0.112, -0.72);
      b.box(trim, x, y, z, 0.17, 3.68, 0.22);
    }
    panel('iron', 4.38, 5.81, -0.63, 2.76, 0.087);
    panel('glass', 4.49, 5.69, 0.48, 2.51, 0.115);
    band(trim, 0.26, 5.95, 2.86, 0.97, 0.22, 0.33);
    band('light', 4.72, 5.53, 2.726, 0.19, 0.04, 0.57);
  }
}

function block(solid, detail, { points: p, h, seed, mapped }) {
  const tone = roofTone(...p[0]);
  const n = p.length;
  let x = 0,
    z = 0,
    area = 0;
  for (let i = 0; i < n; i++) {
    x += p[i][0] / n;
    z += p[i][1] / n;
    const t = p[(i + 1) % n];
    area += p[i][0] * t[1] - p[i][1] * t[0];
  }
  if (area > 0) p = p.slice().reverse();
  const campus = mapped && x > -4585 && x < -4170 && z < -45 && z > -563;
  const dorm = mapped && x > -5240 && x < -5100 && z < -1090 && z > -1215;
  const mosque = campus && Math.abs(x + 4380) < 34 && z > -110;
  if (dorm) h = 15;
  if (campus) h = mosque ? 9 : Math.min(24, Math.max(h, 12));
  const y = height(x, z),
    top = y + h;
  const levels = Math.max(2, Math.round(h / 3.2));
  const finish = campus
    ? 'faculty'
    : dorm
      ? 'sandBrick'
      : ['stucco', 'porcelain', 'sandBrick', 'cladding', 'stucco', 'tarashtOchre'][seed % 6];
  for (let i = 0; i < n; i++) {
    const a = p[i],
      t = p[(i + 1) % n],
      dx = t[0] - a[0],
      dz = t[1] - a[1],
      l = Math.hypot(dx, dz);
    if (l < 0.05) continue;
    const pos = (u, d, h) => [a[0] + (dx * u - dz * d) / l, y + h, a[1] + (dz * u + dx * d) / l];
    const bottom = Math.min(height(...a), height(...t), y) - 0.65;
    const photo =
      !(campus || dorm) && l > 5 && h > 5 && (n === 4 ? i % 2 === 0 || seed % 5 === 0 : true);
    const start = photo ? y + 3.59 : top;
    solid.wall(finish, a, t, bottom, start - bottom, l / 3.65, (start - bottom) / 3.62);
    if (photo) {
      const offices = seed % 4 === 0;
      solid.wall(
        offices ? 'taroffice' : 'tarbalcony',
        a,
        t,
        start,
        top - start,
        Math.max(1, Math.round(l / (offices ? 14 : 7.3))),
        (levels - 1) / (offices ? 3 : 2),
      );
    }
    solid.wall(finish, a, t, top, 0.41, l / 3.65, 0.13);
    beam(solid, 'curb', pos(0, 0, h + 0.41), pos(l, 0, h + 0.41), 0.26, 0.082);
    if (l > 6.2 && h > 5 && (photo || campus || dorm))
      frontage(detail, pos, l, h, levels, seed, campus, dorm, i % 2 === 0 || l > 16);
    else if (l > 6.2 && h > 8) {
      // Narrow frosted stair lights on otherwise blank party-wall ends.
      const m = l * 0.63;
      for (let j = 1; j < levels; j++) {
        const base = (j * h) / levels;
        detail.quad(
          'glass',
          pos(m, 0.08, base),
          pos(m + 1.24, 0.08, base),
          pos(m + 1.24, 0.08, base + 1.85),
          pos(m, 0.08, base + 1.85),
        );
        beam(detail, 'curb', pos(m - 0.08, 0.13, base), pos(m + 1.32, 0.13, base), 0.28, 0.116);
      }
      const [u, , v] = pos(0.31, 0.18, 0);
      detail.box('chrome', u, bottom, v, 0.117, top - bottom, 0.121);
    }
  }
  roof(solid, p, top, tone);
  if (inside(x, z, p)) {
    solid.box(finish, x, top, z, 3.21, 2.15, 3.82);
    solid.box('curb', x, top + 2.15, z, 3.44, 0.15, 4.05);
    for (let i = 0; i < 2 + (seed % 3); i++) {
      const u = x + (i % 2 ? 2.54 : -2.54),
        v = z - 1.6 + Math.floor(i / 2) * 2.46;
      if (!inside(u, v, p)) continue;
      solid.box('steel', u, top, v, 1.09, 1.33, 1.25);
      solid.box('tarashtBlind', u, top + 0.19, v + 0.644, 0.89, 0.98, 0.061);
      solid.box('chrome', u, top + 0.19, v + 0.59, 1.09, 0.1, 0.23);
      solid.box('metal', u, top + 1.31, v, 1.18, 0.09, 1.36);
    }
    if (seed % 3 === 0) {
      solid.box('metal', x + 1, top + 2, z, 0.06, 3.12, 0.06);
      for (let i = 0; i < 5; i++)
        solid.box('metal', x + 1, top + 4.4 + i * 0.151, z, 1.6 - i * 0.2, 0.04, 0.04);
    }
    if (mosque) dome(solid, x, z, top - 5, 10, 'teal');
  }
}

// Keep the original lot polygons for collision and address lookup. Only
// façades and roof details are replaced. Fine features follow tile lifetime.
export function updateBlocks(tile, x, z, sky) {
  if (!tile.blocks?.length) return;
  if (!tile.fronts) {
    if (!mats.tarashtSigns) finishes();
    const solid = new Batch(),
      cells = new Map();
    for (const lot of tile.blocks) {
      const [a, b] = lot.points[0],
        u = Math.floor(a / 128),
        v = Math.floor(b / 128),
        key = u + ':' + v;
      if (!cells.has(key)) cells.set(key, { x: u * 128 + 64, z: v * 128 + 64, lots: [] });
      cells.get(key).lots.push(lot);
    }
    tile.fronts = [...cells.values()];
    for (const cell of tile.fronts) {
      const detail = new Batch();
      for (const lot of cell.lots) {
        const campus = lot.velenjak && lot.mapped && onCampus(...lot.points[0]);
        const build = campus ? faculty : lot.saadat || lot.velenjak ? saadatBlock : block;
        build(solid, detail, lot);
      }
      cell.group = new T.Group();
      detail.finish(cell.group);
      tile.group.add(cell.group);
    }
    solid.finish(tile.group);
    for (const m of tile.group.children)
      if (
        m.isMesh &&
        [
          mats.tarbalcony,
          mats.taroffice,
          mats.faculty,
          mats.sandBrick,
          mats.sarvWindows,
          mats.sarvOffice,
          mats.sbuWall,
          mats.sbuBrick,
        ].includes(m.material)
      )
        m.castShadow = true;
  }
  mats.taroffice.emissiveIntensity = mats.tarbalcony.emissiveIntensity =
    sky === 'night' ? 0.87 : sky === 'sunset' ? 0.24 : 0;
  if (mats.sarvWindows)
    mats.sarvWindows.emissiveIntensity = mats.sarvOffice.emissiveIntensity =
      mats.taroffice.emissiveIntensity;
  if (mats.sbuWindows) mats.sbuWindows.emissiveIntensity = mats.taroffice.emissiveIntensity;
  for (const c of tile.fronts) c.group.visible = Math.hypot(x - c.x, z - c.z) < 215;
}
