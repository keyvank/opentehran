import * as T from './vendor/three.module.min.js';
import { mats, graphic, lambert } from './scenery.js';
import { Plaza, tau } from './plaza.js';
import { height, groundGroup } from './terrain.js';
import { plaque } from './architecture.js';
import { milad, axis, miladPools } from './milad-plan.js';

const { cos, sin } = Math;
const sides = [-1, 1];
const polar = (a, r, h) => [r * cos(a), h, r * sin(a)];
const stone = 'miladStone', trim = 'miladTrim', glass = 'miladWindow';
const ribs = 'miladRibs', line = 'miladLine', shade = 'miladShade';

function materials() {
  const cladding = graphic(512, 512, c => {
    c.fillStyle = '#e6ded2';
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = `rgba(95,83,75,${0.04 + 0.031 * sin(i * 5)})`;
      c.fillRect(0, i * 64, 512, 63);
      c.fillStyle = '#64574472';
      c.fillRect(0, i * 64, 512, 1);
      for (let j = 0; j < 5; j++) {
        const x = j * 128 + (i % 2) * 64;
        c.fillStyle = '#60504357';
        c.fillRect(x, i * 64, 1, 64);
        for (const k of [8, 56]) c.fillRect(x + 6, i * 64 + k, 1.8, 1.8);
      }
    }
    for (let i = 1; i < 3700; i++) {
      c.fillStyle = '#5c50420a';
      c.fillRect((i * 197.331) % 512, (i * 17.563) % 512, 1, 14 * sin(i));
    }
  });
  const glazing = graphic(1024, 256, c => {
    const g = c.createLinearGradient(0, 0, 0, 256);
    for (const [t, s] of [[0, '#243949'], [0.23, '#406373'], [0.62, '#5b7d88'],
      [0.77, '#405965'], [0.8, '#273c49'], [1, '#142935']]) g.addColorStop(t, s);
    c.fillStyle = g;
    c.fillRect(0, 0, 1024, 256);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = `rgba(4,21,32,${0.14 + 0.12 * sin(i * 54)})`;
      c.fillRect(i * 128, 0, 128, 256);
      c.fillStyle = '#132431';
      c.fillRect(i * 128, 0, 6, 256);
      c.fillStyle = '#eefbffac';
      c.fillRect(i * 128 + 6, 0, 1.5, 256);
    }
    c.fillStyle = '#15232eab';
    for (const y of [0, 45, 217, 252]) c.fillRect(0, y, 1024, 4);
  });
  const lights = graphic(1024, 256, c => {
    c.fillStyle = '#060b11';
    c.fillRect(0, 0, 1024, 256);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, g = c.createLinearGradient(x, 0, x, 256);
      g.addColorStop(0, '#353024');
      g.addColorStop(0.18, i === 4 ? '#99b5cf' : '#ffe9bb');
      g.addColorStop(1, '#492f28');
      c.globalAlpha = [0.68, 0.36, 0.07, 0.45, 0.59, 0.17, 0.63, 0.66][i];
      c.fillStyle = g;
      c.fillRect(x + 7, 6, 118, 211);
      c.fillStyle = '#fff9df';
      c.fillRect(x + 22, 38, 77, 9);
    }
  });
  mats[stone] = lambert(0xfffcf6, cladding, { fog: false, emissiveMap: cladding });
  mats[shade] = lambert(0x303944, mats.curb?.map, { fog: false });
  mats[trim] = lambert(0xece6d6, mats.curb?.map, { fog: false });
  mats[ribs] = lambert(0xfaf1d9, null, { fog: false });
  mats[glass] = new T.MeshStandardMaterial({
    map: glazing, side: T.DoubleSide, roughness: 0.22, metalness: 0.51,
    envMapIntensity: 0.8, fog: false, emissive: 0xffffff, emissiveMap: lights, emissiveIntensity: 0,
  });
  mats.miladLift = lambert(0xe4f6fd, glazing, { fog: false });
  mats.miladRoof = lambert(0xb7af9e, cladding, { fog: false });
  for (const [k, color] of [[line, 0xffdfa5], ['miladIce', 0x9be2fe], ['miladRed', 0xff2821]])
    mats[k] = new T.MeshBasicMaterial({ color, side: T.DoubleSide, fog: false });
}

// Profiles include the horizontal soffits between successive diameters.
// Keep the panel seams of the curtain walls in phase between floors.
function profile(b, key, rows, n = 72, repeats = 12, entrance = false) {
  for (let j = 1; j < rows.length; j++) {
    const [y, r] = rows[j - 1], [h, w] = rows[j];
    for (let i = 0; i < n; i++) {
      if (entrance && i >= 70 && i < 74) continue;
      const a = i * tau / n, u = (i + 1) * tau / n;
      b.quad(key, polar(a, r, y), polar(u, r, y), polar(u, w, h), polar(a, w, h),
        repeats / n, key === glass ? 1 : Math.max(0.15, Math.hypot(w - r, h - y) / 8), i * repeats / n);
    }
  }
}
function ledge(b, key, y, r, w, h, n = 72) {
  profile(b, key, [[y, r - w], [y, r], [y + h, r], [y + h, r - w]], n);
}

function shaft(b, detail) {
  // Four broad concrete fins with recessed lift banks. The foot fans
  // outward above the podium; the neck ends at the 245 m bell.
  const levels = [[16, 15.18], [31, 14.7], [74, 13.42], [139, 11.88], [208, 10.49], [245, 9.69]];
  for (let face = 0; face < 4; face++) {
    const a = Math.PI / 2 * face;
    const point = (r, h, f, u) => [r * (cos(a) * f - sin(a) * u), h, r * (sin(a) * f + cos(a) * u)];
    for (let j = 1; j < levels.length; j++) {
      const [y, r] = levels[j - 1], [h, w] = levels[j];
      const panel = (key, u, v, f, g, repeat = 1) => b.quad(key,
        point(r, y, f, u), point(r, y, g, v), point(w, h, g, v), point(w, h, f, u),
        repeat, (h - y) / (key === 'miladLift' ? 3.64 : 9.2));
      panel(face === 3 ? shade : 'miladLift', -0.208, 0.208, 0.785, 0.785, 0.51);
      panel(trim, -0.018, 0.018, 0.819, 0.819);
      for (const i of sides) {
        panel(shade, 0.207 * i, 0.244 * i, 0.778, 0.988);
        panel(stone, 0.244 * i, 0.412 * i, 0.988, 0.988, 0.38);
        panel(stone, 0.412 * i, 0.7 * i, 0.988, 0.7, 0.64);
        panel(trim, 0.231 * i, 0.25 * i, 0.992, 0.992);
        if (detail) panel('miladIce', 0.207 * i, 0.222 * i, 0.912, 0.912);
      }
    }
    if (detail) for (let h = 26; h < 239; h += 5.2) {
      const j = levels.findIndex(([y]) => y >= h);
      const [y, r] = levels[j - 1], [top, w] = levels[j];
      const radius = r + (w - r) * (h - y) / (top - y);
      b.rod(trim, point(radius, h, 0.8, -0.211), point(radius, h, 0.8, 0.211), 0.068, 0.068, 4);
    }
  }
  profile(b, stone, [[240, 8.86], [246, 10.06], [252, 11.64], [256, 14.75]], 24);
  for (let i = 0; i < 24; i++) {
    const a = (i + 0.5) * tau / 24;
    b.rod(trim, polar(a, 9.52, 242), polar(a, 12.02, 251), 0.33, 0.5, 6);
  }
  ledge(b, shade, 250.5, 12.18, 1.4, 0.84, 48);
  ledge(b, line, 251.38, 12.36, 1, 0.24, 48);
}

function crown(b, detail) {
  // Two-storey inclined diagrid over recessed glass, carrying the
  // cantilevered restaurant and open observation ring.
  profile(b, 'miladRoof', [[251.6, 11.95], [253.4, 14.65], [257.8, 17.2], [258.6, 17.4]]);
  profile(b, shade, [[258.5, 17.48], [259.5, 16.3], [269, 20.45], [277.6, 25.11]]);
  for (let j = 0; j < 3; j++) {
    const y = 259.26 + j * 5.85, r = 16.44 + j * 2.85;
    profile(b, glass, [[y, r], [y + 5.56, r + 2.74]]);
    ledge(b, trim, y + 5.51, r + 2.99, 0.66, 0.28);
  }
  for (let i = 0; i < 24; i++) {
    const a = tau * i / 24;
    for (const s of sides) {
      const p = polar(a, 16.96, 258.05);
      const q = polar(a + s * tau / 24, 28.95, 277.52);
      b.rod(ribs, p, q, 0.37, 0.43, 7);
      if (detail) b.rod('miladIce', polar(a, 17.34, 258.05),
        polar(a + s * tau / 24, 29.36, 277.5), 0.062, 0.08, 4);
    }
    if (detail) {
      b.rod('miladRoof', polar(a, 25.4, 276.36), polar(a, 31.96, 277.42), 0.27, 0.14, 6);
      b.rod(line, polar(a, 27.1, 276.57), polar(a, 31.65, 277.3), 0.074, 0.106, 5);
      b.ball(line, ...polar(a, 31.7, 277.24), 0.237, 0.18, 0.237, 6);
      b.ball(trim, ...polar(a, 17.19, 258.57), 0.59, 0.58, 0.59, 6);
    }
  }
  ledge(b, trim, 258.22, 17.49, 1.49, 0.55);
  ledge(b, 'miladRoof', 267.78, 22.83, 2.38, 0.58);
  profile(b, shade, [[276.59, 24.9], [277.6, 32.67], [278.16, 32.67]]);
  ledge(b, 'miladRoof', 277.17, 30.71, 0.42, 0.19);
  ledge(b, ribs, 278.15, 33.02, 5.24, 0.73);
  ledge(b, line, 278.24, 33.08, 1.11, 0.29);
  profile(b, glass, [[278.79, 30.99], [283.09, 29.52]]);
  ledge(b, trim, 283, 30.29, 4.1, 0.62);
  ledge(b, 'miladIce', 283.31, 30.33, 0.65, 0.25);
  profile(b, 'miladRoof', [[283.59, 29.54], [286, 27.01], [286.25, 23.8]]);
  profile(b, glass, [[286.12, 23.7], [290.91, 23.16]]);
  ledge(b, trim, 290.88, 24.9, 3.64, 1.09);
  ledge(b, line, 291.82, 24.95, 1, 0.28);
  profile(b, trim, [[291.96, 24.64], [294.68, 21.67]]);
  profile(b, shade, [[294.67, 21.56], [298.16, 20.36]]);
  profile(b, trim, [[298, 20.85], [300.42, 19.05], [301.12, 16.18]]);
  profile(b, glass, [[301, 16.43], [304.5, 15.12]]);
  ledge(b, line, 304.48, 15.46, 1.5, 0.32);
  const dome = [[304.8, 14.84], [307.52, 13.99], [310.45, 12.14], [312.84, 9.57], [315, 5.86]];
  profile(b, glass, dome);
  for (const [y, r] of dome) ledge(b, 'miladRoof', y, r + 0.1, 0.42, 0.136);
  ledge(b, trim, 314.89, 6.34, 5.22, 0.11);
  for (let j = 0; j < 48; j++) {
    const a = j * tau / 48;
    if (detail) {
      for (let k = 1; k < dome.length; k++) {
        const q = ([y, r]) => polar(a, r + 0.12, y);
        b.rod(trim, q(dome[k - 1]), q(dome[k]), 0.071, 0.071, 4);
      }
      for (const [y, r, h] of [[278.87, 32.54, 1.42], [286.03, 26.53, 2.63], [294.64, 21.53, 3.55]]) {
        b.rod(trim, polar(a, r, y), polar(a, r, y + h), 0.084, 0.084, 5);
        if (!j) for (const k of [0.46, 1]) ledge(b, trim, y + h * k, r + 0.073, 0.15, 0.11, 96);
      }
      b.rod(shade, polar(a, 31.06, 278.81), polar(a, 29.73, 283.09), 0.11, 0.13, 5);
      if (j % 4 === 1) {
        b.rod(trim, polar(a, 20.53, 295.6), polar(a, 22.28, 295.86), 0.28);
        b.ball('miladRoof', ...polar(a, 22.27, 296.09), 0.98, 1.12, 0.97);
      }
    }
    if (j % 8 === 0) b.ball('miladRed', ...polar(a, 32.52, 280.56), 0.237);
  }
}

function mast(b, detail) {
  // Four stages with access platforms, aerials and an obstruction beacon.
  for (const [y, h, r, w] of [[315, 355, 3.42, 2.45], [355, 395, 2.15, 1.69],
    [395, 420, 1.38, 1.13], [420, 434.38, 0.91, 0.61]]) {
    profile(b, trim, [[y, r], [h, w]], 12);
    ledge(b, shade, y, r + 0.48, r, 0.49, 16);
    ledge(b, ribs, h - 0.71, w + 0.32, 0.61, 0.48, 12);
    if (detail) {
      for (let k = y + 2.91; k < h; k += 3.38) {
        const rad = r + (w - r) * (k - y) / (h - y);
        ledge(b, 'miladRoof', k, rad + 0.19, 0.26, 0.18, 12);
      }
      for (let j = 0; j < 8; j++) {
        const a = j * tau / 8;
        b.rod(shade, polar(a, r + 0.17, y), polar(a, w + 0.15, h), 0.068, 0.07, 4);
        if (j % 2 === 0 && y < 400) {
          b.rod('miladRoof', polar(a, r + 0.73, y), polar(a, w + 0.54, h), 0.142, 0.129, 5);
          for (let k = y + 2; k < h - 1; k += 4.25) {
            const rad = r + (w - r) * (k - y) / (h - y);
            b.rod(trim, polar(a, rad, k), polar(a, rad + 0.83, k), 0.09);
          }
        }
      }
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4;
    b.rod(shade, polar(a, 0.36, 433.36), polar(a, 2.15, 434.81), 0.098, 0.067);
  }
  b.ball('miladRed', 0, 434.67, 0, 0.38, 0.33);
}

function lobby(b) {
  // Two glazed public floors behind the inclined concrete frames, capped
  // with the broad disk of the shopping gallery and its sloping roof.
  profile(b, stone, [[-7, 36], [0.27, 36], [0.27, 32]]);
  profile(b, glass, [[0.21, 33.41], [5.26, 34.18]], 96, 18, true);
  profile(b, glass, [[5.26, 34.18], [10.96, 35.29]], 96, 18);
  ledge(b, trim, 5.24, 34.77, 1, 0.55, 96);
  profile(b, shade, [[10.85, 35.21], [11.53, 41.39]]);
  profile(b, stone, [[11.53, 41.39], [13.96, 42.07]], 96, 28);
  profile(b, glass, [[13.91, 42], [15.32, 42.14]], 96, 24);
  profile(b, stone, [[15.32, 42.19], [16.68, 42.72]], 96, 28);
  profile(b, glass, [[16.68, 42.66], [20.32, 43.81]], 96, 20);
  ledge(b, trim, 20.34, 44.51, 2.37, 1.21, 96);
  profile(b, 'miladRoof', [[21.54, 44.52], [23.84, 26.77], [24.12, 12]], 96);
  for (const [y, r] of [[5.24, 34.86], [11.5, 41.54], [16.66, 42.93], [20.31, 44.49]])
    ledge(b, line, y, r, 0.29, 0.137, 96);
  for (let i = 0; i < 96; i++) {
    const a = (i + 2) * tau / 96;
    if (i < 69 || i > 71)
      b.rod(trim, polar(a, 33.48, 0.27), polar(a, 35.47, 10.97), 0.087, 0.106, 5);
    b.rod('miladRoof', polar(a, 42.76, 16.74), polar(a, 43.9, 20.32), 0.077, 0.088, 4);
    if (i % 4 || i === 68 || i === 72) continue;
    for (const s of sides) b.rod(stone, polar(a, 36.44, 0.27),
      polar(a + s * tau / 48, 39.68, 11.61), 0.67, 0.59, 8);
    b.rod('miladRoof', polar(a, 35.06, 10.77), polar(a, 41.06, 11.31), 0.154);
    b.rod(line, polar(a, 36.26, 10.77), polar(a, 40.89, 11.2), 0.088);
    const [x, , z] = polar(a, 36.46, 0);
    b.disc('miladRoof', x, z, 0.19, 0.97, 0.97, 0.42, 8);
    b.disc(line, x, z, 0.61, 0.82, 0.82, 0.074, 8);
    b.rod(trim, polar(a, 43.82, 21.54), polar(a, 14.37, 24.16), 0.079);
  }
}

function court(parent) {
  const g = new T.Group(), b = new Plaza({});
  b.disc('porcelain', 0, 0, -0.28, 52.38, 52.38, 0.45, 96);
  b.floor('porcelain', 5.2, -69.2, 60, 67, 0.162, 3);
  for (const r of [37.9, 40.1, 47.32, 50.93])
    b.ring('miladRoof', 0, 0, 0.195, r, r, 0.34, 96);
  for (let i = 0; i < 48; i++) {
    const a = i * tau / 48;
    const p = (t, r) => polar(a + t, r, 0.189);
    b.quad('miladRoof', p(0, 36), p(0, 51), p(0.004, 51), p(0.004, 36));
    if (i % 2 || sin(a) < -0.71) continue;
    const [x, , z] = polar(a, 48.51, 0);
    b.bench(x, z, a + Math.PI / 2);
    b.lamp(x + 2.3 * sin(a), z - 2.3 * cos(a));
    b.tree(x * 1.07, z * 1.07, 6.29 + sin(a * 4), i % 4 ? 'cypress' : 'plane', 0.18);
  }
  for (const [x, z, w, l] of miladPools) {
    b.box('miladRoof', x, 0.14, z, w + 0.64, 0.31, l + 0.64);
    b.floor('poolTile', x, z, w, l, 0.473, 3);
    for (let j = -Math.floor(l / 6); j <= Math.floor(l / 6); j++) {
      const u = z + j * 2.72;
      const h = (w > 4 ? 1.19 : 1.86) + 0.43 * cos(j * 0.77);
      b.rod('spray', [x, 0.49, u], [x, h + 0.48, u], 0.102, 0.018, 6);
      b.ring('spray', x, u, 0.51, 0.71, 0.71, 0.061, 14);
      b.disc('miladIce', x, u, 0.475, 0.189, 0.189, 0.03, 8);
    }
  }
  for (const x of [-23.63, -16.12, 27.55, 36.68]) for (let j = 0; j < 7; j++) {
    const z = -51 - j * 8.1;
    b.box('quayStone', x, 0.19, z, 2.52, 0.36, 4.76);
    b.tree(x, z, 5.1 + sin(j * 33), x > -20 && x < 32 ? 'cypress' : 'plane', 0.55);
    for (const s of sides) b.tree(x, z + s * 1.39, 1.24, 'hedge', 0.54);
    if (j % 2 === 0) b.lamp(x, z - 3.92, 4.38);
  }
  for (const i of sides) {
    for (let j = 0; j < 4; j++) b.flagpole(6 + i * (17 + j * 2.62), -47.33, 10.16, 2.36);
    b.box('glass', i * 3.96, 0.18, -33.45, 1.69, 4.29, 0.26);
    b.box(trim, i * 3.11, 0.17, -33.64, 0.18, 4.31, 0.53);
    b.box(trim, i * 4.32, 0.17, -38.42, 0.33, 4.31, 0.33);
    b.box(line, i * 3.02, 0.17, -33.69, 0.043, 4.31, 0.42);
  }
  b.box('miladRoof', 0, 4.31, -36, 9.3, 0.32, 6.52);
  b.floor('goldLight', 0, -36, 9.21, 5.91, 4.3);
  plaque(g, 0, 5.42, -39.3, 8.76, 1.68, 'برج میلاد تهران', 'MILAD TOWER', '#203f4b', '#fdf2d1', Math.PI);
  b.finish(g);
  for (const m of g.children) {
    if (m.position.lengthSq()) {
      m.position.applyAxisAngle(new T.Vector3(0, 1, 0), -axis);
      m.rotation.y -= axis;
    } else m.geometry.rotateY(-axis);
  }
  for (const t of g.userData.trees || []) {
    const [x, z] = t;
    t[0] = x * cos(axis) - z * sin(axis);
    t[1] = x * sin(axis) + z * cos(axis);
  }
  groundGroup(g, ...milad, [mats.porcelain, mats.miladRoof, mats.poolTile, mats.shadow, mats.lampPool]);
  g.position.set(milad[0], 0, milad[1]);
  parent.add(g);
  return g;
}

// A small landscaped overlook in the strip of park above the Hakim ramps.
// Align the paving and the two rows of trees with the actual tower bearing.
function overlook(parent) {
  const b = new Plaza({}), g = new T.Group();
  const x = -2180, z = -4678;
  const angle = Math.atan2(x - milad[0], z - milad[1]);
  const p = (u, v) => [u * cos(angle) - v * sin(angle), v * cos(angle) + u * sin(angle)];
  const strip = (key, a, r, h) => {
    const q = (u, v) => {
      const [a, b] = p(u, v);
      return [a, h, b];
    };
    b.quad(key, q(a, 9), q(r, 9), q(r, -59), q(a, -59), (r - a) / 3, 22.67);
  };
  strip('pavers', -2.44, 2.44, 0.111);
  for (const i of sides) {
    strip('porcelain', i * 2.44, i * 3.06, 0.115);
    for (let j = 0; j < 8; j++) {
      const [u, v] = p(i * 5.84, -2 - j * 7.3);
      b.tree(u, v, j % 3 === 1 ? 8.8 : 6.71 + sin(j), j % 3 ? 'cypress' : 'plane', 0.07);
      const [a, c] = p(i * 4.12, -1.3 - j * 7.3);
      if (j % 2) b.lamp(a, c, 4.15);
      else b.bench(a, c, -angle + i * Math.PI / 2);
      const [s, t] = p(i * 4.31, -4.82 - j * 7.3);
      b.flowerBed(s, t, 0.92, 1.68, j % 2 ? 'rose' : 'honey');
      b.tree(s + i * 1.91, t, 1.29, 'hedge');
    }
  }
  b.finish(g);
  groundGroup(g, x, z, [mats.pavers, mats.porcelain, mats.shadow, mats.lampPool]);
  g.position.set(x, 0, z);
  parent.add(g);
  return g;
}

function beacons(parent) {
  const map = graphic(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    for (const [t, color] of [[0, '#fff'], [0.09, '#ffddd8'], [0.21, '#ff3421ad'], [1, '#ed102100']])
      g.addColorStop(t, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });
  const m = new T.SpriteMaterial({ map, depthWrite: false, blending: T.AdditiveBlending, fog: false });
  const add = (point, scale) => {
    const sprite = new T.Sprite(m);
    sprite.position.fromArray(point);
    sprite.scale.setScalar(scale);
    parent.add(sprite);
  };
  add([0, 434.73, 0], 7.82);
  for (let j = 0; j < 6; j++) add(polar(j * tau / 6 - axis, 32.65, 280.72), 2.94);
  return m;
}

// The homepage can assemble this model without fetching the street textures.
export function miladModel(parent, detail = true) {
  if (!mats[stone]) materials();
  const b = new Plaza({}), top = new T.Group();
  shaft(b, detail);
  crown(b, detail);
  mast(b, detail);
  if (detail) lobby(b);
  else profile(b, glass, [[-6, 35], [17, 44], [21, 44], [24, 12]], 32);
  b.finish(top);
  top.rotation.y = -axis;
  parent.add(top);
  return top;
}

export function miladTower(scene) {
  const group = new T.Group();
  scene.add(group);
  const base = height(...milad);
  let garden, approach, close, far, lighting, red;
  return (x, z, camera, t, rise = 0) => {
    const distance = Math.hypot(x - milad[0], z - milad[1]);
    group.visible = distance < 6200 && rise < 1;
    if (garden) garden.visible = distance < 570;
    if (approach) approach.visible = distance < 570;
    if (!group.visible) return;
    if (!far) {
      far = miladModel(group, false);
      red = beacons(group);
    }
    if (!close && distance < 1150) close = miladModel(group);
    far.visible = distance >= 1150;
    if (close) close.visible = !far.visible;
    if (!garden && distance < 570) {
      mats.quayStone = lambert(0xcbc2ad, mats.curb.map);
      garden = court(scene);
      approach = overlook(scene);
    }
    // Keep the tower on its real sight line inside the panorama cylinder.
    // Project the whole model about the eye, preserving its angular size.
    const scale = Math.min(1, 1320 / Math.max(distance, 1));
    const eye = camera.position;
    group.position.set(eye.x + (milad[0] - eye.x) * scale, eye.y + (base - eye.y) * scale,
      eye.z + (milad[1] - eye.z) * scale);
    group.scale.setScalar(scale);
    const sky = scene.userData.sky;
    red.opacity = (sky === 'day' ? 0.37 : 1) * (0.32 + 0.68 * Math.pow(0.5 + 0.5 * sin(t * 0.0032), 5));
    if (sky !== lighting) {
      lighting = sky;
      const night = sky === 'night', dusk = sky === 'sunset';
      mats[glass].emissiveIntensity = night ? 1.7 : dusk ? 0.66 : 0.023;
      mats[glass].envMapIntensity = night ? 0.24 : dusk ? 0.7 : 0.92;
      for (const [key, color] of [[stone, 0x595449], [trim, 0xaca78c], [ribs, 0xffd18a],
        ['miladRoof', 0x584636], ['miladLift', 0x174165], [shade, 0x152437]])
        mats[key].emissive.setHex(color).multiplyScalar(night ? 0.77 : dusk ? 0.22 : 0);
      mats.miladIce.color.setHex(night ? 0x9eefff : dusk ? 0x93afbb : 0x6593a3);
      mats[line].color.setHex(night ? 0xffce73 : 0xffebbe);
    }
  };
}
