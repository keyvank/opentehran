// Sam Center, Fereshteh — Balad gallery 2cvpznNGTiCqSy (poi_photo-299891, 299890,
// 299888, 299892, 299893, 280020) and Karnaval 3t5NQZjpz5g1zpq8 (interior context).
export const section = {
  title: 'Sam Center · Interior oval-gallery boutique glazing',
  fa: 'سام سنتر · ویترین شیشه‌ای بوتیک‌های گالری بیضی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-83e82bf982b5429186990bc45fa66e18.jpg', // poi_photo-299891, main curved shopfront
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-838870b3a1cd4ce592f9aff491614d02.jpg', // poi_photo-299890, upper gallery / glass balustrade
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-8b49e9b08850464b95a6ac38e1b5ffc4.jpg', // poi_photo-299888, Cookie Box glass bay
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-75b2ead1be99473bbd234dd6884d1578.jpg', // poi_photo-299892, gallery glazing and escalator
  ],
  observed: 'Along the oval corridor, frameless floor-to-ceiling glass panes with slim steel joints, brushed sill and dark top channel form a gently curving boutique row. Inside are glossy black floors and wall panels, white linear lights, two red projecting logo boxes (one white block M, one white script-like emblem), white rounded framed display with a gold bottle, pink promotional panels, and backlit shelf bays lettered ISADORA, BVLGARI, LANCÔME and LOEWE. Gold arcs and red stepped neon lines cross the dark rear wall. The ivory polished floor carries a broad curved black marble band with brass edges; at right a curved glass balustrade with steel shoe and tubular handrail borders the atrium void under a warm cove-lit ceiling.',
  estimated: 'Scale from the 1.65 m eye level, door handles and shelf modules. The curve radii, rear-wall depth, exact product packaging, tiny lightbox text, counter contents and opposite-void context are approximate; reflections are suggested with highlights, and the cropped ends/shops beyond are compressed.',
  camera: [0.85, 1.65, 5.15],
  target: [-1.1, 1.68, -3.2],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math;
  const box = (...p) => b.box(...p), q = (...p) => b.quad(...p);
  const rod = (...p) => b.rod(...p), disc = (...p) => b.disc(...p), ball = (...p) => b.ball(...p);
  const ivory = 'stone:#d8cdba', joint = 'stone:#b7ab97', onyx = 'stone:#151418';
  const dark = 'metal:#1d1b20', frame = 'metal:#262228', steel = 'metal:#bcb8ae';
  const chrome = 'metal:#dfdbd0', gold = 'metal:#bf9655', brass = 'metal:#a67c42';
  const plaster = 'plaster:#e6e2db', warm = 'glow:#ffe3ae', bright = '#fff7e8';
  const pink = 'fabric:#e3a09c', glass = 'glass:#a7c0c5', red = 'glow:#e5152e';
  let seed = 88;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  const xs = z => -2.05 + 0.014 * z * z - 0.02 * z;      // curved shopfront line
  const xr = z => 2.0 + 0.03 * z + 0.018 * z * z;        // curved atrium balustrade
  const bc = z => { const a = xs(z), c = xr(z); return a + 0.38 * (c - a); };
  const halfB = 0.62, zMin = -6.4, zMax = 5.8, N = 40, dz = (zMax - zMin) / N;
  const ribbon = (key, x1, z1, x2, z2, w, y) => {
    const dx = x2 - x1, dz2 = z2 - z1, L = Math.hypot(dx, dz2) || 1, nx = -dz2 / L * w / 2, nz = dx / L * w / 2;
    q(key, [x1 + nx, y, z1 + nz], [x2 + nx, y, z2 + nz], [x2 - nx, y, z2 - nz], [x1 - nx, y, z1 - nz]);
  };

  // Polished corridor floor, recessed curved black marble band, brass edge strips and veins.
  for (let i = 0; i < N; i++) {
    const z0 = zMin + i * dz, z1 = z0 + dz;
    q(ivory, [xs(z0), 0, z0], [xr(z0), 0, z0], [xr(z1), 0, z1], [xs(z1), 0, z1]);
    q('stone:#121116', [xs(z0), 0.004, z0], [xs(z1), 0.004, z1], [-6.45, 0.004, z1], [-6.45, 0.004, z0]);
    const l0 = bc(z0) - halfB, r0 = bc(z0) + halfB, l1 = bc(z1) - halfB, r1 = bc(z1) + halfB;
    q(onyx, [l0, 0.006, z0], [r0, 0.006, z0], [r1, 0.006, z1], [l1, 0.006, z1]);
    q(gold, [l0, 0.008, z0], [l0 + 0.04, 0.008, z0], [l1 + 0.04, 0.008, z1], [l1, 0.008, z1]);
    q(gold, [r0 - 0.04, 0.008, z0], [r0, 0.008, z0], [r1, 0.008, z1], [r1 - 0.04, 0.008, z1]);
    q('stone:#16151a', [xr(z0), 0, z0], [xr(z1), 0, z1], [xr(z1), -3.2, z1], [xr(z0), -3.2, z0]);
    q(gold, [xr(z0) + 0.01, -0.04, z0], [xr(z1) + 0.01, -0.04, z1], [xr(z1) + 0.01, -0.09, z1], [xr(z0) + 0.01, -0.09, z0]);
  }
  q('stone:#35312f', [1.4, -3.2, -7.5], [8, -3.2, -7.5], [8, -3.2, 8], [1.4, -3.2, 8]);
  for (let z = -5.4; z <= 4.8; z += 1.2) {
    const l = bc(z) - halfB, r = bc(z) + halfB;
    if (l - xs(z) > 0.2) q(joint, [xs(z), 0.009, z - 0.008], [l, 0.009, z - 0.008], [l, 0.009, z + 0.008], [xs(z), 0.009, z + 0.008]);
    if (xr(z) - r > 0.2) q(joint, [r, 0.009, z - 0.008], [xr(z), 0.009, z - 0.008], [xr(z), 0.009, z + 0.008], [r, 0.009, z + 0.008]);
  }
  for (let i = 0; i < 22; i++) {
    const z = -5.1 + rnd() * 10.2, c = bc(z), w = halfB - 0.12;
    const x1 = c + (rnd() * 2 - 1) * w, z1 = z + (rnd() - 0.5) * 0.3, x2 = x1 + (rnd() - 0.5) * 0.35, z2 = z1 + (rnd() - 0.5) * 0.4;
    ribbon(i % 4 ? 'stone:#48434a' : 'metal:#7f7778', x1, z1, x2, z2, 0.01 + rnd() * 0.012, 0.011);
  }

  // Interior glossy black floor and dark rear wall.
  for (let i = 0; i < N; i++) {
    const z0 = zMin + i * dz, z1 = z0 + dz;
    q('plaster:#eae6de', [xs(z0), 3.4, z0], [xs(z1), 3.4, z1], [-6.45, 3.4, z1], [-6.45, 3.4, z0]);
    q('plaster:#cdc9c2', [xs(z0), 3.4, z0], [xs(z1), 3.4, z1], [xs(z1), 3.5, z1], [xs(z0), 3.5, z0]);
    q(plaster, [xs(z0), 3.5, z0], [xr(z0) + 0.78, 3.5, z0], [xr(z1) + 0.78, 3.5, z1], [xs(z1), 3.5, z1]);
    q('glow:#ffd59a', [xr(z0) + 0.18, 3.478, z0], [xr(z0) + 0.38, 3.478, z0], [xr(z1) + 0.38, 3.478, z1], [xr(z1) + 0.18, 3.478, z1]);
    q('metal:#3c3835', [xr(z0) + 0.38, 3.49, z0], [xr(z0) + 0.44, 3.49, z0], [xr(z1) + 0.44, 3.49, z1], [xr(z1) + 0.38, 3.49, z1]);
  }
  box('stone:#111116', -6.42, 0, -0.3, 0.12, 3.5, 12.2);
  box('stone:#151419', -2.4, 0, -6.55, 9.6, 3.5, 0.2);
  box('stone:#17151a', -4.06, 0, 5.82, 4.8, 3.5, 0.12);
  for (let z = -5.7; z <= 5.4; z += 1.15) rod('metal:#2d292f', [-6.34, 0.1, z], [-6.34, 3.3, z], 0.012, 0.012, 5);
  for (const x of [-3.45, -0.95, 1.5]) box('glow:#ffd49a', x, 0.28, -6.43, 0.055, 2.9, 0.03);

  // Frameless glazing bays, steel track, double doors and tall pull bars.
  const J = Array.from({length: 9}, (_, i) => -5.4 + 1.4 * i);
  for (let i = 0; i < 8; i++) {
    const z0 = J[i], z1 = J[i + 1];
    if (i === 3) {
      const zm = (z0 + z1) / 2;
      for (const [a, c] of [[z0, zm], [zm, z1]]) q(glass, [xs(a), 0.08, a], [xs(c), 0.08, c], [xs(c), 3.22, c], [xs(a), 3.22, a]);
      for (const zh of [zm - 0.085, zm + 0.085]) {
        rod(steel, [xs(zh) + 0.07, 0.82, zh], [xs(zh) + 0.07, 1.88, zh], 0.018, 0.018, 8);
        for (const y of [0.94, 1.76]) rod(chrome, [xs(zh) + 0.012, y, zh], [xs(zh) + 0.07, y, zh], 0.011, 0.011, 5);
      }
      box(steel, xs(zm) + 0.02, 0.09, zm, 0.055, 0.14, 0.16);
      box(steel, xs(zm) + 0.02, 3.02, zm, 0.055, 0.14, 0.16);
    } else {
      q(glass, [xs(z0), 0.08, z0], [xs(z1), 0.08, z1], [xs(z1), 3.22, z1], [xs(z0), 3.22, z0]);
      q(glass, [xs(z0) + 0.006, 0.18, z0 + 0.12], [xs(z0) + 0.006, 0.18, z0 + 0.72], [xs(z0) + 0.006, 2.7, z0 + 0.42], [xs(z0) + 0.006, 2.7, z0 + 0.12]);
    }
    rod(steel, [xs(z0), 0.05, z0], [xs(z1), 0.05, z1], 0.032, 0.032, 7);
    rod(dark, [xs(z0), 3.27, z0], [xs(z1), 3.27, z1], 0.05, 0.05, 7);
  }
  for (const z of J) {
    rod(steel, [xs(z), 0.08, z], [xs(z), 3.22, z], 0.014, 0.014, 6);
    box(steel, xs(z) + 0.016, 0.09, z, 0.045, 0.13, 0.07);
    box(steel, xs(z) + 0.016, 3.09, z, 0.045, 0.13, 0.07);
  }

  // Interior ceiling linear lights, downlights and track spots.
  for (const x of [-2.75, -3.95, -5.15]) box('glow:#ffe6b8', x, 3.365, -0.6, 0.08, 0.028, 9.6);
  for (const x of [-2.75, -3.75, -4.75, -5.75]) for (let z = -5.0; z <= 4.2; z += 1.8) {
    disc('glow:#ffe8bf', x, z, 3.379, 0.052, 0.052, 0.017, 8);
  }

  // Gold arcs, red stepped neon and wall screens over the black rear wall.
  const arc = (x, zc, yc, rz, ry, a0, a1, k, r) => {
    let prev = null;
    for (let i = 0; i <= 22; i++) {
      const a = a0 + (a1 - a0) * i / 22, p = [x, yc + ry * sin(a), zc + rz * cos(a)];
      if (prev) rod(k, prev, p, r, r, 6);
      prev = p;
    }
  };
  arc(-6.3, -1.35, 2.16, 2.25, 0.95, -0.55 * PI, 0.85 * PI, gold, 0.032);
  arc(-6.3, 1.35, 2.22, 1.4, 0.78, -0.35 * PI, 1.15 * PI, gold, 0.03);
  arc(-6.3, -4.1, 2.08, 1.15, 0.7, 0.1 * PI, 1.4 * PI, gold, 0.03);
  const neon = (zc, yc) => {
    for (let i = 0; i < 5; i++) {
      const len = 0.5 + 0.55 * Math.abs(sin(i * 1.7 + 0.5)), y = yc + (i - 2) * 0.055;
      rod(red, [-6.28, y, zc - len / 2], [-6.28, y, zc + len / 2], 0.012, 0.012, 5);
    }
    rod(red, [-6.28, yc - 0.11, zc + 0.18], [-6.28, yc + 0.11, zc + 0.18], 0.012, 0.012, 5);
  };
  neon(-0.95, 2.3); neon(-4.75, 2.25);
  const screen = (zc, yc, wz, hy, col) => {
    box(frame, -6.32, yc - hy / 2 - 0.035, zc, 0.05, hy + 0.07, wz + 0.07);
    q(col, [-6.29, yc - hy / 2, zc - wz / 2], [-6.29, yc - hy / 2, zc + wz / 2], [-6.29, yc + hy / 2, zc + wz / 2], [-6.29, yc + hy / 2, zc - wz / 2]);
    q('glow:#f3dcc0', [-6.285, yc - hy * 0.2, zc - wz * 0.3], [-6.285, yc - hy * 0.2, zc + wz * 0.1], [-6.285, yc + hy * 0.25, zc + wz * 0.1], [-6.285, yc + hy * 0.25, zc - wz * 0.3]);
  };
  screen(-2.55, 2.5, 0.95, 0.55, 'glow:#3f708c');
  screen(0.65, 2.55, 0.78, 0.48, 'glow:#593f5f');
  screen(-5.35, 2.45, 0.65, 0.4, 'glow:#356070');

  // Backlit brand shelf units just inside the glass; lettering faces the corridor (+X).
  const palette = ['metal:#c9a35c', 'stone:#efe5d2', 'fabric:#c98a95', 'metal:#2b292f', 'glow:#f6e6ca', 'stone:#a65b54', 'metal:#7c8d8f'];
  const shelfBay = (zc, brand) => {
    const xw = xs(zc) - 0.63, wZ = 0.92, dX = 0.24, zL = zc - wZ / 2, zR = zc + wZ / 2;
    box(frame, xw + dX / 2, 0.92, zL, dX + 0.03, 1.72, 0.055);
    box(frame, xw + dX / 2, 0.92, zR, dX + 0.03, 1.72, 0.055);
    box(frame, xw + dX / 2, 2.44, zc, dX + 0.03, 0.2, wZ + 0.08);
    box(frame, xw + dX / 2, 0.86, zc, dX + 0.03, 0.08, wZ + 0.08);
    q('glow:#efe4cf', [xw, 0.98, zL + 0.04], [xw, 0.98, zR - 0.04], [xw, 2.4, zR - 0.04], [xw, 2.4, zL + 0.04]);
    for (const y of [1.17, 1.53, 1.89, 2.25]) {
      box(frame, xw + dX / 2, y - 0.03, zc, dX, 0.03, wZ - 0.1);
      for (let j = 0; j < 6; j++) {
        const pz = zL + 0.14 + j * (wZ - 0.28) / 5, ph = 0.09 + rnd() * 0.11;
        const px = xw + 0.06 + rnd() * (dX - 0.12), pw = 0.1 + rnd() * 0.06, pd = 0.07 + rnd() * 0.05;
        box(palette[Math.floor(rnd() * palette.length)], px, y, pz, pw, ph, pd);
        if (rnd() < 0.45) box('metal:#caa65f', px + 0.03, y + ph, pz, pw * 0.5, 0.035, pd * 0.45);
      }
      for (let k = 0; k < 2; k++) {
        const pz = zL + 0.22 + k * 0.38, xb = xw + 0.13;
        rod('metal:#d8cfbc', [xb, y + 0.005, pz], [xb, y + 0.155, pz], 0.026, 0.022, 7);
        ball('glow:#a9d5d1', xb, y + 0.17, pz, 0.03, 0.035, 0.03, 6);
      }
    }
    sign(xw + dX + 0.03, 2.54, zc, 0.82, 0.105, '', brand, 'transparent', '#f5efe2', Math.PI / 2);
  };
  shelfBay(-4.25, 'LANCÔME'); shelfBay(-3.0, 'LOEWE');
  shelfBay(-1.62, 'ISADORA'); shelfBay(-0.36, 'BVLGARI');

  // Rounded illuminated display with gold bottle, above a glossy counter near the glass.
  const zf = 1.95, xf = xs(zf) - 0.2, yf = 1.45;
  q('stone:#0e0d11', [xf, yf - 0.34, zf - 0.49], [xf, yf - 0.34, zf + 0.49], [xf, yf + 0.34, zf + 0.49], [xf, yf + 0.34, zf - 0.49]);
  for (const y of [yf - 0.32, yf + 0.32]) rod('glow:#fff4df', [xf + 0.01, y, zf - 0.45], [xf + 0.01, y, zf + 0.45], 0.038, 0.038, 6);
  for (const z of [zf - 0.45, zf + 0.45]) rod('glow:#fff4df', [xf + 0.01, yf - 0.29, z], [xf + 0.01, yf + 0.29, z], 0.038, 0.038, 6);
  for (const z of [zf - 0.45, zf + 0.45]) for (const y of [yf - 0.32, yf + 0.32]) ball('glow:#fff4df', xf + 0.01, y, z, 0.038, 0.038, 0.038, 6);
  rod(gold, [xf + 0.006, 1.2, zf + 0.22], [xf + 0.006, 1.52, zf + 0.22], 0.034, 0.028, 8);
  ball(gold, xf + 0.006, 1.56, zf + 0.22, 0.036, 0.038, 0.036, 6);
  box('glow:#fff7e8', xf + 0.018, 1.28, zf + 0.22, 0.006, 0.13, 0.07);
  for (let i = 0; i < 3; i++) box(bright, xf + 0.004, 1.42 - i * 0.045, zf - 0.2, 0.012, 0.013, 0.16 - i * 0.04);
  box(onyx, -2.59, 0, zf, 0.55, 0.82, 0.95);
  box(frame, -2.59, 0.82, zf, 0.6, 0.035, 0.99);
  box(warm, -2.32, 0.83, zf, 0.012, 0.024, 0.91);

  // Dark POS desk, monitor, brass stool and small counter accessories.
  box(onyx, -2.75, 0, 3.0, 0.58, 0.88, 1.02);
  box(frame, -2.75, 0.88, 3.0, 0.62, 0.035, 1.06);
  box(warm, -2.45, 0.89, 3.0, 0.012, 0.022, 0.96);
  box(dark, -2.46, 1.02, 2.84, 0.045, 0.34, 0.48);
  q('glow:#a9c9cc', [-2.435, 1.05, 2.62], [-2.435, 1.05, 3.06], [-2.435, 1.33, 3.06], [-2.435, 1.33, 2.62]);
  rod(frame, [-2.46, 0.9, 2.84], [-2.46, 1.04, 2.84], 0.022, 0.022, 6);
  box('metal:#343137', -2.68, 0.91, 3.28, 0.26, 0.025, 0.42);
  rod(brass, [-2.72, 0.02, 3.5], [-2.72, 0.45, 3.5], 0.035, 0.055, 8);
  disc('wood:#9d6b3f', -2.72, 3.5, 0.45, 0.16, 0.16, 0.05, 12);

  // Two coral promotional panels with circular motifs just inside the glazing.
  for (const [zc, tone] of [[-1.02, '#e7aaa2'], [-0.54, '#dc8d8e']]) {
    const xp = xs(zc) - 0.28;
    q(pink, [xp, 0.55, zc - 0.16], [xp, 0.55, zc + 0.16], [xp, 2.0, zc + 0.16], [xp, 2.0, zc - 0.16]);
    q(tone, [xp + 0.004, 0.72, zc - 0.12], [xp + 0.004, 0.72, zc + 0.12], [xp + 0.004, 1.22, zc + 0.12], [xp + 0.004, 1.22, zc - 0.12]);
    rod('glow:#f4d5bf', [xp + 0.02, 1.46, zc], [xp + 0.05, 1.46, zc], 0.105, 0.105, 12);
    rod('glow:#4c2830', [xp + 0.052, 1.46, zc], [xp + 0.064, 1.46, zc], 0.052, 0.052, 10);
    for (let i = 0; i < 3; i++) box(bright, xp + 0.01, 1.72 - i * 0.06, zc, 0.01, 0.016, 0.18 - i * 0.03);
  }

  // Red projecting logo boxes: large white block M, and the smaller script emblem.
  const logoBox = (zc, yc, wZ, h, type) => {
    const xc = xs(zc) - 0.22, dX = 0.16;
    box(frame, xc, yc - h / 2, zc, dX, h, wZ);
    const xface = xc + dX / 2 + 0.003;
    q(red, [xface, yc - h / 2 + 0.02, zc - wZ / 2 + 0.02], [xface, yc - h / 2 + 0.02, zc + wZ / 2 - 0.02], [xface, yc + h / 2 - 0.02, zc + wZ / 2 - 0.02], [xface, yc + h / 2 - 0.02, zc - wZ / 2 + 0.02]);
    for (const s of [-1, 1]) box(dark, xc - 0.02, yc + h / 2, zc + s * wZ * 0.28, 0.036, 3.47 - (yc + h / 2), 0.036);
    if (type === 'M') {
      const xw = xface + 0.008, yT = yc + 0.23, yB = yc - 0.21, wa = 0.075;
      for (const s of [-1, 1]) box(bright, xw, yB, zc + s * 0.135, 0.012, yT - yB, wa);
      box(bright, xw, yT - wa, zc, 0.012, wa, 0.345);
      box(bright, xw, yc - 0.02, zc, 0.012, yT - (yc - 0.02), wa);
    } else {
      const xw = xface + 0.008;
      for (const s of [-1, 1]) {
        rod(bright, [xw, yc + 0.06, zc + s * 0.03], [xw, yc - 0.05, zc + s * 0.11], 0.022, 0.022, 6);
        rod(bright, [xw, yc - 0.05, zc + s * 0.11], [xw, yc - 0.17, zc + s * 0.055], 0.022, 0.022, 6);
        rod(bright, [xw, yc + 0.03, zc + s * 0.04], [xw, yc - 0.02, zc + s * 0.15], 0.019, 0.019, 6);
      }
      ball(bright, xw + 0.005, yc + 0.2, zc, 0.032, 0.042, 0.032, 6);
      box(bright, xw, yc - 0.15, zc, 0.012, 0.15, 0.045);
    }
  };
  logoBox(1.15, 2.78, 0.52, 0.78, 'M');
  logoBox(-3.02, 2.54, 0.42, 0.66, 'script');

  // Curved glass balustrade with steel shoe, tubular cap and fine standoffs.
  const R = Array.from({length: 31}, (_, i) => zMin + i * (zMax - zMin) / 30);
  for (let i = 0; i < 30; i++) {
    const z0 = R[i], z1 = R[i + 1];
    q(glass, [xr(z0), 0.07, z0], [xr(z1), 0.07, z1], [xr(z1), 1.06, z1], [xr(z0), 1.06, z0]);
    rod(steel, [xr(z0), 0.04, z0], [xr(z1), 0.04, z1], 0.045, 0.045, 7);
    rod(chrome, [xr(z0), 1.09, z0], [xr(z1), 1.09, z1], 0.036, 0.036, 8);
  }
  for (let i = 0; i <= 30; i += 2) {
    const z = R[i];
    rod('metal:#9aa0a0', [xr(z), 0.08, z], [xr(z), 1.05, z], 0.011, 0.011, 5);
    for (const y of [0.3, 0.86]) rod(chrome, [xr(z) - 0.05, y, z], [xr(z) - 0.012, y, z], 0.016, 0.016, 6);
  }

  // Corridor recessed downlights, speaker/sprinkler trim and reflected light streaks.
  for (const z of [-5.2, -3.4, -1.6, 0.2, 2.0, 3.8]) {
    const a = xs(z), c = xr(z);
    for (const f of [0.3, 0.72]) {
      const x = a + (c - a) * f;
      disc('metal:#716c65', x, z, 3.48, 0.078, 0.078, 0.018, 10);
      disc('glow:#fff0cc', x, z, 3.474, 0.048, 0.048, 0.022, 9);
    }
  }
  for (const [x, z] of [[-0.4, -4.1], [0.9, -0.7], [-0.9, 2.7], [1.3, 3.2]]) disc('metal:#77726b', x, z, 3.482, 0.038, 0.038, 0.014, 8);
  for (const z of [-4.2, -2.6, -1.0, 0.6, 2.2]) {
    const c = bc(z), x1 = xs(z) + 0.2, x2 = c - halfB - 0.15;
    if (x2 > x1) ribbon('stone:#eee4d2', x1, z, x2, z + 0.12, 0.16, 0.012);
    ribbon('metal:#7e6e54', c - 0.22, z + 0.04, c + 0.25, z - 0.06, 0.075, 0.012);
  }
}
