// https://www.openstreetmap.org/way/1095194838 — skateboard pitch, ~30 × 47 m.
// https://www.openstreetmap.org/way/516671339 — Mehregan Park (not the Fadak branch).
// The two adjoining footprints follow scene.pack; course, gate and mural are interpretations.
const both = [-1, 1];
export const site = {
  name: 'Liv Skate Park · Mehregan', fa: 'اسکیت پارک لیو مهرگان', kind: 'stadium',
  x: 9215.3, z: -11595.5, angle: 0.66, arrival: [0, 19.5, 0.055],
  caption: 'Mehregan Park · Through the skateboard gate to the quarter pipes and stair rail',
  aliases: 'Live Skatepark Lio skateboarding BMX Darabad بوستان مهرگان اسکیت برد دارآباد',
  lots: [[0, 0, 14.8, 23], [-4, -27, 11, 3.5], [18.5, -17, 3.3, 6.6]],
  solids: [
    [-4, -27, 10.5, 3], [18.5, -17, 2.9, 6], [0, -19, 9.5, 2.9],
    [0, -7, 3.6, 4.2], [2.45, 7.5, 0.13, 2.2], [-3, 7.5, 0.52, 2],
    [-2.4, 15.3, 1, 0.42], [2.65, 15.2, 1, 0.36],
    ...both.flatMap(s => [[8 * s, 2.6, 2.9, 3.6], [14 * s, -4.5, 0.1, 17.5],
      [8.1 * s, 13, 5.9, 0.13]]),
  ],
};

function rail(b, a, c, bays, scale = 1) {
  const p = (t, h) => [a[0] + (c[0] - a[0]) * t, a[1] + h * scale, a[2] + (c[2] - a[2]) * t];
  for (let i = 0; i <= bays; i++)
    b.rod('iron', p(i / bays, 0), p(i / bays, 1.06), 0.048, 0.048, 6);
  for (const h of [0.26, 0.66, 1.06])
    b.rod(h === 1.06 ? 'honey' : 'steel', p(0, h), p(1, h), 0.043);
}

// Two cross-slope transitions and a wider return across the high end of the park.
function pipe(b, side, rise) {
  const w = side ? 3.6 : 9.5, top = 0.17 + rise;
  const p = (u, t, y) => side ? [side * u, y, 2.6 + t] : [t, y, -11 - u];
  const edge = (i, t, base = false) => {
    const a = i * Math.PI / 24;
    return p(5.1 + 3.6 * Math.sin(a), t, base ? 0.11 : top - rise * Math.cos(a));
  };
  for (let i = 0; i < 12; i++) {
    b.quad(i === 10 ? 'honey' : i === 11 ? 'white' : 'slate',
      edge(i, w), edge(i, -w), edge(i + 1, -w), edge(i + 1, w));
    for (const t of [-w, w]) {
      b.quad('teal', edge(i, t, true), edge(i + 1, t, true), edge(i + 1, t), edge(i, t));
      b.rod('jade', edge(i, t), edge(i + 1, t), 0.065, 0.065, 5);
    }
  }
  b.quad('metal', edge(12, -w), edge(12, w), p(10.9, w, top), p(10.9, -w, top));
  b.quad('teal', p(10.9, w, 0.1), p(10.9, -w, 0.1), p(10.9, -w, top), p(10.9, w, top));
  b.rod('steel', edge(12, -w), edge(12, w), 0.088);
  rail(b, p(10.8, -w, top), p(10.8, w, top), side ? 5 : 12);
  for (const t of [-w, w]) {
    b.quad('teal', edge(12, t, true), p(10.9, t, 0.11), p(10.9, t, top), edge(12, t));
    rail(b, p(8.9, t, top), p(10.8, t, top), 2);
    const flash = (u, y) => p(u, t * 1.003, y);
    for (const u of [8.85, 9.35, 9.85])
      b.quad('jade', flash(u, 0.27), flash(u + 0.28, 0.27), flash(u + 0.96, top), flash(u + 0.68, top));
  }
}

function streetSet(b) {
  b.box('teal', 0, 0.08, -7, 7.2, 1.04, 2.4);
  for (let i = 0; i < 6; i++) {
    const z = -3.05 - i * 0.5, h = 0.16 * (i + 1);
    b.box('carved', -1.8, 0.14, z, 3.6, h, 0.5);
    b.box('honey', -1.8, h + 0.14, z + 0.2, 3.6, 0.02, 0.1);
  }
  for (const [x, z, toe] of [[0, -5.8, -2.8], [-3.6, -8.2, -11.2]]) {
    b.quad('slate', [x, 1.12, z], [3.6, 1.12, z], [3.6, 0.17, toe], [x, 0.17, toe]);
    for (const u of [x, 3.6])
      b.quad('teal', [u, 0.1, z], [u, 1.12, z], [u, 0.17, toe], [u, 0.1, toe]);
  }
  for (const [z, y] of [[-7.3, 1.12], [-5.8, 1.12], [-2.8, 0.16]])
    b.rod('iron', [-0.32, y, z], [-0.32, y + 0.62, z], 0.05);
  b.rod('orange', [-0.32, 1.74, -7.5], [-0.32, 1.74, -5.8], 0.056);
  b.rod('orange', [-0.32, 1.74, -5.8], [-0.32, 0.75, -2.7], 0.056);
  // A low manual pad and a flat bar flank the run-in from the gate.
  b.box('teal', -3, 0.12, 7.5, 1, 0.36, 4);
  b.box('carved', -3, 0.48, 7.5, 1.04, 0.08, 4);
  for (const x of [-3.5, -2.5]) b.box('iron', x, 0.5, 7.5, 0.062, 0.07, 4.03);
  for (const z of [5.65, 7.5, 9.35]) {
    b.box('iron', 2.45, 0.16, z, 0.26, 0.04, 0.16);
    b.rod('orange', [2.45, 0.19, z], [2.45, 0.65, z], 0.041);
  }
  b.rod('red', [2.45, 0.65, 5.3], [2.45, 0.65, 9.7], 0.055);
}

// The gate is an enlarged version of the maple boards resting on the bench.
function board(b, x, y, z, scale, color) {
  const p = (u, v, d) => [x + u * scale, y + v * scale, z + d * scale];
  b.box(color, ...p(0, -0.105, -0.007), 0.58 * scale, 0.21 * scale, 0.014 * scale);
  b.floor('stoneRose', x, z - 0.007 * scale, 0.58 * scale, 0.014 * scale, y - 0.105 * scale);
  for (const s of both) {
    const tip = (i, k, d = 0) => p(s * (0.29 + 0.11 * Math.sin(i * 0.22)),
      k * 0.105 * Math.cos(i * 0.22), -0.04 * Math.sin(i * 0.22) - d);
    for (let j = 0; j < 7; j++) {
      b.quad(color, tip(j, -1), tip(j, 1), tip(j + 1, 1), tip(j + 1, -1));
      b.quad('slate', tip(j, -1, 0.014), tip(j, 1, 0.014), tip(j + 1, 1, 0.014), tip(j + 1, -1, 0.014));
      for (const k of both)
        b.quad('stoneRose', tip(j, k), tip(j + 1, k), tip(j + 1, k, 0.014), tip(j, k, 0.014));
    }
    const u = s * 0.244;
    b.box('iron', ...p(u, -0.034, 0.018), 0.061 * scale, 0.068 * scale, 0.036 * scale);
    b.rod('steel', p(u, -0.103, 0.047), p(u, 0.103, 0.047), 0.013 * scale);
    const r = 0.029 * scale;
    for (const k of both) {
      const [a, h, c] = p(u, k * 0.081, 0.047);
      b.lathe('ivory', a, c, h, [[r * 0.4, -r * 0.61], [r, -r * 0.61], [r, r * 0.61], [r * 0.4, r * 0.61]], 10);
    }
  }
}

function bmx(b) {
  const p = (u, v, d = 0) => [-2.4 + u, 0.13 + v, 15.35 + d];
  const tube = (a, c, r = 0.022, key = 'orange') => b.rod(key, p(...a), p(...c), r, r, 6);
  for (const s of both) {
    const rim = (i, r, d) => p(s * 0.5 + r * Math.cos(i * Math.PI / 12),
      0.27 + r * Math.sin(i * Math.PI / 12), d);
    const profile = [[0.203, -0.011], [0.216, -0.021], [0.25, -0.031], [0.27, -0.012],
      [0.27, 0.012], [0.25, 0.031], [0.216, 0.021], [0.203, 0.011], [0.203, -0.011]];
    for (let i = 0; i < 24; i++) {
      for (let j = 0; j < 8; j++)
        b.quad(j === 0 || j >= 6 ? 'steel' : 'iron', rim(i, ...profile[j]), rim(i + 1, ...profile[j]),
          rim(i + 1, ...profile[j + 1]), rim(i, ...profile[j + 1]));
      b.rod('steel', rim(i, 0, i % 2 ? 0.024 : -0.024), rim(i, 0.207, 0), 0.003, 0.003, 3);
    }
    tube([s * 0.5, 0.27, -0.15], [s * 0.5, 0.27, 0.15], 0.022, 'metal');
    const d = s * 0.043;
    tube([-0.5, 0.27, d], [-0.11, 0.29], 0.015);
    tube([-0.5, 0.27 + s * 0.024, 0.04], [-0.11, 0.29 + s * 0.071, 0.04], 0.007, 'metal');
    tube([-0.5, 0.27, d], [-0.23, 0.63], 0.015);
    tube([0.5, 0.27, d], [0.34, 0.55], 0.019, 'iron');
    tube([0.29, 0.74], [0.29, 0.92, s * 0.23], 0.016, 'metal');
    tube([0.29, 0.92, s * 0.23], [0.25, 0.92, s * 0.35], 0.022, 'iron');
    tube([-0.11, 0.29, d], [-0.11 + 0.135 * s, 0.29, d], 0.013, 'iron');
    b.box('metal', ...p(-0.11 + 0.135 * s, 0.276, d * 2), 0.08, 0.028, 0.09);
  }
  tube([-0.11, 0.29, -0.05], [-0.11, 0.29, 0.05], 0.025, 'metal');
  b.ball('iron', ...p(-0.11, 0.29, 0.035), 0.075, 0.075, 0.012, 10);
  tube([-0.11, 0.29], [-0.25, 0.68]);
  tube([-0.23, 0.63], [0.31, 0.66]);
  tube([-0.11, 0.29], [0.34, 0.55]);
  tube([0.34, 0.55], [0.29, 0.74], 0.029);
  b.ball('iron', ...p(-0.25, 0.69), 0.123, 0.036, 0.069, 8);
}

function clubhouse(b, sign) {
  b.box('azure', -4, -0.3, -27, 21, 5.5, 6);
  b.box('slate', -4, 5.2, -27, 21.6, 0.21, 6.6);
  // Snow line over overlapping Alborz ridges.
  const sun = (i, k) => [-11.4 + 0.76 * Math.sin(i), 4.1 + k * 0.76 * Math.cos(i), -23.985];
  for (let j = -7; j < 7; j++) {
    const a = j * 0.22, c = a + 0.22;
    b.quad('honey', sun(a, -1), sun(a, 1), sun(c, 1), sun(c, -1));
  }
  const peaks = [2.3, 3.2, 2.7, 4.4, 3.2, 3.8, 2.9, 3.3, 4.9, 3.6, 3, 4, 3.2, 3.6, 2.6];
  const p = (i, y, dz = 0) => [-14.5 + i * 1.5, y, -23.97 + dz];
  for (let i = 0; i < 14; i++) {
    const a = peaks[i], c = peaks[i + 1];
    b.quad('ivory', p(i, 0), p(i + 1, 0), p(i + 1, c), p(i, a));
    b.quad(c > a ? 'teal' : 'enamelBlue', p(i, 0, 0.04), p(i + 1, 0, 0.04),
      p(i + 1, c * 0.88, 0.04), p(i, a * 0.88, 0.04));
    b.quad('slate', p(i, 0, 0.07), p(i + 1, 0, 0.07),
      p(i + 1, 1.7 + 0.7 * Math.sin(i + 1), 0.07), p(i, 1.7 + 0.7 * Math.sin(i), 0.07));
  }
  b.box('steel', -12.1, 0, -23.87, 2.45, 2.65, 0.16);
  for (const s of both) b.box('glass', -12.1 + s * 0.56, 0.08, -23.76, 1.05, 2.46, 0.08);
  b.box('brick', 18.5, -0.2, -17, 5.8, 3.6, 12);
  b.box('slate', 18.5, 3.4, -16.7, 6.5, 0.2, 13.4);
  for (let i = 0; i < 5; i++) b.box('glass', 16.4 + i * 1.05, 0.72, -10.97, 0.94, 1.67, 0.11);
  sign(18.5, 2.9, -10.9, 4.8, 0.85, 'بوستان مهرگان', 'MEHREGAN PARK', '#155b59', '#fff4d8');
}

export function draw(b, sign) {
  // Small pours follow the grade from the entrance apron to the uphill wall.
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++)
    b.box('steel', -10.5 + i * 7, -0.08, -18.5 + j * 7, 7, 0.24, 7);
  for (const x of [-10.5, -3.5, 3.5, 10.5]) {
    b.box('metal', x, -0.08, 17.5, 7, 0.19, 9);
    b.floor('pavers', x, 17.5, 7, 9, 0.13, 2.4);
  }
  b.ring('teal', 0, 3, 0.188, 2.6, 2.6, 0.31);
  b.ring('white', 0, 3, 0.19, 2.15, 2.15, 0.09);
  for (const s of both) {
    pipe(b, s, s < 0 ? 2.55 : 1.92);
    rail(b, [14 * s, 0.14, -22], [14 * s, 0.14, 13], 16);
    rail(b, [14 * s, 0.14, 13], [2.2 * s, 0.14, 13], 6);
    b.box('slate', s * 2.2, 0, 12.86, 0.17, 3.75, 0.17);
    b.box('honey', s * 2.2, 0.15, 12.86, 0.23, 0.48, 0.23);
    for (const z of [-13, 10]) {
      const x = 13.9 * s;
      b.rod('metal', [x, 0, z], [x, 7, z], 0.115, 0.073);
      b.box('iron', x, 6.86, z, 1.52, 0.12, 0.18);
      for (const u of both) {
        b.box('slate', x + u * 0.42, 6.95, z, 0.71, 0.51, 0.25);
        b.box('fluorescent', x + u * 0.42, 7, z + 0.13, 0.6, 0.39, 0.04);
      }
      b.floor('lampPool', 9 * s, z, 11, 11, 0.21);
    }
    for (const z of [-6, 1, 8, 16]) b.tree(s * 15.7, z, z === 1 ? 9 : 6, z === 1 ? 'plane' : 'cypress');
  }
  pipe(b, 0, 1.65);
  streetSet(b);
  clubhouse(b, sign);
  board(b, 0, 3.4, 13.05, 7.4, 'red');
  sign(0, 3.4, 13.09, 2.99, 1.29, 'اسکیت پارک لیو', 'LIV SKATE PARK', '#a32823', '#fff8df');
  b.box('goldLight', 0, 2.59, 12.99, 3.7, 0.045, 0.07);
  b.bench(2.65, 15.2, 0);
  board(b, 2.17, 0.78, 15.27, 1, 'jade');
  board(b, 3.1, 0.78, 15.27, 1, 'orange');
  rail(b, [-3.22, 0.12, 15], [-1.58, 0.12, 15], 1, 0.87);
  bmx(b);
}
