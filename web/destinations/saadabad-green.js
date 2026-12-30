import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { both, brass, ink, pearl, roof, wood } from './saadabad-kit.js';
import { green } from './saadabad-plan.js';

const stone = 0xc3b793, edge = 0xdfcda7, relief = 0x99805e, base = 0x879a8a;
const { cos, sin, PI } = Math;

// The window head is a segmental arch, very different from the tall cusped
// arches of the rear terrace. Jambs and soffits project past the grille.
function windowBay(b, x, z, y, w, h, ornate = false) {
  const r = w / 2, t = y + h, rise = r * 0.23;
  b.wall('pane', [x - r, z + 0.044], [x + r, z + 0.044], y, h);
  b.box(relief, x, y - 0.136, z + 0.08, w + 0.33, 0.136, 0.26);
  b.box(edge, x, y - 0.059, z + 0.13, w + 0.39, 0.066, 0.23);
  for (const s of both) {
    b.box(stone, x + s * (r + 0.047), y, z + 0.064, 0.102, h, 0.156);
    if (ornate) {
      const u = x + s * (r + 0.26);
      b.lathe(stone, u, z + 0.11, y - 0.2, [[0.18,0],[0.18,0.36],[0.1,0.43],[0.104,h],
        [0.2,h + 0.13],[0.19,h + 0.36]], 10, 0.8, 0.1);
      b.box(relief, u, t + 0.18, z + 0.12, 0.38, 0.086, 0.36);
    }
  }
  for (let i = 0; i < 10; i++) {
    const p = (j, dy, dz) => {
      const k = j * 0.2 - 1;
      return [x + k * (r + dy * 0.8), t + rise * (1 - k * k) + dy, z + dz];
    };
    const a = p(i, 0, 0.077), d = p(i + 1, 0, 0.077);
    b.quad('glass', [a[0], t - 0.01, z + 0.046], [d[0], t - 0.01, z + 0.046], d, a);
    b.quad(edge, a, d, p(i + 1, 0.124, 0.14), p(i, 0.124, 0.14));
  }
  if (h < 2) return;
  if (!ornate) {
    for (const s of both)
      beam(b, stone, [x + s * (r + 0.24), t + 0.35, z + 0.12], [x, t + 0.81, z + 0.12], 0.2, 0.135);
    b.box(stone, x, t + 0.31, z + 0.08, w + 0.44, 0.1, 0.22);
    b.ball(edge, x, t + 0.54, z + 0.14, 0.13, 0.13, 0.081, 7);
  } else {
    // Paired bas-relief cartouches, with scrolls and a raised floral boss.
    b.box(relief, x, t + 0.45, z + 0.09, 1.77, 1.55, 0.16);
    b.box(stone, x, t + 0.56, z + 0.18, 1.54, 1.35, 0.11);
    for (const s of both) {
      b.box(edge, x, t + 1.18 + s * 0.73, z + 0.17, 1.94, 0.112, 0.28);
      b.box(edge, x + s * 0.81, t + 0.62, z + 0.21, 0.096, 1.36, 0.14);
      for (let j = 0; j < 3; j++)
        b.ball(stone, x + s * (0.25 + 0.18 * j), t + 2.13 - 0.08 * j, z + 0.15, 0.11, 0.1, 0.085, 6);
    }
    for (let j = 0; j < 10; j++) {
      const p = a => [x + 0.42 * cos(a), t + 1.19 + 0.42 * sin(a), z + 0.26];
      b.rod(edge, [x, t + 1.19, z + 0.32], p(tau * j / 10), 0.048, 0.109, 6);
    }
    b.ball(pearl, x, t + 1.19, z + 0.35, 0.16, 0.16, 0.083, 8);
  }
}

function column(b, x, z, y, h) {
  b.box(relief, x, y, z, 0.72, 0.18, 0.72);
  b.lathe(stone, x, z, y, [[0.34,0.18],[0.34,0.29],[0.23,0.39],[0.24,1.08],[0.31,1.12],
    [0.31,1.23],[0.23,1.3],[0.21,h - 0.67],[0.27,h - 0.63],[0.27,h - 0.52],
    [0.37,h - 0.21],[0.41,h - 0.16]], 14, 1, 0.124);
  b.box(edge, x, y + h - 0.16, z, 0.85, 0.16, 0.85);
  for (const s of both) b.rod(edge, [x, y + h - 0.66, z + 0.23],
    [x + s * 0.254, y + h - 0.24, z + 0.33], 0.047, 0.102, 5);
}

// Open arch, including its stepped reveal. Use a lobed intrados rather
// than painting an arch on a rectangular wall.
function archway(b, x, z, r, spring, rise, top, depth) {
  const curve = (i, dz, band = 0) => {
    const k = i / 12 - 1, a = Math.abs(k);
    const y = Math.sqrt(Math.max(0, 1 - a * a)) * (1 - a * 0.28) - 0.061 * Math.abs(sin(4 * PI * a));
    return [x + (r + band) * k, spring + rise * y + band, z + dz];
  };
  for (let i = 0; i < 24; i++) {
    const a = curve(i, 0), d = curve(i + 1, 0);
    b.quad('jade', a, d, [d[0],top,z], [a[0],top,z], 0.1, 0.74);
    b.quad(relief, a, d, curve(i + 1, -depth), curve(i, -depth));
    b.quad(i % 3 ? edge : stone, curve(i, 0.064), curve(i + 1, 0.064),
      curve(i + 1, 0.132, 0.158), curve(i, 0.132, 0.158));
  }
  b.ball(edge, x, spring + rise + 0.11, z + 0.13, 0.123, 0.195, 0.109, 7);
}

function facade(b) {
  // Foundation steps up the slope behind the basement windows.
  const wing = (x, z, w, d) => {
    b.block(base, x, z, w, d, -5.3, 1.55);
    b.box(0x697b71, x, 1.54, z, w + 0.23, 0.095, d + 0.23);
    b.box(0xb4bfaa, x, 1.635, z, w + 0.33, 0.14, d + 0.33);
    b.block('jade', x, z, w, d, 1.775, 8.48);
  };
  wing(0, -7.9, 8.86, 6.2);
  for (const s of both) {
    wing(9.61 * s, -0.5, 10.38, 21);
    wing(4.4 * s, 10.79, 5.4, 2.42);
    for (const u of [9.18, 12.64]) {
      windowBay(b, s * u, 10, 2.37, 1.79, 2.92);
      windowBay(b, s * u, 10, 0.42, 1.43, 0.74);
    }
    windowBay(b, s * 4.57, 12, 2.39, 1.88, 2.92, true);
    windowBay(b, s * 4.57, 12, 0.42, 1.52, 0.79);
    b.turn(14.8 * s, -0.5, -s * PI / 2, () => {
      for (let j = -2; j <= 2; j++) {
        windowBay(b, 3.92 * j, 0, 2.42, 1.83, 2.92);
        windowBay(b, 3.92 * j, 0, -0.77, 1.53, 1.44);
      }
    });
    for (const v of [-10.87, 9.91]) b.lathe(stone, s * 14.76, v, 1.78,
      [[0.21,0],[0.21,0.24],[0.16,0.32],[0.16,6.11],[0.24,6.29]], 10);
    column(b, 1.89 * s, 12.18, -0.27, 5.43);
    // Pair of open walnut doors with inset gilt panels and pull rings.
    b.box(wood, s * 1.595, -0.52, 10.79, 0.133, 5.72, 2.41);
    for (const v of [10.26, 11.31]) {
      b.box(0x9c5e33, s * 1.52, 0.25, v, 0.043, 3.75, 0.85);
      b.box(wood, s * 1.49, 0.35, v, 0.026, 3.55, 0.69);
    }
    b.ball(brass, 1.435 * s, 1.13, 9.98, 0.078);
  }
  archway(b, 0, 12, 1.7, 5.1, 1.78, 8.48, 2.42);
  b.wall('glass', [-1.7,11.44], [1.7,11.44], 4.09, 1.35);
  b.box(wood, 0, 4.01, 11.5, 3.45, 0.18, 0.27);
  b.box(wood, 0, 5.18, 11.55, 3.45, 0.17, 0.21);
  for (let i = -3; i <= 3; i++) b.box(brass, i * 0.46, 4.17, 11.49, 0.039, 1.02, 0.038);
  b.wall('shard', [-1.73,9.62], [1.73,9.62], 4.4, 3);
  for (const s of both) {
    b.box(brass, 0, 7.61 + s * 0.26, 12.1, 4.34, 0.041, 0.05);
    b.ball(stone, 2.21 * s, 7.61, 12.09, 0.25, 0.309, 0.11);
  }
  b.card('label', 0, 0, 7.33, 12.14, 3.52, 0.61);

  // Lower garden elevation with three open cusped arches.
  b.turn(0, -11, PI, () => {
    b.block(base, 0, 0.74, 12.3, 1.48, -5.3, 1.65);
    b.box(stone, 0, 1.62, 0.8, 12.62, 0.16, 1.6);
    for (const x of [-9.1,-12.65,9.1,12.65]) {
      windowBay(b, x, 0, 2.4, 1.8, 2.92);
      windowBay(b, x, 0, -0.94, 1.59, 1.66);
    }
    for (const x of [-5.79,-1.93,1.93,5.79]) column(b, x, 1.12, 1.78, 4.31);
    for (const x of [-3.86,0,3.86]) {
      archway(b, x, 1.36, 1.93, 6.08, 1.54, 8.53, 1.36);
      windowBay(b, x, 0, 1.96, 1.91, 3.37);
      windowBay(b, x, 1.48, -1.02, 1.93, 1.91);
    }
  });
  // Dark timber soffit, toothed frieze, and the rolled green roof edge.
  for (const [w, d, z, y] of [[30.88,22.26,-0.5,8.35],[15.18,25.56,-0.21,8.48]]) {
    b.box(relief, 0, y - 0.4, z, w - 0.97, 0.18, d - 0.94);
    b.box(0x513b30, 0, y - 0.09, z, w, 0.3, d);
    b.floor(wood, 0, z, w, d, y - 0.092, 2);
    for (const s of both) {
      const a = z + s * (d / 2 - 0.56);
      for (let i = 0.36; i < w - 0.5; i += 0.397)
        b.box(edge, i - w / 2, y - 0.28, a, 0.185, 0.19, 0.184);
      const v = z + s * (d / 2 - 0.38);
      const edgeAt = (t, u) => [u * (w / 2 - 0.43), y + 0.26 + 1.07 * t, v - s * 0.35 * sin(PI * t)];
      for (let i = 0; i < 7; i++) b.quad(0x458673, edgeAt(i / 7,-1), edgeAt(i / 7,1),
        edgeAt((i + 1) / 7,1), edgeAt((i + 1) / 7,-1));
      b.box(0x71a88b, 0, y + 1.29, v, w - 0.7, 0.095, 0.13);
    }
  }
  roof(b, 0, -0.5, 31.12, 22.52, 8.73, 2.94, 0x327865, 0x244d42);
  roof(b, 0, -0.21, 15.43, 25.82, 8.86, 2.59, 0x3e806e, 0x255947);
}

function chandelier(b, v) {
  b.lathe(brass, 0, v, 2.66, [[0.07,0],[0.45,0.29],[0.66,0.59],[0.71,0.73],
    [0.32,0.78],[0.11,1.26],[0.049,2.52]], 14);
  b.lathe('shard', 0, v, 2.69, [[0,0],[0.51,0.31],[0.61,0.48],[0.63,0.63]], 18);
  for (let i = 0; i < 12; i++) {
    const x = 0.79 * cos(tau * i / 12), z = 0.79 * sin(tau * i / 12);
    b.rod(brass, [0,3.49,v], [x,3.39,v + z], 0.046, 0.06, 5);
    b.rod(brass, [x,3.39,v + z], [x,3.61,v + z], 0.04, 0.066, 5);
    b.lathe('light', x, v + z, 3.57, [[0,0],[0.088,0.1],[0.026,0.3],[0,0.32]], 6);
    b.rod('shard', [x,3.38,v + z], [x,3.01,v + z], 0.052, 0.003, 5);
  }
}

function mirrorHall(b) {
  b.floor('porcelain', 0, 3.58, 8.87, 16.8, 0.122, 2.8);
  b.floor('rug', 0, 2.08, 5.28, 12.34, 0.144);
  // A low barrel vault with gold transverse ribs and silver mosaic spandrels.
  const point = (i, v, r = 0) => {
    const t = PI * i / 18;
    return [(4.42 - r) * cos(t), 3.22 + (1.89 - r) * sin(t), v];
  };
  for (let i = 0; i < 18; i++) {
    b.quad('shard', point(i, -4.79), point(i + 1,-4.79), point(i + 1,9.62), point(i,9.62), 0.57, 9);
    for (const v of [-4.7, 0, 4.65, 9.45]) b.quad(brass,
      point(i,v,0.024), point(i + 1,v,0.024), point(i + 1,v + 0.08,0.026), point(i,v + 0.08,0.026));
  }
  b.wall('shard', [-4.42,-4.78], [4.42,-4.78], -3.1, 8.55, 5, 5);
  b.wall('glass', [-1.5,-4.73], [1.5,-4.73], -1.64, 5.41);
  for (const s of both) {
    b.wall('shard', [4.394 * s,-4.8], [4.394 * s,9.64], -3.08, 6.34, 9, 4);
    b.wall('shard', [1.7 * s,9.57], [4.4 * s,9.57], -1.2, 5.99, 2, 3);
    b.box(brass, s * 4.31, 3.1, 2.4, 0.19, 0.17, 14.44);
    for (let i = 0; i <= 6; i++)
      b.box(brass, s * 4.34, -2.8, -4.72 + i * 2.35, 0.063, 5.97, 0.069);
    for (const v of [-3.5, 1.25, 5.95, 8.21]) {
      const y = b.level(s * 4.2, v) - b.datum + 2.24;
      b.rod(brass, [4.37 * s,y - 0.22,v], [4.02 * s,y,v], 0.052);
      b.ball('light', s * 4.02, y + 0.11, v, 0.104, 0.21, 0.1, 7);
    }
    // Fan pleated silk curtains and tie-backs at the end window.
    for (let j = 0; j < 11; j++) {
      const p = (n, x, y) => [s * (x + n * 0.098), y, -4.56 + n % 2 * 0.103];
      const k = j % 2 ? 0x955d47 : 0xb47c5b;
      b.quad(k, p(j,0.99,-2.61), p(j+1,0.99,-2.61), p(j+1,1.25,0.13), p(j,1.25,0.13));
      b.quad(k, p(j,1.25,0.13), p(j+1,1.25,0.13), p(j+1,0.24,3.83), p(j,0.24,3.83));
    }
    b.box(brass, s * 1.78, 0.045, -4.44, 1.14, 0.13, 0.09);
  }
  b.box(brass, 0, 3.76, -4.45, 4.68, 0.17, 0.19);
  chandelier(b, -1.5);
  chandelier(b, 5.15);
  const sofa = (u, v, angle, w) => b.turn(u, v, angle, () => {
    b.datum = b.level(0, 0);
    for (const s of both) {
      for (const t of both) b.box(wood, s * (w * 0.5 - 0.1), -0.13, t * 0.26, 0.087, 0.66, 0.087);
      b.box(wood, s * (w * 0.5 - 0.05), 0.51, 0, 0.11, 0.28, 0.69);
    }
    b.box(wood, 0, 0.41, 0, w, 0.14, 0.8);
    b.box(0x8c2935, 0, 0.55, 0, w - 0.2, 0.13, 0.71);
    b.box(wood, 0, 0.56, -0.39, w, 0.68, 0.11);
    b.box(0x952936, 0, 0.65, -0.33, w - 0.17, 0.51, 0.059);
    b.box(brass, 0, 1.24, -0.39, w, 0.041, 0.109);
    for (let j = 0; j < 5; j++) b.ball(brass, (j - 2) * w / 7, 0.91, -0.29, 0.026);
  });
  sofa(0, -4.05, 0, 2.65);
  for (const s of both) for (const v of [-2, 0.03, 3.96]) sofa(s * 3.6, v, s * PI / 2, 1.37);
}

export function shahvand(b) {
  b.at(green);
  b.datum = b.level(0, 12);
  facade(b);
  mirrorHall(b);
}
