// Sam Center, Fereshteh: Karnaval gallery views (CxKv4Ohf4SSfxkrh, 3t5NQZjpz5g1zpq8)
// and Balad Sam Center gallery photos poi_photo-299886/299890/299891.
export const section = {
  title: 'Sam Center · Curved gallery soffit and cove',
  fa: 'سام سنتر · سقف کاذب منحنی گالری و نورپردازی مخفی',
  photos: [
    'https://media.karnaval.ir/uploads/2018/10/CxKv4Ohf4SSfxkrh-1540189940164.jpg',
    'https://media.karnaval.ir/uploads/2018/10/3t5NQZjpz5g1zpq8-1540189932135.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-838870b3a1cd4ce592f9aff491614d02.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-83e82bf982b5429186990bc45fa66e18.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-75b2ead1be99473bbd234dd6884d1578.jpg'
  ],
  observed: 'The oval upper gallery projects over the black-marble floor as a broad curved white plaster soffit. Recessed round downlights run in arcs across it; a continuous warm linear cove slot and slim brass beads follow the outer curve. Above it sits a glossy black mirror fascia band with gold trim, then a curved glass balustrade in a steel shoe. Below are curved black-glass shopfronts with brass mullions, warm display vitrines and cream interiors; the black floor has white and brass curved inlay bands, and chrome pebble pendants hang under the soffit.',
  estimated: 'One continuous curved bay (about 7 m of arc) of the full oval gallery is shown in depth; the remainder of the oval, upper shop interiors and the pendant cluster are compressed. Exact radii, panel seams, downlight spacing, vitrine contents and shop signs are estimated from the gallery photographs. Materials and reflections are suggested with PBR colour keys only.',
  camera: [0, 1.65, 6.55],
  target: [0, 2.55, -0.55]
};

export function draw(b, sign) {
  const CZ = -7, T0 = -0.63, T1 = 0.63, N = 42;
  const UW = 6.55, EDGE = 8.45, SHOP = 4.55, BACK = 3.68;
  const plaster = 'plaster:#f2ecdf', ivory = 'stone:#e9e0d0', cream = 'plaster:#dfd2bc';
  const jet = 'metal:#111218', mirror = 'metal:#1b1d24', steel = 'metal:#a9aaab';
  const chrome = 'metal:#d7dce0', brass = 'metal:#b98f4d', gold = 'glow:#ffd98f';
  const glow = 'glow:#fff0cf', warm = 'glow:#ffddb0', glass = 'glass:#9faeb9';
  const marble = '#0c0d11', wood = 'wood:#b08154';

  const p = (r, y, t) => [r * Math.sin(t), y, CZ + r * Math.cos(t)];
  const at = (r, y, i) => p(r, y, T0 + (T1 - T0) * i / N);
  function band(k, r, y, R, Y, i0 = 0, i1 = N) {
    for (let i = i0; i < i1; i++)
      b.quad(k, at(r, y, i), at(r, y, i + 1), at(R, Y, i + 1), at(R, Y, i));
  }

  // Black polished marble floor with curved white stone border and brass inlay.
  b.floor(marble, 0, 1.8, 14, 12, 0);
  band('stone:#ded8cb', 4.57, 0.006, 4.96, 0.006);
  band('metal:#c7a15c', 5.00, 0.008, 5.035, 0.008);
  band('stone:#cfc8b9', 8.20, 0.006, 8.38, 0.006);
  for (const t of [-0.34, 0.02, 0.36]) {
    const w = 0.011;
    b.quad('stone:#e7e1d5', p(5.12, 0.007, t - w), p(5.12, 0.007, t + w),
      p(8.12, 0.007, t + w), p(8.12, 0.007, t - w));
    b.quad('metal:#c9a35b', p(5.12, 0.009, t + w + 0.003), p(5.12, 0.009, t + w + 0.007),
      p(8.12, 0.009, t + w + 0.007), p(8.12, 0.009, t + w + 0.003));
  }
  for (let v = 0; v < 9; v++) {
    const a = -0.52 + v * 0.13, rr = 5.6 + (v % 3) * 0.75;
    b.quad('#3a3d44', p(rr, 0.004, a), p(rr + 0.05, 0.004, a + 0.015),
      p(rr + 1.25, 0.004, a + 0.045), p(rr + 1.20, 0.004, a + 0.031));
  }

  // Broad plaster soffit: shadow gap, panel seams, two arcs of recessed downlights.
  band(plaster, SHOP, 3.30, 7.58, 3.30);
  band('metal:#6e6658', SHOP, 3.294, 4.70, 3.294);
  for (let i = 4; i < N; i += 5) {
    const t = T0 + (T1 - T0) * i / N, w = 0.0016;
    b.quad('plaster:#d9d1c1', p(4.72, 3.296, t - w), p(4.72, 3.296, t + w),
      p(7.56, 3.296, t + w), p(7.56, 3.296, t - w));
  }
  for (const [r, off] of [[5.95, 0], [7.12, 1]]) {
    for (let i = off; i <= N; i += 2) {
      const [x, , z] = at(r, 3.29, i);
      b.disc('metal:#8f887b', x, z, 3.286, 0.112, 0.112, 0.012, 12);
      b.disc('glow:#fff3d6', x, z, 3.281, 0.082, 0.082, 0.010, 12);
    }
  }

  // Continuous recessed warm cove slot framed by slim brass beads and white lips.
  band(plaster, 7.58, 3.30, 7.70, 3.30);
  band('metal:#6f675a', 7.70, 3.286, 7.74, 3.286);
  band(gold, 7.74, 3.282, 7.94, 3.282);
  band('metal:#d8b26c', 7.94, 3.286, 7.965, 3.286);
  band(plaster, 7.965, 3.30, 8.26, 3.30);
  band(brass, 8.26, 3.296, 8.31, 3.296);
  band(plaster, 8.31, 3.30, EDGE, 3.30);
  for (let i = 0; i <= N; i += 4) {
    const [x, , z] = at(7.84, 3.276, i);
    b.disc('metal:#b08a52', x, z, 3.272, 0.028, 0.028, 0.008, 8);
  }

  // Glossy black mirror fascia of the gallery slab, with gold trim and slab top.
  band(mirror, EDGE, 3.30, EDGE, 3.94);
  band('metal:#08090c', EDGE, 3.30, EDGE, 3.36);
  band('metal:#e0b86d', EDGE + 0.008, 3.84, EDGE + 0.008, 3.90);
  band(steel, EDGE, 3.94, EDGE + 0.12, 3.97);
  band(ivory, 8.57, 3.97, 9.55, 3.97);
  band(marble, 9.55, 3.97, 9.72, 3.97);
  for (let i = 4; i < N; i += 4) {
    const t = T0 + (T1 - T0) * i / N, w = 0.0014;
    b.quad('metal:#30323a', p(EDGE + 0.006, 3.36, t - w), p(EDGE + 0.006, 3.36, t + w),
      p(EDGE + 0.006, 3.84, t + w), p(EDGE + 0.006, 3.84, t - w));
  }

  // Curved glass balustrade in a stainless shoe, with handrail and glass joints.
  band('metal:#6d6e70', EDGE + 0.02, 3.97, EDGE + 0.02, 4.08);
  band(steel, EDGE - 0.03, 4.08, EDGE + 0.10, 4.08);
  band(glass, EDGE + 0.05, 4.10, EDGE + 0.05, 5.12);
  for (let i = 0; i < N; i++) {
    b.rod('metal:#c4c5c4', at(EDGE + 0.05, 5.13, i), at(EDGE + 0.05, 5.13, i + 1), 0.026, 0.026, 6);
  }
  for (let i = 0; i <= N; i += 4) {
    b.rod('metal:#8e9093', at(EDGE + 0.055, 4.10, i), at(EDGE + 0.055, 5.12, i), 0.012, 0.012, 5);
    b.disc(steel, at(EDGE + 0.06, 4.36, i)[0], at(EDGE + 0.06, 4.36, i)[2], 4.32, 0.05, 0.05, 0.05, 8);
  }

  // Upper-level dark gallery wall and warm shop bays seen beyond the railing.
  band('metal:#17181d', 9.85, 3.97, 9.85, 7.10);
  for (let j = 0; j < 8; j++) {
    const a = T0 + (T1 - T0) * (j + 0.5) / 8, w = 0.048;
    b.quad(j % 3 === 1 ? warm : '#2a2624', p(9.83, 4.55, a - w), p(9.83, 4.55, a + w),
      p(9.83, 5.75, a + w), p(9.83, 5.75, a - w));
    b.quad('metal:#101116', p(9.82, 4.48, a - w - 0.006), p(9.82, 4.48, a + w + 0.006),
      p(9.82, 4.55, a + w + 0.006), p(9.82, 4.55, a - w - 0.006));
  }
  band('metal:#222329', 9.84, 6.85, 9.84, 6.95);

  // Lower shopfront: black glass piers, brass reveals, curved glazing and transoms.
  band('stone:#ded7c8', 4.50, 0.00, 4.58, 0.18);
  band('metal:#0c0d10', 4.54, 0.0, 4.54, 0.18);
  band('metal:#1b1c21', 4.56, 2.56, 4.56, 2.63);
  band('metal:#c19a58', 4.575, 2.63, 4.575, 2.65);
  band('metal:#0e0f13', 4.56, 3.24, 4.56, 3.30);
  const bays = 6, step = N / bays;
  for (let j = 0; j < bays; j++) {
    const i0 = j * step + 0.35, i1 = (j + 1) * step - 0.35;
    band(glass, 4.565, 0.20, 4.565, 2.52, Math.ceil(i0), Math.floor(i1));
    band(glass, 4.565, 2.66, 4.565, 3.22, Math.ceil(i0), Math.floor(i1));
    band('metal:#8d8f90', 4.57, 2.50, 4.57, 2.53, Math.ceil(i0), Math.floor(i1));

    // Behind the glass: deep cream shop box with backlit display niches.
    const m = (i0 + i1) / 2, tint = j % 4;
    const wallKey = [cream, 'plaster:#efe6d6', 'plaster:#d9c9b3', 'wood:#7e5738'][tint];
    band(wood, BACK + 0.12, 0.012, SHOP - 0.03, 0.012, Math.ceil(i0), Math.floor(i1));
    band(wallKey, BACK, 0.03, BACK, 3.24);
    band('glow:#f7e7c8', BACK + 0.06, 3.18, SHOP - 0.04, 3.18, Math.ceil(i0), Math.floor(i1));
    for (let n = 0; n < 3; n++) {
      const t = T0 + (T1 - T0) * (i0 + (n + 0.5) * (i1 - i0) / 3) / N;
      const panel = [ 'glow:#fff4df', 'glow:#ffe7c2', 'metal:#3a2a20', 'glow:#f7efe2' ][(j + n) % 4];
      b.quad(panel, p(BACK + 0.015, 0.95, t - 0.025), p(BACK + 0.015, 0.95, t + 0.025),
        p(BACK + 0.015, 2.25, t + 0.025), p(BACK + 0.015, 2.25, t - 0.025));
      b.rod(brass, p(BACK + 0.06, 1.15, t - 0.022), p(BACK + 0.06, 1.15, t + 0.022), 0.012, 0.012, 5);
      b.rod(brass, p(BACK + 0.06, 1.65, t - 0.022), p(BACK + 0.06, 1.65, t + 0.022), 0.012, 0.012, 5);
      // Small display objects on the shelves: bags, watch discs, folded goods.
      for (let q = 0; q < 3; q++) {
        const [ox, , oz] = p(BACK + 0.16, 0, t);
        const yy = [1.24, 1.74, 2.30][q];
        if ((j + n + q) % 3 === 0) {
          b.box(tint === 2 ? '#c9a678' : '#2b2523', ox, yy, oz, 0.13, 0.17, 0.08);
          b.ball(brass, ox, yy + 0.21, oz, 0.032, 0.028, 0.028, 6);
        } else if ((j + n + q) % 3 === 1) {
          b.disc('metal:#17171b', ox, oz, yy, 0.058, 0.058, 0.022, 10);
          b.disc(glow, ox, oz, yy + 0.022, 0.045, 0.045, 0.006, 10);
        } else {
          b.box(['#7a2d30', '#e6d8c4', '#30343d', '#b7864f'][(j + q) % 4], ox, yy, oz, 0.12, 0.11, 0.08);
        }
      }
    }
    // Low glazed vitrine in front of each bay, with brass frame and lit top.
    const [vx, , vz] = p(4.10, 0, T0 + (T1 - T0) * m / N);
    b.box('stone:#eee8dc', vx, 0.012, vz, 0.72, 0.72, 0.42);
    b.box('glass:#b8c8d2', vx, 0.732, vz, 0.68, 0.68, 0.36);
    b.box(brass, vx, 0.72, vz, 0.74, 0.035, 0.43);
    b.box(brass, vx, 1.41, vz, 0.72, 0.035, 0.41);
    b.floor('glow:#fff2d4', vx, vz, 0.62, 0.30, 1.405);
    for (let q = -1; q <= 1; q++) {
      b.box(['#241f22', '#b98f4d', '#e3d2b4'][q + 1], vx + q * 0.20, 0.80, vz, 0.12, 0.20, 0.13);
      b.ball(chrome, vx + q * 0.20, 1.06, vz, 0.04, 0.04, 0.04, 7);
    }
  }
  for (let j = 0; j <= bays; j++) {
    const i = j * step;
    b.rod('metal:#101116', at(4.53, 0.04, i), at(4.53, 3.28, i), 0.085, 0.085, 8);
    b.rod(brass, at(4.59, 0.05, i + 0.07), at(4.59, 2.54, i + 0.07), 0.014, 0.014, 5);
    b.disc(steel, at(4.55, 3.26, i)[0], at(4.55, 3.26, i)[2], 3.26, 0.09, 0.09, 0.04, 8);
  }
  // Central double doors: tall glass leaves, steel pulls and a slim brass threshold.
  for (const s of [-1, 1]) {
    const i = N / 2 + s * 1.15;
    const [dx, , dz] = at(4.57, 0, i);
    b.rod(steel, [dx - 0.10, 0.35, dz], [dx - 0.10, 1.75, dz], 0.022, 0.022, 6);
    b.rod(steel, [dx + 0.10, 0.35, dz], [dx + 0.10, 1.75, dz], 0.022, 0.022, 6);
  }
  band('metal:#c19a58', 4.56, 0.02, 4.56, 0.05, N / 2 - 3, N / 2 + 3);

  // Chrome pebble pendants under the outer soffit: the signature Sam Center motif.
  const pebbles = [
    [-0.17, 7.25, 2.83, 0.30, 0.11, 0.20], [0.02, 7.70, 2.66, 0.24, 0.10, 0.17],
    [0.17, 7.15, 2.94, 0.22, 0.09, 0.15], [0.31, 7.55, 2.70, 0.34, 0.13, 0.22],
    [0.40, 7.10, 2.88, 0.20, 0.08, 0.14], [-0.34, 7.45, 2.76, 0.27, 0.10, 0.18],
    [0.48, 7.62, 2.95, 0.22, 0.085, 0.16], [-0.46, 7.20, 2.91, 0.23, 0.09, 0.16]
  ];
  for (const [t, r, y, rx, ry, rz] of pebbles) {
    const [x, , z] = p(r, 0, t);
    b.rod('metal:#c8c9c9', [x, y + ry * 0.8, z], [x, 3.29, z], 0.008, 0.008, 4);
    b.ball('metal:#090a0d', x, y, z, rx * 0.94, ry, rz * 0.94, 10);
    b.ball(chrome, x, y + 0.012, z, rx, ry * 0.86, rz, 10);
  }
}
