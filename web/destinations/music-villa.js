import { beam } from '../architecture.js';
import { bay, columns } from './music-plan.js';

const sides = [-1, 1], { sin, cos, PI } = Math;

// Place a wall panel with local +z facing out of the building.
function panel(p, [x, z], [a, b], draw) {
  const w = Math.hypot(a - x, b - z);
  p.at((x + a) / 2, 0, (z + b) / 2, Math.atan2(z - b, a - x), () => draw(w));
}

function sash(p, x, y, w = 1.36) {
  p.box('shade', x, y - 0.06, 0.2, w + 0.19, 2.35, 0.08);
  p.wall('shutter', [x - w / 2, 0.25], [x + w / 2, 0.25], y, 2.21);
  for (const k of sides) {
    p.box('biscuit', x + k * (w / 2 + 0.08), y, 0.26, 0.11, 2.23, 0.14);
    p.box('stone', x + k * w / 2, y - 0.26, 0.29, 0.13, 0.16, 0.18);
  }
  for (const h of [y - 0.12, y + 2.22]) {
    p.box('biscuit', x, h, 0.28, w + 0.36, 0.12, 0.29);
    p.box('cream', x, h + 0.11, 0.28, w + 0.44, 0.06, 0.37);
  }
  p.box('glint', x, y + 2.18, 0.27, w * 0.93, 0.024, 0.045);
}

function wall(p, w, low = -1.7, top = 9.48) {
  p.box('ashlar', 0, low, 0, w + 0.025, top - low, 0.36);
  p.wall('ashlar', [-w / 2, 0.188], [w / 2, 0.188], low, top - low, w / 3.8, (top - low) / 3.8);
  for (const [y, h, d, key] of [[0.93, 0.09, 0.14, 'biscuit'], [1.02, 0.06, 0.18, 'cream'],
    [9.06, 0.18, 0.18, 'biscuit'], [9.24, 0.12, 0.31, 'cream'], [9.36, 0.27, 0.43, 'biscuit'],
    [9.63, 0.11, 0.52, 'cream'], [9.74, 0.065, 0.54, 'shade']]) {
    if (y >= low) p.box(key, 0, y, 0.16, w + d * 0.73, h, d + 0.1);
  }
}

function fanlight(p, y) {
  const point = (t, r, z) => [r * cos(t), y + 2.08 + r * sin(t), z];
  p.wall('pane', [-0.94, 0.207], [0.94, 0.207], y, 2.08);
  for (let j = 0; j < 16; j++) {
    const a = j * PI / 16, b = a + PI / 16;
    for (const [key, r, R, z] of [['pane', 0, 0.94, 0.208], ['walnut', 0.56, 0.64, 0.241],
      ['biscuit', 0.94, 1.065, 0.244], ['cream', 1.065, 1.12, 0.255]])
      p.quad(key, point(a, r, z), point(b, r, z), point(b, R, z), point(a, R, z));
    if (j % 4 === 0) p.rod('walnut', point(a, 0, 0.24), point(a, 0.95, 0.24), 0.029, 0.029, 4);
  }
  for (const x of [-1, -0.61, 0, 0.61, 1])
    p.box(Math.abs(x) === 1 ? 'biscuit' : 'mulberry', x, y, 0.26, 0.108, 2.1, 0.11);
  for (const h of [0.03, 0.59, 2.03]) p.box('walnut', 0, y + h, 0.251, 1.92, 0.069, 0.078);
  for (const k of sides) {
    p.box('walnut', k * 0.3, y, 0.25, 0.48, 0.57, 0.071);
    p.box('mulberry', k * 0.3, y + 0.06, 0.29, 0.37, 0.44, 0.033);
    for (const x of [0.14, 0.48])
      p.box('mulberry', k * x, y + 0.63, 0.245, 0.04, 1.43, 0.082);
  }
  p.box('cream', 0, y - 0.11, 0.32, 2.33, 0.14, 0.36);
}

function column(p, x, z, y, top, r) {
  p.lathe('chalk', x, z, y, [[1.45 * r, 0], [1.45 * r, 0.09], [1.27 * r, 0.15],
    [r, 0.23], [r * 0.88, top - y - 0.3], [r * 1.21, top - y - 0.2],
    [1.29 * r, top - y - 0.04]], 12);
  p.box('cream', x, top - 0.13, z, r * 2.8, 0.17, r * 2.8);
  for (const k of sides) {
    p.oval('biscuit', x + k * 1.18 * r, top - 0.2, z + r, r * 0.49, r * 0.49, 0.1, 10);
    p.oval('cream', x + k * 1.18 * r, top - 0.2, z + r + 0.101, r * 0.24, r * 0.24, 0.01, 8);
  }
}

// Carved sorna and dohol players flank the real garden door.
function musician(p, horn) {
  const stone = 'cream';
  p.disc('stone', 0, 0, -0.19, 0.58, 0.55, 0.33, 12);
  p.disc('biscuit', 0, 0, 0.14, 0.52, 0.51, 0.11, 12);
  for (const k of sides) {
    p.rod('stone', [0.17 * k, 0.28, 0], [0.14 * k, 1.09, 0], 0.1, 0.166);
    p.ball('stone', 0.17 * k, 0.3, 0.075, 0.11, 0.085, 0.185, 7);
    const hand = horn ? [0.053 * k, 1.78 + k * 0.023, 0.45 + k * 0.12] :
      [k * 0.4, k > 0 ? 1.16 : 1.46, 0.35];
    const elbow = [k * 0.4, horn ? 1.41 : 1.22, 0.2];
    p.rod(stone, [0.19 * k, 1.58, 0], elbow, 0.14, 0.1);
    p.rod(stone, elbow, hand, 0.11, 0.077);
    p.ball('chalk', ...hand, 0.08, 0.098, 0.09, 6);
  }
  p.lathe(stone, 0, 0, 0, [[0.34, 0.87], [0.26, 1.13], [0.31, 1.54], [0.24, 1.64], [0.1, 1.68]], 10, 0.71);
  p.lathe('biscuit', 0, 0, 0, [[0.28, 1.12], [0.29, 1.17], [0.28, 1.22]], 10, 0.74);
  p.ball(stone, 0, 1.824, 0.025, 0.165, 0.226, 0.17);
  p.ball(stone, 0, 1.81, 0.19, 0.031, 0.056, 0.041, 6);
  for (const k of sides) p.ball('shade', 0.062 * k, 1.864, 0.176, 0.026, 0.011, 0.012, 5);
  p.ball('chalk', 0, 2, 0, 0.191, 0.12, 0.182);
  if (horn) {
    p.rod('chalk', [0, 1.76, 0.18], [0, 1.8, 0.67], 0.036, 0.055);
    p.rod('biscuit', [0, 1.8, 0.67], [0, 1.825, 0.91], 0.055, 0.14, 10);
    p.oval('shade', 0, 1.825, 0.91, 0.113, 0.113);
  } else {
    p.at(0.1, 0.96, 0.34, 0.42, () => {
      p.oval('biscuit', 0, 0, -0.17, 0.385, 0.385, 0.34);
      p.oval('chalk', 0, 0, 0.173, 0.36, 0.36);
      for (let i = 0; i < 16; i++) {
        const pt = j => [0.387 * sin(j * PI / 8), 0.387 * cos(j * PI / 8), j % 2 ? 0.17 : -0.17];
        p.rod('cream', pt(i), pt(i + 1), 0.013, 0.013, 4);
      }
    }, 0, -0.46);
    p.rod('biscuit', [-0.4, 1.42, 0.35], [-0.5, 1.89, 0.54], 0.028);
  }
}

function portico(p) {
  for (const k of sides) {
    for (const [x, z] of columns) column(p, k * x, z, p.base(k * x, z) + 0.08, 4.29, 0.266);
    p.at(k * 2.7, p.base(k * 2.7, 6.09) + 0.22, 6.09, -k * 0.36, () => musician(p, k < 0));
    p.box('walnut', k * 1.78, -0.19, 5.57, 0.18, 3.56, 0.52);
    p.box('brass', k * 1.67, -0.19, 5.84, 0.062, 3.53, 0.055);
    // The pair of tall bronze fins framing the curved glass sunroom.
    p.box('shade', k * 1.48, 5.14, 8.73, 0.22, 5.1, 0.21);
    p.box('copper', k * 1.48, 9.87, 7.07, 0.22, 0.42, 3.55);
  }
  p.box('shade', 0, 3.34, 5.69, 3.96, 0.93, 0.4);
  p.box('brass', 0, 3.33, 10.16, 3.95, 0.95, 0.113);
  p.sign('museum', 0, 3.365, 10.223, 3.87, 0.875);
  p.at(0, 0, 5.34, PI, () => p.sign('exit', 0, 3.44, 0, 2.15, 0.56));
  // Keep the gentle treads shallow so the eye height still tracks the terrain.
  for (let i = 0; i < 3; i++)
    p.disc(i === 1 ? 'biscuit' : 'cream', 0, 5.76, -0.16, 2.1 - i * 0.16, 1.58 - i * 0.32, 0.36 + i * 0.05, 32);
  p.disc('cream', 0, 5.6, 4.28, 4.79, 4.79, 0.97, 36);
  p.disc('biscuit', 0, 5.6, 4.39, 4.86, 4.86, 0.17, 36);
  p.disc('shade', 0, 5.6, 4.61, 4.9, 4.9, 0.1, 36);
  p.disc('biscuit', 0, 5.6, 4.73, 4.96, 4.96, 0.39, 36);
  p.disc('chalk', 0, 5.6, 5.17, 5.05, 5.05, 0.09, 36);
  p.ring('cream', 0, 5.6, 4.279, 4.79, 4.79, 4.79, 18, 0, PI);
  p.lathe('cream', 0, 5.6, 5.91, [[4.8, 0], [5, 0], [5.06, 0.12], [4.8, 0.12]], 40);
  for (let j = 0; j <= 38; j++) {
    const t = PI * j / 38;
    p.lathe('cream', 4.9 * cos(t), 5.6 + 4.9 * sin(t), 5.24,
      [[0.101, 0], [0.114, 0.22], [0.054, 0.46], [0.097, 0.68]], 6);
  }
  for (let i = 0; i < 18; i++) {
    const pt = (j, z) => [2.26 * cos(j * PI / 18), 7.65 + 1.91 * sin(j * PI / 18), z];
    const a = pt(i, 8.65), b = pt(i + 1, 8.65);
    p.quad('patina', a, b, pt(i + 1, 5.75), pt(i, 5.75));
    p.quad('pane', a, b, [0, 7.65, 8.65], [0, 7.65, 8.65]);
    p.rod('brass', a, b, 0.043, 0.043, 4);
  }
  p.wall('pane', [-2.26, 8.65], [2.26, 8.65], 5.2, 2.45);
  for (const x of [-2.26, 2.26]) p.wall('pane', [x, 5.7], [x, 8.65], 5.2, 2.45);
  for (let j = -2; j <= 2; j++) p.box('stone', j * 1.11, 5.2, 8.69, 0.102, 2.48, 0.054);
  p.box('stone', 0, 7.58, 8.68, 4.52, 0.116, 0.056);
}

export function villa(p) {
  // The villa is two storeys over the garden. Build just a shell above the
  // public exhibition floor, with a longer, narrower archive wing behind it.
  p.box('stone', 0, 9.39, -0.825, 25.75, 0.28, 12.98);
  p.box('stone', 0, 9.39, -11.8, 10.77, 0.28, 9.26);
  p.floor('cream', 0, -0.825, 25.6, 12.85, 4.58);
  p.floor('cream', 0, -11.8, 10.6, 9.12, 4.42);
  p.floor('cream', 13.95, 0, 3.4, 4.6, 4.58);
  p.at(0, 0, 5.6, 0, () => wall(p, 3.66, 3.3));
  for (const k of sides) {
    p.at(k * 7.315, 0, 5.6, 0, () => wall(p, 10.97));
    for (const x of [4.45, 6.45])
      for (const h of [1.49, 6.13]) p.at(k * x, 0, 5.6, 0, () => sash(p, 0, h));
    // The matched shallow bows each have three facets of louvred timber.
    const bow = [[-2.52, 5.6], [-0.88, 6.39], [0.88, 6.39], [2.52, 5.6]]
      .map(([u, v]) => [k * 10 + u, v]);
    for (let i = 1; i < bow.length; i++) panel(p, bow[i - 1], bow[i], w => {
      wall(p, w);
      for (const h of [1.49, 6.13]) sash(p, 0, h, 1.13);
    });
    p.floor('biscuit', k * 10, 5.98, 4.8, 1.08, 9.55);
    p.at(k * 7.475, 0, -7.25, PI, () => {
      wall(p, 10.65);
      for (const x of [-1.4, 1.4]) for (const h of [1.5, 6.1]) sash(p, x, h);
    });
    p.at(k * 5.3, 0, -11.75, k * PI / 2, () => {
      wall(p, 9);
      for (const x of [-2.6, 0, 2.6]) for (const h of [1.5, 6.1]) sash(p, x, h);
    });
  }
  p.at(0, 0, -16.25, PI, () => {
    wall(p, 10.6);
    for (const x of [-3.6, -1.18, 1.18, 3.6]) for (const h of [1.58, 6.1]) sash(p, x, h);
  });
  p.at(-12.8, 0, -0.825, -PI / 2, () => {
    wall(p, 12.85);
    for (const x of [-4.7, -2.35, 0, 2.35, 4.7]) for (const h of [1.51, 6.1]) sash(p, x, h);
  });
  const east = [[12.8, 5.6], ...bay, [12.8, -7.25]];
  for (let i = 1; i < east.length; i++) panel(p, east[i - 1], east[i], w => {
    wall(p, w);
    if (i > 1 && i < 5) {
      p.box('biscuit', 0, 4.28, 0.28, w + 0.42, 0.48, 0.54);
      p.box('cream', 0, 4.75, 0.32, w + 0.51, 0.13, 0.68);
      for (const y of [0.96, 5.19]) fanlight(p, y);
    } else for (const y of [1.48, 6.15]) sash(p, 0, y, 1.02);
  });
  for (const [x, z] of bay) column(p, x + 0.15, z, p.base(x, z), 4.33, 0.22);
  for (const y of [4.58, 9.58]) for (let i = 1; i < bay.length; i++) {
    const a = bay[i - 1], b = bay[i];
    p.quad('cream', [12.6, y, a[1]], [a[0], y, a[1]], [b[0], y, b[1]], [12.6, y, b[1]]);
  }
  portico(p);
}

// Wide plaster arches on both sides of the entrance gallery.
export function interior(p) {
  for (const [x, z, w, d] of [[0, -0.825, 25.5, 12.8], [0, -11.74, 10.56, 9.02]])
    p.floor('parquet', x, z, w, d, 0.18, 3.2);
  for (let i = 1; i < bay.length; i++) {
    const a = bay[i - 1], b = bay[i];
    p.quad('parquet', [12.7, 0.18, a[1]], [a[0], 0.18, a[1]],
      [b[0], 0.18, b[1]], [12.7, 0.18, b[1]]);
  }
  for (const k of sides) {
    for (const z of [-6.46, -0.86, 4.68]) {
      const x = 3 * k;
      column(p, x, z, p.base(x, z) + 0.12, 3.02, 0.23);
      p.box('biscuit', x, 2.92, z, 0.75, 0.13, 0.74);
    }
    p.at(k * 3, 0, 0, PI / 2, () => {
      for (const x of [-1.91, 3.66]) {
        const pt = (t, z, d = 0) => [x + 2.71 * cos(t), 3 + (1.13 + d) * sin(t), z];
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * PI, b = a + PI / 16;
          p.quad('chalk', pt(a, 0.19), pt(b, 0.19), pt(b, -0.19), pt(a, -0.19));
          for (const d of sides) {
            const u = pt(a, 0.19 * d), v = pt(b, 0.19 * d);
            p.quad('cream', u, v, [v[0], 4.58, v[2]], [u[0], 4.58, u[2]]);
            beam(p, 'gold', pt(a, d * 0.205, 0.1), pt(b, d * 0.205, 0.1), 0.045, 0.045);
          }
        }
      }
    });
    p.at(k * 2.99, 0, 1.94, -k * PI / 2, () => {
      p.box('brass', 0, 3.48, 0.173, 2.49, 0.58, 0.112);
      for (const u of sides) p.box('brass', u, 4.06, 0.181, 0.034, 0.5, 0.034);
      p.sign(k < 0 ? 'strings' : 'drums', 0, 3.52, 0.24, 2.42, 0.5);
    });
  }
  p.box('cream', 0, 3.1, -7.25, 4.33, 1.5, 0.42);
  p.sign('sound', 0, 3.34, -7.02, 3.15, 0.69);
  // Suspended brass rings echo the frets and strings of the instrument hall.
  for (const z of [-3.68, 1.94]) {
    for (const r of [0.76, 1.08]) {
      const y = r > 1 ? 3.72 : 3.49;
      p.lathe('brass', 0, z, y, [[r, 0], [r, 0.096], [r - 0.058, 0.096]], 24);
      p.ring('glint', 0, z, y, r, r, 0.055, 24);
      for (let i = 0; i < 6; i++) {
        const x = r * cos(i * PI / 3), v = z + r * sin(i * PI / 3);
        p.rod('brass', [x, y, v], [x, 4.57, v], 0.013, 0.013, 4);
      }
    }
    p.floor('lampPool', 0, z, 5.5, 5.5, 0.196);
  }
}
