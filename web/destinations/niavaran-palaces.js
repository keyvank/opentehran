import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { tau } from '../plaza.js';
import { pavilion, palace } from './niavaran-plan.js';
import { arch, basin, pendant, sash, cream, gold, iron, rose, sides, stone, turn, wood } from './niavaran-kit.js';

const biscuit = '#e8c586', lead = '#435259';

function corinthian(b, x, z, y, h) {
  b.box(cream, x, y, z, 0.46, 0.74, 0.46);
  b.lathe('#fffaf0', x, z, y, [[0.32, 0.73], [0.32, 0.8], [0.225, 0.85],
    [0.178, 0.96], [0.143, h - 0.34], [0.235, h - 0.3], [0.285, h - 0.12]], 10, 1, 0.115);
  b.box(cream, x, y + h - 0.12, z, 0.63, 0.12, 0.63);
  for (const s of sides) {
    b.rod(stone, [x + 0.235 * s, y + h - 0.19, z - 0.3],
      [x + 0.235 * s, y + h - 0.19, z + 0.3], 0.093, 0.093, 6);
    b.rod(cream, [x, y + h - 0.49, z + 0.155],
      [x + 0.226 * s, y + h - 0.19, z + 0.24], 0.046, 0.079, 5);
  }
}

// Cut-brick pediments on the angled faces. Projecting courses catch the
// light at pedestrian distance; the patterned grille is a perforated sheet.
function pediment(b, w) {
  const r = w * 0.45;
  sash(b, 0, 0.51, 0.055, 1.68, 2.85, true);
  for (const s of sides) {
    b.box(biscuit, s * 1.02, 0.42, 0.08, 0.18, 3.08, 0.18);
    for (const y of [3.69, 3.84])
      beam(b, y < 3.8 ? '#bd9054' : biscuit, [0, y + 0.68, 0.158], [s * r, y, 0.158], 0.19, 0.115);
  }
  b.box(biscuit, 0, 3.49, 0.08, w - 0.36, 0.16, 0.34);
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    b.rod(biscuit, [0, 4.52, 0.21], [0.275 * Math.cos(a), 4.52 + 0.275 * Math.sin(a), 0.23],
      0.05, 0.093, 5);
  }
  b.ball(gold, 0, 4.52, 0.234, 0.113, 0.113, 0.073, 6);
  for (let i = 0; i < 7; i++)
    b.box(cream, (i - 3) * 0.288, 3.38, 0.13, 0.106, 0.11, 0.14);
}

function kiosk(b) {
  const outline = [[-10.5, -10.2], [-10.5, 8.45], [-8.45, 10.5], [-5.55, 10.5],
    [-3.5, 8.45], [-3.5, 7.6], [3.5, 7.6], [3.5, 8.45], [5.55, 10.5],
    [8.45, 10.5], [10.5, 8.45], [10.5, -10.2]];
  polygon(b, cream, outline, 5.19, 1);
  polygon(b, cream, outline, 10.91, 1);
  outline.forEach(([x, z], i) => {
    const [u, v] = outline[(i + 1) % outline.length], w = Math.hypot(u - x, v - z);
    b.at((x + u) / 2, (z + v) / 2, Math.atan2(v - z, u - x), f => {
      if (i !== 5) {
        f.wall('buffs', [-w / 2, 0], [w / 2, 0], 0.29, 4.7, w / 1.46, 3.24);
        f.box(stone, 0, -1.6, 0, w + 0.03, 1.98, 0.13);
        if (w > 2 && w < 4) pediment(f, w);
        if (w > 12) {
          const n = i === 11 ? 5 : 4;
          for (let j = 0; j < n; j++)
            f.at((j - n / 2 + 0.5) * w / n, 0, 0, g => {
              if ((!i && j === 3) || (i === 10 && j === 0)) pediment(g, 3.25);
              else sash(g, 0, 1.06, 0.07, 1.95, 2.76);
              for (const s of sides) g.box(biscuit, s * 1.39, 0.4, 0, 0.21, 4.58, 0.25);
            });
        }
      }
      f.box(biscuit, 0, 4.93, 0, w + 0.09, 0.26, 0.29);
      f.wall('grille', [-w / 2, 0], [w / 2, 0], 5.26, 0.86, Math.max(1, Math.round(w / 0.89)));
      for (const y of [5.23, 6.12]) f.box(iron, 0, y, 0, w + 0.05, 0.064, 0.075);
      f.box(cream, 0, 10.7, 0, w + 0.22, 0.23, 0.48);
      f.box(rose, 0, 10.93, 0, w + 0.24, 0.44, 0.57);
      for (let j = 0; j < w; j += 1.27) f.box('#823935', j - w / 2, 10.92, 0.29, 0.05, 0.45, 0.09);
    });
  });
  // The colonnade continues around the corners, independently of the
  // narrower upper hall. Six square brick piers and 26 plaster shafts.
  for (const s of sides) {
    for (const [x, z] of [[10.34, 8.36], [8.4, 10.34], [5.62, 10.34], [3.57, 8.38],
      [3.57, 7.54], [1.75, 7.54], [10.36, 5.08], [10.36, 2], [10.36, -4],
      [10.36, -7], [7.03, -10.06], [4.23, -10.06], [1.41, -10.06]])
      corinthian(b, x * s, z, 5.19, 5.53);
    for (const z of [-10.03, -1, 7.42]) b.box(biscuit, s * (z > 7 ? 7 : 10.28), 5.19, z, 0.51, 5.52, 0.51);
    corinthian(b, s * 1.75, 7.45, -1.01, 5.95);
    b.box(cream, s * 2.49, -1.55, 5.04, 2.21, 6.5, 0.21);
    b.box(cream, s * 3.48, -1.55, -0.02, 0.17, 6.53, 10.42);
    b.box(cream, s * 3.48, -1.55, 6.74, 0.17, 6.53, 3.47);
    sash(b, s * 2.45, 0.14, 5.192, 1.54, 2.86);
    pendant(b, s * 7.04, 10.87, 8.78, 1.22);
    pendant(b, s * 8.83, 10.87, 1.98, 1.22);
  }
  b.box(cream, 0, 3.29, 5.04, 2.84, 1.68, 0.21);
  b.box(iron, 0, 3.12, 5.19, 2.88, 0.21, 0.3);
  for (const s of sides) b.box(iron, s * 1.35, -1.35, 5.18, 0.14, 4.56, 0.25);
  b.sign(0, 0, 3.57, 5.22, 3.48);
  b.floor(cream, 0, 6.32, 7.05, 2.7, 4.95);
  b.box(cream, 0, 5.19, -1.19, 14.15, 5.63, 12.21);
  for (const angle of [0, turn, 2 * turn, -turn]) b.at(0, -1.19, angle, f => {
    const z = Math.abs(angle) === turn ? 7.12 : 6.15;
    for (const x of [-4.26, 0, 4.26]) {
      sash(f, x, 5.24, z, x ? 2 : 2.72, x ? 3.22 : 3.65);
      f.box(gold, x, 9.02, z, 1.92, 0.074, 0.19);
      for (let i = -4; i <= 4; i++)
        f.rod(biscuit, [x, 9.08, z + 0.055], [x + 0.23 * i, 9.85 - 0.144 * Math.abs(i), z + 0.055],
          0.047, 0.086, 5);
    }
  });
  for (const y of [4.94, 10.9]) pendant(b, 0, y, 6.91, 1);
  // Folded red metal hips and two independent faceted caps.
  for (const s of sides) {
    const a = s > 0 ? 7.64 : -10.28;
    b.quad(rose, [-10.64, 11.29, a], [10.64, 11.29, a], [4.9, 13.42, -1.3], [-4.9, 13.42, -1.3]);
    b.quad(rose, [10.64 * s, 11.29, -10.28], [10.64 * s, 11.29, 7.64],
      [4.9 * s, 13.42, -1.3], [4.9 * s, 13.42, -1.3]);
    for (let x = -4; x <= 4; x++)
      b.rod('#8f4547', [x, 11.31, a], [x, 13.43, -1.3], 0.028, 0.028, 4);
    const p = i => [7 * s + 3.87 * Math.cos(tau * (i + 0.5) / 8), 11.28,
      7 + 3.87 * Math.sin(tau * (i + 0.5) / 8)];
    for (let i = 0; i < 8; i++) {
      const apex = [7 * s, 12.96, 7];
      b.quad(rose, p(i), p(i + 1), apex, apex);
      b.rod('#913e3c', p(i), apex, 0.04, 0.04, 4);
    }
  }
  b.box(biscuit, -4, 12.2, -2, 0.81, 2.24, 0.81);
  b.box(iron, -4, 14.44, -2, 1.02, 0.12, 1.02);
  // Accessible central hall. The display cases face the visitor across
  // the marble basin; specimens stand on low brass risers.
  b.box(cream, 0, -1.26, -4.92, 7, 6.3, 0.26);
  b.panel(0, 0, 1.01, -4.71, 3.72, 2.94);
  pendant(b, 0, 5.16, 0, 1.92);
  for (const s of sides) {
    b.box(wood, s * 2.95, -0.4, -0.95, 0.83, 1.23, 3.48);
    b.box('clear', s * 2.95, 0.83, -0.95, 0.83, 1.16, 3.48);
    b.box(gold, s * 2.95, 1.99, -0.95, 0.84, 0.038, 3.49);
    for (const z of [0.03, -0.95, -1.93]) {
      b.lathe(s > 0 ? '#21787a' : gold, s * 2.95, z, 0.83,
        [[0.13, 0], [0.22, 0.19], [0.25, 0.41], [0.092, 0.54], [0.12, 0.73 + z * 0.112]], 10);
    }
  }
  basin(b, 0, 0, 1.09, 0.49);
}

export function ahmadShahi(yard) {
  yard.at(pavilion, kiosk);
  yard.floor(pavilion, b => {
    b.floor('porcelain', 0, 1.35, 7.01, 12.9, 0.117, 3.4);
    for (let i = 0; i < 8; i++)
      b.box('carved', 0, 0.022, 7.87 + i * 0.564, 4.54, 0.21 - i * 0.012, 0.53);
  });
}

function gable(b, w, base, peak, z) {
  const tip = [0, peak, z];
  b.quad(lead, [-w, base, z], [w, base, z], tip, tip);
  for (const s of sides) beam(b, iron, [s * (w + 0.15), base, z], tip, 0.35, 0.18);
  for (let x = -w + 0.42; x < w; x += 0.56)
    b.box('#384449', x, base, z + 0.03, 0.042, (peak - base) * (1 - Math.abs(x) / w), 0.065);
  for (const [r, key, d] of [[0.59, '#798382', 0.1], [0.45, iron, 0.15]]) {
    b.rod(key, [0, base + 1.87, z + d], [0, base + 1.87, z + d + 0.05], r, r, 18);
    b.ball(key, 0, base + 1.87, z + d + 0.04, r, r, 0.016, 12);
  }
}

// The front court is uphill (local -z). The rear wall's stone basement
// absorbs the several metres of fall without tilting the roof or the orsi.
function qajar(b) {
  for (const [x, w, d, h] of [[0, 7.4, 10.7, 12.7], [-29.6, 4.9, 10.8, 10.9],
    [29.6, 4.9, 10.8, 10.9], [16, 8.7, 8.94, 10.7], [-16, 8.7, 8.94, 10.7]]) {
    const middle = !x, end = Math.abs(x) > 25;
    b.at(x, 0, 0, f => {
      if (middle) {
        f.box(cream, 0, 6.54, 0, w * 2, h - 6.54, d * 2);
        f.box(cream, 0, -2, 8.47, 14.8, 8.6, 4.46);
        f.box(cream, 0, 5.24, -10.41, 14.8, 1.32, 0.58);
        f.box(cream, 0, -1, -10.41, 7.14, 6.25, 0.58);
        f.box(stone, 0, -3, 8.51, 14.9, 2.62, 4.49);
        f.floor(cream, 0, 0, 14.8, 21.4, 6.54);
      } else {
        f.box(stone, 0, -3.1, 0, w * 2 + 0.1, 5.14, d * 2 + 0.1);
        f.box(cream, 0, 2.04, 0, w * 2, h - 2.04, d * 2);
      }
      f.box(iron, 0, h, 0, 2 * w + 0.6, 0.35, 2 * d + 0.72);
      for (const s of sides) {
        if (middle || end) {
          const rise = middle ? 4.34 : 3;
          f.quad(lead, [s * (w + 0.4), h + 0.29, -d - 0.3], [s * (w + 0.4), h + 0.29, d + 0.3],
            [0, h + 0.3 + rise, d + 0.3], [0, h + 0.3 + rise, -d - 0.3]);
          f.at(0, s * (d + 0.3), s < 0 ? Math.PI : 0, a => gable(a, w + 0.35, h + 0.29, h + 0.3 + rise, 0));
        } else {
          f.quad('#849297', [-w, h + 0.3, s * (d + 0.4)], [w, h + 0.3, s * (d + 0.4)],
            [w, 15, 0], [-w, 15, 0]);
          for (let i = -8; i <= 8; i++) f.rod(lead, [i, h + 0.34, s * (d + 0.4)], [i, 15, 0], 0.037, 0.037, 4);
        }
        f.at(0, s * d, s > 0 ? 0 : Math.PI, a => {
          const low = s < 0 ? 1.72 : -0.56;
          for (const k of sides) {
            a.box(biscuit, k * (w - 0.4), low, 0, 0.86, h - low, 0.39);
            a.box(stone, k * (w - 0.4), -2.97, 0, 0.92, low + 3.14, 0.45);
            a.box(cream, k * (w - 0.4), h - 0.57, 0, 1.14, 0.54, 0.58);
          }
          if (middle) {
            arch(a, 0, 6.24, 0.127, 2.53, 5.78, 1.93, iron);
            arch(a, 0, low, 0.129, 2.54, 5.42 - low, 1.41, iron);
            for (const k of sides) {
              arch(a, 4.81 * k, 6.24, 0.14, 1.22, 4.97, 1.45, iron);
              if (s < 0) {
                arch(a, 4.97 * k, 1.07, 0.08, 1.42, 4.13, 1.28, biscuit, 0.66);
                for (const j of sides) a.box(biscuit, 4.97 * k + j * 1.45, 0.96, -0.23, 0.18, 3, 0.64);
              } else arch(a, 4.91 * k, low, 0.114, 1.02, 4.94 - low, 1.2, biscuit);
              a.box(biscuit, 3.12 * k, low, 0, 0.72, h - low, 0.53);
              pendant(a, 3.09 * k, 6.05, 0.47, 0.63);
            }
            a.sign(1, 0, 5.39, 0.37, 3.15);
          } else if (end) {
            for (const k of [-1, 0, 1]) arch(a, k * 2.42, 6, 0.12, 0.69, 3.61, 0.96, stone);
            arch(a, 0, low, 0.13, 0.93, 4.29 - low, 0.93, stone);
          } else {
            for (const k of sides) {
              for (let j = 0; j < 3; j++) arch(a, k * (3.53 + 1.61 * j), 5.94, 0.118, 0.54, 3.69, 0.8, stone);
              a.box(biscuit, k * 2.39, low, 0, 0.59, h - low, 0.43);
              arch(a, k * 4.87, low, 0.115, 0.67, 4.05 - low, 0.89, iron);
            }
            for (const y of [low, 5.92]) sash(a, 0, y, 0.09, 3.96, y === low ? 5.14 - y : 3.99);
            if (s < 0) for (let i = 0; i < 5; i++)
              a.box(stone, 0, 0.25, 0.39 + 0.34 * i, 5.23, 1.91 - 0.126 * i, 0.35);
          }
        });
      }
    });
  }
  b.box(cream, 35.4, -2.7, -0.4, 2.56, 12.23, 5.14);
  b.box(lead, 35.4, 9.53, -0.4, 2.78, 0.34, 5.43);
}

function howz(b) {
  b.box('#efd4a8', 0, -2.5, 6.14, 14, 9, 0.12);
  b.at(0, 6.02, Math.PI, a => a.panel(4, 0, 0.34, 0, 4.9, 3.41));
  for (const x of [-3.3, 3.3]) for (const z of [-6.5, -1.5, 3.5]) {
    b.lathe(cream, x, z, 0, [[0.41, -1.9], [0.41, 1.52], [0.29, 1.66], [0.21, 4.15],
      [0.32, 4.31], [0.43, 4.37]], 10, 1, 0.095);
    b.box(cream, x, 4.36, z, 0.88, 0.26, 0.88);
    if (x > 0) {
      arch(b, 0, 4.6, z + 0.18, 3.15, 1.71, 1.71, '#efd4a8', 0.36);
      pendant(b, 0, 6.17, z, 2.21);
    }
    if (z !== 3.5) b.at(x, z + 2.5, turn, a =>
      arch(a, 0, 4.6, 0.18, 2.32, 1.57, 1.57, '#efd4a8', 0.36));
  }
  for (const s of sides) {
    b.box(cream, s * 6.99, -2.25, -2, 0.28, 8.81, 16.8);
    b.at(s * 6.8, -1.5, s * turn, a => {
      for (let i = -1; i <= 1; i++) a.panel(3 + i, 4 * i, 1.22, 0, 2.49, 2.88);
    });
  }
  basin(b, 0, -1.5, 1.66, 0.76);
}

export function sahebqaraniyeh(yard) {
  yard.at(palace, b => {
    qajar(b);
    howz(b);
  });
  yard.floor(palace, b => {
    b.floor('porcelain', 0, -2.4, 14.15, 17.68, 0.139, 3);
    for (const s of sides) b.floor('faience', 5.68 * s, -2, 0.62, 16.2, 0.151, 0.93);
  });
}
