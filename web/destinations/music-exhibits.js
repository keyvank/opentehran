import { cabinets } from './music-plan.js';
import { tau } from '../plaza.js';

const sides = [-1, 1], { sin, cos, PI } = Math;
const wire = (p, key, a, b, r = 0.003) => p.rod(key, a, b, r, r, 4);

function rose(p, x, y, z, r) {
  p.oval('ivory', x, y, z, r, r, 0.005, 16);
  p.oval('ink', x, y, z + 0.006, r * 0.87, r * 0.87, 0.006, 16);
  for (let i = 0; i < 8; i++) {
    const pt = j => [x + r * 0.85 * cos(j * PI / 4), y + r * 0.85 * sin(j * PI / 4), z + 0.014];
    wire(p, 'gold', pt(i), pt(i + 3), 0.0026);
  }
}

// Skin and wood meet in one plane; the two deep, unequal mulberry bowls
// of the tar are distinct from the single pear of a setar or an oud.
function lute(p, type, wood) {
  const tar = type === 'tar', oud = type === 'oud', fiddle = type === 'fiddle';
  const w = oud ? 0.225 : tar ? 0.165 : 0.125;
  const neck = oud ? 0.54 : tar ? 0.485 : fiddle ? 0.41 : 0.365;
  const nut = oud ? 0.89 : fiddle ? 0.91 : 1.12;
  const face = tar || fiddle ? 'ivory' : 'maple';
  const outline = tar ? [[0.08, 0.01], [0.61, 0.036], [0.95, 0.095], [1, 0.159],
    [0.85, 0.228], [0.14, 0.305], [0.59, 0.349], [0.71, 0.408], [0.57, 0.461], [0.2, neck]]
    : [[0.09, 0.01], [0.62, neck * 0.08], [0.95, neck * 0.23], [1, neck * 0.39],
      [0.91, neck * 0.57], [0.58, neck * 0.82], [0.19, neck]];
  if (fiddle) {
    p.rod('brass', [0, 0, 0], [0, 0.3, 0], 0.011);
    p.ball(wood, 0, 0.31, -0.035, 0.148, 0.15, 0.144, 14);
    p.oval('gold', 0, 0.31, 0.078, 0.118, 0.118, 0.021);
    p.oval(face, 0, 0.31, 0.098, 0.105, 0.105);
    p.rod('walnut', [0, neck, 0.036], [0, nut, 0.06], 0.037, 0.023);
    p.lathe('brass', 0, 0.06, nut + 0.159, [[0.027, 0], [0.04, 0.025], [0, 0.076]], 8);
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 8, b = a + PI / 8;
      wire(p, 'cedar', [0.21 + 0.068 * sin(a), 0.16 + 0.83 * i / 8, 0],
        [0.21 + 0.068 * sin(b), 0.16 + 0.83 * (i + 1) / 8, 0], 0.01);
    }
    wire(p, 'ivory', [0.21, 0.16, 0], [0.21, 0.99, 0], 0.005);
  } else {
    for (let j = 1; j < outline.length; j++) {
      const edge = (i, k, z = 0.098) => [k * w * outline[i][0], outline[i][1], z];
      const bowl = (i, k) => edge(i, cos(PI * k / 10), 0.098 - w * outline[i][0] * sin(PI * k / 10));
      for (let k = 0; k < 10; k++)
        p.quad(k % 3 === 1 ? 'mulberry' : wood, bowl(j - 1, k), bowl(j, k), bowl(j, k + 1), bowl(j - 1, k + 1));
      p.quad(face, edge(j - 1, -0.83), edge(j - 1, 0.83), edge(j, 0.83), edge(j, -0.83));
      for (const k of sides) {
        p.quad(wood, edge(j - 1, k), edge(j, k), edge(j, 0.83 * k), edge(j - 1, 0.83 * k));
        wire(p, 'brass', edge(j - 1, k * 0.87), edge(j, k * 0.87), 0.004);
      }
    }
    if (!tar) {
      rose(p, 0, neck * 0.59, 0.1, oud ? 0.081 : 0.035);
      if (oud) for (const k of sides) rose(p, k * 0.093, 0.22, 0.101, 0.032);
    }
    p.box('walnut', 0, neck - 0.015, 0.069, 0.084, nut - neck + 0.03, 0.065);
    for (const k of sides) p.box('ivory', k * 0.034, neck, 0.105, 0.011, nut - neck, 0.007);
    if (!oud) for (let i = 0; i < 21; i++) {
      const y = neck + (nut - neck) * (i / 22) ** 1.42;
      p.box(i % 4 ? 'parchment' : 'gold', 0, y, 0.113, 0.085, 0.007, 0.006);
    }
  }
  const bridge = fiddle ? 0.309 : oud ? 0.12 : 0.139;
  p.box('walnut', 0, bridge - 0.01, 0.123, 0.122, 0.023, 0.046);
  p.box('ivory', 0, nut - 0.009, 0.104, 0.09, 0.018, 0.026);
  const n = oud ? 10 : tar ? 6 : 4;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n - 0.5;
    wire(p, i % 2 ? 'silver' : 'brass', [u * 0.07, bridge, 0.145], [u * 0.046, nut, 0.128], 0.0016);
  }
  p.at(0, nut, 0.074, 0, () => {
    p.box(wood, 0, 0, 0, 0.091, 0.18, 0.084);
    p.box('ink', 0, 0.02, 0.044, 0.059, 0.131, 0.005);
    p.box('ivory', 0, 0.168, 0, 0.091, 0.016, 0.09);
    for (let i = 0; i < n; i++) {
      const k = i % 2 ? 1 : -1, y = 0.012 + (i + 0.5) * 0.15 / n;
      p.rod('brass', [0, y, 0], [k * 0.12, y, 0], 0.008, 0.013, 5);
      p.rod('walnut', [k * 0.092, y, 0], [k * 0.137, y, 0], 0.024, 0.018, 6);
    }
  }, 0, oud ? -1.08 : 0);
}

function dulcimer(p) {
  // Two sets of nine bridges. The four wires in each course are grouped
  // into two fine strokes so the strings remain readable at walking scale.
  const edge = y => 0.84 - 0.48 * y;
  const corners = [[-0.84, 0], [0.84, 0], [0.456, 0.8], [-0.456, 0.8]];
  p.quad('cedar', ...corners.map(([x, y]) => [x, y, 0]));
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    p.quad('walnut', [...a, -0.15], [...b, -0.15], [...b, 0], [...a, 0]);
    wire(p, 'brass', [...a, 0.006], [...b, 0.006], 0.012);
  }
  for (const k of sides) rose(p, k * 0.252, 0.38, 0.003, 0.082);
  for (let i = 0; i < 18; i++) {
    const y = 0.056 + i * 0.04, w = edge(y), x = (w - (i % 2 ? 0.25 : 0.145)) * (i % 2 ? -1 : 1);
    p.box('walnut', x, y - 0.014, 0.037, 0.039, 0.028, 0.075);
    p.box('ivory', x, y - 0.013, 0.077, 0.031, 0.024, 0.013);
    for (const k of sides) {
      const u = k * (w - 0.045);
      p.rod('charcoal', [u, y, 0], [u, y, 0.058], 0.011, 0.013, 6);
      for (const d of [-0.006, 0.006])
        wire(p, i % 2 ? 'silver' : 'gold', [u, y + d, 0.047], [x, y + d, 0.085], 0.0023);
    }
  }
  for (const k of sides) p.at(k * 1.025, 0.12, 0.05, 0, () => {
    p.rod('brass', [0, 0.146, -0.012], [0, 0.146, -0.215], 0.01);
    p.rod('brass', [0, 0.146, -0.215], [-0.31 * k, 0.146, -0.215], 0.01);
    p.oval('mulberry', 0, 0, 0, 0.045, 0.077);
    p.oval('ink', 0, 0, 0.017, 0.021, 0.044);
    p.rod('cedar', [0, 0.05, 0], [0, 0.48, 0], 0.017, 0.009);
    p.rod('cedar', [0, 0.48, 0], [k * 0.06, 0.55, 0], 0.009, 0.02);
    p.ball('ivory', k * 0.06, 0.55, 0, 0.021, 0.023, 0.022, 6);
  }, k * 0.37);
}

function reeds(p, type) {
  const ney = type === 'ney';
  for (let i = -2; i <= 2; i++) {
    const h = 1.32 - 0.138 * Math.abs(i), wood = i % 2 ? 'cedar' : ney ? 'maple' : 'walnut';
    p.rod('brass', [i * 0.35, -0.214, 0], [i * 0.35, 0.039, 0], 0.016, 0.016, 6);
    p.at(i * 0.35, 0, 0, 0, () => {
      p.rod(wood, [0, 0, 0], [0, h, 0], ney ? 0.036 : 0.074, 0.033, 9);
      if (!ney) {
        p.lathe('copper', 0, 0, 0, [[0.156, 0], [0.084, 0.126], [0.067, 0.284]], 12);
        p.rod('ivory', [0, h, 0], [0, h + 0.12, 0], 0.019, 0.012);
      }
      for (let j = 0; j < (ney ? 5 : 7); j++)
        p.oval('ink', 0, h * (0.32 + j * 0.066), ney ? 0.033 : 0.059 - j * 0.0027, 0.015, 0.017, 0.005, 8);
      for (const f of [0.01, 0.21, 0.79, 0.97]) {
        const r = ney ? 0.041 : f < 0.1 ? 0.153 : 0.081 - 0.037 * f;
        p.disc(f > 0.96 ? 'brass' : 'oxblood', 0, 0, f * h, r, r, 0.024, 9);
      }
    }, -i * 0.109);
  }
}

function vitrine(p, type, w, d) {
  const island = type === 'tar' || type === 'santur', z = d / 2;
  const h = island ? 0.69 : 0.66, top = island ? 2.67 : 2.73;
  p.box('charcoal', 0, -0.04, 0, w - 0.08, 0.44, d - 0.095);
  p.box('walnut', 0, 0.33, 0, w, h - 0.33, d);
  p.box('brass', 0, h - 0.066, 0, w + 0.015, 0.042, d + 0.015);
  p.box('velvet', 0, h, 0, w - 0.05, 0.055, d - 0.06);
  p.sign(type, 0, h - 0.32, z + 0.009, 1.09, 0.247);
  if (!island) {
    p.box('mulberry', 0, h, -z + 0.028, w, top - h, 0.054);
    p.wall('amber', [-w / 2, -z + 0.062], [w / 2, -z + 0.062], h, top - h);
  } else p.wall('glass', [-w / 2, -z], [w / 2, -z], h, top - h);
  p.wall('glass', [-w / 2, z], [w / 2, z], h, top - h);
  for (const k of sides) {
    p.wall('glass', [k * w / 2, -z], [k * w / 2, z], h, top - h);
    for (const v of sides)
      p.box(island ? 'brass' : 'walnut', k * (w / 2 - 0.017), h, v * (z - 0.017), 0.032, top - h, 0.032);
  }
  p.box('walnut', 0, top, 0, w + 0.05, 0.12, d + 0.05);
  p.floor('brass', 0, 0, w, d, top);
  p.box('glint', 0, top - 0.033, z - 0.021, w - 0.125, 0.032, 0.038);
  for (let i = -3; i <= 3; i++) for (const v of sides)
    p.floor('glint', i * w / 8, v * z * 0.63, 0.039, 0.039, top - 0.006);
  if (type === 'santur') {
    p.at(0, 0.894, 0.205, 0, () => dulcimer(p), 0, -0.66);
    for (const k of sides) {
      p.box('brass', k * 0.5, 0.75, -0.12, 0.045, 0.388, 0.052);
      p.box('brass', k * 0.55, 0.75, 0.228, 0.046, 0.158, 0.066);
    }
  } else if (type === 'ney' || type === 'sorna') p.at(0, 0.949, 0, 0, () => reeds(p, type));
  else {
    for (let j = -1; j <= 1; j++) {
      const x = j * (island ? 0.97 : 0.75), yaw = -j * (island ? 0.34 : 0.15);
      const color = j === 0 ? 'oxblood' : j > 0 ? 'mulberry' : 'walnut';
      p.box('shade', x, 0.752, 0, 0.349, 0.068, 0.33);
      p.box('brass', x, 0.812, 0, 0.21, 0.014, 0.26);
      p.rod('brass', [x, 0.814, 0], [x, 1.04, -0.046], 0.017);
      p.at(x, 0.85, island ? 0.15 : 0, yaw, () => lute(p, type, color),
        -j * (island ? 0.286 : 0.112), island ? -0.24 : -0.1, island ? 1.28 : 1.17);
      p.floor('parchment', x, z - 0.18, 0.18, 0.094, 0.757);
    }
  }
}

function kettle(p, r) {
  p.lathe('mulberry', 0, 0, 0, [[0.48 * r, 0], [0.83 * r, 0.28 * r], [r, 0.75 * r], [r * 0.85, 1.3 * r]], 16);
  p.disc('ivory', 0, 0, r * 1.21, r * 0.902, r * 0.902, r * 0.14, 16);
  const pt = j => {
    const t = tau * j / 24, a = j % 2 ? 0.89 : 1.026;
    return [a * r * sin(t), r * (j % 2 ? 1.27 : 0.68), a * r * cos(t)];
  };
  for (let i = 0; i < 24; i++) wire(p, 'ink', pt(i), pt(i + 1), r * 0.031);
  for (const k of sides)
    p.rod('walnut', [k * r * 0.42, r * 1.38, r * 0.85], [k * r * 0.14, r * 1.38, -r * 0.6], 0.025, 0.016);
}

function tombak(p, wood) {
  p.lathe(wood, 0, 0, 0, [[0.22, 0], [0.21, 0.076], [0.131, 0.16], [0.137, 0.35],
    [0.265, 0.43], [0.288, 0.72], [0.268, 0.84]], 16);
  for (const [r, y] of [[0.222, 0.023], [0.146, 0.246], [0.281, 0.493], [0.29, 0.656], [0.29, 0.7]])
    p.lathe('brass', 0, 0, y, [[r, 0], [r, 0.018]], 16);
  for (let i = 0; i < 16; i++) {
    const pt = (j, h) => [0.288 * sin(j * PI / 8), h, 0.288 * cos(j * PI / 8)];
    p.quad(i % 2 ? 'khaki' : 'ivory', pt(i, 0.578), pt(i + 0.5, 0.521),
      pt(i + 1, 0.578), pt(i + 0.5, 0.635));
  }
  p.disc('ivory', 0, 0, 0.791, 0.284, 0.284, 0.07, 16);
}

function daf(p, r) {
  p.oval('walnut', 0, r, 0, r, r, 0.119, 32);
  p.oval('parchment', 0, r, 0.119, r * 0.95, r * 0.95, 0.014, 32);
  p.oval('ivory', 0, r, 0.133, r * 0.9, r * 0.9, 0.007, 32);
  for (let j = 0; j < 24; j++) {
    const pt = (i, d, z) => [d * r * cos(tau * i / 24), r + d * r * sin(tau * i / 24), z];
    p.quad('gold', pt(j, 0.968, 0.124), pt(j + 0.5, 0.945, 0.124),
      pt(j + 1, 0.968, 0.124), pt(j + 0.5, 0.99, 0.124));
    p.quad('khaki', pt(j, 0.87, 0.142), pt(j + 0.5, 0.805, 0.142),
      pt(j + 1, 0.87, 0.142), pt(j + 0.5, 0.885, 0.142));
  }
}

function percussion(p) {
  const arc = (t, r, y) => [10.12 + r * cos(t), y, r * sin(t)];
  const y = p.base(13, 0);
  for (let i = 0; i < 24; i++) {
    const a = (i - 12) * 0.109, b = a + 0.109;
    for (const [key, r, R, h, H] of [
      ['walnut', 3.12, 3.12, -0.07, 0.68], ['brass', 3.1, 3.1, 0.55, 0.587],
      ['maple', 3.1, 4.42, 0.68, 0.68], ['walnut', 4.42, 4.42, -0.07, 0.68],
      ['velvet', 4.32, 4.32, 0.68, 2.87], ['brass', 4.3, 4.3, 2.81, 2.91],
      ['brass', 4.34, 3.68, 2.91, 2.91], ['glint', 3.68, 3.68, 2.84, 2.92],
    ]) p.quad(key, arc(a, r, y + h), arc(b, r, y + h), arc(b, R, y + H), arc(a, R, y + H));
    if (i === 0 || i === 23) {
      const t = i ? b : a;
      p.quad('mulberry', arc(t, 3.12, y), arc(t, 4.42, y), arc(t, 4.42, y + 0.68), arc(t, 3.12, y + 0.68));
    }
  }
  const display = (t, id, draw) => {
    const [x, h, z] = arc(t, 3.69, y + 0.681);
    p.at(x, h, z, -PI / 2 - t, () => {
      draw();
      p.sign(id, 0, -0.374, 0.638, 0.957, 0.228);
    });
  };
  display(0, 'kettle', () => {
    p.at(-0.299, 0, 0, 0, () => kettle(p, 0.439));
    p.at(0.431, 0, 0.12, 0, () => kettle(p, 0.267));
    p.at(0, 0.719, -0.469, 0, () => daf(p, 0.618));
    p.sign('daf', 0, 0.456, -0.56, 0.81, 0.205);
  });
  for (const k of sides) {
    display(k * 0.526, 'tombak', () => {
      p.at(0.33, 0, 0, 0, () => tombak(p, 'mulberry'));
      p.at(-0.34, 0, 0.16, 0, () => tombak(p, 'walnut'), 0, 0, 0.74);
    });
    display(k * 1.024, 'daf', () => {
      p.at(-0.246, 0, -0.17, 0, () => daf(p, 0.473), 0, -0.135);
      p.at(0.369, 0, 0.27, 0, () => daf(p, 0.31), 0, -0.16);
    });
  }
}

function gramophone(p) {
  p.box('walnut', 0, 0.12, 0, 1.132, 0.98, 1.12);
  p.box('ink', 0, 0.399, 0.562, 0.92, 0.54, 0.019);
  for (let i = -4; i <= 4; i++)
    p.box('mulberry', i * 0.09, 0.405, 0.581, 0.036, 0.525, 0.022);
  p.box('oxblood', 0, 1.093, 0, 1.154, 0.074, 1.14);
  p.box('brass', 0, 1.067, 0, 1.149, 0.018, 1.139);
  p.box('walnut', 0, 1.13, -0.523, 1.138, 0.739, 0.065);
  p.sign('records', 0, 0.538, 0.598, 0.926, 0.23);
  p.disc('brass', 0, 0.12, 1.167, 0.331, 0.331, 0.049, 36);
  p.disc('ink', 0, 0.12, 1.215, 0.296, 0.296, 0.014, 36);
  p.disc('red', 0, 0.12, 1.229, 0.094, 0.094, 0.009, 24);
  p.rod('brass', [0.392, 1.164, -0.207], [0.392, 1.414, -0.207], 0.043);
  p.rod('silver', [0.392, 1.414, -0.207], [0.244, 1.265, 0.181], 0.024);
  p.ball('brass', 0.244, 1.265, 0.181, 0.043);
  p.rod('brass', [-0.34, 1.124, -0.345], [-0.34, 1.567, -0.345], 0.068);
  // A twelve-petal, scalloped red horn with a folded dark lip.
  p.at(-0.34, 1.557, -0.345, -0.322, () => {
    const pt = (i, r, h) => {
      const t = tau * i / 36, a = r * (i % 3 ? 1 : 0.943);
      return [cos(t) * a, h, sin(t) * a];
    };
    const profile = [[0.058, 0], [0.095, 0.24], [0.188, 0.44], [0.392, 0.565], [0.537, 0.6], [0.54, 0.642]];
    for (let i = 0; i < 36; i++) {
      for (let j = 1; j < profile.length; j++) {
        const a = profile[j - 1], b = profile[j];
        p.quad(j === 5 || j === 1 ? 'ink' : i % 3 ? 'red' : 'ruby',
          pt(i, ...a), pt(i + 1, ...a), pt(i + 1, ...b), pt(i, ...b));
        if (i % 3 === 0) wire(p, 'ink', pt(i, ...a), pt(i, ...b), 0.012);
      }
    }
  }, 0, 0.94);
}

function recorder(p) {
  for (const k of sides) p.box('charcoal', k * 0.395, 0.09, 0, 0.069, 0.722, 0.5);
  p.box('walnut', 0, 0.72, 0, 0.93, 0.839, 0.458);
  p.box('silver', 0, 0.766, 0.232, 0.848, 0.76, 0.033);
  for (const k of sides) {
    p.oval('charcoal', k * 0.212, 1.296, 0.253, 0.197, 0.197, 0.03);
    p.oval('silver', k * 0.212, 1.296, 0.28, 0.168, 0.168, 0.013);
    p.oval('ink', k * 0.212, 1.296, 0.29, 0.031, 0.031, 0.024);
    for (let j = 0; j < 3; j++) {
      const a = j * tau / 3;
      p.oval('ink', 0.212 * k + cos(a) * 0.103, 1.296 + sin(a) * 0.103, 0.294, 0.051, 0.051, 0.015, 8);
    }
    wire(p, 'ink', [k * 0.346, 1.211, 0.296], [k * 0.1, 0.986, 0.291], 0.009);
    p.box('glint', k * 0.283, 0.826, 0.265, 0.166, 0.09, 0.019);
  }
  for (let j = -2; j <= 2; j++) p.box('iron', 0.066 * j, 0.951, 0.26, 0.053, 0.086, 0.081);
  p.sign('tape', 0, 0.47, 0.272, 0.85, 0.203);
}

function shelves(p) {
  p.box('charcoal', 0, 0, -0.31, 6.32, 3.58, 0.12);
  for (let i = 0; i < 5; i++)
    p.box('walnut', -3.1 + i * 1.55, 0.04, 0, 0.075, 3.55, 0.7);
  for (let i = 0; i < 8; i++) {
    const y = 0.338 + i * 0.454;
    p.box('mulberry', 0, y, 0, 6.3, 0.057, 0.76);
    if (i === 7) break;
    for (let k = 0; k < 4; k++) for (let j = 0; j < 14; j++) {
      const x = -2.985 + 1.55 * k + j * 0.102, a = (j * 43 + i * 37 + k * 27) % 11;
      const key = ['oxblood', 'iron', 'velvet', 'silver', 'khaki', 'parchment'][a % 6];
      p.wall(key, [x, 0.224], [x + 0.094, 0.224], y + 0.055, 0.346 + a * 0.004);
      p.wall('ivory', [x + 0.01, 0.23], [x + 0.086, 0.23], y + 0.317, 0.034);
    }
  }
}

function bench(p) {
  for (const k of sides) p.box('walnut', k * 2.14, -0.068, 0, 0.19, 1.07, 0.98);
  p.box('mulberry', 0, 0.941, 0, 4.87, 0.167, 1.113);
  p.box('walnut', 0, 0.57, 0.47, 4.55, 0.423, 0.145);
  p.sign('workshop', 0, 0.596, 0.553, 1.68, 0.356);
  for (let i = 0; i < 4; i++) {
    const x = -1.82 + i * 0.85;
    p.ball(i < 2 ? 'maple' : 'cedar', x, 1.195, 0, 0.223, 0.183, 0.34);
    p.ball(i < 2 ? 'maple' : 'cedar', x, 1.195, -0.256, 0.138, 0.133, 0.21);
    if (i < 3) p.disc('walnut', x, 0, 1.315, 0.16, 0.209, 0.019, 12);
  }
  for (let i = 0; i < 5; i++) {
    const x = 1.27 + i * 0.188;
    p.rod('silver', [x, 1.14, -0.32], [x + 0.06, 1.14, 0.25], 0.041, 0.023);
    p.rod('walnut', [x + 0.024, 1.14, 0.01], [x + 0.07, 1.14, 0.371], 0.056);
  }
}

export function exhibits(p) {
  for (const [type, x, z, w, d] of cabinets) {
    p.floor('shadow', x, z, w * 1.53, d * 1.96, 0.189);
    p.at(x, p.base(x, z), z, type === 'workshop' ? PI : 0, () => {
      if (type === 'records') gramophone(p);
      else if (type === 'tape') recorder(p);
      else if (type === 'workshop') bench(p);
      else vitrine(p, type, w, d);
    });
  }
  percussion(p);
  for (const k of sides) {
    const x = 4.56 * k, z = -11.48;
    p.at(x, p.base(x, z), z, -k * PI / 2, () => shelves(p));
    for (const a of [1.32, 3.32]) {
      p.wall('amber', [k * a - 0.81, -15.98], [k * a + 0.81, -15.98], 0.75, 2.94);
      for (let i = 0; i < 12; i++)
        p.box('cream', k * a, 0.84 + i * 0.244, -15.95, 1.62, 0.045, 0.071);
    }
  }
  // Ribbon of point lights along the larger suspended cases.
  for (const [x, y, z, w] of [[-7.9, 3.72, -1, 5.3], [6.4, 3.79, -2.6, 4.6], [0, 3.76, -13.1, 5.5]]) {
    p.box('walnut', x, y, z, w, 0.14, 1.92);
    p.floor('mulberry', x, z, w, 1.92, y);
    for (let i = 0; i < 4; i++)
      wire(p, 'brass', [x + (i % 2 ? 1 : -1) * w * 0.41, y, z + (i < 2 ? 0.75 : -0.75)],
        [x + (i % 2 ? 1 : -1) * w * 0.41, 4.58, z + (i < 2 ? 0.75 : -0.75)], 0.016);
    for (let i = -5; i <= 5; i++)
      for (const k of [-1, 0, 1]) p.floor('glint', x + i * w / 12, z + 0.62 * k, 0.055, 0.055, y - 0.005);
  }
}
