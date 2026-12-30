import { graphic } from '../scenery.js';
import * as T from '../vendor/three.module.min.js';
import { halls, cases, world } from './pardisan-plan.js';
import { both, iron, cream, bark } from './pardisan-kit.js';
import { stag, cat, wader } from './pardisan-fauna.js';

const { cos, sin, PI } = Math;
const brick = '#b96a50', trim = '#465760', sand = '#e6b684';
const contents = [
  ['alborz', 'cheetah', 'insects', 'wetland', 'caspian', 'fallow', 'wetland', 'alborz'],
  ['fallow', 'wetland', 'alborz', 'caspian', 'cheetah', 'insects', 'fallow', 'cheetah'],
];

// Two narrow sheds, tilted brick piers and projecting steel window boxes.
// The terrain drops almost three metres along each hall: the base and floor
// follow the slope; tall pilasters lap into the roof at a single datum.
function envelope(b, east) {
  const fascia = east ? 'wildlife' : 'natural';
  b.floor('porcelain', 0, 0, 21, 92, 0.116, 5);
  for (const s of both) {
    for (const d of both) {
      b.box(sand, 10 * s, -0.3, 24.15 * d, 0.39, 7.6, 42.7);
      b.box(iron, 9.77 * s, 0.15, 24.15 * d, 0.08, 0.28, 42.7);
      b.box(trim, 10.36 * s, 4.2, 24.15 * d, 0.4, 1.58, 42.7);
      b.box(trim, s * 10, 0.03, d * 2.92, 0.68, 3.9, 0.3);
    }
    b.box(iron, 10 * s, 3.78, 0, 0.42, 3.8, 5.7);
    for (let i = -6; i <= 6; i++) {
      if (!i) continue;
      const z = i * 7.5;
      for (const d of both) b.quad('bond', [s * 10.1, 0, z + d * 0.26], [s * 11.84, 0, z + d * 0.26],
        [s * 10.62, 7.18, z + d * 0.26], [s * 10.1, 7.18, z + d * 0.26], 0.65, 3.6);
      b.quad(brick, [s * 11.84, 0, z - 0.26], [s * 11.84, 0, z + 0.26],
        [s * 10.62, 7.18, z + 0.26], [s * 10.62, 7.18, z - 0.26]);
      if (i === -4 || i === 3) {
        const face = (dx, t, offset = 0) => [s * (11.52 + t + offset), 3.85 + t * 3.2, z + dx];
        b.quad(trim, face(0, 0), face(7.5, 0), face(7.5, 1), face(0, 1));
        for (const a of [0, 7.5]) b.quad(iron, face(a, 0), face(a, 1),
          [s * 10.15, 7, z + a], [s * 10.15, 3.85, z + a]);
        for (let j = 0; j < 5; j++) {
          const x = j * 1.5;
          b.quad('#396581', face(x + 0.14, 0.14, 0.04), face(x + 1.4, 0.14, 0.04),
            face(x + 1.4, 0.84, 0.04), face(x + 0.14, 0.84, 0.04));
          b.rod(iron, face(x, 0), face(x, 1), 0.067, 0.067, 4);
        }
      }
    }
    b.at(0, 0, s * 45.4, s > 0 ? 0 : PI, () => {
      b.box(trim, 0, 3.67, 0, 21, 3.6, 0.49);
      b.box(iron, 0, 3.95, 0.42, 11, 2.57, 0.45);
      b.label(fascia, 0, 5.24, 0.66, 9.5);
      b.box(iron, 0, 3.66, 1.6, 9.6, 0.23, 3.6);
      b.box('light', 0, 3.82, 3.42, 9.3, 0.052, 0.043);
      b.floor(iron, 0, 1.6, 9.6, 3.6, 3.66);
      for (const d of both) {
        b.box(brick, 6.6 * d, -0.06, 0, 7.56, 4.16, 0.46);
        b.wall('bond', [d * 4.3, 0.24], [d * 10.3, 0.24], 0, 4.2, 3.6, 2.2);
        b.box('#235763', d * 3.56, 0.035, 0.35, 1.28, 3.58, 0.16);
        b.box('steel', d * 2.93, 0.14, 0.46, 0.083, 3.53, 0.16);
        b.box('steel', d * 3.18, 1.09, 0.49, 0.066, 0.81, 0.081);
        b.box('light', d * 5.6, 2.35, 0.3, 0.145, 0.66, 0.1);
        // Stylised copper antlers inlaid into the brick portal.
        for (const k of both) for (let j = 0; j < 4; j++) {
          const p = i => [7.6 * d + k * (0.25 + 0.25 * i), 1.3 + i * 0.45, 0.31];
          b.rod('#eabd75', p(j), p(j + 1), 0.066, 0.049, 5);
          if (j) b.rod('#eabd75', p(j), [p(j)[0] - 0.15 * k, p(j)[1] + 0.54, 0.31], 0.047, 0.017, 5);
        }
      }
    });
    for (const z of [-39, -22, -4, 4, 22, 39]) {
      b.box(iron, s * 9.53, 0, z, 0.31, 6.03, 0.24);
      b.floor('lampPool', s * 4.1, z, 10, 12, 0.14);
    }
    b.floor('lampPool', 0, s * 46.5, 13, 12, 0.15);
    b.floor('porcelain', 0, s * 49.8, 20, 7.7, 0.104, 5);
  }
  for (const z of [-22, 22]) {
    b.disc(iron, 0, z, 0.115, 2.25, 1.24, 0.37, 18);
    b.disc('#b69770', 0, z, 0.485, 2.12, 1.1, 0.09, 18);
    b.at(0, 0.577, z, 0.25, () => east ? cat(b, z > 0) : stag(b, null, z < 0), 1.42);
  }
}

function roof(b) {
  for (const s of both) {
    b.quad('#a8bac2', [0, 9.42, -46.5], [s * 11.66, 8.29, -46.5],
      [s * 11.66, 8.29, 46.5], [0, 9.42, 46.5]);
    b.box(trim, s * 11.55, 7.98, 0, 0.24, 0.38, 93);
    b.box(trim, s * 10, 5.39, 0, 0.48, 2.92, 91);
    b.box(iron, 0, 5.69, s * 45.36, 21.3, 2.68, 0.53);
    b.quad(trim, [-11.6, 8.2, s * 46.5], [11.6, 8.2, s * 46.5],
      [0.08, 9.41, s * 46.5], [-0.08, 9.41, s * 46.5]);
    for (let j = -6; j <= 6; j++) {
      const z = j * 7.5;
      b.beam(iron, [0, 9.3, z], [s * 11.47, 8.18, z], 0.18, 0.21);
      b.box(trim, 4.4 * s, 6.03, z, 1.6, 0.25, 1.3);
      b.floor('fluorescent', 4.4 * s, z, 1.34, 1.08, 5.98);
    }
  }
  b.floor('#b8b7b1', 0, 0, 20.25, 91, 6.32);
  for (let j = -6; j <= 6; j++) b.box(iron, 0, 6.21, j * 7.5, 20, 0.128, 0.102);
}

// Original horizon paintings, changing from reed pools to foothills. Shared
// across both halls; no photos or remote textures in the game.
function habitat() {
  const map = graphic(1024, 512, c => {
    for (let a = 0; a < 2; a++) {
      c.save();
      c.translate(0, 256 * a);
      const sky = c.createLinearGradient(0, 0, 0, 256);
      sky.addColorStop(0, a ? '#e59d64' : '#5598bf');
      sky.addColorStop(0.7, '#ffe4af');
      sky.addColorStop(1, '#e3b571');
      c.fillStyle = sky; c.fillRect(0, 0, 1024, 256);
      c.fillStyle = '#fff6cc'; c.beginPath(); c.arc(770, 63, 24, 0, 6.29); c.fill();
      for (let j = 0; j < 3; j++) {
        c.fillStyle = (a ? ['#b07358', '#8e5446', '#ac7545'] : ['#7994a5', '#4b717c', '#576c52'])[j];
        c.beginPath(); c.moveTo(0, 256);
        for (let x = 0; x <= 1024; x += 4) {
          const t = x * 0.018 + j * 5 + a;
          c.lineTo(x, 113 + 36 * j + (3 - j) * (13 * sin(t) + 6 * cos(2.6 * t) + 2.3 * sin(x)));
        }
        c.lineTo(1024, 256); c.fill();
      }
      c.fillStyle = a ? '#ca9b58' : '#75aaae'; c.fillRect(0, 221, 1024, 35);
      c.restore();
    }
  });
  return new T.MeshBasicMaterial({ map, side: T.DoubleSide });
}

function vitrine(b, key, i) {
  b.box(iron, 0, -0.57, 0, 12.62, 1.28, 3.8);
  b.box(sand, 0, 0.13, 1.9, 12.52, 0.58, 0.07);
  b.floor(key === 'wetland' ? '#61a4af' : '#b49565', 0, 0, 12.54, 3.74, 0.722);
  b.wall('horizon', [-6.25, -1.78], [6.25, -1.78], 0.72, 3.9);
  const uv = b.parts.horizon.uv;
  for (let j = uv.length - 7; j < uv.length; j += 2)
    uv[j] = 0.004 + (['cheetah', 'caspian', 'alborz'].includes(key) ? 0 : 0.5) + 0.492 * uv[j];
  b.box(iron, 0, 4.58, 0, 12.66, 0.28, 3.8);
  b.floor('light', 0, 1.58, 11.9, 0.18, 4.55);
  b.label(key, 0, 4.28, 1.925, 3.4);
  for (const s of both) b.box(bark, s * 6.2, 0.71, 0, 0.14, 3.94, 3.74);
  b.wall('clear', [-6.19, 1.86], [6.19, 1.86], 0.72, 3.86);
  for (let j = 0; j < 10; j++) {
    const x = (j - 4.5) * 1.14, h = 0.35 + sin(j + i) * 0.21;
    b.rock(x, 0.75, -1.2, 0.81, h, 0.52, j % 3 ? '#a48667' : '#746755');
    for (let n = -2; n <= 2; n++)
      b.rod('#908e44', [x, 0.73, 1.33], [x + 0.105 * n, 0.82 + h * (1 - 0.16 * Math.abs(n)), 1.36], 0.023, 0.003, 3);
  }
  if (key === 'insects') {
    for (let j = 0; j < 16; j++) {
      const x = (j % 8 - 3.5) * 1.39, y = 1.63 + (j >> 3) * 1.66;
      b.rod(iron, [x, y - 0.21, 0], [x, y + 0.26, 0], 0.051, 0.022);
      for (const s of both) for (const d of both) {
        const ink = ['#fa9e19', '#47c7d8', '#e85064', '#ffed90'][(j + i) % 4];
        b.quad(ink, [x, y, 0], [x + s * 0.54, y + 0.51 * d, 0.21],
          [x + s * 0.49, y + 0.15 * d, 0.19], [x + s * 0.088, y, 0.04]);
        b.ball(iron, x + s * 0.4, y + 0.266 * d, 0.174, 0.066, 0.066, 0.042, 5);
      }
    }
  } else {
    const n = key === 'wetland' ? 5 : 2;
    for (let j = 0; j < n; j++) {
      b.at((j - n / 2 + 0.5) * 10 / n, 0.733, 0.18 * cos(j), j % 2 ? PI + 0.29 : -0.18, () => {
        if (key === 'wetland') wader(b);
        else if (key === 'cheetah' || key === 'caspian') cat(b, key === 'caspian');
        else stag(b, null, key === 'alborz');
      }, j % 2 ? 0.89 : 1.25);
    }
  }
}

export function museum(sector) {
  halls.forEach((frame, i) => {
    sector.add(frame, b => envelope(b, i));
    sector.add(frame, roof, true);
    sector.add(frame, b => {
      b.floor('walk', 0, -56.3, 24, 12, 0.082, 4);
      for (const s of both) {
        b.lantern(s * 5.9, -50.6, true);
        b.patch(s * 8.8, -51.3, 1.21, 42);
        b.tree(s * 8.8, -51.3, 4.15, 'cypress', 0.13);
      }
      b.floor('walk', i ? -12 : 12, 0, 10, 6, 0.073 + 0.003 * i, 4);
      for (let j = -4; j <= 4; j++) {
        const x = (i ? 1 : -1) * 15, z = 8.8 * j;
        if (j % 2) b.tree(x, z, 4.6 + j * 0.17, 'cypress');
        b.patch(x, z, 1.78, 23, cream);
      }
    });
  });
  // The axis from the north entrance court out towards the mill garden.
  sector.add([0, 0, 0], b => {
    b.road([-3405, -5305], [-3346, -5276], 4.3, 0.068, 'walk');
    b.road([-3346, -5276], [-3304, -5259], 7.2, 0.069, 'walk');
    b.road([-3358, -5285], [-3318, -5269], 1.86, 0.084, 'poolTile');
    for (let i = 0; i < 5; i++) {
      const x = -3361 + i * 10;
      b.lantern(x, -5279 + 4 * i, true);
      b.tree(x, -5293 + 4 * i, 6 + i % 3, 'plane');
    }
    b.floor('walk', -3309, -5260, 21, 15, 0.077, 5);
  });
}

export function exhibits(sector, root, materials) {
  materials.horizon ??= habitat();
  halls.forEach((frame, i) => {
    for (let j = 0; j < cases.length; j++) for (const s of both) {
      const f = [...world(frame, s * 7.79, cases[j]), frame[2] - s * PI / 2];
      sector.add(f, b => vitrine(b, contents[i][2 * j + (s > 0 ? 1 : 0)], j), true);
    }
  });
}
