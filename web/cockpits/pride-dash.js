import { bell, mix } from './pride-forms.js';

// The black dial well and grey overhanging brow have distinct returns. The
// bottom is deliberately deep; the 131 has a conspicuous shelf here.
function binnacle(b, p, print) {
  // The roof rises towards the driver so the upper ticks are clear of the
  // lip along the (downward) sight line, while the shelf stays level.
  const arch = (paint, profiles) => b.surround(paint, 0, -253, 0,
    profiles.map(([w, h, z, r, light, x = 0, y = 0]) => {
      const rise = Math.min(20, Math.max(0, (z + 774) * 0.15));
      return [w, h + rise, z, r, light, x, y + rise / 2];
    }), 13);
  arch(p.dash, [
    [385, 94, -946, [45, 5], 0.62, 0, -20],
    [411, 131, -866, [54, 6], 0.83, 0, -5],
    [426, 175, -753, [61, 8], 1],
    [430, 191, -679, [65, 8], 1],
    [429, 193, -649, [64, 8], 1],
    [427, 192, -636, [63, 8], 1],
    [421, 188, -628, [62, 8], 0.98],
    [412, 178, -625, [59, 7], 0.94],
    [398, 164, -626, [52, 5], 0.82],
    [395, 161, -630, [51, 5], 0.58],
  ]);
  arch(p.well, [
    [399, 166, -635, [53, 6], 0.17],
    [395, 161, -627, [51, 5], 0.64],
    [387, 155, -625, [49, 5], 0.89],
    [376, 147, -625, [46, 5], 0.92],
    [372, 143, -628, [44, 5], 0.73],
    [370, 141, -634, [43, 5], 0.49],
    [349, 139, -686, [36, 6], 0.46, 0, -4],
    [325, 132, -741, [28, 8], 0.28, 0, -6],
    [321, 128, -766, [24, 8], 0.15, 0, -7],
    [308, 123, -786, [20, 8], 0.1, 0, -7],
    [0, 0, -795, 0, 0.1],
  ]);
  for (const x of [-110, 0, 110]) b.at(x, -171, -699, Math.PI / 2, 0, 0, () => {
    b.disk(p.seam, 0, 0, 3, 5.2, 9);
    b.disk(p.dark, 0, 0, 4, 3, 3);
  });
  b.pad(p.well, 0, -363, -624, 407, 76, 80, 14, 5, 0.76);
  b.pad(p.seam, 0, -364, -623, 194, 65, 14, 12, 4);
  for (let i = 0; i < 6; i++) {
    const x = i * 32 - 278;
    b.pad(p.seam, x, -365, -621, 26, 47, 21, 12, 2);
    b.pad(i < 4 ? p.dark : p.satin, x, -364, -618, 24, 44, 9, 12, 4);
    b.pad(p.well, x, -369, -616, 20, 31, 7, 11, 3);
    if (i > 3) b.pad(p.dark, x, -362, -612, 17, 35, 7, 9, 4);
  }
  print(b, 'switch', -134, -368, -611.6, 48, 13);
  b.pad(p.seam, 156, -363, -619, 55, 33, 7, 3, 1);
  print(b, 'light', 157, -363, -618.7, 48, 11);
}

function clock(b, p, print) {
  b.at(362, -196, -710, -0.13, 0, 0, () => {
    b.surround(p.dash, 0, 0, 0, [
      [174, 40, -178, [22, 6], 0.66, 0, -28],
      [202, 63, -87, [32, 7], 0.96, 0, -10],
      [222, 77, -34, [34, 9], 1],
      [225, 77, -5, [34, 9], 1],
      [222, 75, 4, [32, 8], 1],
      [211, 69, 7, [28, 7], 0.94],
      [192, 60, 7, [24, 7], 0.77],
      [189, 57, 2, [23, 7], 0.53],
    ], 9);
    b.surround(p.well, 0, 0, 0, [
      [190, 58, 4, [23, 7], 0.74],
      [185, 56, 6, [22, 7], 0.86],
      [181, 53, 4, [21, 7], 0.62],
      [157, 50, -26, [17, 8], 0.54],
      [138, 47, -38, 9, 0.24],
      [0, 0, -39, 0, 0.29],
    ]);
    b.pad(p.seam, 0, 0, -33, 118, 38, 12, 4, 2);
    b.pad(p.dark, 0, 0, -31, 110, 33, 7, 4, 2);
    b.pad(p.grip, 0, 0, -30, 65, 28, 2, 3, 1);
    for (const x of [-42, 42]) b.pad(p.well, x, 0, -28, 17, 24, 5, 2, 1);
    print(b, 'hour', 0, 0, -27.8, 103, 30);
    print(b, 'clock', 0, 0, -29.8, 61, 23);
  });
}

// Ball outlets: a dished rotary bezel around two blades, or the two closed
// overlapping shutters with the little ribbed thumb depression.
function outlet(b, p, x, y, z, angle, roll, closed) {
  b.at(x, y, z, angle, 0, roll, () => {
    b.plane(p.shadow, 0, 0, 0.5, 151, 151);
    b.turn(p.dash, 0, 0, 0, [
      [65, -12, 0.86], [59, -4], [53, 1], [51.5, 2], [50, 1, 0.66], [49, -4, 0.35],
    ], 64);
    b.turn(p.seam, 0, 0, 0, [[50, -22], [50, 1.1], [48, 1.5], [44, 0], [0, 0]], 64);
    b.turn(p.satin, 0, 0, 0, [
      [48.6, -1, 0.4], [48.6, 2.4], [47, 3.6], [44, 4.5], [39, 5.3],
      [36.5, 5.2], [35, 4], [34, 1, 0.3],
    ], 64);
    if (closed) {
      b.turn(p.dark, 0, 0, 0, [[34, 1], [34, 4], [30, 7], [24, 10], [12, 13], [0, 14]]);
      const points = [];
      for (let i = -5; i <= 5; i++) {
        const u = i / 5;
        points.push([7 - 14 * u * u, 33 * u, 14.2 - u * u * 10]);
      }
      b.tube(p.seam, points, 0.94);
      b.at(-11, 0, 13.5, 0, -0.18, 0, () => {
        for (let i = -3; i <= 3; i++) {
          const h = Math.sqrt(133 - i * i * 10);
          b.tube(p.well, [[i * 3, -h, -1], [i * 3, 0, 0], [i * 3, h, -1]], 1);
        }
      });
    } else {
      for (const y of [-12, 12]) {
        b.at(0, y, 3, 0.25, 0, 0, () => {
          b.pad(p.satin, 0, 0, 7, 64, 7, 10, 2, 1.8);
          b.pad(p.dark, 0, 0.3, 7.3, 62, 2.4, 6, 1, 1);
        });
      }
    }
  });
}

// Swept cross-sections bring the dash top down and around to the front of
// the vents. The centre has its own steeper, forward-bulged moulding.
function wrap(b, p, x0, x1, center) {
  const sections = center ? [
    [-228, -962, 0.57], [-224, -880, 0.73], [-220, -783, 0.68],
    [-218, -730, 0.78], [-224, -705, 0.92], [-236, -691, 1],
    [-255, -679, 1], [-289, -664, 1], [-320, -650, 0.92],
    [-344, -643, 0.82], [-355, -642, 0.65], [-364, -646, 0.45],
  ] : [
    [-232, -977, 0.53], [-225, -913, 0.82], [-217, -856, 0.92],
    [-212, -802, 1], [-212, -766, 1], [-215, -742, 1],
    [-223, -718, 1], [-239, -696, 1], [-261, -680, 1],
    [-288, -668, 0.98], [-314, -660, 0.91], [-334, -660, 0.8],
    [-346, -664, 0.64], [-353, -674, 0.44], [-356, -687, 0.26],
  ];
  b.grid(p.dash, center ? 48 : 64, sections.length - 1, (_, j, u, v) => {
    const [y, z, f] = sections[j], x = mix(x0, x1, u);
    const edge = bell((x + 371) / 46) + bell((x - 1095) / 46);
    const arc = center ? bell((x - 306) / 53) + bell((x - 417) / 53) : 0;
    const shelf = center && j <= 4 ? bell(((x - 362) / 103) ** 4) * [0, 9, 20, 20, 9][j] : 0;
    const curve = center ? 27 * bell((x - 529) / 28) : 49 * edge;
    const shade = center ? 1 - 0.38 * bell((x - 216) / 33) - 0.25 * bell((x - 507) / 19)
      : 1 - 0.54 * edge - 0.3 * bell((Math.abs(x) - 208) / 24);
    return [x, y - shelf - 10 * edge + arc * bell((y + 238) / 31) * 6,
      z - curve * v + arc * bell((y + 256) / 34) * 8,
      f * shade, x / 89, (y - z) / 89];
  });
}

function glovebox(b, p, print) {
  // Passenger airbag cover follows the curvature of the dash instead of
  // sitting vertically on it. Dark edge underneath gives a fine shut line.
  const profile = [
    [-216, -733, 166], [-217, -730, 182], [-222, -717, 190],
    [-237, -695, 192], [-260, -677, 191], [-286, -664, 185],
    [-305, -658, 174], [-317, -655, 158], [-320, -655, 140],
  ];
  b.grid(p.door, 18, profile.length - 1, (_, j, u) => {
    const [y, z, w] = profile[j];
    const x = (2 * u - 1) * w, seam = u === 0 || u === 1 || j === profile.length - 1;
    return [728 + x, y, z + (seam ? -1 : 0), seam ? 0.47 : 1, x / 85, (y - z) / 85];
  });
  b.tube(p.trim, [[601, -261, -676], [853, -261, -676]], 0.8);
  b.at(728, -301, -658, -0.28, 0, 0, () => print(b, 'dash', 0, 0, 0, 76, 16));
  b.pad(p.seam, 726, -460, -675, 436, 216, 112, 11, 6, 0.4);
  b.surround(p.lower, 724, -460, 0, [
    [427, 211, -728, 13, 0.33], [427, 211, -686, 11, 0.35],
    [424, 210, -674, 10, 0.84], [419, 204, -669, 9, 0.98],
    [402, 191, -668, 8], [0, 0, -668, 0],
  ]);
  b.plane(p.shadow, 715, -421, -667, 126, 78);
  b.pad(p.trim, 715, -410, -665, 88, 59, 7, 24, 3);
  b.pad(p.lower, 715, -398, -655, 84, 36, 12, 5, 4);
}

function knees(b, p, print) {
  b.pad(p.trim, 360, -467, -732, 1460, 292, 248, 28, 12, 0.36);
  b.pad(p.lower, -154, -461, -654, 423, 230, 93, 18, 11, 0.72);
  b.pad(p.lower, 134, -461, -663, 237, 230, 91, 18, 11, 0.69);
  b.pad(p.lower, 1010, -461, -679, 147, 226, 91, 18, 11, 0.7);
  b.pad(p.lower, -278, -367, -629, 153, 85, 71, 13, 6);
  b.pad(p.seam, -134, -492, -652, 98, 97, 8, 9);
  b.pad(p.lower, -134, -492, -647, 94, 93, 8, 9, 2, 0.76);
  b.pad(p.seam, -134, -476, -645, 41, 15, 4, 3);
  print(b, 'fuse', -134, -462, -644, 39, 8);
  for (const [x, y, z] of [[-278, -487, -632], [1009, -480, -670]]) {
    b.pad(p.trim, x, y, z - 2, 134, 144, 39, 17, 3);
    b.pad(p.lower, x, y, z, 130, 140, 27, 16, 3);
    b.disk(p.trim, x, y, z + 1, 61, 4);
    print(b, 'speaker', x, y, z + 1.5, 119, 119);
  }
}

export function dashboard(b, p, print) {
  b.pad(p.trim, 363, -370, -810, 1471, 290, 247, 25, 16, 0.48);
  wrap(b, p, -370, -185, false);
  wrap(b, p, 184, 526, true);
  wrap(b, p, 507, 1093, false);
  // Cowl decking, defroster slots and the four short vents by each A pillar.
  b.at(362, -236, -926, -Math.PI / 2, 0, 0, () => {
    b.pad(p.dash, 0, 0, 10, 1442, 236, 54, 53, 12, 0.65);
    for (const s of [-1, 1]) {
      b.pad(p.trim, 302 * s, -21, 15, 442, 32, 7, 12, 3);
      for (const dy of [-7, 1, 9])
        b.pad(p.well, 302 * s, -21 + dy, 16, 422, 5, 5, 2, 1);
    }
  });
  for (const x of [-307, 1032]) b.at(x, -211, -796, -1.51, 0, x < 0 ? 0.27 : -0.27, () => {
    for (let i = 0; i < 4; i++) b.pad(p.well, 0, i * 15 - 24, -2, 42 - i * 3, 8, 8, 4, 1);
  });
  knees(b, p, print);
  glovebox(b, p, print);
  binnacle(b, p, print);
  clock(b, p, print);
  outlet(b, p, -282, -282, -662, -0.48, 0, true);
  outlet(b, p, 1002, -282, -665, -0.48, -0.24, true);
  outlet(b, p, 306, -291, -655, -0.39, -0.84, false);
  outlet(b, p, 417, -291, -655, -0.39, 0.74, false);
}
