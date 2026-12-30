import { tau } from '../plaza.js';
import { arch } from '../architecture.js';
import { both, nightBlue, cream, gold, wood, dark, iron, copper, steel, teal, wine, bulb } from './shemirandining-kit.js';
import { chelo, bowl, tea, grill, cauldron, barbari, pastries, espresso, samovar, cup, saffron } from './shemirandining-food.js';

function planter(b, x, z, i) {
  b.at(x, z, () => {
    b.ground('shadow', 0, 0, 1.07, 0.94, 0.008);
    b.lathe([teal, copper, 0x155346, iron][i], 0, 0, -0.035,
      [[0.185, 0], [0.29, 0.486], [0.32, 0.5], [0.32, 0.568], [0, 0.568]], 10);
    b.ring(gold, 0, 0, 0.536, 0.32, 0.32, 0.036, 10);
    for (let j = 0; j < 17; j++) {
      const t = j * 2.4, r = 0.18 + j * 0.017;
      const p = (f, y, d) => [f * r * Math.cos(t) - d * Math.sin(t), y, f * r * Math.sin(t) + d * Math.cos(t)];
      const h = (i === 3 ? 1.69 : 1.08) - 0.029 * j;
      b.quad([0x428046, 0x85a542, 0x235943][j % 3], p(0, 0.514, 0), p(0.65, h - 0.067, 0.097),
        p(1, h, 0), p(0.65, h - 0.067, -0.097));
      if (j % 3 === 0 && i < 3) b.bead(j % 2 ? 0xf63052 : 0xf89283, ...p(1, h, 0), 0.065, 0.052);
    }
  });
}

function table(b, i, x, z, index) {
  const meal = i === 0, edge = meal ? 1.22 : 0.99;
  const frame = i === 3 ? iron : dark, finish = [wood, cream, 0xc98b4e, 0xccbea9][i];
  b.at(x, z, () => {
    b.ground('shadow', 0, 0, edge * 2.62, meal ? 1.99 : 1.57, 0.007);
    b.disc(frame, 0, 0, -0.04, 0.31, 0.31, 0.1);
    b.disc(frame, 0, 0, 0.05, 0.062, 0.062, 0.692);
    if (meal) {
      b.slab(finish, 0, 0.727, 0, 1.44, 0.067, 1.08);
      b.floor(cream, 0, 0, 1.31, 1, 0.797);
      b.floor(wine, 0, 0, 0.235, 1.01, 0.801);
      for (const s of both) {
        chelo(b, s * 0.372, 0.045, 0.8, (s > 0) === (index % 2 === 0));
        b.box(steel, s * 0.415, 0.801, 0.335, 0.213, 0.008, 0.017);
        tea(b, s * 0.475, -0.318, 0.8);
      }
      // Doogh, blue cap, and a squat sumac shaker.
      b.lathe(cream, 0, -0.19, 0.804, [[0.057, 0], [0.064, 0.197], [0.022, 0.235], [0.022, 0.272]], 7);
      b.disc(0x134d82, 0, -0.19, 1.076, 0.028, 0.028, 0.018, 7);
      b.disc(wine, 0, 0.23, 0.806, 0.045, 0.045, 0.113, 7);
      b.disc(steel, 0, 0.23, 0.919, 0.048, 0.048, 0.013, 7);
    } else {
      b.disc(finish, 0, 0, 0.714, 0.51, 0.51, 0.061, 16);
      if (i === 1) {
        for (const s of both) bowl(b, s * 0.237, 0.081, 0.777, s > 0);
        b.bead(0xe6a24d, 0, 0.804, -0.235, 0.257, 0.026, 0.109);
      } else {
        for (const s of both) (i === 2 ? tea : cup)(b, s * 0.272, 0, 0.777);
        b.disc(cream, 0, 0.1, 0.776, 0.122, 0.122, 0.02);
        b.box(0x824227, 0, 0.796, 0.1, 0.155, 0.088, 0.135);
        b.box(i === 3 ? 0x8fad48 : gold, 0, 0.884, 0.1, 0.163, 0.024, 0.14);
        b.disc(dark, 0, -0.315, 0.775, 0.061, 0.061, 0.105);
        b.bead(bulb, 0, 0.947, -0.315, 0.075, 0.097);
      }
    }
  });
  for (const s of both) {
    b.at(x + s * (edge - 0.195), z, () => {
      for (const a of both) for (const d of both)
        b.box(frame, d * 0.2, -0.046, a * 0.207, 0.04, d === s ? 1.03 : 0.51, 0.04);
      b.box(frame, 0, 0.439, 0, 0.466, 0.064, 0.501);
      b.box([wine, teal, 0xb07237, wood][i], 0, 0.503, 0, 0.455, 0.041, 0.488);
      for (const y of [0.746, 0.904]) b.box(frame, s * 0.203, y, 0, 0.042, 0.079, 0.443);
      if (meal) for (const a of [-1, 0, 1]) b.box(gold, s * 0.199, 0.707, a * 0.114, 0.05, 0.179, 0.033);
    });
  }
}

function lantern(b, x, z, top, y, size) {
  b.rod(iron, [x, y + size, z], [x, top, z], 0.015, 0.015, 4);
  b.lathe(gold, x, z, y, [[size * 1.17, size * 0.26], [size * 0.23, size], [0, size * 1.2]], 9);
  b.bead(bulb, x, y, z, size, size * 1.19, size, 9);
  b.ring(gold, x, z, y - size * 0.46, size * 1.03, size * 1.03, 0.07, 9);
}

function lamps(b, i) {
  if (!i) {
    b.rod(gold, [0, 3.32, -4.36], [0, 5.26, -4.36], 0.042);
    for (let k = 0; k < 10; k++) {
      const t = k * tau / 10, x = 1.22 * Math.cos(t), z = 1.22 * Math.sin(t) - 4.36;
      b.rod(gold, [0, 3.92, -4.36], [x, 3.39, z], 0.033);
      lantern(b, x, z, 3.39, 3.115, 0.154);
    }
    b.bead(bulb, 0, 3.08, -4.36, 0.29, 0.37, 0.29, 10);
    for (const s of both) for (const z of [-2.35, -6.16])
      lantern(b, s * 4.1, z, 5.26, 2.665, 0.246);
  } else {
    for (let j = -2; j <= 2; j++) lantern(b, j * (i === 3 ? 2.3 : 1.69), -1.78,
      4.54, 2.485 + 0.22 * (j % 2), i === 3 ? 0.262 : 0.168);
  }
}

function counter(b, k, w, top, stone = cream) {
  b.box(k, 0, -0.57, 0, w - 0.1, top + 0.5, 0.95);
  b.slab(stone, 0, top - 0.07, 0, w, 0.07, 1.1);
  b.box(bulb, 0, top - 0.12, 0.487, w - 0.13, 0.024, 0.025);
  const n = Math.round(w / 0.28);
  for (let j = 1; j < n; j++) b.box(k === dark ? wood : gold, w * (j / n - 0.5),
    -0.48, 0.475, 0.041, top + 0.321, 0.034);
}

// Small stylised staff figures back from the pass, with aprons, sleeves
// and hands reaching towards the order rather than standing in the aisle.
function server(b, x, z, i) {
  const shirt = [cream, cream, teal, iron][i], skin = 0xc9895e;
  b.at(x, z, () => {
    b.box(dark, 0, -0.07, 0, 0.37, 0.98, 0.22);
    b.lathe(shirt, 0, 0, 0.78, [[0.229, 0], [0.266, 0.534], [0.11, 0.651]], 8, 0.64);
    b.box(i === 3 ? wood : dark, 0, 0.731, 0.141, 0.319, 0.561, 0.049);
    b.bead(skin, 0, 1.564, 0, 0.138, 0.188, 0.146, 9);
    b.bead(0x3f261e, 0, 1.684, -0.032, 0.154, 0.112, 0.148, 8);
    if (i < 3) {
      b.disc(cream, 0, 0, 1.659, 0.163, 0.175, 0.145);
      b.bead(cream, 0, 1.81, 0, 0.205, 0.115, 0.188);
    }
    b.bead(skin, 0, 1.562, 0.142, 0.029, 0.036);
    b.box(dark, 0, 1.492, 0.13, 0.057, 0.009, 0.007);
    for (const s of both) {
      b.bead(iron, 0.054 * s, 1.608, 0.136, 0.012);
      b.rod(shirt, [s * 0.199, 1.339, 0], [s * 0.315, 1.105, 0.079], 0.094, 0.079);
      b.rod(skin, [s * 0.315, 1.106, 0.079], [s * 0.19, 1.092, 0.369], 0.063, 0.048);
      b.bead(skin, s * 0.19, 1.092, 0.375, 0.063);
    }
  });
}

function lux(b, v) {
  const y = 0.969;
  b.at(0, v, () => {
    counter(b, nightBlue, 6.32, y, 0xcfc8b3);
    grill(b, 0, y);
    for (const s of both) {
      chelo(b, s * 1.74, 0.231, y, s > 0);
      chelo(b, s * 2.34, 0.18, y, s < 0);
      b.box(steel, s * 2, 1.94, -0.162, 0.134, 1.852, 0.13);
    }
    b.box(copper, 0, 1.908, 0, 2.97, 0.184, 1.38);
    b.floor(bulb, 0, 0, 2.66, 1.02, 1.907);
    for (const s of both) {
      b.quad(copper, [-1.48, 2.09, s * 0.69], [1.48, 2.09, s * 0.69],
        [0.668, 2.98, s * 0.38], [-0.668, 2.98, s * 0.38]);
      b.quad(0x90412e, [s * 1.48, 2.09, -0.69], [s * 1.48, 2.09, 0.69],
        [s * 0.668, 2.98, 0.38], [s * 0.668, 2.98, -0.38]);
    }
    b.box(copper, 0, 2.974, 0, 1.34, 1.49, 0.766);
    b.box(gold, 0, 2.986, 0, 1.427, 0.098, 0.86);
  });
  for (const s of both) b.at(s * 5.225, v, () => {
    counter(b, nightBlue, 4.13, y, 0xcfc8b3);
    b.sign(4, 0, 2.468, -1.991, 1.9, 1.91);
    if (s > 0) {
      samovar(b, -1.298, -0.098, y);
      for (let j = 0; j < 5; j++) tea(b, -0.62 + j * 0.28, 0.29, y);
      barbari(b, 1.31, 0.132, y);
    } else {
      for (let j = -1; j <= 1; j++) {
        b.disc(steel, j * 0.81, -0.094, y, 0.314, 0.253, 0.179);
        b.bead(j ? cream : saffron, j * 0.81, y + 0.191, -0.094, 0.304, 0.11, 0.237, 10);
      }
    }
  });
  for (const s of both) {
    const x = s * 3.33;
    b.wall('faience', [x - 3.29, -11.353], [x + 3.29, -11.353], 1.15, 2.67, 5, 2);
    b.box(gold, x, 3.82, -11.323, 6.66, 0.079, 0.122);
    // Two copper rails with spare steel skewers flanking the hood.
    b.box(copper, s * 2.898, 3.477, -10.91, 1.681, 0.043, 0.044);
    for (let k = -3; k <= 3; k++) {
      const u = s * 2.898 + k * 0.207;
      b.box(steel, u, 2.169, -10.91, 0.058, 1.335, 0.025);
      b.box(dark, u, 3.126, -10.91, 0.075, 0.291, 0.065);
    }
  }
  server(b, -2.02, v - 0.79, 0);
}

function rad(b, v) {
  b.at(0, v, () => {
    counter(b, teal, 9.91, 0.868);
    b.wall('faience', [-4.805, 0.508], [4.805, 0.508], 0.11, 0.551, 8.5, 0.5);
    for (const a of [-1.45, 0, 1.45]) cauldron(b, a, 0.868, a > 0);
    for (const s of both) {
      for (let j = 0; j < 5; j++)
        b.lathe(j % 2 ? cream : teal, s * 2.59, 0.17, 0.868 + 0.05 * j,
          [[0.116, 0], [0.202, 0.112], [0.184, 0.114], [0.113, 0.032]], 10);
      b.slab(wood, s * 3.374, 1.724, -1.462, 2.41, 0.099, 0.405);
      for (let j = -2; j <= 2; j++) {
        const x = s * 3.374 + 0.435 * j;
        const colour = [copper, 0x7d913b, 0xc78846, saffron, 0x943124][j + 2];
        b.lathe(colour, x, -1.425, 1.823,
          [[0.169, 0], [0.169, 0.316], [0.138, 0.37], [0.14, 0.409]], 9);
        b.disc(steel, x, -1.425, 2.232, 0.15, 0.15, 0.045);
        b.box(cream, x, 1.904, -1.254, 0.153, 0.103, 0.015);
      }
      b.box(iron, s * 3.374, 3.543, -1.301, 2.42, 0.06, 0.064);
      for (let j = -1; j <= 1; j++) {
        const x = s * 3.374 + 0.72 * j;
        b.box(copper, x, 2.851, -1.301, 0.058, 0.71, 0.046);
        b.bead(copper, x, 2.795, -1.301, 0.292, 0.292, 0.094, 10);
        b.bead(gold, x, 2.795, -1.217, 0.191, 0.191, 0.023, 10);
      }
    }
    b.sign(5, 0, 2.602, -1.687, 1.69, 1.69);
    barbari(b, -3.49, 0.189, 0.868);
    barbari(b, -3.49, -0.192, 0.868);
    samovar(b, 3.371, -0.047, 0.868);
    for (let j = 0; j < 3; j++) tea(b, 3.887 + j * 0.244, 0.227, 0.868);
  });
  server(b, 0.69, v - 0.78, 1);
}

function bakery(b, v) {
  // The firebox sits beside the work bench; a peel leans against its jamb.
  b.at(-2.51, v - 0.925, () => {
    b.box(0x82422a, 0, -0.6, 0, 3.1, 4.21, 0.86);
    b.wall('bond', [-1.55, 0.448], [1.55, 0.448], -0.6, 4.21, 2.7, 3.4);
    b.slab(0x795b43, 0, 0.916, 0.607, 2.809, 0.15, 0.668);
    arch(b, 0xe7ba7d, 0, 1.699, 0.519, 0.897, 0.72, 0.196);
    b.wall(dark, [-0.903, 0.479], [0.903, 0.479], 1.066, 0.64);
    for (let j = 0; j < 12; j++) {
      const p = a => [-Math.cos(a) * 0.901, 1.699 + Math.sin(a) * 0.724, 0.48];
      b.quad(dark, [0, 1.698, 0.48], p(j * Math.PI / 12), p((j + 1) * Math.PI / 12), [0, 1.698, 0.48]);
      const x = (j - 5.5) * 0.131;
      const h = 0.27 + 0.192 * Math.sin(j * 7);
      b.lathe(j % 3 ? '#ff9429' : '#f64416', x, 0.533, 1.069,
        [[0.121, 0], [0.079, h * 0.47], [0, h]], 5, 0.49);
      b.bead('#ffe598', x, 1.122, 0.568, 0.072, 0.08, 0.037);
    }
    barbari(b, 0, 0.727, 1.066);
    b.rod(wood, [-1.35, 0.26, 0.99], [-1.21, 2.55, 0.581], 0.032);
    b.bead(wood, -1.319, 0.412, 0.982, 0.176, 0.269, 0.027);
    b.mist(0.24, 1.457, 0.732);
  });
  b.at(0.282, v, () => {
    counter(b, dark, 2.91, 0.983);
    barbari(b, -0.73, 0.133, 0.983);
    tea(b, 0.275, 0.15, 0.983);
    b.sign(6, -0.282, 2.413, -1.414, 1.45, 1.45);
  });
  b.at(2.93, -3.68, () => {
    for (const x of [-1.26, 1.26]) b.box(iron, x, -0.21, 0, 0.064, 3.36, 0.105);
    for (const h of [1.32, 1.945, 2.57]) {
      b.slab(wood, 0, h, 0, 2.614, 0.067, 0.583);
      for (const x of [-0.811, 0, 0.811]) {
        barbari(b, x, 0.093, h + 0.067);
        barbari(b, x, 0, h + 0.151);
      }
    }
  });
  for (const s of both) b.at(s * 3.13, -1.647, () => {
    b.box(0x174d39, 0, -0.392, 0, 2.493, 1.004, 1.74);
    for (const a of both) b.box(gold, a * 1.195, 0.61, 0.867, 0.049, 0.809, 0.045);
    for (const h of [0.609, 1.015, 1.41]) {
      b.box(wood, 0, h, 0.465, 2.457, 0.061, 0.881);
      b.box(bulb, 0, h + 0.031, 0.915, 2.275, 0.022, 0.03);
      for (const x of [-0.801, 0, 0.801]) {
        if (s < 0 || h > 1.4) {
          barbari(b, x, 0.563, h + 0.061);
          barbari(b, x, 0.415, h + 0.124);
        } else pastries(b, x, 0.531, h + 0.061, h > 1);
      }
    }
    b.wall('clear', [-1.205, 0.93], [1.205, 0.93], 0.67, 0.751);
  });
  server(b, 1.224, v - 0.784, 2);
}

function sam(b, v) {
  b.at(0, v, () => {
    counter(b, dark, 6.13, 0.954, 0xc1b8ab);
    espresso(b, -1.244, 0.954);
    for (let j = 0; j < 3; j++) cup(b, -0.325 + j * 0.26, 0.273, 0.954);
    for (const y of [0.954, 1.243]) for (const x of [1.162, 2.105]) {
      b.box(iron, x, y, 0.061, 0.96, 0.025, 0.69);
      pastries(b, x, 0.077, y + 0.025, y > 1);
    }
    b.wall('clear', [0.702, 0.408], [2.598, 0.408], 0.954, 0.606);
    b.slab(iron, 1.65, 1.559, 0.061, 1.92, 0.045, 0.691);
    b.sign(7, 0, 2.441, -1.531, 1.635, 1.635);
  });
  for (const s of both) b.at(s * 4.854, v, () => {
    counter(b, iron, 3.546, 0.846, 0x857a66);
    b.sign(8, 0, 2.47, -1.531, 3.04, 1.164);
    b.slab(wood, 0, 1.337, -1.21, 3.12, 0.071, 0.372);
    for (let j = -5; j <= 5; j++) {
      const k = [cream, dark, 0xc36142][(j + 5) % 3];
      b.box(k, j * 0.261, 1.408, -1.215, 0.185, 0.286, 0.121);
      b.box(gold, j * 0.261, 1.489, -1.148, 0.119, 0.103, 0.016);
    }
  });
  server(b, 0.368, v - 0.815, 3);
}

export function furnish(b, i) {
  for (const [j, [x, z]] of b.room.tables.entries()) table(b, i, x, z, j);
  for (const [x, z] of b.room.pots) planter(b, x, z, i);
  lamps(b, i);
  [lux, rad, bakery, sam][i](b, b.room.counter - 0.55);
}
