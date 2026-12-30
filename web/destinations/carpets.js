import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { flag } from '../ashrafi.js';
import { Museum, palette, exhibition } from './carpets-batch.js';
import { gallery } from './carpets-gallery.js';
import { origin, banners, beds, seats, lamps, ribs } from './carpets-plan.js';

const { sin, cos, PI } = Math;

// Farmanfarmaian's inclined loom ribs open out into soft-cornered
// crossheads. Build each side of the curved shadow gaps as ruled strips.
function loomBay(b, x, w, low, high, z, rake, depth) {
  const point = (t, top, front) => {
    const d = Math.min(t, 1 - t);
    const y = (top ? high : low) + (top ? 1 : -1) * 0.61 * (1 - Math.sqrt(d * 2)) ** 4;
    return [x + w * t, y, z - rake * y - (front ? 0 : depth)];
  };
  const ts = [0, 0.011, 0.046, 0.125, 0.28, 0.5, 0.72, 0.875, 0.954, 0.989, 1];
  for (let j = 0; j < ts.length - 1; j++) {
    const a = ts[j], c = ts[j + 1];
    for (const f of [true, false]) {
      b.quad('chalk', point(a, false, f), point(c, false, f), point(c, true, f), point(a, true, f));
      b.quad('stone', point(a, f, false), point(c, f, false), point(c, f, true), point(a, f, true));
    }
  }
}

function oldFront(b) {
  // The 41 historic blades, windows and sign are all in sights.js.
  // Supply the missing foot and horizontal transom only.
  b.box('limestone', -38.2, -0.07, 7.81, 54.3, 1.08, 3.08);
  b.box('shade', -38.2, 0.3, 9.365, 54.31, 0.11, 0.048);
  b.box('chalk', -38.2, 0.956, 7.84, 54.31, 0.128, 3.126);
  for (let i = 0; i < 10; i++) {
    const x = -65 + i * 5.36;
    loomBay(b, x, 5.36, 9.63, 10.04, 9.48, 0.19, 0.47);
    b.box('ink', x + 2.68, 0.989, 9.42, 0.68, 0.135, 0.141);
    b.box('metalLight', x + 2.68, 1.092, 9.5, 0.62, 0.035, 0.052);
    b.floor('lampPool', x + 2.68, 9.83, 6, 6, 0.169);
  }
}

function entrance(b) {
  // The annex touches (but never crosses) the blank east face at u=-11.
  for (const s of [-1, 1]) {
    b.box('limestone', 10.85 * s, -0.12, -11, 0.3, 7.11, 18);
    b.box('limestone', 6.5 * s, -0.12, -2, 9, 7.11, 0.38);
    b.box('shade', 6.5 * s, -0.05, -1.768, 9, 0.52, 0.174);
    for (let i = 0; i < 4; i++)
      b.wall('shade', [2.03 * s, -1.799], [10.98 * s, -1.799], 1.27 + i * 1.05, 0.015);
    // Glazed sidelights and bronze handles flank a permanently open door.
    b.box('ink', 2.64 * s, 0.126, -1.71, 1.38, 4.93, 0.156);
    b.wall('glass', [2.03 * s, -1.609], [3.23 * s, -1.609], 0.34, 3.99);
    b.rod('brass', [2.173 * s, 0.88, -1.51], [2.173 * s, 1.69, -1.51], 0.038);
    for (const y of [0.958, 1.635])
      b.rod('brass', [2.173 * s, y, -1.693], [2.173 * s, y, -1.51], 0.029);
    b.box('ink', 2 * s, 0, -1.916, 0.17, 4.14, 0.48);
    b.box('brass', 1.935 * s, 0, -1.668, 0.046, 3.91, 0.034);
    for (const x of [3.27, 4.82, 8.53]) {
      b.box('metalLight', x * s, 6.608, -1.45, 0.8, 0.075, 0.098);
      b.floor('lampPool', x * s, 0.31, 6.3, 6.3, 0.17);
    }
  }
  b.box('limestone', 0, -0.1, -19.85, 21.4, 7.15, 0.3);
  b.box('ink', 0, 3.67, -1.93, 4.1, 3.22, 0.51);
  b.floor('ink', 0, -1.93, 4.1, 0.51, 3.67);
  b.box('wine', 0, 3.941, -1.629, 3.97, 1.09, 0.135);
  b.label(13, 0, 4.475, -1.54, 3.855);
  b.box('limestone', 0, 6.711, -10.52, 21.99, 1.16, 19.94);
  b.floor('shade', 0, -10.52, 21.99, 19.94, 6.712);
  b.box('limestone', 0, 6.58, -0.943, 21.98, 1.293, 0.824);
  b.box('ink', 0, 7.863, -10.22, 22, 0.09, 19.46);
  b.label(12, 0, 7.19, -0.518, 4.62);
  for (const [j, x] of ribs.entries()) {
    beam(b, 'chalk', [x, 0.048, 0], [x, 6.93, -0.967], 0.315, 0.21);
    b.quad('stone', [x - 0.157, 0.05, -0.64], [x + 0.157, 0.05, -0.64],
      [x + 0.157, 6.875, -1.608], [x - 0.157, 6.875, -1.608]);
    for (const s of [-1, 1])
      b.quad('stone', [x + s * 0.157, 0.05, 0], [x + s * 0.157, 0.05, -0.64],
        [x + s * 0.157, 6.875, -1.608], [x + s * 0.157, 6.875, -0.966]);
    b.box('chalk', x, -0.03, -0.227, 0.361, 0.32, 0.744);
    if (j) loomBay(b, x - 4.32, 4.32, 4.96, 5.32, 0.069, 0.14, 0.69);
  }
  // Set-back lantern, turquoise glass, deep soffit and the second rank
  // of shortened loom mullions visible over the flat roof.
  b.box('ink', 0, 7.94, -11.88, 14.6, 2.61, 11.6);
  for (const s of [-1, 1]) {
    b.wall('turquoise', [-7.3, -11.88 + s * 5.81], [7.3, -11.88 + s * 5.81], 7.96, 1.984);
    b.wall('turquoise', [7.31 * s, -17.68], [7.31 * s, -6.08], 7.96, 1.984);
    for (let j = -3; j <= 3; j++) {
      beam(b, 'chalk', [j * 2.42, 7.87, -11.88 + 6.39 * s],
        [j * 2.42, 10.55, -11.88 + 5.97 * s], 0.17, 0.26);
      if (Math.abs(j) < 3)
        beam(b, 'chalk', [7.95 * s, 7.87, -11.88 + j * 2.89], [7.56 * s, 10.55, -11.88 + j * 2.89], 0.17, 0.26);
    }
  }
  b.box('limestone', 0, 10.5, -11.88, 15.41, 0.504, 12.21);
  b.at(-9.67, 1.45, 0, true);
  b.box('stone', 0, 0, 0, 0.56, 0.48, 0.56);
  b.rod('silver', [0, 0.45, 0], [0, 8.56, 0], 0.069, 0.038);
  flag(b, (u, y) => [u, 8.456 + y, 0.18 * sin(u * 4.1)], 2.08, 1.21);
  b.at();
}

function garden(b) {
  for (const [i, [x, z, w, d]] of beds.entries()) {
    b.box('stone', x, 0, z, w - 0.19, 0.37, d - 0.19);
    b.box('chalk', x, 0.37, z, w, 0.19, d);
    b.box('moss', x, 0.56, z, w - 0.26, 0.056, d - 0.26);
    b.floor('shadow', x, z, w + 2.55, d + 2.25, 0.155);
    if (i < 4 || i > 5) (b.trees ??= []).push([x, z, i < 4 ? 6.04 : 3.56, 'cypress', 0.44]);
    for (let j = 0; j < 65; j++) {
      const u = x + sin(j * 15.64) * (w * 0.5 - 0.34);
      const v = z + cos(j * 65.85) * (d * 0.5 - 0.29);
      const h = 0.694 + 0.132 * sin(j * 18.42);
      for (const s of [-1, 1]) {
        b.quad(j % 2 ? 'olive' : 'moss', [u - 0.16, h, v + s * 0.13], [u, 0.61, v],
          [u + 0.16, h, v - s * 0.13], [u, h + 0.058, v]);
        b.quad(j % 4 ? i % 2 ? 'madder' : 'rose' : 'gold', [u - 0.071, h + 0.15, v + s * 0.052],
          [u - 0.02, h, v], [u + 0.02, h, v], [u + 0.071, h + 0.15, v - s * 0.052]);
      }
    }
  }
  for (const [x, z] of seats) {
    b.box('shade', x, 0.098, z, 2, 0.371, 0.49);
    b.box('chalk', x, 0.469, z, 2.346, 0.2, 0.593);
    b.floor('shadow', x, z, 3.76, 1.88, 0.16);
  }
  for (const [x, z] of lamps) {
    b.lathe('ink', x, z, 0.067, [[0.119, 0], [0.116, 0.42], [0.048, 0.76], [0.042, 3.63]], 6);
    b.lathe('metalLight', x, z, 3.66, [[0.174, 0], [0.276, 0.427]], 8);
    b.lathe('ink', x, z, 4.072, [[0.349, 0], [0.363, 0.056], [0.048, 0.13]], 8);
    b.floor('lampPool', x, z, 10.5, 10.5, 0.178);
  }
}

// Bands of stone inlay underfoot echo the alternating guard stripes in
// the gallery. Subdivide so no corner lifts off the sloping path.
function inlay(b) {
  const len = Math.hypot(11.85, 20.94), step = len / 32;
  b.at(-11.85, 24.9, Math.atan2(-20.94, 11.85));
  for (const s of [-1, 1]) for (let i = 0; i < 32; i++) {
    const x = step * (i + 0.5), z = s * 2.19;
    b.floor('ink', x, z, step, 0.478, 0.117);
    for (const t of [-1, 1]) b.floor('stone', x, z + t * 0.204, step, 0.04, 0.124);
    for (const [d, y, colour] of [[0.35, 0.127, 'chalk'], [0.229, 0.132, i % 2 ? 'wine' : 'jade']])
      b.quad(colour, [x - d, y, z], [x, y, z + d / 2], [x + d, y, z], [x, y, z - d / 2]);
  }
  b.at();
}

function approach(b) {
  // Leave the park paths in place. The wide forecourt provides a level
  // bypass where the diagonal path runs into the historic projecting fins.
  b.floor('walk', -27, 15.61, 77, 12.6, 0.074, 3.2);
  b.floor('porcelain', -22.1, 15.71, 58.9, 10.34, 0.081, 4.05);
  b.floor('porcelain', -12.98, 26.92, 20.86, 12.14, 0.082, 4.05);
  b.floor('walk', -38, 30, 8.6, 18.69, 0.076, 3.2);
  b.floor('porcelain', -38, 30.09, 5.42, 18.9, 0.086, 3.81);
  b.floor('walk', 0, 3.72, 22, 11.52, 0.077, 3.26);
  b.road([-11.85, 24.9], [0, 3.96], 5.3, 0.094, 'walk');
  b.floor('walk', 0, 1.13, 5.29, 6.36, 0.098, 3.26);
  inlay(b);
  for (const s of [-1, 1]) {
    // The shallow stepped cheeks stop short of the through route.
    for (let j = 0; j < 3; j++) {
      const d = 0.926 - 0.234 * j;
      b.box('limestone', s * 6.574, 0.094 + j * 0.083, -1.816 + d / 2, 8.42, 0.083, d);
    }
  }
  oldFront(b);
  entrance(b);
  garden(b);
  for (const [i, [x, z]] of banners.entries()) {
    b.at(x, z, 0, true);
    b.box('ink', 0, 0.018, 0, 1.72, 0.348, 0.522);
    b.box('ink', 0, 0.332, 0, 1.61, 4.571, 0.159);
    b.box('brass', 0, 4.906, 0, 1.69, 0.072, 0.177);
    b.label(i === 2 ? 12 : 14, 0, 1.225, 0.11, 1.552);
    b.label(12, 0, 2.83, -0.09, 1.552, true);
    b.floor('shadow', 0, 0, 3.35, 2.7, 0.151);
  }
}

export function build(game) {
  let court, hall, materials;
  function make(draw, interior) {
    const b = new Museum(interior), g = new T.Group();
    g.name = interior ? 'Carpet Museum · exhibition' : 'Carpet Museum · park approach';
    draw(b);
    b.finish(g, materials);
    game.scene.add(g);
    return g;
  }
  return (x, z) => {
    const dx = x - origin[0], dz = z - origin[1];
    const near = Math.hypot(dx + 24, dz - 4) < (game.software ? 159 : 231);
    if (near && !court) {
      materials = palette();
      court = make(approach, false);
    }
    if (court) court.visible = near;
    const inside = near && Math.hypot(dx + 10, dz) < 83;
    if (inside && !hall) {
      Object.assign(materials, exhibition(game.software));
      hall = make(gallery, true);
    }
    if (hall) hall.visible = inside;
    if (near) {
      const sky = game.scene.userData.sky;
      const night = sky === 'night', dusk = sky === 'sunset';
      materials.metalLight.color.setHex(night || dusk ? 0xffcc88 : 0xfff6dc);
      materials.facade.emissive.setHex(night ? 0x14100b : dusk ? 0x060404 : 0);
      if (inside) materials.textile.color.setHex(night ? 0xffeed9 : dusk ? 0xfff5e8 : 0xffffff);
    }
    return false;
  };
}
