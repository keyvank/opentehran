import { tau } from '../plaza.js';
import { gallery, library, museum, exhibits, urns } from './niavaran-plan.js';
import { arch, cream, gold, iron, pendant, sides, stone, turn, wood } from './niavaran-kit.js';

function vessel(b, i) {
  const clay = ['#e1a555', '#388582', '#a23f32', '#c07a48', '#237a8b'][i];
  const size = i ? 0.7 : 1;
  b.disc(iron, 0, 0, -0.1, size * 0.88, size * 0.88, 0.32, 12);
  b.disc(wood, 0, 0, 0.22, size * 0.71, size * 0.71, 0.61, 12);
  b.disc(gold, 0, 0, 0.83, size * 0.78, size * 0.78, 0.046, 12);
  const shape = i % 2 ? [[0.21, 0], [0.51, 0.54], [0.43, 0.81], [0.13, 0.91],
    [0.13, 1.3], [0.24, 1.51], [0.18, 1.51], [0.1, 1.36]] :
    [[0.3, 0], [0.58, 0.53], [0.58, 0.93], [0.51, 1.08], [0.23, 1.35], [0.23, 1.65],
      [0.33, 1.72], [0.28, 1.78], [0.18, 1.62]];
  b.lathe(clay, 0, 0, 0.88, shape.map(([r, y]) => [r * size, y * size]), 20);
  if (i % 2) {
    for (const k of sides) for (let j = 0; j < 8; j++) {
      const p = i => [k * (0.12 + 0.21 * Math.sin(i * Math.PI / 8)), 1.79 - i * 0.032, 0];
      b.rod(gold, p(j), p(j + 1), 0.03, 0.03, 5);
    }
  } else {
    const p = (i, y) => [0.589 * size * Math.cos(i * tau / 24),
      0.88 + y * size, 0.589 * size * Math.sin(i * tau / 24)];
    for (let i = 0; i < 24; i++) {
      const y = i % 2 ? 0.82 : 0.59, u = 1.41 - y;
      b.quad(iron, p(i, y), p(i + 1, u), p(i + 1, u + 0.09), p(i, y + 0.09));
    }
    for (const h of [0.53, 0.91])
      b.lathe(iron, 0, 0, 0.88 + h * size, [[0.586 * size, 0], [0.586 * size, 0.022]], 20);
  }
}

function jahanNama(yard) {
  yard.at(museum, b => {
    b.box('#efe3cc', 0, -2, 8.76, 24, 9.34, 0.48);
    for (const s of sides) {
      b.box('#efe3cc', 11.76 * s, -2, 0, 0.48, 9.34, 18);
      b.box(cream, 7 * s, -2, -8.76, 10, 9.34, 0.48);
      b.at(s * 11.39, 0, s * turn, a => {
        for (let j = -1; j <= 1; j++) a.panel(2 + s + j, 4.7 * j, 1.17 - s * j * 0.68, 0, 3.2, 3.42);
      });
    }
    b.box(cream, 0, 5.85, -8.76, 4, 1.49, 0.48);
    b.at(0, -9.05, Math.PI, a => {
      a.sign(2, 0, 6, 0, 4.06);
      for (const s of sides) {
        for (const x of [3.84, 6.84, 9.84]) arch(a, s * x, 2.45, 0.05, 0.97, 3.94, 1.12, stone);
        a.box(wood, 2.11 * s, 1.15, 0, 0.25, 4.96, 0.47);
      }
    });
    b.at(0, 8.42, Math.PI, a => {
      for (let i = -1; i <= 1; i++) a.panel(3 + 2 * i, i * 6.8, 0.12, 0, i ? 3.5 : 6, 4.17);
      a.sign(2, 0, 4.62, 0, 3);
    });
    b.box(lead, 0, 7.34, 0, 24.62, 0.52, 18.72);
    b.floor(wood, 0, 0, 24.6, 18.68, 7.27);
    // Gol-o-morgh panels set into the lowered central wooden coffer.
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
      const x = 4.4 * i, z = 4.8 * j, y = 5.89 + Math.abs(i) * 0.21;
      b.box(wood, x, y, z, 4.4, 1.38 - Math.abs(i) * 0.21, 4.8);
      b.tile('folio', 8, [x - 2.08, y, z - 2.28], [x + 2.08, y, z - 2.28],
        [x + 2.08, y, z + 2.28], [x - 2.08, y, z + 2.28]);
    }
    for (const x of [-7, -2.2, 2.2, 7]) for (const z of [-4.6, 4.6]) pendant(b, x, 6, z, 1.13);
  });
  for (const [i, [x, z]] of urns.entries()) yard.at(museum, b => vessel(b, i), x, z);
  yard.floor(museum, b => {
    b.floor('porcelain', 0, 0, 23.72, 17.76, 0.135, 2.7);
    b.floor('faience', 0, 1.5, 6, 5.7, 0.142, 1.4);
    b.floor('porcelain', 0, 1.5, 4.9, 4.6, 0.15, 2.7);
  });
}

const lead = '#384449';

function bronzeKnot(b, x, y, z, i) {
  b.box(lead, x, -0.46, z, 1.35, y + 0.46, 1.35);
  b.box(gold, x, y, z, 1.29, 0.08, 1.29);
  const p = a => [x + 0.51 * Math.sin(2 * a), y + 1.02 - 0.97 * Math.cos(a),
    z + 0.43 * Math.sin(a * 3 + i)];
  for (let j = 0; j < 36; j++) b.rod(i % 2 ? gold : '#448781', p(tau * j / 36), p(tau * (j + 1) / 36),
    0.12, 0.14, 6);
}

// Each pair of arcade bays has its own level cornice. The long gallery
// rises nearly seven metres; keep a continuous walking floor between them.
function arcade(yard) {
  yard.floor(gallery, b => {
    b.floor('porcelain', 0, 0, 9.45, 51.8, 0.114, 3.6);
    for (const s of sides) b.floor('faience', s * 3.78, 0, 0.43, 51.8, 0.133, 0.73);
  });
  for (let i = -3; i <= 3; i++) {
    yard.at(gallery, b => {
      b.box(cream, 0, -0.24, 0, 0.85, 7.35, 0.86);
      b.box(stone, 0, -0.4, 0, 1, 1.2, 1);
      b.box(gold, 0, 3.74, 0, 1, 0.17, 1);
    }, 4.3, i * 8.5);
  }
  for (let i = 0; i < 6; i++) {
    const z = (i - 2.5) * 8.5;
    yard.at(gallery, b => {
      const end = i === 2 || i === 3, w = end ? 6.26 : 8.5, u = i === 2 ? -1.12 : i === 3 ? 1.12 : 0;
      b.box(cream, -4.46, -1.02, u, 0.49, 8.54, w);
      b.at(-4.18, u, -turn, a => {
        a.panel(i, 0, 0.78, 0, end ? 4.12 : 5.37, 3.24);
        a.box('light', 0, 4.2, 0.23, 2.6, 0.057, 0.45);
      });
      b.at(4.6, 0, -turn, a => {
        arch(a, 0, 3.26, 0, 3.87, 2.93, 2.93, cream, 0.65);
        a.box(cream, 0, 6.37, -0.31, 8.5, 1.16, 0.65);
        if (end) a.sign(3, 0, 6.48, 0.073, 3.54);
      });
      b.at(-4.78, u, turn, a => {
        for (const x of [-1.65, 1.65]) arch(a, x, 2.4, 0, 0.87, 3.21, 0.97, stone);
      });
      b.box(lead, 0, 7.46, 0, 9.91, 0.27, 8.54);
      b.floor(cream, 0, 0, 9.9, 8.51, 7.42);
      if (i !== 5) b.box(cream, 0, 6.15, 4.23, 9.42, 1.33, 0.19);
      for (const s of sides) b.box('#84624a', 0, 7.11, 3.91 * s, 9.73, 0.35, 0.24);
      pendant(b, 1.3, 7.4, 0, 2.26);
    }, 0, z);
  }
  for (const s of sides) yard.at(gallery, b => {
    b.box('#995443', 0, -0.74, 0, 9.51, 8.82, 0.42);
    b.panel(s > 0 ? 5 : 1, 0, 0.98, 0.29, 5.18, 4.41);
  }, 0, s * 25.65, s * Math.PI / 2 + turn);
  yard.at(gallery, b => {
    b.box(cream, 0, 4.14, 0, 4.5, 3.69, 0.53);
    b.sign(3, 0, 4.4, 0.33, 3.87);
  }, -4.46, 0, turn);
  for (const [i, z] of exhibits.entries()) yard.at(gallery, b => bronzeKnot(b, 0, 0.81, 0, i), -1.9, z);
}

function bookcase(b, x, y, z) {
  b.panel(6, x, y, z, 3.52, 3.14);
  for (const s of sides) b.box(wood, x + s * 1.81, y - 0.06, z + 0.08, 0.12, 3.28, 0.33);
  b.box('clear', x, y, z + 0.19, 3.51, 3.15, 0.036);
  b.box('light', x, y + 3.18, z + 0.13, 3.6, 0.047, 0.24);
}

function stacks(yard) {
  yard.floor(library, b => {
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const x = i * 3.9, z = 4.12 * j;
      b.tile('folio', 7, [x - 1.95, 0.143, z + 2.06], [x + 1.95, 0.143, z + 2.06],
        [x + 1.95, 0.143, z - 2.06], [x - 1.95, 0.143, z - 2.06]);
    }
  });
  yard.at(library, b => {
    b.box(wood, 0, -1.18, -9.89, 19.33, 10.67, 0.66);
    b.box(cream, 0, 3.22, 10, 19.38, 6.27, 0.45);
    b.box(lead, 0, 9.47, 0, 20.25, 0.48, 21.3);
    b.floor(cream, 0, 0, 20.24, 21.3, 9.46);
    b.sign(4, 0, 3.68, 10.28, 4.19);
    for (const s of sides) {
      b.box(lead, s * 9.51, -1.18, 0, 0.53, 10.67, 20.39);
      b.box('pane', s * 5.97, -1.18, 10, 7.56, 4.4, 0.31);
      for (let j = 0; j < 6; j++) {
        const x = s * (2.18 + j * 1.46);
        b.box(wood, x, -0.96, 10.22, 0.16, 9.99, 0.52);
        if (j) b.box('pane', x - s * 0.73, 5.21, 10.26, 1.3, 3.75, 0.07);
      }
      b.at(s * 9.14, 0, s * turn, a => {
        for (const y of [0.67, 5.26]) for (let i = -2; i <= 2; i++)
          bookcase(a, i * 3.64, y < 1 ? y - i * s * 0.27 : y, 0);
      });
      // Glass balustrades around the central double-height void.
      b.box(cream, s * 7.59, 4.64, 0, 3.21, 0.43, 19.4);
      b.floor(cream, s * 7.59, 0, 3.21, 19.4, 4.63);
      b.box('clear', s * 6.01, 5.06, 0, 0.058, 1.01, 19.4);
      b.box(gold, s * 6.01, 6.07, 0, 0.091, 0.062, 19.42);
    }
    for (const y of [1.01, 5.26]) for (let i = -2; i <= 2; i++) bookcase(b, i * 3.66, y, -9.32);
    b.box(cream, 0, 4.64, -8.13, 12.02, 0.43, 2.84);
    b.floor(cream, 0, -8.13, 12, 2.84, 4.63);
    b.box('clear', 0, 5.06, -6.7, 12, 1.01, 0.074);
    b.box(gold, 0, 6.07, -6.7, 12, 0.061, 0.093);
    // A dense canopy of unequal pendant glass tubes, with glowing ends.
    for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) {
      const r = Math.hypot(i, j);
      if (r > 8.32) continue;
      const y = 4.24 + 0.3 * r + 0.46 * Math.sin(i * 42 + j * 31);
      const x = i * 0.52, z = j * 0.52 - 1;
      b.rod((i + j) % 2 ? '#c1e3e7' : '#f7d8a3', [x, 9.43, z], [x, y, z], 0.057, 0.069, 5);
      b.rod('light', [x, y + 0.01, z], [x, y - 0.24, z], 0.073, 0.054, 4);
    }
    b.sign(4, 0, 4.46, -6.61, 2.91);
  });
  for (const s of sides) {
    yard.at(library, b => {
      for (const z of [-1.4, -0.43, 0.54, 1.51]) {
        b.box('#ad6950', s * 1.02, 0.12, z, 1.07, 0.19, 0.93);
        b.box(cream, s * 1.02, 0.31, z, 1.11, 0.29, 0.93);
        b.box(cream, s * 1.41, 0.59, z, 0.29, 0.59, 0.94);
        b.box(z < 0 ? '#b6534a' : '#dcac61', s * 1.19, 0.61, z, 0.24, 0.34, 0.47);
      }
      b.box(wood, -s * 0.93, 0.14, 0, 0.66, 0.31, 1.98);
      b.box('#42736f', -s * 0.93, 0.45, 0, 0.96, 0.091, 2.26);
      b.box('#ffedbf', -s * 0.93, 0.55, 0.39, 0.49, 0.075, 0.37);
    }, s * 5.5, -1);
    yard.at(library, b => bronzeKnot(b, 0, 0.68, 0, 1), s * 5.7, -7);
  }
  yard.at(library, b => {
    b.box(wood, 0, -0.23, 0, 1.45, 1.07, 1.12);
    b.box(gold, 0, 0.84, 0, 1.99, 0.086, 1.43);
    for (const s of sides) {
      b.box('#814238', s * 0.37, 0.93, 0, 0.71, 0.076, 0.91);
      b.quad(cream, [0, 1.02, 0.43], [0.69 * s, 1.23, 0.43], [0.69 * s, 1.23, -0.43], [0, 1.02, -0.43]);
    }
    b.box('clear', 0, 0.93, 0, 1.94, 0.66, 1.37);
  }, 0, -4.1);
}

export function galleries(yard) {
  jahanNama(yard);
  arcade(yard);
  stacks(yard);
}
