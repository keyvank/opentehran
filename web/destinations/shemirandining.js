import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { rooms, places } from './shemirandining-plan.js';
import { Dining, palette, lighting, steam, both, nightBlue, cream, gold, wood, dark, iron,
  copper, steel, teal, wine, bulb } from './shemirandining-kit.js';
import { furnish } from './shemirandining-service.js';

const heights = [5.26, 4.12, 4.35, 4.49];

// Keep the substantial parts of the two irregular café lots behind the
// new street rooms. Trim the east corner at Sam back from the kerb.
function wing(b, i) {
  const poly = b.room.wing, top = i === 2 ? 7.6 : 19;
  for (let j = 0; j < poly.length; j++) {
    const a = poly[j], d = poly[(j + 1) % poly.length];
    const width = Math.hypot(a[0] - d[0], a[1] - d[1]);
    b.wall(i === 2 ? dark : nightBlue, a, d, -3.2, 7.24);
    b.wall(i === 2 ? 'wall0' : 'wall3', a, d, 4.04, top - 4.04,
      Math.max(1, Math.round(width / 3.25)) / 4, i === 2 ? 0.25 : 1.25);
    for (const y of [4, top])
      beam(b, 0xcbbeaa, [a[0], y, a[1]], [d[0], y, d[1]], 0.21, 0.2);
    if (j === 1 || j === 2) {
      const n = Math.ceil(width / 2.45);
      const at = (u, y) => [a[0] + (d[0] - a[0]) * u, y, a[1] + (d[1] - a[1]) * u];
      for (let k = 0; k < n; k++) {
        const [x, , z] = at(k / n, 0);
        b.box(steel, x, -3, z, 0.22, 7, 0.22);
        beam(b, k % 3 ? 0x45535d : 0x877465, at((k + 0.04) / n, 2.16),
          at((k + 0.96) / n, 2.16), 0.16, 2.58);
      }
    }
  }
  const roof = poly.map(([x, z]) => new T.Vector2(x, z));
  for (const tri of T.ShapeUtils.triangulateShape(roof, [])) {
    const [a, d, c] = tri.map(k => [poly[k][0], top, poly[k][1]]);
    b.quad(0xad9981, a, d, c, c);
  }
}

function envelope(b, i) {
  const { width: w, depth: d, patio, door } = b.room, h = heights[i];
  if (b.room.wing) wing(b, i);
  b.ground('porcelain', 0, -d / 2, w, d, 0, 2.18);
  b.ground('pavers', 0, patio / 2, w, patio, 0, 2.85);
  b.ground('lampPool', 0, 1, Math.min(w, 8), 6.5, 0.013);
  b.ground('lampPool', 0, -d * 0.64, w - 0.7, d * 0.82, 0.013);
  const body = [0xe8cda5, cream, 0xce8153, 0x915038][i];
  const frame = [wood, teal, 0x154638, iron][i], r = w / 2;
  b.box(body, 0, -1.32, -d + 0.12, w, h + 1.32, 0.24);
  if (i > 1) b.wall('bond', [-r, -d + 0.245], [r, -d + 0.245], -0.78, h + 0.78, w / 2.35, h / 1.8);
  b.slab(frame, 0, h, -d / 2, w + 0.05, 0.31, d + 0.06);
  b.floor(i ? 0x726057 : 0xf1dfbc, 0, -d / 2, w - 0.48, d - 0.3, h - 0.025);
  b.box(0xb6a996, 0, h + 0.31, -d / 2, w, 0.09, d);
  const head = [3.8, 3.12, 3.21, 3.38][i], bay = r - door / 2;
  b.box(frame, 0, head, -0.025, w, h - head, 0.31);
  for (const s of both) {
    const x = s * (r - 0.12), mid = s * (r - bay / 2);
    b.box(body, x, -1.32, -d / 2, 0.24, h + 1.32, d);
    if (i >= 2) b.wall('bond', [x - s * 0.126, -d], [x - s * 0.126, -0.06],
      -1, h + 1, d / 2.1, h / 1.73);
    // Glazing flanks the aperture but never spans the entrance.
    b.wall('clear', [mid - bay / 2, 0], [mid + bay / 2, 0], 0.23, head - 0.23);
    b.box(frame, mid, -0.88, 0, bay, 1.12, 0.22);
    for (const end of [r - 0.145, door / 2 + 0.145])
      b.box(frame, s * end, -1, -0.015, 0.29, head + 1.01, 0.36);
    b.box(steel, mid, 0.232, 0, bay, 0.049, 0.3);
    for (let k = 1; k < 3; k++) b.box(frame, s * (r - bay * k / 3), 0.24, 0, 0.068, head - 0.24, 0.115);
    b.box(frame, mid, head - 0.64, 0, bay, 0.067, 0.14);
    // Wall panelling and picture rail inside.
    const u = s * (r - 0.262);
    b.box(frame, u, -0.7, -d / 2, 0.044, 1.8, d - 0.4);
    b.box(i === 3 ? iron : gold, u, 1.1, -d / 2, 0.14, 0.075, d - 0.4);
    if (i === 0 || i === 1)
      b.wall('faience', [u - s * 0.025, -d + 0.3], [u - s * 0.025, -0.26], 0.42, 0.57, d / 1.17, 0.5);
  }
  for (let j = 0; j < Math.floor(d / 1.4); j++) {
    const z = -0.68 - j * 1.4;
    b.slab(frame, 0, h - 0.17, z, w - 0.43, 0.16, 0.13);
    if (i === 3) b.slab(bulb, 0, h - 0.205, z, w - 1.2, 0.035, 0.032);
  }
  for (const x of [-r + 0.13, r - 0.13]) b.box(frame, x, h + 0.4, -d / 2, 0.26, 0.32, d);
}

// A fanlight with a pointed crown, alternating small panes and brass ribs.
function fan(b, mid, r, base, rise) {
  const n = 20, tones = ['#14898a', '#a23b38', '#ffc562', '#277897', '#ee883c'];
  const point = (k, f, z) => {
    const t = k * 2 / n - 1;
    return [mid + t * r * f, base + rise * f * Math.sqrt(1 - Math.abs(t) ** 1.34), z];
  };
  for (let k = 0; k < n; k++) {
    b.quad(tones[k % 5], point(k, 0.23, 0.142), point(k + 1, 0.23, 0.142),
      point(k + 1, 1, 0.142), point(k, 1, 0.142));
    b.quad(gold, point(k, 0.97, 0.156), point(k + 1, 0.97, 0.156),
      point(k + 1, 1.04, 0.156), point(k, 1.04, 0.156));
    const a = point(k, 1.04, 0.135), d = point(k + 1, 1.04, 0.135);
    b.quad(nightBlue, a, d, [d[0], base + rise + 0.1, d[2]], [a[0], base + rise + 0.1, a[2]]);
    b.rod(wood, point(k, 0.1, 0.165), point(k, 1, 0.165), 0.013, 0.023, 4);
  }
  b.bead(gold, mid, base + 0.1, 0.18, 0.34, 0.18, 0.07, 10);
  b.box(dark, mid, base - 0.055, 0, 2 * r, 0.11, 0.36);
}

function fascia(b, id, y, width, border, z = 0.31) {
  const h = width * 0.217;
  b.slab(border, 0, y - h / 2 - 0.049, z - 0.105, width + 0.12, h + 0.098, 0.2);
  b.sign(id, 0, y, z + 0.002, width, h);
}

function lux(b) {
  // The mapped block is offset to the north behind this broad ground floor.
  b.box(0xc8ae8a, 2.46, 5.66, -6.3, 10.36, 6.46, 10.4);
  for (const y of [5.7, 8.86]) {
    b.slab(cream, 2.46, y, -0.81, 10.6, 0.27, 0.74);
    for (let j = 0; j < 5; j++) {
      const x = 2.46 + (j - 2) * 2.01;
      b.box(wood, x, y + 0.38, -1, 1.69, 2.22, 0.21);
      b.box(j % 3 === 1 ? 0xa5815f : 0x455059, x, y + 0.5, -0.878, 1.45, 1.99, 0.055);
      b.box(gold, x, y + 0.5, -0.83, 0.052, 2, 0.056);
      for (let k = 0; k < 6; k++) b.box(iron, x - 0.78 + k * 0.31, y + 0.27, -0.49, 0.03, 0.76, 0.035);
    }
    b.box(iron, 2.46, y + 1.03, -0.49, 10.2, 0.06, 0.07);
  }
  b.slab(cream, 2.46, 12.12, -6.3, 10.65, 0.29, 10.75);
  b.slab(nightBlue, 0, 3.82, 0.085, 15.41, 1.53, 0.26);
  b.slab(gold, 0, 5.35, 0.09, 15.41, 0.11, 0.57);
  b.slab(cream, 0, 5.46, 0.09, 15.41, 0.16, 0.76);
  fascia(b, 0, 4.55, 5.77, gold, 0.48);
  fan(b, 0, 1.875, 2.69, 1.1);
  for (const s of both) {
    fan(b, s * 4.81, 2.52, 2.62, 1.17);
    for (const x of [s * 2.09, s * 7.49]) {
      b.box(nightBlue, x, -0.98, 0.115, 0.42, 4.82, 0.365);
      b.wall('faience', [x - 0.155, 0.31], [x + 0.155, 0.31], -0.69, 4.47, 0.5, 7);
      for (const y of [0.48, 2.4, 3.71]) b.box(gold, x, y, 0.12, 0.49, 0.097, 0.42);
    }
    for (let j = 0; j < 3; j++) {
      const x = s * (3.77 + j * 1.48);
      for (let k = 0; k < 8; k++) {
        const p = (t, r) => [x + r * Math.cos(t * tau / 8), 4.56 + r * Math.sin(t * tau / 8), 0.24];
        b.quad(k % 2 ? teal : gold, p(k, 0.12), p(k + 0.5, 0.5), p(k + 1, 0.12), p(k + 0.5, 0.087));
      }
      b.bead(bulb, x, 4.56, 0.255, 0.104, 0.104, 0.05);
    }
  }
  b.art(9, [-1.17, 0.012, -0.33], [-1.17, 0.012, -8.51], [1.17, 0.012, -8.51], [1.17, 0.012, -0.33]);
  // Painted Alborz panels along the two dining walls.
  for (const s of both) for (const z of [-2.57, -6.35]) {
    const x = s * 7.436;
    b.box(gold, x, 1.63, z, 0.1, 1.46, 3.4);
    const p = (a, y) => [x - s * 0.052, y, z + a * 1.62];
    b.art(8, p(-s, 1.7), p(s, 1.7), p(s, 3.02), p(-s, 3.02));
  }
}

function rad(b) {
  b.slab(wine, 0, 3.15, 0.08, 10.51, 1.39, 0.31);
  fascia(b, 1, 3.84, 5.04, cream, 0.47);
  for (const s of both) {
    for (const y of [3.43, 3.75, 4.07]) b.box(cream, s * 3.84, y, 0.25, 2.06, 0.075, 0.047);
    for (const x of [1.82, 5.04]) b.wall('faience', [x * s - 0.14, 0.205], [x * s + 0.14, 0.205],
      -0.81, 3.9, 0.5, 6);
  }
  // Scallops on the canvas valance, not a row of solid obstructions.
  for (let i = 0; i < 21; i++) {
    const x = (i - 10) * 0.49, k = i % 2 ? cream : teal;
    b.quad(k, [x - 0.245, 3.22, 0.16], [x + 0.245, 3.22, 0.16],
      [x + 0.245, 2.83, 1.57], [x - 0.245, 2.83, 1.57]);
    b.wall(k, [x - 0.245, 1.57], [x + 0.245, 1.57], 2.67, 0.16);
    b.quad(k, [x - 0.245, 2.67, 1.57], [x + 0.245, 2.67, 1.57],
      [x + 0.124, 2.55, 1.57], [x - 0.124, 2.55, 1.57]);
    if (i % 2) b.bead(bulb, x, 2.58, 1.48, 0.059);
  }
  for (const x of [-4.94, -1.81, 1.81, 4.94]) b.rod(iron, [x, 2.42, 0], [x, 2.82, 1.55], 0.024);
}

function bakery(b) {
  b.slab(0x134538, 0, 3.2, 0.165, 9.65, 1.16, 0.21);
  fascia(b, 2, 3.83, 4.45, gold, 0.49);
  for (const s of both) {
    for (const u of [1.77, 4.54]) {
      const x = s * u;
      b.box(copper, x, -0.72, 0.1, 0.51, 4, 0.34);
      b.wall('bond', [x - 0.26, 0.282], [x + 0.26, 0.282], -0.75, 4, 0.46, 2.6);
    }
    // Paired sheaves on the fascia.
    for (const a of [-0.27, 0, 0.27]) {
      const x = s * 3.49;
      const p = t => [x + t * a, 3.33 + 0.84 * t, 0.32];
      b.rod(gold, p(0), p(1), 0.02, 0.015, 4);
      for (let j = 0; j < 6; j++) {
        const t = 0.32 + j * 0.098, tip = p(t + 0.15);
        tip[0] += 0.086 * (j % 2 ? 1 : -1);
        b.rod('#ffc66b', p(t), tip, 0.037, 0.009, 4);
      }
    }
  }
  for (let j = -10; j <= 10; j++) {
    const d = Math.abs(j) < 6 ? 0.78 : 1.17;
    b.slab(wood, j * 0.464, 2.864, d / 2, 0.107, 0.18, d);
  }
  b.slab(dark, 0, 2.766, 0.687, 9.55, 0.13, 0.12);
  b.slab(bulb, 0, 2.73, 0.687, 9.45, 0.043, 0.07);
}

function sam(b) {
  b.slab(iron, 0, 3.39, 0.32, 14.04, 1.33, 0.61);
  fascia(b, 3, 4.02, 4.95, iron, 0.75);
  for (const s of both) {
    for (let j = 0; j < 16; j++) b.box(wood, s * (2.87 + j * 0.26), 3.51, 0.63, 0.098, 1.07, 0.19);
    for (const sign of both)
      beam(b, 0xab784a, [s * (4.38 + sign * 2.25), 0.15, 0.12],
        [s * (4.38 - sign * 2.25), 3.38, 0.12], 0.16, 0.205);
    b.slab(iron, s * 4.69, 3.21, 1.35, 4.54, 0.118, 2.86);
    b.slab(bulb, s * 4.69, 3.16, 2.69, 4.5, 0.06, 0.06);
    b.rod(steel, [s * 6.64, 4.64, 0.56], [s * 6.64, 3.31, 2.67], 0.028);
    b.rod(steel, [s * 2.57, 4.64, 0.56], [s * 2.57, 3.31, 2.67], 0.028);
  }
}

function buildVenue(scene, i, set) {
  const room = rooms[i], root = new T.Group(), b = new Dining(room);
  root.name = places[i][0];
  root.position.set(room.x, 0, room.z);
  envelope(b, i);
  [lux, rad, bakery, sam][i](b);
  b.finish(root, set);
  scene.add(root);
  return { root };
}

export function build(game) {
  const sites = [];
  let set, sky;
  return (x, z, ms) => {
    let active = false;
    rooms.forEach((q, i) => {
      const distance = Math.hypot(x - q.x, z - q.z);
      if (distance > 165) {
        if (sites[i]) sites[i].root.visible = false;
        return;
      }
      set ??= palette();
      if (sky !== game.scene.userData.sky) lighting(set, sky = game.scene.userData.sky);
      const site = sites[i] ??= buildVenue(game.scene, i, set);
      site.root.visible = true;
      if (distance < 58 && !site.close) {
        const b = new Dining(q);
        site.close = new T.Group();
        furnish(b, i);
        b.finish(site.close, set);
        site.move = steam(site.close, set, b.sources);
        site.root.add(site.close);
      }
      if (site.close) {
        site.close.visible = distance < 58;
        site.move(ms, distance < 28);
        if (distance < 28) active = true;
      }
    });
    return active;
  };
}
