import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { gate, statue, windows, kiosk, sides } from './bamland-plan.js';
import { black, teak, gold, cream, pine, oak, walnut, wine } from './bamland-kit.js';

const { cos, sin } = Math;

// The projecting red and ivory characters are visible edge-on from the walk.
const strokes = [
  [[0, 0, 0, 1, 0.65, 1, 0.87, 0.85, 0.87, 0.67, 0.68, 0.53, 0, 0.53],
    [0.68, 0.53, 1, 0.35, 1, 0.18, 0.73, 0, 0, 0]],
  [[0, 0, 0.5, 1, 1, 0]],
  [[0, 0, 0, 1, 0.5, 0.42, 1, 1, 1, 0]],
  [[0, 1, 0, 0, 1, 0]],
  [[0, 0, 0.5, 1, 1, 0]],
  [[0, 0, 0, 1, 1, 0, 1, 1]],
  [[0, 0, 0, 1, 0.48, 1, 0.8, 0.87, 1, 0.61, 1, 0.39, 0.8, 0.13, 0.48, 0, 0, 0]],
];

function lettering(b) {
  for (const [i, runs] of strokes.entries()) {
    const material = i < 3 ? 0xdf311f : cream;
    for (const line of runs) for (let j = 2; j < line.length; j += 2) {
      const dx = (line[j] - line[j - 2]) * 1.21, dy = (line[j + 1] - line[j - 1]) * 1.59;
      const r = 0.108 / Math.hypot(dx, dy);
      const p = (t, u, z) => [(i - 3) * 1.66 - 0.6 + 1.21 * line[j - 2] + t * dx + dy * u * r,
        5.34 + 1.59 * line[j - 1] + t * dy - dx * u * r, z];
      b.quad(material, p(0, -1, 1), p(0, 1, 1), p(1, 1, 1), p(1, -1, 1));
      for (const s of sides)
        b.quad(material, p(0, s, 0.65), p(0, s, 1), p(1, s, 1), p(1, s, 0.65));
      for (const end of [0, 1])
        b.quad(material, p(end, -1, 0.65), p(end, 1, 0.65), p(end, 1, 1), p(end, -1, 1));
    }
  }
}

function lantern(b, x, z) {
  b.fixed(x, z, () => {
    b.lathe(black, x, z, 0, [[0.22, 0], [0.19, 0.37], [0.1, 0.52], [0.06, 3.92], [0, 4.12]], 7);
    const u = x - Math.sign(x) * 0.56;
    beam(b, black, [x, 3.79, z], [u, 3.79, z], 0.07);
    beam(b, black, [x, 3.46, z], [u, 3.79, z], 0.042);
    b.box('light', u, 3.01, z, 0.39, 0.56, 0.39);
    b.box(black, u, 2.98, z, 0.49, 0.065, 0.49);
    b.lathe(black, u, z, 3.58, [[0.41, 0], [0.063, 0.16], [0, 0.28]], 8);
    for (const s of sides) for (const j of sides) {
      const v = z + 0.2 * s;
      b.box(black, u + 0.199 * j, 3.02, v, 0.024, 0.58, 0.024);
      beam(b, black, [u + j * 0.19, 3.03, v], [u - j * 0.19, 3.56, v], 0.024);
    }
    b.halo(u, 3.27, z);
  });
  b.floor('lampPool', x, z, 7, 7, 0.038);
}

function portal(b, d) {
  b.at(gate);
  b.paving(0, 0, 18.7, 39.6);
  b.at(gate, true);
  d.at(gate);
  for (const s of sides) {
    const x = s * 7.7;
    for (const k of sides) {
      b.wall('bond', [x + 1.066 * k, -2.199], [x + 1.066 * k, 2.199], 0, 8.18, 2.05, 4);
      b.wall('bond', [x - 1.065, 2.204 * k], [x + 1.065, 2.204 * k], 0, 8.18, 1, 4);
      d.fixed(x, k * 3.08, () => {
        d.box(walnut, x, 0, k * 3.08, 2.19, 0.56, 1.46);
        d.box(0x466331, x, 0.55, k * 3.08, 2.11, 0.34, 1.38);
        for (let j = -4; j <= 4; j++)
          d.bead(j % 3 ? 0xe34954 : 0xffc763, x + 0.2 * j, 0.94, k * 3.31, 0.117, 0.13, 0.21, 4);
      });
      lantern(d, s * 5.85, k * 8);
    }
    b.box(walnut, x, 8.16, 0, 2.23, 0.15, 4.48);
    b.sign(s < 0 ? 'lake' : 'entry', x, 2.47, 2.24, 1.97, 0.63);
    for (let j = -2; j <= 2; j++) d.box(teak, x + j * 0.36, 0, 2.275, 0.092, 1.37, 0.18);
  }
  b.box(walnut, 0, 5.41, 0, 13.42, 1.36, 1.31);
  b.floor(teak, 0, 0, 13.44, 1.35, 5.4);
  b.box('light', 0, 5.37, 0.65, 13.32, 0.04, 0.063);
  for (let i = 0; i < 8; i++) b.box(teak, 0, 5.44 + 0.164 * i, 0.67, 13.38, 0.13, 0.07);
  lettering(b);
  b.sign('entry', 0, 6.09, -0.69, 4.85, 1.19, -1);
}

function boutiques(b) {
  b.at(windows);
  // The awnings of the original bays stop at y=3.33. Leave the existing
  // second-storey bands, entrance gap and pedestrians' route in front clear.
  for (const s of sides) {
    const x = 4.12 * s;
    b.pot(8.44 * s, 1.33);
    b.box(s < 0 ? walnut : pine, x, 0, 0.62, 6.32, 2.93, 0.23);
    b.box(black, x, 0, 1.07, 6.32, 0.4, 1.1);
    b.box(black, x, 2.4, 1.1, 6.32, 0.54, 1.07);
    b.sign(s < 0 ? 'bag' : 'gems', x, 2.67, 1.664, 2.7, 0.51);
    b.wall('clear', [x - 3.11, 1.625], [x + 3.11, 1.625], 0.39, 2);
    for (const a of [-3.1, -1.05, 1.05, 3.1]) b.box(gold, x + a, 0.38, 1.61, 0.067, 2.06, 0.085);
    for (const y of [0.41, 1.38, 2.34]) {
      b.box(oak, x, y, 1.13, 6.19, 0.057, 0.93);
      b.box('light', x, y, 1.596, 6.15, 0.022, 0.018);
    }
    for (let row = 0; row < 2; row++) for (let i = -2; i <= 2; i++) {
      const u = x + i * 1.17, y = 0.48 + 0.97 * row;
      b.fixed(u, 1.17, () => {
        if (s < 0) {
          const hide = [0xda8049, pine, wine, teak, 0xdbc092][(i + 2 + 3 * row) % 5];
          b.box(hide, u, y + 0.026, 1.19, 0.65, 0.41, 0.27);
          b.box(walnut, u, y + 0.26, 1.33, 0.62, 0.15, 0.046);
          b.box(gold, u, y + 0.24, 1.37, 0.104, 0.087, 0.032);
          for (let n = 0; n < 6; n++) {
            const p = j => [u + 0.18 * cos(j * tau / 12), y + 0.43 + 0.21 * sin(j * tau / 12), 1.23];
            beam(b, hide, p(n), p(n + 1), 0.035);
          }
        } else {
          b.lathe(black, u, 1.14, y, [[0.27, 0], [0.31, 0.32], [0.14, 0.48],
            [0.13, 0.65], [0, 0.65]], 8, 0.62);
          for (const j of sides) b.rod(gold, [u + j * 0.172, y + 0.53, 1.25],
            [u, y + 0.24, 1.355], 0.014, 0.014, 4);
          b.bead(i % 2 ? 0x27d9d4 : gold, u, y + 0.21, 1.37, 0.053, 0.084, 0.04);
        }
      });
    }
  }
}

function donutto(b) {
  b.at(kiosk, true);
  b.box(black, 0, 0, -1.01, 6.4, 2.95, 0.39);
  b.box(oak, 0, 0.34, -0.79, 6.21, 2.54, 0.11);
  b.box(black, 0, 2.88, 0.17, 6.68, 0.23, 3.34);
  b.floor(walnut, 0, 0.17, 6.68, 3.34, 2.874);
  for (const s of sides) {
    b.box(black, 3.09 * s, 0, 0, 0.23, 2.94, 2.34);
    b.box(black, 3.09 * s, 0, 1.1, 0.16, 2.95, 0.16);
    b.box(gold, 3.09 * s, 0.04, 1.192, 0.055, 2.68, 0.035);
  }
  b.sign('coffee', 0, 1.52, -1.22, 3.4, 0.79, -1);
  b.box(black, 0, 2.79, 1.73, 3.84, 0.94, 0.23);
  b.sign('donutto', 0, 3.25, 1.861, 3.8, 0.92);
  b.sign('coffee', -0.57, 2.13, -0.714, 2.62, 0.61);
  b.box(black, 0, 0, 0.79, 6.22, 0.35, 0.82);
  b.box(black, 0, 1.22, 0.79, 6.22, 0.089, 0.84);
  b.wall('clear', [-3.03, 1.19], [3.03, 1.19], 0.32, 0.96);
  for (const s of sides) {
    b.box(black, s * 1.42, 0.26, 1.19, 0.076, 0.99, 0.06);
    b.box(black, s * 1.66, 2.54, 0.6, 0.024, 0.34, 0.024);
    b.lathe(black, s * 1.66, 0.6, 2.31, [[0.286, 0], [0.18, 0.2], [0, 0.26]], 8);
    b.bead('light', s * 1.66, 2.31, 0.6, 0.131, 0.083);
    b.halo(s * 1.66, 2.28, 0.6);
  }
  for (let row = 0; row < 2; row++) {
    const y = 0.36 + row * 0.44;
    b.box(gold, 0, y, 0.73, 6.12, 0.036, 0.87);
    b.box('light', 0, y, 1.17, 6.06, 0.036, 0.022);
    for (let i = 0; i < 11; i++) {
      const x = 0.535 * (i - 5);
      b.lathe(teak, x, 0.913, y + 0.04, [[0.159, 0], [0.191, 0.068]], 8);
      b.lathe([0xf19aac, walnut, cream, 0xa2c458][(i + row) % 4], x, 0.913, y + 0.108,
        [[0.192, 0], [0.144, 0.052], [0.063, 0.038], [0.045, -0.02]], 8);
    }
  }
  b.box(black, 1.79, 0.4, -0.44, 1.29, 1.43, 0.56);
  for (let i = 0; i < 4; i++) b.lathe(cream, 1.43 + i * 0.23, -0.38, 1.84,
    [[0.052, 0], [0.071, 0.114]], 7);
  for (const s of sides) {
    const x = 5.04 * s;
    b.fixed(x, 0.1, () => {
      b.lathe(black, x, 0.1, 0, [[0.3, 0], [0.06, 0.11], [0.06, 0.77], [0.46, 0.77],
        [0.46, 0.83], [0, 0.83]], 10);
      b.lathe(cream, x, 0.1, 0.83, [[0.063, 0], [0.081, 0.149]], 7);
      for (const j of sides) {
        b.box(black, x + 0.73 * j, 0.47, 0.1, 0.47, 0.088, 0.49);
        b.box(black, x + 0.91 * j, 0.49, 0.1, 0.065, 0.41, 0.49);
        for (const k of sides) b.box(black, x + 0.73 * j, 0, 0.1 + k * 0.19, 0.34, 0.48, 0.045);
      }
    });
  }
}

export function north(b, d) {
  portal(b, d);
  boutiques(d);
  donutto(d);
}

export function sculpture(b, d) {
  b.at(statue);
  d.at(statue);
  b.paving(0, 0, 18.9, 15.4);
  b.at(statue, true);
  b.box(cream, 0, 0, 0, 4.53, 0.37, 2.66);
  b.box(black, 0, 0.38, 0, 4.23, 0.083, 2.4);
  b.sign('human', 0, 0.223, 1.341, 1.04, 0.268);
  // Polygonal sheet-metal figure at the junction of the two south walks.
  // Unequal height palms, head tipped back and the weight on the right foot.
  function form(sections) {
    const p = ([x, y, z, a, r], i) => [x + a * cos(i * tau / 7), y, z + r * sin(i * tau / 7)];
    for (let j = 1; j < sections.length; j++) for (let i = 0; i < 7; i++) {
      const lo = sections[j - 1], hi = sections[j];
      b.quad('bronze', p(lo, i), p(lo, i + 1), p(hi, i + 1), p(hi, i));
    }
  }
  form([[0, 3.34, 0, 0.47, 0.35], [0, 3.82, 0, 0.62, 0.47], [-0.08, 4.25, 0, 0.43, 0.34],
    [0, 4.79, 0.07, 0.62, 0.49], [0, 5.27, -0.12, 0.79, 0.38], [0, 5.45, -0.18, 0.24, 0.23],
    [0, 5.61, -0.1, 0.21, 0.26], [0, 5.87, -0.19, 0.31, 0.38], [0, 6.11, -0.4, 0.2, 0.22],
    [0, 6.21, -0.39, 0, 0]]);
  for (const s of sides) {
    form([[0.89 * s, 0.46, 0.16, 0.39, 0.69], [0.88 * s, 0.69, 0.17, 0.32, 0.62],
      [0.86 * s, 0.96, 0, 0.21, 0.25], [0.77 * s, 1.62, -0.12, 0.31, 0.29],
      [0.66 * s, 2.09, 0, 0.26, 0.25], [0.51 * s, 3.09, -0.12, 0.4, 0.39],
      [0.33 * s, 3.65, 0, 0.38, 0.4], [0.23 * s, 3.86, 0, 0.28, 0.28]]);
    const y = 7.04 + s * 0.17;
    form([[0.49 * s, 5.02, 0, 0.22, 0.26], [0.75 * s, 5.43, -0.13, 0.28, 0.26],
      [1.01 * s, 6.07, 0.08, 0.19, 0.2], [1.19 * s, 6.32, 0.15, 0.22, 0.2],
      [1.41 * s, y, 0.21, 0.12, 0.12], [1.76 * s, y + 0.06, 0.26, 0.37, 0.2],
      [1.82 * s, y + 0.19, 0.26, 0.38, 0.15], [2.26 * s, y + 0.29, 0.23, 0, 0]]);
    d.box('light', 1.53 * s, 0.464, 0.86, 0.35, 0.044, 0.17);
    d.halo(s * 1.53, 0.55, 0.86);
    lantern(d, s * 4.1, 4.1);
    d.fixed(s * 6.7, 0, () => {
      d.box(cream, s * 6.7, 0, 0, 2.92, 0.44, 1.8);
      d.box(0x49743d, s * 6.7, 0.47, -0.27, 2.7, 0.42, 1.16);
      d.box(teak, s * 6.7, 0.44, 0.62, 2.9, 0.076, 0.58);
    });
  }
}
