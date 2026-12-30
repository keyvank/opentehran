import { tau } from '../plaza.js';
import { both, gold, dark, copper, steel, teal, cream, iron, bulb, wood } from './shemirandining-kit.js';

export const saffron = 0xfabb27;
const porcelain = 0xfffcf4, tomato = 0xc4281b, pistachio = 0x85a743;

function plate(b, x, z, y, r) {
  b.lathe(porcelain, x, z, y, [[r * 0.62, 0], [r, 0.034], [0, 0.017]], 10, 0.83);
  b.ring(teal, x, z, y + 0.034, r * 0.97, r * 0.81, 0.007, 10);
}

export function chelo(b, x, z, y, chicken) {
  plate(b, x, z, y, 0.249);
  b.bead(cream, x, y + 0.061, z - 0.038, 0.154, 0.056, 0.091, 8);
  b.bead(saffron, x, y + 0.11, z - 0.038, 0.102, 0.016, 0.046);
  for (let j = 0; j < 11; j++) {
    const a = j * 2.4;
    b.box(j % 3 ? 0xf8d980 : 0x9d1830, x + Math.cos(a) * 0.084, y + 0.126,
      z - 0.038 + Math.sin(a) * 0.039, 0.014, 0.006, 0.009);
  }
  for (let j = -3; j <= 3; j++)
    b.box(chicken ? (j % 2 ? 0xe99732 : 0xf5bd43) : (j % 2 ? 0x7d3820 : 0x9d502b),
      x + j * 0.043, y + 0.031, z + 0.089, 0.043, j % 2 ? 0.039 : 0.031, 0.053);
  b.bead(tomato, x + 0.152, y + 0.066, z + 0.03, 0.046);
  b.bead(pistachio, x - 0.158, y + 0.051, z + 0.033, 0.043, 0.021);
  b.bead(0xffdf4a, x - 0.124, y + 0.05, z + 0.129, 0.033, 0.024);
}

export function tea(b, x, z, y) {
  plate(b, x, z, y, 0.097);
  b.lathe(0x9c370d, x, z, y + 0.024, [[0.04, 0], [0.033, 0.062], [0.046, 0.113], [0, 0.113]], 7);
  b.ring(gold, x, z, y + 0.141, 0.047, 0.047, 0.006, 8);
  b.rod(0xffdf84, [x + 0.014, y + 0.105, z], [x + 0.051, y + 0.201, z], 0.005, 0.009, 4);
}

export function samovar(b, x, z, y) {
  b.lathe(gold, x, z, y, [[0.214, 0], [0.215, 0.076], [0.123, 0.134], [0.116, 0.21],
    [0.247, 0.29], [0.252, 0.495], [0.163, 0.587], [0.187, 0.615], [0, 0.63]], 12);
  for (const h of [0.288, 0.481, 0.51]) b.lathe(copper, x, z, y + h, [[0.257, 0], [0.257, 0.017]], 12);
  for (const s of both) {
    b.box(gold, x + 0.278 * s, y + 0.455, z, 0.113, 0.04, 0.048);
    b.box(iron, x + 0.328 * s, y + 0.353, z, 0.055, 0.154, 0.059);
  }
  b.rod(gold, [x, y + 0.315, z + 0.21], [x, y + 0.315, z + 0.45], 0.021);
  b.rod(gold, [x, y + 0.309, z + 0.432], [x, y + 0.245, z + 0.432], 0.022);
  b.box(dark, x, y + 0.33, z + 0.39, 0.118, 0.035, 0.025);
  b.bead(porcelain, x, y + 0.74, z, 0.148, 0.126, 0.15, 10);
  b.disc(teal, x, z, y + 0.84, 0.111, 0.111, 0.04);
  b.bead(gold, x, y + 0.893, z, 0.032);
  b.rod(porcelain, [x + 0.089, y + 0.71, z], [x + 0.245, y + 0.848, z], 0.052, 0.019);
  b.rod(teal, [x - 0.095, y + 0.806, z], [x - 0.236, y + 0.82, z], 0.018);
  b.rod(teal, [x - 0.236, y + 0.82, z], [x - 0.095, y + 0.67, z], 0.018);
  b.mist(x + 0.24, y + 0.86, z);
}

// Wide flat skewers resting across the mangal. Alternate the raised ridges
// of the koobideh with saffron chicken and charred tomatoes.
export function grill(b, x, y) {
  b.box(iron, x, y, 0, 2.28, 0.138, 0.73);
  b.floor('#a43c1c', x, 0, 2.2, 0.661, y + 0.14);
  for (let j = 0; j < 55; j++) {
    const u = x + Math.sin(j * 7.41) * 0.98, z = 0.281 * Math.cos(j * 5.84);
    b.box(j % 3 ? '#ff6621' : dark, u, y + 0.139, z, 0.102, 0.024, 0.066);
  }
  for (const s of both) b.box(steel, x, y + 0.128, s * 0.36, 2.26, 0.066, 0.034);
  for (let k = -7; k <= 7; k++) {
    const u = x + k * 0.141;
    b.box(steel, u, y + 0.193, 0.076, 0.03, 0.01, 1.086);
    b.box(wood, u, y + 0.182, 0.573, 0.044, 0.032, 0.164);
    for (let j = 0; j < 6; j++) {
      const z = (j - 2.5) * 0.091;
      if (k % 6 === 0) {
        b.bead(tomato, u, y + 0.226, z, 0.052);
        b.bead(dark, u - 0.023, y + 0.268, z, 0.023, 0.009);
      } else if (k < 0) {
        b.box(j % 2 ? 0xe18b21 : 0xf4af32, u, y + 0.184, z, 0.092, 0.059 + 0.012 * Math.cos(j + k), 0.087);
        b.box(0x94421c, u - 0.012, y + 0.233 + 0.012 * Math.cos(j + k), z, 0.042, 0.012, 0.059);
      } else {
        b.rod(j % 2 ? 0xb55e2d : 0x9e4424, [u, y + 0.21, z - 0.047],
          [u, y + 0.21, z + 0.047], 0.049, 0.036, 6);
      }
    }
  }
  for (const a of [-0.74, 0, 0.74]) b.mist(x + a, y + 0.28, 0.075 * a);
}

// A spiral of kashk on green ash; cinnamon stripes on wheat halim.
function garnish(b, x, z, y, r, ash) {
  b.disc(ash ? 0x788046 : 0xe9c583, x, z, y - 0.01, r, r, 0.01, 14);
  if (ash) {
    const p = j => [x + r * j / 26 * Math.cos(j * 0.58), y + 0.003, z + r * j / 26 * Math.sin(j * 0.58)];
    for (let j = 0; j < 22; j++) b.rod(cream, p(j), p(j + 1), r * 0.052, r * 0.049, 4);
  } else {
    for (let j = -2; j <= 2; j++) {
      const h = Math.sqrt(0.94 - (j * 0.351) ** 2) * r;
      b.floor(0x99451e, x + j * 0.351 * r, z, r * 0.083, h * 2, y + 0.003);
    }
  }
  for (let j = 0; j < 12; j++) {
    const a = j * tau / 12;
    b.box(ash ? 0x4c6229 : cream, x + Math.sin(a) * 0.771 * r, y + 0.004,
      z + Math.cos(a) * 0.771 * r, 0.12 * r, 0.041 * r, 0.049 * r);
  }
}

export function bowl(b, x, z, y, ash) {
  b.lathe(ash ? teal : porcelain, x, z, y, [[0.083, 0], [0.158, 0.105], [0.146, 0.109]], 12);
  garnish(b, x, z, y + 0.099, 0.15, ash);
}

export function cauldron(b, x, y, ash) {
  b.lathe(copper, x, 0, y, [[0.346, 0], [0.424, 0.193], [0.441, 0.351], [0.423, 0.38]], 18);
  b.ring(gold, x, 0, y + 0.382, 0.438, 0.438, 0.031, 18);
  for (const s of both) b.box(iron, x + s * 0.469, y + 0.27, 0, 0.145, 0.045, 0.156);
  garnish(b, x, 0, y + 0.35, 0.431, ash);
  b.rod(steel, [x + 0.12, y + 0.322, -0.024], [x + 0.369, y + 0.882, -0.143], 0.016, 0.026);
  b.bead(steel, x + 0.112, y + 0.343, -0.024, 0.094, 0.019, 0.062);
  b.mist(x, y + 0.4, 0.05);
}

export function barbari(b, x, z, y) {
  b.bead(0xcc772f, x, y + 0.032, z, 0.356, 0.046, 0.137, 10);
  for (let i = -1; i <= 1; i++) {
    b.bead(0xf6bf65, x, y + 0.066, z + i * 0.068, 0.314 - Math.abs(i) * 0.047, 0.023, 0.027);
    for (let k = -2; k <= 2; k++)
      b.floor(k % 2 ? cream : dark, x + k * 0.092 + i * 0.014, z + i * 0.068, 0.013, 0.008, y + 0.09);
  }
}

export function pastries(b, x, z, y, cake) {
  b.box(steel, x, y, z, 0.77, 0.024, 0.357);
  for (const a of [-0.263, -0.088, 0.088, 0.263]) for (const s of both) {
    const u = x + a, v = z + s * 0.079;
    b.box(cake ? 0x834328 : 0xbb6224, u, y + 0.024, v, 0.153, cake ? 0.099 : 0.06, 0.131);
    b.box(cake ? cream : saffron, u, y + (cake ? 0.123 : 0.084), v, 0.155, 0.024, 0.132);
    b.bead(pistachio, u, y + (cake ? 0.148 : 0.109), v, 0.036, 0.014, 0.019, 4);
  }
}

export function cup(b, x, z, y) {
  plate(b, x, z, y, 0.099);
  b.lathe(porcelain, x, z, y + 0.026, [[0.035, 0], [0.056, 0.081], [0, 0.081]], 8);
  b.disc(0x8e4828, x, z, y + 0.108, 0.05, 0.05, 0.003, 8);
  b.bead(cream, x, y + 0.114, z, 0.021, 0.003, 0.031);
  b.box(porcelain, x + 0.059, y + 0.054, z, 0.043, 0.036, 0.019);
}

export function espresso(b, x, y) {
  b.box(steel, x, y, 0, 1.15, 0.109, 0.62);
  b.box(iron, x, y + 0.109, -0.155, 1.14, 0.39, 0.29);
  b.box(0xb22d2e, x, y + 0.426, 0, 1.164, 0.182, 0.617);
  b.box(steel, x, y + 0.608, 0, 1.172, 0.028, 0.625);
  for (const a of [-0.36, 0, 0.36]) {
    b.disc(steel, x + a, 0.087, y + 0.34, 0.069, 0.069, 0.091);
    b.rod(iron, [x + a, y + 0.382, 0.099], [x + a + 0.13, y + 0.382, 0.299], 0.018, 0.026);
    b.box(bulb, x + a, y + 0.499, 0.313, 0.155, 0.034, 0.01);
    cup(b, x + a, 0.105, y + 0.109);
  }
  for (let j = -3; j <= 3; j++) b.disc(cream, x + j * 0.135, -0.07, y + 0.636, 0.057, 0.057, 0.082, 7);
  b.box(iron, x - 0.961, y, 0, 0.372, 0.508, 0.386);
  b.lathe(dark, x - 0.961, 0, y + 0.508, [[0.08, 0], [0.203, 0.161], [0.194, 0.392], [0, 0.392]], 10);
  b.ring(steel, x - 0.961, 0, y + 0.905, 0.21, 0.21, 0.03, 10);
  b.mist(x + 0.445, y + 0.31, 0.32);
}
