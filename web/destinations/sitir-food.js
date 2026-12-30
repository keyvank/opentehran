import { black, brass, steel, milk, red, green, timber, both } from './sitir-kit.js';

const lemon = 0xffdc50, orange = 0xff9616, cherry = 0xab1830, mint = 0x7db942;

export function glass(b, x, z, y, colour = 0x8c3212) {
  b.disc(milk, x, z, y, 0.079, 0.079, 0.012);
  b.lathe(colour, x, z, y, [[0.04, 0.01], [0.032, 0.065], [0.043, 0.115], [0, 0.115]], 7);
  b.disc(brass, x, z, y + 0.115, 0.044, 0.044, 0.008, 7);
}

function samovar(b, x) {
  b.lathe(brass, x, 0, 0, [[0.16, 0], [0.14, 0.08], [0.078, 0.12], [0.08, 0.2],
    [0.19, 0.27], [0.18, 0.46], [0.12, 0.52], [0.15, 0.56], [0, 0.57]], 12);
  for (const y of [0.09, 0.26, 0.47, 0.55])
    b.disc(timber, x, 0, y, y === 0.09 ? 0.11 : 0.18, 0.18, 0.016, 10);
  for (const s of both) {
    b.box(brass, x + s * 0.22, 0.39, 0, 0.13, 0.035, 0.035);
    b.box(black, x + s * 0.28, 0.335, 0, 0.04, 0.13, 0.055);
  }
  b.box(brass, x, 0.285, 0.24, 0.036, 0.038, 0.21);
  b.box(black, x, 0.229, 0.32, 0.028, 0.147, 0.03);
  b.bead(milk, x, 0.653, 0, 0.12, 0.116);
  b.disc(0x1d63ab, x, 0, 0.725, 0.085, 0.085, 0.03);
  b.rod(milk, [x + 0.05, 0.62, 0], [x + 0.205, 0.733, 0], 0.039, 0.021);
  b.steam(x + 0.205, 0.735, 0);
  for (let j = 0; j < 5; j++) glass(b, x + 0.33 + j * 0.166, 0.14, 0);
  b.disc(milk, x + 0.66, -0.07, 0, 0.095, 0.095, 0.12);
  for (let i = -2; i < 3; i++)
    b.rod(lemon, [x + 0.66, 0.1, -0.07], [x + 0.66 + i * 0.047, 0.29, -0.07], 0.012, 0.02, 4);
}

// Steel brazier, glowing coals and projecting handles. A few rows of
// chicken, tomatoes, liver and corn rather than a texture on the grill.
function grill(b, corn) {
  b.box(black, 0, 0, 0, 1.4, 0.125, 0.52);
  b.floor(0xa73419, 0, 0, 1.34, 0.48, 0.13);
  for (const s of both) {
    b.box(steel, s * 0.685, 0.115, 0, 0.03, 0.064, 0.55);
    b.box(steel, 0, 0.115, s * 0.26, 1.4, 0.064, 0.03);
  }
  for (let i = 0; i < 22; i++)
    b.lamp(i % 3 ? 0xff5211 : 0xffc333, Math.sin(i * 12) * 0.58, 0.138, Math.sin(i * 4.25) * 0.2, 0.043);
  for (let j = 0; j < 11; j++) {
    const x = (j - 5) * 0.12;
    b.box(steel, x, 0.18, 0.048, 0.02, 0.012, 0.8);
    b.box(timber, x, 0.172, 0.425, 0.032, 0.036, 0.17);
    for (let i = 0; i < 5; i++) {
      const z = i * 0.083 - 0.166;
      if (corn) b.rod((i + j) % 4 ? lemon : orange, [x, 0.199, z - 0.04], [x, 0.199, z + 0.04], 0.046, 0.046, 6);
      else if (j % 4 === 3) b.bead(j === 3 ? red : green, x, 0.216, z, 0.043);
      else b.box(j < 5 ? (i % 2 ? orange : 0xebbf55) : (i % 2 ? 0x962d26 : 0x6a2a19),
        x, 0.18, z, 0.073 + 0.01 * Math.sin(i + j), 0.065, 0.078);
    }
  }
  b.steam(-0.24, 0.26, 0); b.steam(0.35, 0.26, 0.02);
}

function sherbet(b) {
  for (const [i, colour] of [cherry, orange, 0x773c71, mint].entries()) {
    const x = (i - 1.5) * 0.344;
    b.box(steel, x, 0, 0, 0.31, 0.146, 0.31);
    b.disc(colour, x, 0, 0.145, 0.15, 0.15, 0.37, 10);
    b.disc(milk, x, 0, 0.51, 0.155, 0.155, 0.044, 10);
    b.bead(lemon, x, 0.561, 0, 0.143, 0.056);
    b.box(black, x, 0.134, 0.174, 0.035, 0.104, 0.094);
    b.box(milk, x - 0.06, 0.265, 0.137, 0.016, 0.203, 0.01);
    b.disc(milk, x, 0.224, 0, 0.048, 0.048, 0.127, 6);
    b.rod(colour, [x, 0.1, 0.224], [x + 0.03, 0.19, 0.254], 0.006, 0.006, 4);
  }
}

function fruit(b) {
  for (const [i, colour] of [red, mint, cherry].entries()) {
    const x = (i - 1) * 0.5;
    b.box(timber, x, 0, 0, 0.47, 0.108, 0.39);
    for (let j = 0; j < 9; j++) {
      const u = x + (j % 3 - 1) * 0.142, y = j < 6 ? 0.136 : 0.235, v = j < 3 ? -0.087 : j < 6 ? 0.08 : 0;
      b.bead(colour, u, y, v, 0.073, 0.079, 0.07, 5);
      b.box(green, u, y + 0.059, v, 0.053, 0.03, 0.026);
    }
  }
  for (let i = 0; i < 3; i++) glass(b, i * 0.185 - 0.18, 0.288, 0, cherry);
}

function bastani(b) {
  const scoops = [0xffc938, 0xea8b92, 0xbada85, milk];
  for (let i = 0; i < 4; i++) {
    const x = i * 0.217 - 0.72;
    b.disc(steel, x, -0.03, 0, 0.107, 0.107, 0.135);
    b.bead(scoops[i], x, 0.142, -0.03, 0.103, 0.073);
    b.lathe(0xdb9650, x + 0.839, 0, 0, [[0.013, 0], [0.071, 0.17]], 7);
    b.bead(scoops[i], x + 0.839, 0.201, 0, 0.082);
    b.bead(scoops[(i + 1) % 4], x + 0.839, 0.294, -0.004, 0.066);
  }
  b.box(brass, 0.445, 0.058, 0, 0.88, 0.03, 0.16);
  b.rod(brass, [0.44, 0, 0], [0.44, 0.057, 0], 0.029);
}

function pans(b, id) {
  const rolls = id === 'falafel' || id === 'bandari';
  for (const [i, col] of [id === 'ash' ? 0x7d8c42 : orange, id === 'gilani' ? green : cherry, milk].entries()) {
    const x = (i - 1) * 0.45;
    b.lathe(rolls ? steel : 0xc06335, x, 0, 0,
      [[0.105, 0], [0.185, 0.115], [0.185, 0.149], [0.17, 0.156]], 10);
    b.disc(col, x, 0, 0.139, 0.17, 0.17, 0.017);
    for (let j = 0; j < 7; j++) {
      const u = x + Math.cos(j) * 0.107, v = Math.sin(j) * 0.107;
      if (rolls) b.bead([0xc37a2d, red, mint][i], u, 0.177, v, 0.052, 0.036, 0.04, 5);
      else b.box(j % 3 ? mint : lemon, u, 0.158, v, 0.026, 0.019, 0.027);
    }
    b.rod(steel, [x, 0.155, -0.045], [x + 0.108, 0.31, -0.19], 0.013, 0.02, 5);
  }
  if (!rolls) b.steam(-0.417, 0.16, 0);
  for (let i = 0; i < 3; i++) {
    const x = i * 0.43 - 0.43;
    if (rolls) b.bead(0xf1ba71, x, 0.059, 0.231, 0.19, 0.055, 0.052);
    else glass(b, x, 0.248, 0);
  }
}

export function serve(b, id) {
  if (id === 'corn' || id === 'kebab') grill(b, id === 'corn');
  else if (id === 'chai') samovar(b, -0.37);
  else if (id === 'juice') sherbet(b);
  else if (id === 'fruit') fruit(b);
  else if (id === 'ice') bastani(b);
  else if (id === 'coffee') {
    b.box(black, -0.28, 0, -0.12, 0.57, 0.39, 0.34);
    b.box(steel, -0.28, 0.225, 0.07, 0.6, 0.147, 0.15);
    for (const s of both) {
      b.box(black, -0.28 + s * 0.14, 0.195, 0.13, 0.037, 0.041, 0.2);
      b.disc(milk, -0.28 + s * 0.14, 0.12, 0, 0.058, 0.058, 0.123);
    }
    b.steam(-0.16, 0.134, 0.18);
    for (let j = 0; j < 5; j++) glass(b, 0.158 + 0.123 * j, 0.058, 0);
  } else pans(b, id);
}
