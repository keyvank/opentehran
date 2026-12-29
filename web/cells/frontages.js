import * as T from '../vendor/three.module.min.js';

let labels = {};
export async function loadShopSigns() {
  const response = await fetch('/assets/shop-signs.json');
  if (response.ok) labels = await response.json();
}

const backgrounds = {
  cafe: '#614037', food: '#9e351e', shop: '#184d60', hospital: '#046a73',
  hotel: '#403552', cinema: '#981f36', theater: '#582936', museum: '#29473b',
};

// One atlas and one draw call per streamed tile, including bilingual signs.
export function shopSigns(group, signs) {
  if (!signs.length) return;
  const canvas = document.createElement('canvas');
  const cols = Math.min(4, Math.ceil(Math.sqrt(signs.length)));
  const rows = Math.ceil(signs.length / cols);
  canvas.width = cols * 384;
  canvas.height = rows * 80;
  const c = canvas.getContext('2d');
  const vertices = [], uv = [], indices = [];
  for (const [i, { text: [en, fa, kind], corners }] of signs.entries()) {
    const col = i % cols, row = Math.floor(i / cols);
    c.save();
    c.translate(col * 384, row * 80);
    c.fillStyle = backgrounds[kind];
    c.fillRect(0, 0, 384, 80);
    c.fillStyle = '#e5c27b';
    c.fillRect(6, 5, 372, 2);
    c.fillRect(6, 73, 372, 2);
    c.fillStyle = '#fff9e4';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (fa) {
      c.direction = 'rtl';
      c.font = `700 ${en ? 33 : 44}px Vazir`;
      c.fillText(fa, 192, en ? 26 : 38, 348);
    }
    if (en) {
      c.direction = 'ltr';
      c.font = `700 ${fa ? 19 : 34}px Inter`;
      c.fillText(en, 192, fa ? 58 : 40, 348);
    }
    c.restore();
    for (const p of corners) vertices.push(...p);
    const x = col / cols, y = 1 - row / rows;
    uv.push(x, y - 1 / rows, x + 1 / cols, y - 1 / rows, x + 1 / cols, y, x, y);
    const j = i * 4;
    indices.push(j, j + 1, j + 2, j, j + 2, j + 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map });
  geometry.addEventListener('dispose', () => {
    map.dispose();
    material.dispose();
  });
  group.add(new T.Mesh(geometry, material));
}

// Batch.road writes each asphalt strip as a quad: two points down one
// kerb, then two back along the other. Cast out from the middle of the
// wall to find the near kerb. A neighbouring tile's street may be absent.
function kerb(street, x, z, nx, nz) {
  let distance = 25;
  for (let i = 0; i < street.length; i += 12) {
    const dx = street[i + 3] - street[i],
      dz = street[i + 5] - street[i + 2],
      cross = nx * dz - nz * dx;
    if (cross * cross <= 0.5 * (dx * dx + dz * dz)) continue;
    const j = cross < 0 ? i + 9 : i,
      u = street[j] - x,
      v = street[j + 2] - z,
      d = (u * dz - v * dx) / cross;
    if (d < 0 || d >= distance) continue;
    const t = (u * nz - v * nx) / cross;
    if (t >= 0 && t <= 1) distance = d;
  }
  return distance;
}

export const shopLabel = (points) => labels[`${points[0]},${points[1]},${points.length}`];

export function streetFace(points, mapped, street) {
  const n = points.length;
  let area = 0;
  for (let i = 0, j = n - 1; i < n; j = i++)
    area += points[j][0] * points[i][1] - points[i][0] * points[j][1];
  if (Math.abs(area) < 36) return;

  // Infill is laid out along a street, with edges 0 and 2 parallel to it.
  // Orient the selected edge so (-dz, dx) always points outdoors.
  let front,
    best = Infinity;
  for (let i = 0; i < n; i += mapped ? 1 : 2) {
    const a = points[area > 0 ? (i + 1) % n : i],
      b = points[area > 0 ? i : (i + 1) % n],
      length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length < 5) continue;
    const nx = (a[1] - b[1]) / length,
      nz = (b[0] - a[0]) / length,
      gap = kerb(street, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, nx, nz),
      score = gap - Math.min(length, 18) * 0.15;
    if (score < best) {
      best = score;
      front = { a, b, length, nx, nz, gap };
    }
  }
  return front;
}

export function frontage(batch, points, h, seed, mapped, signs) {
  const face = streetFace(points, mapped, batch.parts?.street?.pos ?? []);
  if (!face || h < 3) return;
  const { a, b, length, nx, nz, gap } = face;
  // groundGroup lifts the batch at each vertex. Keep the grade-relative
  // details on the same three-metre module as the existing window texture.
  const p = (u, y, d) => [a[0] + nz * u + nx * d, y, a[1] - nx * u + nz * d];
  const panel = (key, l, r, y, top, d, u = 1, v = 1, offset = 0) =>
    batch.quad(key, p(l, y, d), p(r, y, d), p(r, top, d), p(l, top, d), u, v, offset);
  const text = shopLabel(points);
  const style = Math.imul(seed, 0x9e3779b1) >>> 16,
    levels = Math.round(h / 3),
    storey = h / levels,
    bays = Math.round(length / 3),
    bay = length / bays,
    shop = !!text || (gap < 14 && style % 3 === 0),
    count = Math.min(bays, shop ? 2 + (style & 1) : style % 5 ? 2 : 1),
    start = Math.round((bays - count) * (0.25 + ((style >> 4) % 3) * 0.25)),
    l = start * bay,
    r = l + count * bay,
    head = storey - 0.14,
    top = Math.min(head - 0.19, 2.64);

  // Stone dado, string course and the raised lip of a flat roof.
  panel('ground', 0, length, 0, 0.38 + (style % 4) * 0.06, 0.032, length / 3, 0.16);
  panel('roof', 0, length, head, storey + 0.07, 0.075, length / 3, 0.08);
  batch.wall('roof', a, b, h, 0.27 + (style % 3) * 0.09, length / 3, 0.16);
  if (levels >= 4 && style % 4 !== 0)
    panel('metal', 0, length, h - storey - 0.08, h - storey + 0.06, 0.065);

  // Dark reveal with splayed stone jambs. Reuse the glazed transom and
  // the bottom 60px of the balcony grille for a Tehran courtyard gate.
  panel('metal', l, r, 0, head, 0.056);
  for (const x of [l, r - 0.18]) {
    const d = x === l ? 0.14 : 0.06,
      e = x === l ? 0.06 : 0.14;
    batch.quad('roof', p(x, 0, d), p(x + 0.18, 0, e), p(x + 0.18, head, e), p(x, head, d), 0.1);
  }
  const door = shop || count === 1 ? r - l - 0.48 : 1.65,
    left = l + 0.24;
  panel('wall3', left, left + door, 0.13, top, 0.082, (shop ? count : 1) * 0.25 - 0.02, 0.22, 0.01);
  if (!shop && count > 1) {
    panel('wall1', left + door + 0.23, r - 0.24, 0.42, top, 0.082, 0.24, 0.117);
    panel('roof', left + door + 0.04, left + door + 0.19, 0, head, 0.115, 0.08);
  }
  const lamp = left + door / 2;
  panel('light', lamp - 0.24, lamp + 0.24, top + 0.05, top + 0.115, 0.09);
  if (text && signs) {
    const y = Math.min(h - 0.78, head + 0.06);
    const a = l + 0.13, b = r - 0.13;
    panel('metal', l, r, y - 0.055, y + 0.8, 0.156);
    signs.push({
      text,
      corners: [p(a, y, 0.181), p(b, y, 0.181), p(b, y + 0.74, 0.181), p(a, y + 0.74, 0.181)],
    });
  }

  // Only cloth projects over the pavement, above head height. Keep the
  // shade short on mapped lots, where adjoining buildings may touch.
  if (shop && gap > 2 && head > 2.72) {
    const cloth = style & 2 ? 'green' : style & 4 ? 'yellow' : 'metal',
      out = mapped ? 0.46 : 0.86,
      y = Math.min(2.69, head - 0.21);
    batch.quad(cloth, p(l, y, out), p(r, y, out), p(r, head, 0.07), p(l, head, 0.07));
    panel(cloth, l, r, y - 0.12, y, out);
  }

  // Blue evaporative cooler on low infill roofs. Even seeds already
  // have a stair headhouse; the infill rectangles are about 10–14m deep.
  if (!mapped && points.length === 4 && (seed & 1) && h <= 15 && length > 8) {
    const [x, , z] = p(length * 0.35, h, -1.65);
    batch.box('metal', x, h - 0.2, z, 1.14, 1.46, 1.14);
    const dx = nx > 0 ? 1 : -1,
      dz = nz > 0 ? 1 : -1,
      side = x + dx * 0.59,
      end = z + dz * 0.59;
    batch.wall('water', [side, z + dx * 0.48], [side, z - dx * 0.48], h + 0.12, 1.03);
    batch.wall('water', [x - dz * 0.48, end], [x + dz * 0.48, end], h + 0.12, 1.03);
  }
}
