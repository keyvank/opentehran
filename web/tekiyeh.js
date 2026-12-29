import * as T from './vendor/three.module.min.js';
import { mats, graphic, lambert } from './scenery.js';
import { hall } from './tajrish-plan.js';
import { beam } from './architecture.js';

export function galleryMaterials() {
  const grime = graphic(256, 256, (c, w, h) => {
    for (let i = 0; i < 256; i++) {
      const a = i / 255;
      c.fillStyle = `rgba(190,182,154,${0.8 * (1 - a) ** 15})`;
      c.fillRect(i, 0, 1, h);
      c.fillRect(0, i, w, 1);
      c.fillRect(w - 1 - i, 0, 1, h);
      c.fillRect(0, h - 1 - i, w, 1);
    }
    for (let i = 0; i < 620; i++) {
      c.fillStyle = '#cec3a938';
      c.fillRect((i * 137) % 256, (i * i * 23) % 256, 1, 1 + 3 * (1 + Math.cos(i)));
    }
    c.globalCompositeOperation = 'destination-over';
    c.fillStyle = '#728689a4';
    c.fillRect(0, 0, w, h);
  });
  mats.tekiyehPane = new T.MeshStandardMaterial({
    map: grime,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    roughness: 0.36,
    metalness: 0.22,
  });
  mats.wireScreen = lambert(
    0x413b32,
    graphic(64, 64, (c) => {
      c.fillStyle = '#fff';
      c.fillRect(0, 0, 4, 64);
      c.fillRect(0, 0, 64, 4);
    }),
    { alphaTest: 0.32 },
  );
  mats.oxide = lambert(
    0xffffff,
    graphic(128, 256, (c) => {
      for (let j = 0; j < 2; j++) {
        const x = 28 + j * 72;
        for (let i = 0; i < 19; i++) {
          c.fillStyle = i % 3 ? '#773815c4' : '#ae5c24d5';
          c.fillRect(
            x + Math.sin(i * 18) * 9,
            11,
            2,
            18 + ((1 + Math.cos(22 * i + j * 14)) * 87) / (1 + i * 0.12),
          );
        }
      }
    }),
    { alphaTest: 0.24 },
  );
  mats.kraft = lambert(0xcea671, mats.curb.map, { emissive: 0x372414 });
}

export function column(b, p, box, add) {
  const z = hall.column,
    x = 0.04;
  for (const s of [-1, 1]) {
    box(b, 'tajFrame', p, x, z + s * 0.087, 0.32, 0.245, 0.034, 9.34);
    box(b, 'tajFrame', p, x + s * 0.096, z, 0.45, 0.045, 0.23, 9.1);
  }
  const corners = [
    [-0.21, -0.26],
    [0.18, -0.26],
    [0.26, -0.16],
    [0.26, 0.21],
    [0.23, 0.26],
    [-0.26, 0.26],
    [-0.26, -0.2],
  ];
  for (let i = 0; i < corners.length; i++) {
    const [u, v] = corners[i],
      [a, t] = corners[(i + 1) % corners.length];
    b.quad(
      'tajslab',
      p(x + u, z + v, 0.2),
      p(x + a, z + t, 0.2),
      p(x + a, z + t, 0.58),
      p(x + u, z + v, 0.58),
    );
    b.quad('tajslab', p(x + u, z + v, 0.58), p(x + a, z + t, 0.58), p(x, z, 0.58), p(x, z, 0.58));
  }
  box(b, 'metal', p, x, z, 0.58, 0.395, 0.395, 0.055);
  for (const i of [-1, 1])
    for (const j of [-1, 1]) add('rivet', p(x + i * 0.151, z + j * 0.151, 0.641), [0.032, 0.024, 0.032]);
  for (const side of [-1, 1]) {
    const r = z + side * 0.137;
    for (const y of [0.94, 4.2, 6.51]) {
      box(b, 'tajFrame', p, x, r, y, 0.268, 0.044, 0.48);
      for (const row of [0.086, 0.374]) {
        const face = r + side * 0.027;
        b.quad(
          'oxide',
          p(x - 0.138, face, y + row - 0.32),
          p(x + 0.138, face, y + row - 0.32),
          p(x + 0.138, face, y + row + 0.018),
          p(x - 0.138, face, y + row + 0.018),
        );
        for (const i of [-1, 1]) add('rivet', p(x + i * 0.073, face, y + row), [0.03, 0.024, 0.03]);
      }
    }
    const f = z + side * 0.122;
    b.quad(
      'tajFrame',
      p(x - 0.4, f, 6.97),
      p(x + 0.4, f, 6.97),
      p(x + 0.08, f, 6.34),
      p(x - 0.08, f, 6.34),
    );
    for (const u of [-0.26, 0, 0.26]) add('rivet', p(x + u, f, 6.88), [0.031, 0.031, 0.031]);
  }
}

export function windows(b, p, w, k, side, box) {
  const r = hall.half - 0.54;
  for (let j = 0; j < 4; j++) {
    const left = (j * w) / 4 + 0.076,
      right = ((j + 1) * w) / 4 - 0.075;
    const open = (k * 4 + j + (side === 1 ? 2 : 0)) % 7 === 1;
    const face = (material, a, t, low, top, d, offset = 0, u = 1, v = 1) =>
      b.quad(material, p(a, d - offset, low), p(t, d - offset, low), p(t, d, top), p(a, d, top), u, v);
    box(b, 'tajwood', p, left - 0.066, r, 4.75, 0.136, 0.18, 3.17);
    for (const y of [4.83, 6.94, 7.85])
      box(b, 'tajwood', p, (left + right) / 2, r, y, right - left, 0.21, 0.091);
    if (open) {
      face('tajBlack', left, right, 4.89, 6.96, r + 0.43);
      for (let n = 0; n < 3; n++) {
        const x = left + 0.22 + (n % 2) * 0.39,
          y = 4.94 + Math.floor(n / 2) * 0.49;
        box(b, 'kraft', p, x, r + 0.21, y, 0.36, 0.25, 0.46);
        box(b, 'brownCrate', p, x, r + 0.077, y, 0.049, 0.014, 0.45);
        box(b, 'ivory', p, x + 0.08, r + 0.068, y + 0.22, 0.093, 0.017, 0.09);
      }
      face('wireScreen', left, right, 4.94, 6.94, r, 0, 15, 34);
      box(b, 'tajwood', p, left + 0.05, r - 0.35, 4.95, 0.069, 0.71, 1.98);
    } else {
      face('tajGlass', left, right, 4.88, 6.97, r + 0.093);
      face('tekiyehPane', left, right, 4.88, 6.97, r);
      box(b, 'tajwood', p, (left + right) / 2, r - 0.02, 4.84, 0.045, 0.145, 2.1);
    }
    const tilt = (k + j) % 3 === 1 ? 0.36 : 0.029;
    face('tajSky', left, right, 7, 7.8, r + 0.23);
    face('tekiyehPane', left, right, 7.08, 7.81, r, tilt);
    for (const x of [left, right]) beam(b, 'tajwood', p(x, r - tilt, 7.08), p(x, r, 7.82), 0.061, 0.071);
    box(b, 'tajwood', p, (left + right) / 2, r - tilt, 7.03, right - left, 0.088, 0.08);
    for (const x of [left + 0.11, right - 0.11])
      box(b, 'bronze', p, x, r - 0.08, 7.77, 0.08, 0.063, 0.078);
  }
}

export function galleryEnds(b, p, box) {
  for (const x of [hall.west + 1.5, hall.east - 1.5]) {
    const side = x < hall.west + 2 ? -1 : 1;
    for (const sign of [-1, 1]) {
      const length = 6.9;
      box(b, 'tajwood', p, x + side * 0.73, (sign * length) / 2, 4.28, 1.54, length, 0.27);
      for (let j = 0; j < 28; j++)
        box(b, 'tajFrame', p, x, (sign * j * length) / 28, 4.54, 0.048, 0.048, 0.88);
      box(b, 'tajFrame', p, x, (sign * length) / 2, 5.39, 0.14, length, 0.11);
      box(b, 'tajFrame', p, x, (sign * length) / 2, 4.52, 0.15, length, 0.12);
      beam(b, 'tajFrame', p(x, sign * length, 5.42), p(x + side * 1.52, sign * length, 5.42), 0.11, 0.1);
    }
  }
}
