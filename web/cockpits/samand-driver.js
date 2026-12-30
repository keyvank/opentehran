import * as T from '../vendor/three.module.min.js';
import { Forms, rad } from './samand-forms.js';
import { pivots, scale, sweep } from './samand-print.js';

const tau = Math.PI * 2;
const hide = 0xd8bd97, seam = 0x574936, black = 0x121215;
const rake = -0.39, hubY = -284, hubZ = -497;

function cluster(root, body, m) {
  const { trim, matte, dials, legends, lens, rect } = m;
  const panel = new T.Group();
  panel.position.set(0, -266, -748);
  panel.rotation.x = -0.30;
  root.add(panel);
  const gauge = new Forms();
  gauge.print(dials, rect.dials, 0, (229 - 205) * scale, 0, 1200 * scale, 410 * scale);
  gauge.print(lens, rect.lens, 0, 6, 10.1, 359, 105);

  // The lens tunnel is almost a half-ellipse with straight feet and small
  // quarter-rounds returning into the flat black shelf over the column.
  const profile = [];
  for (let i = 0; i <= 54; i++) {
    const a = i * Math.PI / 54;
    profile.push([182 * Math.cos(a), 1 + 61 * Math.sin(a)]);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 7; i++) {
      const a = (side < 0 ? i : 7 - i) * Math.PI / 14;
      profile.push([side * (161 + 21 * Math.cos(a)), -27 - 21 * Math.sin(a)]);
    }
  }
  const tunnel = [
    [1, 0, 0.13], [1, 4, 0.50], [1.01, 7, 0.93], [1.03, 30, 0.25], [1.063, 82, 0.82],
    [1.065, 88, 1], [1.088, 91, 1], [1.12, 90, 0.75], [1.15, 75, 0.38],
  ];
  gauge.skin(matte, 0x292831, profile.length, tunnel.length - 1, (u, v, i, j) => {
    const [x, y] = profile[i], [s, depth, shade] = tunnel[j];
    return [x * s, y * s, depth * (y < 0 ? 1 - y * 0.004 : 1), shade * (y > 5 ? 0.42 : 1)];
  }, true);
  // Polished bezel foot, trip reset pin and the two small warning windows.
  gauge.pad(matte, 0x1e1e25, 0, -66, 127, 409, 29, 122, 12, 7);
  gauge.pad(trim, 0x16161b, 0, -51, 117, 343, 3.8, 24, 1.8, 1);
  gauge.turn(trim, black, 118, -40, 0, [[4, 0], [3, 5], [2.4, 23], [2.6, 25], [0, 26]], 12);
  const hands = [];
  const handMaterial = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  for (let i = 0; i < pivots.length; i++) {
    const x = (pivots[i][0] - 600) * scale, y = (229 - pivots[i][1]) * scale;
    const small = i >= 2, radius = small ? 6.1 : 8.3, length = small ? 25 : 47;
    const hand = new Forms();
    hand.skin(handMaterial, 0xfffcf3, 1, 2, (u, v, a, b) => [
      (u - 0.5) * [5.4, 1.8, 1.05][b], [0, 12, length][b], 0, a ? 1 : 0.77,
    ]);
    const needle = hand.finish();
    needle.position.set(x, y, 4);
    panel.add(needle);
    hands.push(needle);
    gauge.turn(trim, black, x, y, 0, [[radius, 0], [radius, 6], [radius * 0.81, 8], [0, 8]], 24);
    gauge.turn(matte, 0x4c4947, x, y, 8, [[radius * 0.77, 0], [radius * 0.72, 0.5], [0, 0.9]], 24);
  }
  const telltale = new Forms();
  telltale.print(legends, rect.brake, -48, -32, 1, 13, 13);
  const brakeLamp = telltale.finish();
  panel.add(gauge.finish(), brakeLamp);
  // The lateral reveal between the lens recess and the two wood inserts.
  for (const side of [-1, 1]) {
    body.pad(matte, 0x26222a, side * 197, -272, -713, 35, 122, 79, 10, 4);
  }
  return ({ speed, rpm, brake, sky }) => {
    hands[0].rotation.z = -sweep(rpm / 8000);
    hands[1].rotation.z = -sweep(speed / 220);
    hands[2].rotation.z = -17 * rad;
    hands[3].rotation.z = 5 * rad;
    brakeLamp.visible = !!brake;
    const night = sky === 'night', dusk = sky === 'sunset';
    dials.color.setHex(night ? 0x94f8ce : dusk ? 0xbcf3de : 0xf6f7ff);
    handMaterial.color.setHex(night ? 0xfaffdc : 0xffffff);
  };
}

function steeringWheel(root, m) {
  const { vinyl, trim, badge, rect } = m;
  const b = new Forms();
  const column = new T.Group();
  column.position.set(0, hubY, hubZ);
  column.rotation.x = rake;
  root.add(column);
  // Wrapped rim. Vary both sections at the thumb swell, flatten the
  // inside, and roll the underside into individual finger depressions.
  const radius = 175;
  b.skin(vinyl, hide, 24, 144, (u, v) => {
    const a = v * tau, s = u * tau;
    const thumb = Math.exp(-(((Math.sin(a) - 0.31) * 7) ** 2));
    const finger = Math.max(0, -Math.sin(s)) * (0.9 + 1.2 * Math.cos(34 * a));
    const width = 15.8 + 4.7 * thumb + finger;
    const r = radius - 3 * thumb + width * Math.cos(s);
    const z = (18.7 + 2.8 * thumb + finger) * Math.sin(s);
    const shade = 0.53 + 0.24 * Math.sin(s) + 0.28 * Math.cos(s) + 0.064 * Math.sin(a)
      + 0.41 * Math.max(0, Math.cos(s - 0.68)) ** 17;
    return [r * Math.cos(a), r * Math.sin(a), z, shade, u * 128, v * 1152];
  });
  // Two lateral spokes with broad roots; two slightly narrower lower
  // ones. The polygonal four-way centre is crowned rather than planar.
  for (const s of [-1, 1]) {
    for (const lower of [false, true]) {
      const stations = lower
        ? [[60, 42, -8, 25], [86, 33, -10, 23], [119, 22, -9, 17], [151, 20, -4, 15], [174, 28, -2, 15]]
        : [[58, 46, -8, 30], [90, 37, -8, 25], [114, 28, -8, 20], [147, 23, -5, 17], [172, 34, -3, 15]];
      b.at(0, 0, 0, 0, 0, s < 0 ? Math.PI - (lower ? -0.97 : 0.147) : lower ? -0.97 : 0.147, () => {
        b.skin(vinyl, hide, 24, stations.length - 1, (u, v, i, j) => {
          const [x, w, z, h] = stations[j], t = tau * u;
          return [x, w * Math.cos(t), z + h * Math.sin(t), (0.67 + 0.25 * Math.sin(t)) * (j < 2 ? 0.62 : 1)];
        }, true);
      });
    }
    // Parting lines of the four individual handgrip moulds.
    for (const a of [0.147, -0.97]) {
      b.at(0, 0, 0, 0, 0, s < 0 ? Math.PI - a : a, () => {
        b.skin(vinyl, seam, 24, 1, (u, v) => [
          149.4 + v, (a > 0 ? 24.7 : 20.7) * Math.cos(tau * u), -4.5 + (a > 0 ? 18 : 15.9) * Math.sin(tau * u),
        ], true);
      });
    }
  }
  b.pad(vinyl, 0xcfb992, 0, -16, 20, 209, 151, 90, 42, 20,
    (x, y, z) => [x * (0.92 + 0.0015 * y), y, z - x * x * 0.0007, 0.66]);
  // Separate airbag cover and fine dark witness gap. Its top edge arches
  // gently and the lower corners turn in towards the bottom pair of spokes.
  const crown = (x, y, z) => [
    x * (0.94 + 0.00134 * y), y + 6 - 0.00095 * x * x + 0.00138 * y * y,
    z - x * x * 0.00112 - y * y * 0.00088, 0.77 + 0.0026 * y - 0.000018 * x * x,
  ];
  b.pad(trim, seam, 0, -20, 29, 187, 149, 34, 30, 6, crown, 8);
  b.pad(vinyl, 0xe0c49f, 0, -20, 34, 184, 146, 32, 29, 7, crown, 9);
  b.at(0, 12, 34, -0.05, 0, 0, () => {
    b.print(badge, rect.crest, 0, 0, 0.2, 60, 60);
    const border = new T.Shape();
    border.moveTo(128, 13).quadraticCurveTo(183, 11, 231, 43).lineTo(225, 119)
      .quadraticCurveTo(211, 196, 128, 240).quadraticCurveTo(42, 198, 30, 119)
      .lineTo(24, 43).quadraticCurveTo(71, 12, 128, 13);
    const rim = border.getSpacedPoints(72);
    b.skin(m.metal, 0xebdfcc, 72, 4, (u, v, i) => {
      const { x, y } = rim[i], k = (1.01 - v * 0.081) * 60 / 256;
      return [(x - 128) * k, (128 - y) * k, 0.22 + 1.15 * Math.sin(Math.PI * v)];
    }, true);
  });
  b.at(0, -49, 34, 0.08, 0, 0, () => b.print(badge, rect.srs, 0, 0, 0.1, 49, 7.9));
  const wheel = b.finish();
  column.add(wheel);
  return wheel;
}

function stalks(b, m) {
  const { vinyl, trim, matte, metal, badge, rect } = m;
  b.at(0, hubY, hubZ, rake, 0, 0, () => {
    b.pad(vinyl, 0xa48969, 0, -15, -56, 203, 121, 204, 44, 21);
    b.turn(matte, black, 0, 0, -70, [[54, 0], [54, 25], [44, 35], [0, 35]]);
    for (const s of [-1, 1]) {
      b.rod(matte, black, [s * 81, 16, -100], [s * 175, 29, -85], 10);
      b.rod(trim, 0x343338, [s * 137, 25, -92], [s * 240, 33, -61], 14.5, 18);
      for (const [x, r, len, tint] of [[145, 15, 15, 0x222328], [161, 16, 36, 0x2e2f34], [199, 16, 38, 0x25272a], [238, 13, 5, 0x414044]]) {
        const pt = a => [s * a, 25 + (a - 137) * 0.09, -92 + (a - 137) * 0.3];
        b.rod(trim, tint, pt(x), pt(x + len), r, 18);
      }
      b.at(s * 221, 32, -50, 0, -s * 0.3, s * 0.09, () => b.print(badge, s < 0 ? rect.lights : rect.wipe, 0, 0, 0, 29, 11));
    }
    // Ignition barrel, blade, rounded black key bow and split ring.
    b.at(108, -47, -103, 0, 0.65, 0, () => {
      b.turn(trim, 0x242323, 0, 0, 0, [[22, -27], [20, 0], [15, 2], [0, 2]]);
      b.turn(metal, 0xc3bdb3, 0, 0, 0, [[15, 1], [14, 4], [11, 5], [0, 5]]);
      b.rod(metal, 0xc1b59d, [0, 0, 4], [0, 0, 18], 3);
      b.pad(trim, 0x19191c, 1, 0, 51, 14, 27, 38, 6, 5);
      b.skin(metal, 0xc4bda9, 6, 24, (u, v) => {
        const r = 12 + Math.cos(u * tau);
        return [r * Math.sin(v * tau), r * Math.cos(v * tau) - 21, 44 + Math.sin(u * tau)];
      });
    });
  });
}

export function driver(root, body, materials) {
  const dialUpdate = cluster(root, body, materials);
  const wheel = steeringWheel(root, materials);
  stalks(body, materials);
  return state => {
    wheel.rotation.z = -14 * state.steer;
    dialUpdate(state);
  };
}
