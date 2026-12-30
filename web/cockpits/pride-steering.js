import { Forms, bell, tau } from './pride-forms.js';

function rim(b, p) {
  // Oval grip, thickened at the two thumb rests and moulded around each spoke.
  b.grid(p.wheel, 144, 24, (_, __, u, v) => {
    const a = u * tau, e = v * tau, c = Math.cos(a), s = Math.sin(a);
    const thumb = bell((s - 0.19) / 0.095);
    const joint = bell(s / 0.19) + (s < 0 ? bell(c / 0.21) : 0);
    const inner = (1 - Math.cos(e)) / 2;
    const flute = (1 + Math.cos(a * 32)) * Math.max(0, -Math.sin(e)) ** 4;
    const r = 171 + 16 * Math.cos(e) - inner ** 2 * (thumb * 6 + joint * 4);
    const z = (18.2 + 1.3 * joint) * Math.sin(e) - flute;
    return [r * c, r * s, z, 0.92 - 0.16 * joint - 0.17 * inner, u * 10, v * 1.1];
  });
  for (const a of [0, Math.PI, -Math.PI / 2]) {
    b.at(0, 0, 0, 0, 0, a, () => {
      const bottom = a < 0;
      const sections = [
        [bottom ? 86 : 103, 37, 22, -9], [118, 32, 19, -6], [132, 28, 16, -4],
        [141, 28, 15, -3], [148, 31, 15, -2], [154, 38, 16, -2],
        [159, 46, 16, -1], [163, 48, 14, -2],
      ];
      b.grid(p.wheel, 24, sections.length - 1, (_, j, u, v) => {
        const [x, r, d, z] = sections[j], angle = u * tau;
        const sweep = bottom ? 0 : (1 - v) * 6 * (a === 0 ? 1 : -1);
        return [x, r * Math.cos(angle) + sweep, z + d * Math.sin(angle),
          0.52 + v * 0.29, u * 1.55, v * 0.65];
      });
    });
  }
}

function airbag(b, p, print) {
  // A rounded triangular pad with two bevels down the cheeks and a curved
  // upper lip. The join to the spokes is recessed behind the moving pad.
  const rows = [
    // height, half width, depth at crown, side falloff, arc, ambient light
    [-105, 12, -9, 1, 0, 0.3], [-102, 43, -1, 4, 1, 0.56],
    [-94, 61, 8, 8, 3, 0.66], [-85, 72, 14, 12, 4, 0.72],
    [-76, 80, 18, 19, 3, 0.78], [-69, 86, 20, 25, 2, 0.82],
    [-49, 100, 21, 28, 2, 0.88], [-24, 112, 21, 29, 1, 0.95],
    [0, 117, 21, 28, 0, 1], [21, 118, 21, 27, -2, 1],
    [32, 116, 20, 27, -4, 1], [39, 114, 18, 27, -6, 1],
    [45, 112, 12, 27, -8, 0.95], [50, 109, 3, 27, -10, 0.89],
    [54, 105, -13, 30, -12, 0.7], [55, 96, -33, 23, -15, 0.53],
    [54, 86, -51, 14, -16, 0.3],
  ];
  b.pad(p.seam, 0, -7, -13, 228, 104, 34, 41, 12);
  b.disk(p.dark, 0, -15, -8, 85, 50, 10);
  b.grid(p.horn, 44, rows.length - 1, (_, j, u) => {
    const [y, w, z, drop, arc, light] = rows[j];
    const v = u * 2 - 1, q = Math.abs(v);
    const t = Math.max(0, (q - 0.57) / 0.43);
    const dx = w * v, dy = y + arc * v * v;
    return [dx, dy, z - drop * (t * 0.68 + t ** 5 * 0.32),
      light * (1 - 0.2 * q ** 4), dx / 110, (dy + (j > 9 ? (21 - z) * 0.9 : 0)) / 110];
  });
  print(b, 'horn', 0, -19, 21.3, 72, 84);
}

function column(b, p, print) {
  b.surround(p.dark, 0, -10, -70, [
    [171, 148, -161, 52, 0.33], [168, 146, -98, 53, 0.42],
    [155, 141, -35, 54, 0.59], [148, 135, 0, 53, 0.68],
    [142, 128, 5, 48, 0.61], [0, 0, 5, 0, 0.42],
  ]);
  b.disk(p.seam, 0, 0, -32, 56, 55, 5);
  b.at(-41, 56, -114, -0.5, 0, 0, () => {
    b.pad(p.well, 0, 0, 1, 35, 23, 16, 7, 3);
    b.pad(p.red, 0, 0, 7, 32, 21, 17, 7, 3);
    print(b, 'hazard', 0, 0, 7.3, 16, 15);
  });
  for (const s of [-1, 1]) {
    b.tube(p.well, [[s * 49, 0, -104], [s * 93, 10, -104], [s * 180, 39, -91]], 10);
    b.at(s * 174, 37, -91, 0, -0.23 * s, 0.18 * s, () => {
      b.at(0, 0, 0, 0, s * Math.PI / 2, 0, () => {
        b.turn(p.grip, 0, 0, 0, [[10, -12], [13, -7], [13, 61], [11, 64], [0, 64]], 24);
        for (const z of [1, 33, 43, 61])
          b.turn(p.satin, 0, 0, z, [[13, -1.5], [13.6, -1], [13.6, 0], [13, 0.5]], 24);
        b.disk(p.dark, 0, 0, 67, 12, 23, 2, 24);
      });
      print(b, s < 0 ? 'light' : 'wipe', s * 48, 0, 13.8, 29, 9);
    });
  }
}

export function steering(root, body, p, print) {
  const b = new Forms();
  rim(b, p);
  airbag(b, p, print);
  const wheel = b.finish();
  wheel.position.set(0, -271, -482);
  wheel.rotation.x = -0.405;
  root.add(wheel);
  body.at(0, wheel.position.y, wheel.position.z, wheel.rotation.x, 0, 0,
    () => column(body, p, print));
  return wheel;
}
