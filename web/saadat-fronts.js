import * as T from './vendor/three.module.min.js';
import { Batch, mats, graphic, lambert, polygon, inside } from './scenery.js';
import { height } from './terrain.js';
import { beam, display, plaque } from './architecture.js';
import { dome } from './sights.js';
import { ardebiliFront } from './velenjak-plan.js';
import { roof } from './cells/street-houses.js';
import { roofTone } from './roof-tones.js';

// Keep the lot polygons used for motion. Identify the distinctive corner
// buildings by the first vertex in the metre-quantized street pack.
const corners = {
  '-2348,-9130': 'mosque',
  '-2207,-9087': 'sarvestan',
  '-2242,-9138': 'abrisham',
  '-2321,-9013': 'bank',
  '-2416,-9496': 'kajTower',
};
const labels = [
  'شیرینی گلبن',
  'رستوران نایب',
  'کتابسرای کلک',
  'قهوه لمیز',
  'مارکیز سنتر',
  'رستوران سیلو',
  'بانک تجارت',
  'گل لاکچری',
  'دهکده پروتئین',
  'بانک پاسارگاد',
  'کافه بیسترو',
  'شیرینی علامه',
  'مجتمع خرید سروستان',
  'مجتمع تجاری ابریشم',
  'برج کاج',
  'مسجد الرسول',
  'پارکینگ طبقاتی کاج',
  'بانک ملت',
  'داروخانه',
  'کافه سرو',
  'نانوایی سنگک',
  'رستوران تبریز',
  'عینک ارشیا',
  'املاک سعادت آباد',
];
const pins = [
  [-2297, -9127],
  [-2205, -9128],
  [-2246, -9147],
  [-2067, -9100],
  [-2090, -9122],
  [-2071, -9108],
  [-2253, -9141],
  [-1962, -9185],
  [-2004, -9148],
  [-2337, -9263],
  [-2073, -9114],
  [-1816, -9001],
];
// Local OSM shop / amenity pins along the avenue, with photographic stock
// atlas IDs. Unidentified frontages use generic signs rather than Kaj names.
const tenants = [
  ['سالن زیبایی آرزو', 9, 630, -10744],
  ['داروخانه رویال', 6, 646, -10763],
  ['خانه چوب و هنر', 8, 667, -10757],
  ['بانک سامان', 6, 730, -10795],
  ['بانک شهر', 6, 743, -10796],
  ['بانک رفاه', 6, 865, -10783],
  ['بانک اقتصاد نوین', 6, 880, -10785],
  ['املاک پیراسته', 8, 890, -10788],
  ['داروخانه پسیان', 6, 915, -10795],
  ['رستوران کارابو', 5, 939, -10827],
  ['مرکز خرید پیرامید', 9, 949, -10795],
  ['بارولا', 5, 973, -10799],
  ['رستوران بناب ولنجک', 5, 988, -10822],
  ['شیرینی الف', 3, 1059, -10814],
  ['جواهرات مفاخریان', 9, 1177, -10857],
  ['شیرینی دانمارکی زعفرانیه', 3, 1392, -11101],
  ['بانک ملی', 6, 1415, -11125],
  ['داروخانه پاک اریان', 6, 1442, -11156],
  ['بانک پارسیان', 6, 1521, -11244],
  ['شیرینی لوندر', 3, 1598, -11331],
  ['قهوه و شکلات', 5],
  ['کتاب و لوازم تحریر', 8],
  ['گالری طلا', 9],
  ['نان و شیرینی', 3],
  ['میوه و تره‌بار', 1],
  ['پوشاک', 9],
  ['گل‌فروشی', 0],
  ['کافه', 5],
];
const regionalStart = labels.length;
const genericStart = tenants.findIndex((t) => t.length === 2);
const names = labels.concat(tenants.map((t) => t[0]));
const rows = Math.ceil(names.length / 4);
function finishes() {
  const atlas = graphic(3072, rows * 160, (c) => {
    for (const [i, name] of names.entries()) {
      c.save();
      c.translate((i % 4) * 768, Math.floor(i / 4) * 160);
      c.fillStyle = ['#7b2221', '#303643', '#d7bb8d', '#13291e', '#1c4866', '#302628', '#174668'][i % 7];
      c.fillRect(0, 0, 768, 160);
      c.strokeStyle = '#e2cd9e';
      c.lineWidth = 2;
      c.strokeRect(9, 8, 750, 144);
      c.direction = 'rtl';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.shadowColor = '#080c11';
      c.shadowBlur = 6;
      c.font = 'bold 92px Vazir';
      c.fillStyle = i % 7 === 2 ? '#312415' : '#fff4d4';
      c.fillText(name, 384, 71, 682);
      c.restore();
    }
  });
  mats.sarvNames = lambert(0xffffff, atlas, { emissiveMap: atlas, emissive: 0xae9e87 });
  mats.sarvStone = lambert(0xe3ceaf, mats.cladding.map);
  mats.sarvDark = lambert(0x675044, mats.stucco.map);
  mats.sarvOffice = new T.MeshStandardMaterial({
    color: 0x62747d,
    roughness: 0.31,
    metalness: 0.37,
    side: T.DoubleSide,
  });
  // Four bays with individual blinds and dark horizontal stone courses.
  const windows = (light) =>
    graphic(1024, 768, (c, w, h) => {
      c.fillStyle = light ? 'black' : '#c6b7a3';
      c.fillRect(0, 0, w, h);
      if (!light) {
        c.globalAlpha = 0.31;
        c.drawImage(mats.stucco.map.image, 0, 0, w, h);
        c.globalAlpha = 1;
      }
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) {
          const x = i * 256,
            y = j * 256;
          if (light && (i * 7 + j * 3) % 11 > 4) continue;
          if (!light) {
            c.fillStyle = '#827870';
            c.fillRect(x, y, 256, 2);
            c.fillRect(x, y, 2, 256);
            for (let l = 1; l < 4; l++) c.fillRect(x, y + l * 64, 256, 1);
            c.fillStyle = '#363332';
            c.fillRect(x + 26, y + 43, 204, 154);
            c.fillStyle = '#e7d9c0';
            c.fillRect(x + 18, y + 197, 220, 9);
            c.fillStyle = '#59483a6a';
            c.fillRect(x + 22, y + 206, 217, 9);
          }
          for (let f = 0; f < 3; f++) {
            const a = x + 31 + f * 66;
            const g = c.createLinearGradient(a, y + 51, a, y + 191);
            g.addColorStop(0, light ? '#ebd9a3' : '#344454');
            g.addColorStop(1, light ? '#7b4931' : '#18232b');
            c.fillStyle = g;
            c.fillRect(a, y + 49, 62, 142);
            if ((i + j + f) % 3 !== 0) {
              const d = 42 + ((i * 3 + j + f) % 4) * 24;
              c.fillStyle = light ? '#cd9866' : '#8c8981';
              c.fillRect(a, y + 51, 62, d);
              c.fillStyle = '#1d172635';
              for (let k = 2; k < d; k += 5) c.fillRect(a, y + 50 + k, 62, 2);
            }
            c.fillStyle = '#312e2b';
            c.fillRect(a, y + 89, 62, 4);
          }
        }
    });
  mats.sarvWindows = lambert(0xffffff, windows(false), {
    emissive: 0xffffff,
    emissiveMap: windows(true),
  });
  mats.sarvOffice.map = mats.sarvWindows.map;
  mats.sarvOffice.emissiveMap = mats.sarvWindows.emissiveMap;
  mats.sarvOffice.emissive.set(0xffdfb5);
}

function label(b, p, id, m, y, w, r) {
  const a = m - w / 2,
    t = m + w / 2,
    h = Math.min(1.11, w / 4.83);
  beam(b, 'iron', p(a - 0.06, r - 0.09, y), p(t + 0.06, r - 0.09, y), 0.156, h + 0.1);
  b.quad('sarvNames', p(a, r, y - h / 2), p(t, r, y - h / 2), p(t, r, y + h / 2), p(a, r, y + h / 2));
  const u = (id % 4) / 4,
    v = (rows - 1 - Math.floor(id / 4)) / rows;
  b.parts.sarvNames.uv.splice(-8, 8, u, v, u + 0.25, v, u + 0.25, v + 1 / rows, u, v + 1 / rows);
}
// Raised terraces beside the shop glazing. On the slope each address
// has a separate platform and a short run of steps where it meets grade.
function terrace(b, p, a, t, y, k) {
  const rail = (u, v, d, h, key, depth, tall) =>
    beam(b, key, p(u, d, y + h), p(v, d, y + h), depth, tall);
  const rod = (u, d, h, w, tall, key) => {
    const [x, z, r] = p(u, d, y + h);
    b.box(key, x, z, r, w, tall, w);
  };
  rail(a, t, 1.1, -0.17, 'curb', 1.91, 0.89);
  rail(a, t, 1.1, 0.307, 'porcelain', 1.93, 0.079);
  for (let i = 0; i < 3; i++)
    rail(a + 0.13, a + 1.62, 2.18 + 0.26 * i, 0.246 - 0.146 * i, 'cladding', 0.33, 0.174);
  for (const u of [a + 1.76, t - 0.07]) rod(u, 2.04, 0.34, 0.061, 0.89, 'iron');
  for (const h of [0.59, 1.17]) rail(a + 1.76, t - 0.07, 2.04, h, 'iron', 0.051, 0.051);
  const x = (a + 1.76 + t) / 2;
  rod(x, 1.21, 0.34, 0.086, 0.74, 'metal');
  rail(x - 0.44, x + 0.44, 1.21, 1.08, 'umber', 0.78, 0.057);
  for (const s of [-1, 1]) {
    const u = x + s * 0.71;
    rail(u - 0.23, u + 0.23, 1.27, 0.79, 'canopy', 0.47, 0.085);
    for (const d of [1.08, 1.46]) {
      for (const z of [-1, 1]) rod(u + 0.178 * z, d, 0.346, 0.031, 0.43, 'iron');
      rod(u + 0.2 * s, d, 0.793, 0.037, 0.433, 'iron');
    }
    beam(b, 'iron', p(u + 0.2 * s, 1.08, y + 1.23), p(u + 0.2 * s, 1.46, y + 1.23), 0.046);
    rod(x + 0.21 * s, 1.18, 1.12, 0.071, 0.137, 'ivory');
  }
  if (k % 2) {
    rod(t - 0.52, 2.39, -0.06, 0.49, 0.93, 'enamelBlue');
    rod(t - 0.52, 2.39, 0.87, 0.55, 0.084, 'cobalt');
    rod(t - 0.52, 2.39, 0.96, 0.29, 0.04, 'iron');
  }
}
function row(b, p, l, seed, id, kind) {
  const n = Math.max(1, Math.floor(l / 5.74));
  for (let i = 0; i < n; i++) {
    const w = l / n,
      a = i * w + 0.11,
      t = a + w - 0.22,
      m = (a + t) / 2;
    const k = seed + 3 * i;
    const [, base] = p(m, 0, 0),
      point = (d, r) => {
        const [x, , z] = p(d, r, 0);
        return [x, z];
      };
    const level = height(...point(m, 0)) + 0.17 - base;
    const tenant =
      kind === 'ardebili'
        ? regionalStart +
          (id != null && i === 0 ? id : genericStart + (k % (tenants.length - genericStart)))
        : kind === 'sarvestan'
          ? [1, 10, 3, 5, 21, 2, 7, 11, 4][i % 9]
          : kind === 'abrisham'
            ? [2, 1, 7, 10][i % 4]
            : i === 0 && id != null
              ? id
              : 18 + (k % 6);
    const stock =
      tenant >= regionalStart
        ? tenants[tenant - regionalStart][1]
        : [5, 5, 8, 5, 9, 5, 6, 0, 1, 6, 5, 5, 9, 9, 8, 8, 7, 6, 6, 5, 3, 5, 9, 8][tenant];
    const cafe =
      ((kind === 'sarvestan' && i % 3 !== 0) || (kind === 'ardebili' && stock === 5)) && w > 5.33;
    for (let j = 0; j < 3; j++) {
      const left = a + ((t - a) * j) / 3,
        right = a + ((t - a) * (j + 1)) / 3;
      if (j === 1) {
        b.quad(
          'glass',
          p(left, 0.109, level),
          p(right, 0.109, level),
          p(right, 0.109, level + 2.7),
          p(left, 0.109, level + 2.7),
        );
        beam(
          b,
          'steel',
          p(left + 0.14, 0.215, level + 0.89),
          p(left + 0.14, 0.215, level + 1.56),
          0.051,
        );
      } else display(b, point(left, 0.111), point(right, 0.111), base + level + 0.1, 2.52, stock);
      const [x, y, z] = p(left, 0.19, level);
      b.box('iron', x, y - 0.5, z, 0.097, 4.05, 0.118);
    }
    b.quad(
      'reflect',
      p(a, 0.16, level),
      p(t, 0.16, level),
      p(t, 0.16, level + 2.7),
      p(a, 0.16, level + 2.7),
    );
    label(b, p, tenant, m, level + 3.16, t - a - 0.1, 0.595);
    const cloth = ['canopy', 'enamelBlue', 'rail', 'umber'][k % 4];
    b.quad(
      cloth,
      p(a, 1.52, level + 2.39),
      p(t, 1.52, level + 2.39),
      p(t, 0.29, level + 2.71),
      p(a, 0.29, level + 2.71),
    );
    beam(b, cloth, p(a, 1.52, level + 2.31), p(t, 1.52, level + 2.31), 0.067, 0.18);
    beam(b, 'light', p(a + 0.2, 0.72, level + 2.49), p(t - 0.2, 0.72, level + 2.49), 0.066);
    for (const d of [a, t]) beam(b, 'metal', p(d, 0.21, level + 2), p(d, 1.52, level + 2.39), 0.035);
    if (cafe) terrace(b, p, a, t, level, k);
    else if (k % 2 === 0) {
      for (let d = 0; d < 3; d++)
        beam(
          b,
          'curb',
          p(a, 0.54 + d * 0.45, level + 0.27 - d * 0.12),
          p(t, 0.54 + d * 0.45, level + 0.27 - d * 0.12),
          0.51,
          0.18,
        );
      for (const d of [a + 0.22, t - 0.22]) {
        const [x, y, z] = p(d, 1.75, level);
        b.box('iron', x, y, z, 0.065, 1.24, 0.065);
        beam(b, 'iron', p(d, 0.38, level + 1.24), p(d, 1.75, level + 1.24), 0.076);
      }
    }
  }
}

function special(b, p, l, h, kind) {
  const band = (k, y, w, d) => beam(b, k, p(0, d, y), p(l, d, y), 0.36, w);
  const id = { sarvestan: 12, abrisham: 13, kajTower: 14, mosque: 15, garage: 16, bank: 17, markiz: 4 }[
    kind
  ];
  const trim = kind === 'mosque' ? 'faience' : kind === 'sarvestan' ? 'sarvDark' : 'cladding';
  const bays = Math.ceil(l / 3.44);
  for (let i = 0; i < bays; i++) {
    const u = (i * l) / bays,
      t = ((i + 1) * l) / bays;
    const [x, y, z] = p(u, 0.31, 0);
    const low = kind === 'mosque' ? height(x, z) - y - 0.51 : 3.71;
    b.box(trim, x, y + low, z, 0.46, h + 0.27 - low, 0.46);
    if (kind === 'mosque') {
      const m = (u + t) / 2;
      for (let j = 0; j < 12; j++) {
        const arc = (k, r) =>
          p(m + r * Math.cos((k * Math.PI) / 12), 0.25, 4.32 + 2.19 * r * Math.sin((k * Math.PI) / 12));
        b.quad('faience', arc(j, 1.11), arc(j + 1, 1.11), arc(j + 1, 1.53), arc(j, 1.53));
      }
      for (const d of [u + 0.28, t - 0.28]) {
        const [a, y, v] = p(d, 0.27, 0);
        b.box('faience', a, y, v, 0.33, 4.38, 0.33);
      }
    }
  }
  for (let y = 4.18; y < h; y += 3.21) {
    band(trim, y, kind === 'garage' ? 1.31 : 0.56, 0.34);
    if (kind === 'garage') band('steel', y + 0.78, 0.073, 0.51);
  }
  band('curb', h + 0.16, 0.32, 0.41);
  if (l > 8) label(b, p, id, l / 2, h - 1.42, Math.min(l * 0.77, 8.6), 0.75);
}

export function saadatBlock(solid, detail, { points: p, h, seed, mapped, velenjak }) {
  const tone = roofTone(...p[0]);
  if (!mats.sarvNames) finishes();
  const n = p.length;
  const x = p.reduce((a, t) => a + t[0] / n, 0),
    z = p.reduce((a, t) => a + t[1] / n, 0);
  let kind = corners[p[0].join(',')];
  if (p[0][0] === -2161 && p[0][1] === -9098) kind = x < -2158 ? 'garage' : 'sarvestan';
  if (inside(-2090, -9122, p)) kind = 'markiz';
  const sarv = Math.abs(z + 9086.9 + (x + 2267) * 0.277) < 39;
  const north = z < -9120 && Math.abs(x + 2267 - (z + 9087) * 0.28) < 39;
  const avenue = velenjak && ardebiliFront(x, z);
  const central = velenjak
    ? avenue?.distance < 26
    : sarv || north || Math.hypot(x + 1401, z + 9292) < 115 || Math.hypot(x + 2267, z + 9087) < 98;
  if (!mapped) h = Math.max(h, central ? 16 + (seed % 5) * 3 : 10 + (seed % 3) * 3);
  if (kind)
    h = { mosque: 11, sarvestan: 17.3, garage: 18.3, bank: 22, kajTower: 34, abrisham: 17, markiz: 24 }[
      kind
    ];
  const base = height(x, z),
    top = base + h;
  const finish = (
    velenjak
      ? ['cladding', 'sarvStone', 'porcelain', 'sarvDark', 'cladding']
      : ['sarvStone', 'porcelain', 'cladding', 'stucco', 'sarvDark']
  )[seed % 5];
  let id = velenjak ? -1 : pins.findIndex(([u, v]) => Math.hypot(u - x, v - z) < 17);
  if (velenjak && central) {
    let best = 12;
    for (let i = 0; i < genericStart; i++) {
      const [, , u, v] = tenants[i],
        d = Math.hypot(x - u, z - v);
      if (d < best) {
        best = d;
        id = i;
      }
    }
  }
  const area = p.reduce((a, [u, v], i) => a + u * p[(i + 1) % n][1] - v * p[(i + 1) % n][0], 0);
  if (area > 0) p = p.slice().reverse();
  for (let i = 0; i < n; i++) {
    const a = p[i],
      t = p[(i + 1) % n],
      dx = t[0] - a[0],
      dz = t[1] - a[1],
      l = Math.hypot(dx, dz);
    if (l < 0.05) continue;
    const at = (d, r, y) => [a[0] + (dx * d - dz * r) / l, base + y, a[1] + (dz * d + dx * r) / l];
    const bottom = Math.min(height(...a), height(...t), base) - 0.83;
    const front =
      velenjak && central
        ? -(dx + dz * avenue.slope) * Math.sign(avenue.offset) > l * 0.66 * Math.hypot(1, avenue.slope)
        : !!kind || n > 4 || i % 2 === 0;
    const full = (front || (velenjak && l > 6.2)) && l > 4 && h > 5;
    solid.wall(finish, a, t, bottom, (full ? base + 3.8 : top) - bottom, l / 4, Math.max(1, h / 8));
    if (full) {
      const mat = kind
        ? kind === 'garage'
          ? 'iron'
          : 'sarvOffice'
        : seed % 4 === 0
          ? 'taroffice'
          : seed % 4 === 1
            ? 'tarbalcony'
            : 'sarvWindows';
      solid.wall(
        mat,
        a,
        t,
        base + 3.8,
        h - 3.8,
        Math.max(1, Math.round(l / (mat === 'tarbalcony' ? 7 : 13))),
        Math.max(1, Math.round((h - 3.8) / 3.2)) / (mat === 'tarbalcony' ? 2 : 3),
      );
    }
    solid.wall(finish, a, t, top, 0.51, l / 4, 0.28);
    if (l < 4.2 || h < 5) continue;
    if (!front && !full && l > 7.5) {
      for (let y = 4; y < h - 1; y += 3.21) {
        const u = l * 0.26;
        detail.quad(
          'glass',
          at(u, 0.085, y),
          at(u + 1.28, 0.085, y),
          at(u + 1.28, 0.085, y + 1.86),
          at(u, 0.085, y + 1.86),
        );
        beam(detail, 'curb', at(u - 0.07, 0.16, y), at(u + 1.36, 0.16, y), 0.25, 0.114);
      }
      const [u, , v] = at(0.28, 0.155, 0);
      detail.box('chrome', u, bottom, v, 0.123, top - bottom, 0.123);
    }
    if (kind) special(solid, at, l, h, kind);
    else if (front) {
      for (let j = 0; j < Math.ceil(l / 6); j++) {
        const [u, y, v] = at(0.16 + j * 6, 0.126, 3.55);
        detail.box(finish, u, y, v, 0.281, h - 3.13, 0.284);
      }
      for (let y = 3.81; y < h; y += 3.31) {
        beam(detail, 'curb', at(0, 0.1, y), at(l, 0.1, y), 0.33, 0.174);
        if (seed % 3 === 0) {
          const m = l * 0.52;
          beam(detail, 'cladding', at(m - 1.65, 0.41, y), at(m + 1.65, 0.41, y), 0.97, 0.231);
          detail.quad(
            'glass',
            at(m - 1.65, 0.88, y),
            at(m + 1.65, 0.88, y),
            at(m + 1.65, 0.88, y + 0.95),
            at(m - 1.65, 0.88, y + 0.95),
          );
          beam(detail, 'steel', at(m - 1.65, 0.9, y + 0.97), at(m + 1.65, 0.9, y + 0.97), 0.06);
        }
      }
    }
    if (front && central && l > 5.33 && kind !== 'mosque' && kind !== 'garage')
      row(detail, at, l, seed + i, id >= 0 ? id : undefined, velenjak ? 'ardebili' : kind);
    else if (front) {
      const key = kind === 'mosque' ? 'umber' : 'tarashtBlind';
      detail.quad(key, at(0.3, 0.15, -1.7), at(4, 0.15, -1.7), at(4, 0.15, 2.82), at(0.3, 0.15, 2.82));
      beam(detail, 'cladding', at(0.14, 0.41, 2.94), at(4.23, 0.41, 2.94), 0.82, 0.15);
      if (l > 6.35) {
        detail.quad(
          'iron',
          at(4.57, 0.14, -1.73),
          at(6.11, 0.14, -1.73),
          at(6.11, 0.14, 2.82),
          at(4.57, 0.14, 2.82),
        );
        detail.quad(
          'glass',
          at(4.73, 0.19, 0.54),
          at(5.96, 0.19, 0.54),
          at(5.96, 0.19, 2.63),
          at(4.73, 0.19, 2.63),
        );
        beam(detail, 'bronze', at(5.78, 0.27, 0.87), at(5.78, 0.27, 1.32), 0.041);
        beam(detail, 'light', at(4.96, 0.24, 2.91), at(5.66, 0.24, 2.91), 0.089);
        for (const x of [0.18, 4.14, 6.25]) {
          const [a, y, v] = at(x, 0.16, -1.35);
          detail.box('cladding', a, y, v, 0.206, 4.51, 0.293);
        }
      }
    }
  }
  roof(solid, p, top, tone);
  if (kind === 'mosque') {
    dome(solid, -2336, -9120, top - 4.9, 8.69, 'faience');
    for (const [u, v] of [
      [-2319, -9131],
      [-2339, -9096],
    ]) {
      solid.box('sandBrick', u, top, v, 1.67, 9.24, 1.67);
      for (const y of [6.8, 8.6]) solid.box('faience', u, top + y, v, 2.51, 0.41, 2.51);
      dome(solid, u, v, top + 8.13, 1.44, 'teal');
    }
  } else if (inside(x, z, p)) {
    solid.box(finish, x, top, z, 3.36, 2.11, 3.63);
    solid.box('curb', x, top + 2.11, z, 3.58, 0.17, 3.81);
    for (const d of [-2.57, 2.57]) {
      detail.box('steel', x + d, top, z, 1.13, 1.17, 1.2);
      detail.box('tarashtBlind', x + d, top + 0.141, z + 0.612, 1, 0.92, 0.032);
    }
    if (seed % 3 === 1) detail.box('iron', x, top + 2.12, z, 0.086, 3.1, 0.086);
  }
}

export function hospital(parent, points) {
  const b = new Batch(),
    y = height(-1568, -9326);
  // The mapped grounds are tagged 15 m / 5 levels.
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      t = points[(i + 1) % points.length],
      w = Math.hypot(a[0] - t[0], a[1] - t[1]);
    b.wall('cladding', a, t, y - 5, 20.44, w / 3, 5);
    for (let j = 0; j < 5; j++) {
      const h = y + j * 3 + 0.73;
      beam(b, 'glass', [a[0], h, a[1]], [t[0], h, t[1]], 0.21, 1.64);
      beam(b, 'steel', [a[0], h - 0.92, a[1]], [t[0], h - 0.92, t[1]], 0.52, 0.131);
    }
    for (let j = 0; j < w; j += 3.45)
      b.box(
        'cladding',
        a[0] + (j * (t[0] - a[0])) / w,
        y - 4,
        a[1] + (j * (t[1] - a[1])) / w,
        0.47,
        19.5,
        0.47,
      );
  }
  polygon(b, 'roof', points, y + 15.37, 4);
  const x = -1575,
    z = -9296.72;
  b.box('steel', x, y + 1, z, 14, 0.49, 5);
  b.box('white', x, y + 15.36, z - 2.25, 12.41, 3.43, 1.26);
  plaque(
    parent,
    x,
    y + 17.09,
    z - 1.59,
    12.12,
    3.21,
    'بیمارستان پارسیان',
    'PARSIAN HOSPITAL',
    '#f5f4ed',
    '#0b5188',
  );
  b.box('teal', x - 8.13, y + 15.52, z - 3, 0.98, 3.34, 0.81);
  b.box('teal', x - 8.13, y + 16.68, z - 3, 3.34, 0.98, 0.89);
  b.finish(parent);
}
