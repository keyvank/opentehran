import { height } from '../terrain.js';
import { world } from './vahdat-plan.js';
import { both, north } from './vahdat-kit.js';

function tar(b) {
  // Double bowl, skin soundboard and bound frets.
  for (const [y, r] of [[1.14, .23], [1.435, .142]]) {
    b.ball('walnut', 0, y, 0, r, r, r * .82, 12);
    b.ball('paper', 0, y, .144, r * .91, r, .044, 12);
  }
  b.box('walnut', 0, 1.53, .125, .097, .829, .082);
  b.box('oak', 0, 2.32, .109, .129, .23, .104);
  for (let j = 0; j < 17; j++)
    b.box('brass', 0, 1.536 + j * (.025 + .0013 * j), .174, .107, .008, .016);
  b.box('black', 0, 1.18, .199, .17, .026, .016);
  for (const k of both) for (let i = 0; i < 3; i++) {
    const x = k * (.009 + i * .013);
    b.box('gilt', x, .99, .212, .0032, 1.39, .0032);
    b.box('ink', k * .097, 2.35 + i * .071, .167, .089, .031, .03);
  }
}

function santur(b) {
  // The dulcimer is shown upright so both bridges are visible.
  for (const z of [-.088, .088])
    b.quad('oak', [-1.12, 1.27, z], [1.12, 1.27, z], [.61, 2.13, z], [-.61, 2.13, z]);
  for (const k of both) {
    b.rod('walnut', [k * 1.12, 1.26, .07], [k * .61, 2.14, .07], .042);
    b.rod('black', [k * .28, 1.72, .092], [k * .28, 1.72, .126], .101, .101, 12);
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9;
      b.box('walnut', k * .28 + .079 * Math.cos(a), 1.705 + .08 * Math.sin(a), .115, .052, .044, .017);
      b.box('walnut', k * (.58 - i * .029), 1.29 + i * .093, .13, .036, .081, .046);
    }
  }
  for (let i = 0; i < 27; i++)
    b.box(i % 3 ? 'gilt' : 'brass', 0, 1.3 + .03 * i, .158, 2.18 - i * .0356, .006, .004);
}

function kamancheh(b) {
  b.rod('brass', [0, .87, .04], [0, 1.18, .04], .022);
  b.ball('oak', 0, 1.32, 0, .248, .243, .22, 14);
  b.ball('sand', 0, 1.32, .167, .185, .19, .069, 12);
  b.rod('walnut', [0, 1.49, .151], [0, 2.47, .151], .037, .065);
  b.lathe('brass', 0, .151, 2.42, [[.09, 0], [.05, .044], [.071, .102], [0, .16]], 9);
  for (let i = 0; i < 4; i++) {
    b.box('gilt', (i - 1.5) * .013, 1.143, .24, .004, 1.24, .003);
    b.box('black', (i % 2 ? 1 : -1) * .111, 2.138 + i * .066, .185, .167, .032, .046);
  }
  b.rod('paper', [.38, .98, .167], [.69, 2.24, .167], .007);
  b.rod('oak', [.38, .98, .167], [.627, 1.48, .167], .022, .014);
  b.rod('oak', [.627, 1.48, .167], [.69, 2.24, .167], .014);
}

export function foundation(b) {
  const y = height(...world(23, -52));
  b.at(0, -52, north, y);
  b.box('sand', 0, -1.32, 12, 24, 12.62, 12);
  b.box('sand', 0, 4.77, 24, 12, 6.53, 12);
  b.box('walnut', 0, 4.67, 24, 12.05, .16, 12.02);
  b.box('porcelain', 0, 11.28, 18, 24.7, .45, 24.68);
  b.box('stone', 0, 11.73, 18, 23.88, .27, 23.94);
  b.floor('pavers', 0, 30, 25.7, 24, .13, 3.2);
  b.floor('tiles', 0, 25.1, 12, 14.2, .16, 2.3);
  b.floor('lampPool', 0, 23.5, 16, 14, .198);
  for (const k of both) {
    b.box('brick', k * 9, -1.3, 24, 6, 12.6, 12);
    b.box('ink', k * 9, -.9, 30.05, 6, 1.72, .18);
    b.plate(k === 1 ? 9 : 8, k * 9, 1.16, 30.12, 1.78, 3.55);
    for (const x of [6.19, 11.72]) {
      b.box('porcelain', k * x, -.72, 30.27, .39, 12.09, .64);
      b.box('brass', k * x, .66, 30.62, .076, 10.1, .088);
    }
    b.box('bulb', k * 3.19, 4.62, 24.15, .16, .08, 9.16);
    b.floor('lampPool', k * 9, 30.2, 7.3, 7.3, .215);
    for (let j = 0; j < 5; j++) {
      b.box('ink', k * 12.03, .57, 8.5 + j * 4.55, .108, 8.37, 2.16);
      b.box('windows', k * 12.1, .77, 8.5 + j * 4.55, .071, 8.01, 1.72);
    }
  }
  for (let j = -5; j <= 5; j++) {
    const x = j * 2.03;
    b.wall('windows', [x - 1, 30.07], [x + 1, 30.07], 5.34, 5.46);
    b.box('walnut', x, 5.31, 30.23, .18, 5.54, .42);
    b.box('brass', x, 5.34, 30.49, .047, 5.41, .15);
  }
  b.box('ink', 0, 4.28, 30.94, 13.93, .61, 2.72);
  b.box('bulb', 0, 4.32, 32.31, 13.91, .095, .08);
  b.plate(1, 0, 4.47, 32.34, 7.68);
  b.floor('lampPool', 0, 30.6, 14, 11, .219);
  for (let i = 0; i < 3; i++) {
    b.at(18.64, -52 - 3.8 * (i - 1), north);
    b.box('walnut', 0, -.62, 0, 3.78, 1.41, 1.12);
    b.box('petrol', 0, .79, -.45, 3.78, 2.48, .116);
    b.box('walnut', 0, 3.24, 0, 3.78, .186, 1.12);
    b.box('bulb', 0, 3.199, .18, 3.16, .055, .15);
    b.wall('wash', [-1.77, -.333], [1.77, -.333], .72, 2.81);
    for (const k of both) b.box('brass', k * 1.843, .68, 0, .072, 2.71, 1.1);
    b.plate(4 + i, 0, .365, .572, 1.34);
    [tar, santur, kamancheh][i](b);
  }
}

// Clip the dark stone breaks and gold glazing beads to the EXISTING
// Vahdat shell. The foyer opening, posters, hall signs, projecting roofs
// and all the columns, fountains and jets belong to cultural.js.
export function opera(b) {
  const y = height(...world(17, .5));
  b.at(17, 26, 0, y);
  for (let i = -6; i <= 6; i++) {
    const x = i * 2.69;
    b.box('ink', x + 1.344, 6.6, .81, .39, 7.06, 1.45);
    b.box('brass', x + 1.343, 6.74, 1.55, .053, 6.79, .046);
    b.box('bulb', x, 13.47, 1.24, .56, .064, .31);
    b.wall('wash', [x - 1.27, .68], [x + 1.27, .68], 6.61, 6.98);
  }
  b.box('ink', -17.48, 6.6, .81, .39, 7.06, 1.45);
  for (const k of both) {
    b.box('ink', k * 17.98, -.95, .24, 1.02, 14.56, .52);
    b.box('brass', k * 17.98, 1.5, .52, .126, 11.14, .046);
    b.box('walnut', k * 9.94, -.88, .095, .19, 6.87, .25);
    b.box('brass', k * 9.94, .36, .251, .07, 5.57, .091);
    for (let j = 0; j < 4; j++) {
      const z = -2.25 - j * 3.11;
      b.box('brass', k * 9.94, .22, z, .101, 5.84, .19);
      b.box('bulb', k * 9.81, 1.92, z, .16, 2.19, .131);
    }
    for (let i = 0; i < 5; i++)
      b.box('amber', k * (6.16 + i * 2.58), 5.94, 4.83, 1.83, .069, .088);
  }
  // Faceted glass drops and concentric tiers suspended in the lobby.
  b.rod('brass', [0, 4.65, -7.3], [0, 6.43, -7.3], .081);
  for (let i = 0; i < 3; i++) {
    const r = 1.48 - .47 * i, h = 5.36 - .43 * i;
    b.disc('brass', 0, -7.3, h, r, r, .083, 18);
    for (let j = 0; j < 18; j++) {
      const a = j * Math.PI / 9;
      b.box(j % 3 === 0 ? 'bulb' : 'white', r * Math.cos(a), h - .64, -7.3 + r * Math.sin(a), .118, .67, .13);
    }
  }
  // North return towards the pedestrian boulevard: deep fins and the
  // charcoal corner panel visible in the Shahriyar opening photographs.
  b.at(35.5, 0, north, y);
  b.box('ink', -23.21, -1.06, .16, 5.47, 14.72, .37);
  b.plate(7, -23.22, 9.68, .39, 4.41);
  for (let i = 0; i < 10; i++) {
    const x = i * 4.45 - 18.17;
    b.wall('windows', [x - 2.2, .118], [x + 2.2, .118], .68, 12.85);
    b.box('ink', x - 2.22, -.8, .57, .71, 14.43, 1.18);
    for (const k of both)
      b.box('brass', x + k * .71, .7, .26, .102, 12.79, .21);
    for (const h of [3.69, 6.66, 9.96, 11.79])
      b.box('brass', x, h, .23, 4.36, .091, .138);
    b.box('ink', x, 6.05, .37, 4.34, .58, .12);
    b.box('bulb', x, 13.41, .72, .92, .076, .31);
  }
  b.box('porcelain', 0, 13.59, .64, 51.1, 2.21, 1.64);
  b.box('stone', 0, 15.83, .63, 51.25, .138, 1.77);
  // Roudaki's narrower recital foyer: paired downlights, brass flutes
  // and a strip of luminous glass under the existing red canopy.
  b.at(-18.5, 21, 0, height(...world(-18.5, -2)));
  const canopy = height(...world(0, 0)) - b.base + 4.7;
  for (const k of both) {
    for (let i = 0; i < 3; i++) {
      b.box('brass', k * (3.53 + i * .24), -.88, .215, .137, canopy + .88, .35);
      b.box('bulb', k * 3.39, 2.11, -1.44 - i * 2.65, .192, 1.66, .18);
    }
    b.box('bulb', k * 4.46, canopy - .08, 2.01, 8.73, .083, .26);
    b.floor('lampPool', k * 4.56, 1.68, 9, 8, .217);
  }
}
