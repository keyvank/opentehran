// A raised brass relief of the route under each place name. The pins run
// from south (left) to north (right) with a red bead at this location.
import { at, length, sections } from './route.js';

const route = sections.map(([s]) => at(s)).concat([at(length)]);
const colours = ['#9d4240', '#284a64', '#0b655f', '#215a48'];
const trim = '#ccab72', green = '#184643', black = '#163036';
const digits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

function relief(b, m, bg) {
  const y = 1.48;
  b.box(black, 0, y - 0.28, 0.117, 2.45, 0.56, 0.04);
  b.box(bg, 0, y - 0.247, 0.138, 2.39, 0.49, 0.02);
  const project = ([x, z]) => [-1.02 - 2.04 * (z + 129.3) / 11715, y + (x - 1460) * 0.00027, 0.177];
  let prev;
  for (const [i, [x, z]] of route.entries()) {
    const [u,h] = project([x,z]);
    if (prev) b.rod(trim, prev, [u, h, 0.177], 0.021, 0.021, 4);
    if (i % 5 === 0 || i === route.length - 1) {
      b.box('ivory', u, h - 0.033, 0.18, 0.067, 0.067, 0.025);
    }
    prev = [u, h, 0.177];
  }
  const [u, h] = project(at(m));
  b.ball('red', u, h, 0.205, 0.057, 0.057, 0.048, 6);
}

function shelter(b, bg) {
  // Cantilevered enamel roof and two seats leaving the centre panel open.
  for (const s of [-1, 1]) {
    b.box(green, s * 1.67, -0.07, 0, 0.12, 3.19, 0.18);
    b.box(trim, s * 1.67, 0.15, 0.1, 0.061, 2.6, 0.037);
    b.rod(green, [s * 1.67, 2.2, 0], [s * 1.67, 3.11, 1.41], 0.06, 0.04, 6);
    for (const side of [-1, 1]) {
      const u = s * 1.6 + side * 0.53;
      b.box('iron', u, -0.03, 0.39, 0.072, 0.54, 0.43);
      b.rod('steel', [u, 0.58, 0.65], [u, 0.74, 0.15], 0.028);
    }
    for (let i = 0; i < 4; i++) {
      b.box(i % 2 ? '#915237' : '#aa7449', s * 1.6, 0.46, 0.22 + 0.118 * i, 1.32, 0.062, 0.1);
      b.box('#915237', s * 1.6, 0.64 + i * 0.106, 0.115, 1.32, 0.09, 0.061);
    }
    b.box(bg, 1.87 * s, 1.12, 0, 0.63, 0.94, 0.12);
    for (let i = 0; i < 5; i++) {
      const u = 1.87 * s;
      const z = 0.081 + i * 0.003;
      b.rod(trim, [u - 0.24, 1.32 + i * 0.108, z], [u, 1.55 + i * 0.108, z], 0.022, 0.02, 4);
      b.rod(trim, [u + 0.24, 1.32 + i * 0.108, z], [u, 1.55 + i * 0.108, z], 0.022, 0.02, 4);
    }
  }
  b.box(green, 0, 3.05, 0.71, 5.2, 0.16, 1.84);
  b.box(bg, 0, 3.17, 0.71, 5.34, 0.14, 1.92);
  for (let i = -10; i <= 10; i++) {
    b.box(trim, i * 0.25, 3.31, 0.71, 0.027, 0.036, 1.88);
    b.box(black, i * 0.25, 3, 0.71, 0.083, 0.069, 1.74);
  }
  b.box(trim, 0, 3.06, 1.68, 5.34, 0.068, 0.06);
  b.box('light', 0, 2.963, 1.42, 4.4, 0.042, 0.063);
}

// Smaller markers carry a fan of metal chenar leaves. Each leaf splits
// along its vein; the two folds catch different amounts of light.
function crown(b, m) {
  const enamel = m < 4000 ? '#bd5d34' : m < 8600 ? '#569449' : '#237d7b';
  for (let j = -3; j <= 3; j++) {
    const t = j * 0.46, h = 0.92 - 0.052 * Math.abs(j) + 0.1 * Math.cos(m + j);
    const p = (f, side, v) => [Math.sin(t) * h * f + Math.cos(t) * side,
      2.81 + Math.cos(t) * h * f - Math.sin(t) * side, v];
    for (const s of [-1, 1]) {
      b.quad(s > 0 ? trim : enamel, p(0.2, 0, 0.12), p(0.64, s * 0.112, 0.041),
        p(1, 0, 0.082), p(0.57, 0, 0.14));
    }
    b.rod(black, p(0, 0, 0.11), p(0.84, 0, 0.14), 0.021, 0.009, 4);
  }
  for (const s of [-1, 1]) {
    b.box('faience', s * 1.21, 0.32, 0.126, 0.154, 0.52, 0.018);
    b.box('goldLight', s * 1.21, 2.88, 0, 0.13, 0.25, 0.13);
    b.box(green, s * 1.21, 3.13, 0, 0.21, 0.063, 0.21);
  }
}

export function guide(b, [m, , , canopy, en, fa]) {
  const bg = colours[Math.floor(m / 3500)];
  b.box(green, 0, 0.78, 0, 2.52, 2.01, 0.21);
  for (const s of [-1, 1]) {
    const u = 1.21 * s;
    b.box(black, u, -0.08, 0, 0.16, 2.97, 0.23);
    b.box(trim, u, 0.15, 0.12, 0.034, 2.55, 0.031);
    b.box(trim, u, -0.035, 0, 0.22, 0.27, 0.33);
  }
  b.box(trim, 0, 2.785, 0, 2.65, 0.088, 0.32);
  b.box('light', 0, 2.75, 0.168, 2.38, 0.035, 0.04);
  b.sign(0, 2.27, 0.13, 2.22, 0.88, fa, en, bg);
  relief(b, m, bg);
  const km = ((length - m) / 1000).toFixed(2);
  b.sign(0, 0.98, 0.144, 1.74, 0.33, `تجریش  ${digits(km)}  کیلومتر`, `TAJRISH   ${km} km`, black);
  b.sign(0, 2, -0.122, 2.2, 0.72, 'خیابان ولیعصر', 'Valiasr Street', bg, '#ffeec5', Math.PI);
  if (canopy) shelter(b, bg);
  else crown(b, m);
}
