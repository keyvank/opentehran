// IKCO Samand LX. The cabin is drawn around the driver's eye; no projection
// or lighting is baked into the camera. See docs/destinations/cockpit-samand.md.
import * as T from '../vendor/three.module.min.js';
import { Forms, finishes } from './samand-forms.js';
import { artwork } from './samand-print.js';
import { driver } from './samand-driver.js';
import { cabin } from './samand-cabin.js';

const centre = 374, black = 0x121318, cocoa = 0x655140;

// Low-frequency occlusion in the cabin's fixed coordinate system. Bake it
// into the pigments once: sky falloff into the footwells, the brow's cast
// shadow, and the returns where the dash runs into the two doors.
function occlusion(x, y, z) {
  const across = Math.abs(x - centre);
  const well = Math.min(1, Math.max(0, (-y - 305) / 442));
  const reveal = Math.exp(-(((across - 714) / 80) ** 2 + ((z + 658) / 134) ** 2));
  const brow = Math.exp(-(((y + 231) / 32) ** 2 + ((z + 657) / 52) ** 2));
  const sill = Math.exp(-(((y + 322) / 23) ** 2 + ((z + 646) / 61) ** 2));
  const tunnel = Math.exp(-(((across - 145) / 81) ** 2 + ((y + 695) / 123) ** 2));
  return (1 - 0.68 * well) * (1 - 0.66 * reveal) * (1 - 0.44 * brow) *
    (1 - 0.51 * sill) * (1 - 0.61 * tunnel);
}

function outlet(b, m, x, y, z, twin) {
  const { trim, matte, metal } = m;
  const width = twin ? 211 : 105;
  b.at(x, y, z, -0.07, 0, 0, () => {
    b.pad(matte, 0x09090c, 0, 0, 3, width + 5, 75, 12, 8, 2);
    b.pad(trim, 0x434044, 0, 0, 6, width, 71, 8, 7, 2.5);
    for (const side of twin ? [-1, 1] : [x < 0 ? -1 : 1]) {
      const vx = twin ? side * 46 : -side * 7;
      b.pad(matte, 0x07080b, vx, 0, 7, 86, 63, 3, 4, 1.4);
      for (let i = -2; i <= 2; i++) {
        b.pad(matte, 0x27292e, vx + 14 * i, 0, 10, 2.4, 60, 4, 0.6, 0.4, null, 1);
        b.at(vx, i * 11.6, 11, -0.31, 0, 0, () => {
          b.pad(trim, 0x373a40, 0, 0, 3.6, 84, 2.6, 9.5, 1.2, 0.7, null, 1);
          b.pad(matte, 0x8c8b87, 0, 0.87, 3.65, 81, 0.6, 1, 0.25, 0.25, null, 1);
        });
      }
      b.pad(trim, 0x21242a, vx, 0, 17, 26, 7, 8, 3, 2.2);
      b.pad(metal, 0xc3b7a3, vx, 1.4, 17.4, 21, 1.6, 1, 0.8, 0.4);
      const roll = side * (width / 2 - 8);
      b.pad(matte, black, roll, 0, 8, 10, 43, 4, 4, 1.2);
      for (let j = -5; j <= 5; j++) b.rod(trim, 0x43444a, [roll - 3, j * 3, 9], [roll + 3, j * 3, 9], 1, 5);
      for (const s of [-1, 1]) b.turn(matte, 0xf1eddc, roll, s * 27, 8, [[2, 0], [1.9, 0.6], [s > 0 ? 1 : 0, 0.6]], 10);
    }
  });
}

function fascia(b, m) {
  const { matte, vinyl, burl, trim, metal } = m;
  // The softly raised brow flows from the left demister into the long,
  // relatively level passenger crash pad. Sections: z, height, lift, AO.
  const sections = [
    [-1050, -295, 0, 0.23], [-1001, -253, 4, 0.45], [-955, -235, 13, 0.82],
    [-885, -221, 36, 1.02], [-814, -211, 57, 1.12], [-767, -205, 63, 1.09],
    [-714, -204, 67, 1], [-680, -207, 69, 0.95], [-665, -212, 70, 0.88],
    [-658, -219, 71, 0.78], [-657, -228, 70, 0.64], [-663, -234, 68, 0.54],
    [-674, -237, 65, 0.29], [-713, -239, 62, 0.24],
  ];
  b.skin(vinyl, 0xc3a88a, 108, sections.length - 1, (u, v, i, j) => {
    const [z, y, lift, shade] = sections[j];
    const x = -373 + 1494 * u;
    const arch = Math.exp(-((x / 165) ** 2) * 0.77) * Math.max(0, Math.min(1, (229 - Math.abs(x)) / 65));
    const ends = ((2 * u - 1) ** 8);
    const post = Math.exp(-(((x + 271) / 57) ** 2 + ((z + 824) / 104) ** 2));
    return [x, y + lift * arch - 4 * ends, z + ends * (1 - v) * 83, shade * (1 - ends * 0.38) * (1 - post * 0.7)];
  });
  // Underlying bulkhead and curved lower dash, darkening toward footwells.
  b.pad(matte, 0x161319, centre, -517, -821, 1510, 555, 208, 41, 22);
  b.pad(vinyl, 0xccb392, centre, -436, -631, 1489, 243, 220, 48, 41,
    (x, y, z) => {
      const shade = Math.exp(-(((x + centre) / 231) ** 2)) * 0.54 + Math.exp(-((x / 171) ** 4)) * 0.46;
      return [x, y, z - (y - 66) ** 2 * 0.0016, (0.53 + y * 0.0025) * (1 - shade)];
    });
  b.pad(matte, 0x181416, 0, -361, -652, 397, 72, 99, 22, 10);
  // Two lengths of lacquered trim, interrupted only by the instrument tunnel.
  for (const [x, width] of [[-278, 158], [648, 903]]) {
    b.pad(matte, 0x23170e, x, -274, -673, width + 5, 98, 79, 6, 3);
    b.pad(burl, 0xe9d2be, x, -274, -667, width, 91, 39, 5, 3,
      (px, py, pz) => [px, py, pz - py * 0.045 - 0.002 * py * py, 1 - (py / 55) ** 2]);
  }
  outlet(b, m, -277, -275, -665, false);
  outlet(b, m, centre, -275, -665, true);
  outlet(b, m, 1021, -275, -665, false);
  // Glove compartment and flush, inset locking paddle.
  b.pad(matte, 0x33271d, 793, -452, -620, 484, 149, 102, 27, 11,
    (x, y, z) => [x, y, z - 0.001 * (y - 57) ** 2]);
  b.pad(vinyl, 0xc2a685, 793, -454, -614, 479, 144, 96, 27, 12,
    (x, y, z) => [x, y, z - 0.001 * (y - 59) ** 2, 0.71 + y * 0.002]);
  b.pad(trim, 0x231f20, 793, -409, -609, 121, 51, 22, 8, 3);
  b.print(m.badge, m.rect.contact, 793, -422, -612, 211, 81);
  b.pad(trim, 0x433c36, 783, -403, -604, 88, 27, 10, 4, 3);
  b.turn(metal, 0xbfb5ac, 839, -406, -608, [[8, 0], [8, 4], [0, 5]]);
  b.pad(matte, black, 839, -406, -602, 8, 1.7, 2, 0.8, 0.4);
  // Demister slots at the base of the windscreen and the door glass.
  for (const side of [-1, 1]) {
    b.at(centre + side * 618, -204, -814, -1.49, 0, side * 0.69, () => {
      b.pad(matte, black, 0, 0, 0, 110, 39, 14, 15, 5);
      for (let i = -4; i <= 4; i++) b.rod(trim, 0x434244, [i * 11, -13, 1], [i * 11, 13, 1], 1.7, 6);
    });
    b.at(centre + side * 278, -228, -940, -1.39, 0, 0, () => {
      b.pad(matte, black, 0, 0, 0, 510, 31, 21, 13, 4);
      b.rod(trim, 0x504b43, [-239, 0, 1], [239, 0, 1], 2.2);
    });
  }
}

function stack(b, m) {
  const { vinyl, burl, trim, metal, matte, rect, legends } = m;
  b.print(m.badge, rect.contact, centre + 8, -461, -628, 495, 327);
  b.at(centre, -474, -564, -0.24, -0.035, 0, () => {
    b.pad(vinyl, 0xc7ab85, 0, -58, -13, 317, 387, 290, 51, 33,
      (x, y, z) => [x * (1 - y * 0.00029), y, z, 0.81 + 0.00093 * y]);
    b.pad(matte, cocoa, 0, 0, -4, 259, 244, 36, 39, 10);
    b.pad(burl, 0xffeed9, 0, 0, 0, 254, 239, 19, 38, 6);
    // Hazard, heated rear glass, boot release, blank and the inset clock.
    b.pad(matte, black, 0, 87, 2, 222, 34, 6, 8, 2);
    for (let i = 0; i < 5; i++) {
      const x = i * 29 - 95;
      b.pad(trim, 0x39383d, x, 87, 6, 28, 31, 8, 3, 2);
      if (i === 0) continue;
      b.pad(matte, 0x222128, x, 80, 6.4, 18, 8, 2, 4, 0.7);
      if (i < 4) b.print(legends, [rect.hazard, rect.defrost, rect.trunk][i - 1], x, 93, 6.5, i === 3 ? 15 : 11, 9);
    }
    b.pad(trim, 0x292a30, 73, 87, 6, 72, 31, 8, 5, 2);
    b.print(m.clock, rect.clock, 68, 87, 6.5, 45, 16);
    for (let i = -1; i <= 1; i++) b.turn(trim, 0x55545a, 100, 87 + i * 7, 6, [[2, 0], [1.7, 2], [0, 2]], 9);
    // Three independently moulded rotary climate controls.
    b.pad(matte, black, 0, 30, 2, 222, 61, 8, 6, 2);
    b.pad(trim, 0x353639, 0, 30, 4, 219, 58, 7, 5, 2);
    b.print(legends, rect.climate, 0, 30, 4.4, 217, 54);
    for (let i = -1; i <= 1; i++) {
      b.at(i * 72, 30, 5, 0, 0, [-0.48, 0.96, 0.16][i + 1], () => {
        b.print(m.badge, rect.contact, 1, -3, -0.5, 55, 55);
        b.turn(matte, black, 0, 0, 0, [[20, 0], [19, 4], [0, 4]], 30);
        b.turn(trim, 0x434447, 0, 0, 2, [[18, 0], [17, 10], [14, 12], [0, 12]], 30);
        b.pad(trim, 0x26262b, 0, 0, 21, 11, 33, 11, 5, 3);
        b.pad(matte, 0xd5cfc4, 0, 12, 21.3, 2, 6, 2, 1, 0.4);
      });
    }
    b.pad(metal, 0xa89b8b, 0, -36, 5, 220, 57, 14, 6, 1.6);
    b.pad(trim, black, 0, -36, 8, 217, 54, 7, 5, 2);
    b.turn(metal, 0xc4bdb2, -82, -34, 8, [[17, 0], [17, 9], [14, 10], [0, 10]]);
    b.turn(trim, black, -82, -34, 17, [[14, 0], [13, 5], [0, 5]]);
    for (let i = 0; i < 6; i++) b.pad(trim, 0x303036, -48 + 18 * i, -53, 10, 16, 8, 5, 1.4, 0.8, null, 2);
    b.print(legends, rect.radio, 0, -36, 10.5, 214, 54);
    // Factory voice alarm and 4x4 keypad below the DIN opening.
    b.pad(trim, 0x252427, 0, -90, 4, 217, 45, 13, 11, 3);
    for (let i = 0; i < 16; i++) b.pad(trim, black, -5 + i % 4 * 19, -76 - Math.floor(i / 4) * 9.6, 7, 14, 6, 5, 2, 1, null, 2);
    b.print(legends, rect.alarm, 0, -90, 7.4, 211, 43);
    for (let i = 0; i < 16; i++) b.turn(matte, black, 68 + i % 4 * 9, -77 - Math.floor(i / 4) * 8, 4, [[1.8, 0], [0, 0.6]], 6);
    b.pad(matte, cocoa, 0, -175, -6, 207, 67, 22, 15, 5);
    b.pad(vinyl, 0xac9476, 0, -176, -1, 202, 64, 21, 13, 5);
  });
}

export function cockpit() {
  const root = new T.Group(), body = new Forms();
  root.name = 'IKCO Samand LX';
  root.scale.setScalar(0.001);
  const m = { ...finishes(), ...artwork() };
  fascia(body, m);
  stack(body, m);
  const controls = driver(root, body, m);
  const { mirror, shift } = cabin(root, body, m);
  const standby = mirror.material.map;
  root.add(body.finish(occlusion));
  function update(state) {
    controls(state);
    shift(state.gear);
    m.setTime(state.sky, state.time);
    const night = state.sky === 'night', dusk = state.sky === 'sunset';
    if (mirror.material.map === standby) mirror.material.color.setHex(night ? 0x384766 : dusk ? 0xfbb79c : 0xffffff);
    m.legends.color.setHex(night ? 0x93d9cb : dusk ? 0xc0dfd6 : 0xe9e9eb);
    m.badge.color.setHex(night ? 0x716e78 : dusk ? 0xcfb198 : 0xffffff);
    m.lens.opacity = night ? 0.09 : dusk ? 0.28 : 0.48;
  }
  update({ speed: 0, rpm: 850, steer: 0, gear: 0, sky: 'day' });
  return { root, update, mirror };
}
