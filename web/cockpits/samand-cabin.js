import * as T from '../vendor/three.module.min.js';
import { Forms } from './samand-forms.js';

const mid = 374, tau = Math.PI * 2;
const seal = 0x141418, sand = 0xd7bda0, saddle = 0xaa8562;

function sides(b, m, side) {
  const { trim, matte, metal, vinyl, cloth, burl, badge, rect } = m;
  const x = mid + side * 773;
  b.at(x, 0, -157, 0, -side * Math.PI / 2, 0, () => {
    // Belt weatherstrip, upper roll, upholstered insert and door pocket.
    b.pad(matte, seal, 0, -519, 0, 1307, 586, 58, 18, 8);
    b.pad(vinyl, 0xba9d7e, 0, -282, 42, 1278, 92, 82, 38, 17,
      (u, v, w) => [u, v, w, 0.91 - 0.42 * (u / 635) ** 4 + 0.0047 * v]);
    b.pad(cloth, 0xe9d4b8, 0, -468, 41, 1262, 301, 57, 57, 18,
      (u, v, w) => [u, v, w, 0.65 - 0.23 * (u / 623) ** 4 + v * 0.0014 - 0.25 * (v / 155) ** 8]);
    b.pad(vinyl, saddle, 0, -718, 48, 1253, 282, 80, 46, 22);
    b.pad(burl, 0xf6e3c9, -422 * side, -286, 45, 332, 78, 20, 33, 6,
      (u, v, w) => [u - side * v * 0.54, v, w, 0.82 - 0.34 * (v / 39) ** 2]);
    // Recessed lock release and the long, dog-legged grab handle.
    b.pad(trim, seal, -83 * side, -400, 48, 157, 77, 29, 34, 9);
    b.print(badge, rect.contact, -83 * side, -408, 42, 260, 145);
    b.print(badge, rect.contact, -193 * side, -434, 42, 150, 265);
    b.print(badge, rect.contact, 5, -525, 42, 605, 149);
    b.print(badge, rect.contact, -410 * side, -288, 42.3, 431, 120);
    b.pad(matte, 0x060609, -83 * side, -401, 51, 125, 53, 12, 21, 6);
    b.pad(metal, 0xada39a, -87 * side, -407, 69, 92, 18, 31, 8, 6,
      (u, v, w) => [u, v + 0.005 * u * u, w - 0.008 * u * u]);
    const grab = [[-225, -367, 15], [-227, -371, 56], [-217, -391, 92], [-182, -461, 111],
      [-157, -491, 117], [-122, -504, 118], [-60, -507, 116], [222, -503, 96], [281, -493, 63]];
    b.skin(vinyl, saddle, 16, grab.length - 1, (u, v, i, j) => {
      const [pos, y, z] = grab[j], a = tau * u, rot = Math.min(1, v * 1.7) * Math.PI / 2;
      return [(pos + 21 * Math.cos(a) * Math.cos(rot)) * side, y + 23 * Math.cos(a) * Math.sin(rot),
        z + 24 * Math.sin(a), 0.73 + Math.sin(a) * 0.15];
    }, true);
    b.pad(vinyl, 0xa5815c, -81 * side, -688, 100, 670, 177, 115, 52, 33);
    b.at(-185 * side, -609, 106, -0.81, 0, -side * 0.11, () => {
      b.pad(vinyl, sand, 0, 0, -6, 219, 104, 58, 23, 12);
      b.pad(burl, 0xc3ac8b, 0, 0, 0, 190, 85, 16, 23, 4);
      for (let i = 0; i < (side < 0 ? 4 : 1); i++) {
        const px = 47 - Math.floor(i / 2) * 65, py = 16 - i % 2 * 33;
        b.pad(trim, seal, px, py, 5, 47, 24, 11, 10, 4);
        b.at(px, py, 5.3, 0, 0, Math.PI / 2, () => b.print(badge, rect.window, 0, 0, 0, 17, 35));
      }
      if (side < 0) b.turn(trim, seal, -63, 0, 0, [[18, 0], [17, 5], [12, 8], [0, 8]]);
    });
    b.turn(matte, 0x695038, -450 * side, -659, 61, [[84, -12], [83, 4], [77, 7], [0, 7]]);
    for (let i = -10; i <= 10; i++) {
      const span = Math.sqrt(75 ** 2 - (i * 7) ** 2);
      b.rod(trim, saddle, [-450 * side - span, -659 + i * 7, 69], [-450 * side + span, -659 + i * 7, 69], 2.7, 6);
    }
    b.pad(vinyl, sand, 498 * side, 5, 20, 143, 570, 92, 35, 18);
  });
  // Triangular sail panel and the exterior mirror on its black plinth.
  b.skin(trim, 0x393338, 1, 1, (u, v) => [
    x - side * (21 + v * 26), -242 + v * 164, -626 - u * (1 - v) * 262, 0.38 + v * 0.47,
  ]);
  b.rod(matte, seal, [x - side * 14, -215, -664], [x + side * 117, -183, -665], 21);
  b.pad(trim, 0x242428, x + side * 36, -218, -627, 83, 58, 110, 22, 16);
  b.at(x + side * 135, -130, -620, 0, -side * 0.4, 0, () => {
    b.pad(metal, 0xadaea9, 0, 0, -4, 205, 124, 92, 32, 19);
    b.pad(trim, seal, 0, 0, 0, 202, 121, 21, 27, 8);
    b.pad(metal, 0xa6c0d0, 0, 0, 1, 182, 101, 9, 18, 3,
      (u, v, w) => [u, v, w + 4 - 0.00042 * (u * u + v * v)]);
  });
  // Tapered pressed-fibre A-post, reveal, glass adhesive and outer seal.
  const section = [
    [-63, -32, 0.26], [-63, -2, 0.59], [-52, 12, 0.77], [-36, 20, 0.94],
    [6, 25, 1], [29, 18, 0.82], [41, 5, 0.62], [44, -15, 0.44], [45, -32, 0.21],
  ];
  const post = (t, u, v, shade = 1) => {
    const f = 0.92 - t * 0.39;
    return [mid + side * (758 - 101 * t + u * f), -279 + 557 * t - v * 0.67,
      -907 + 616 * t + v * 0.74, shade * (0.32 + Math.min(0.68, t * 3.1)), u, 800 * t];
  };
  b.skin(vinyl, 0xe5cfaf, section.length - 1, 16, (u, v, i) => post(v, ...section[i]));
  for (const edge of [-68, 51]) {
    b.skin(trim, seal, 10, 12, (u, v) => post(v, edge + 9 * Math.cos(u * tau), -14 + 14 * Math.sin(u * tau)), true);
  }
}

function glassEdge(b, m) {
  const { matte, trim, metal } = m;
  // Only cowl, parked blades and the short metallic hood return. There is
  // deliberately no polygon spanning either the windscreen or door glass.
  b.skin(metal, 0xadaea9, 42, 8, (u, v) => {
    const f = (u - 0.5) * 2;
    return [mid + f * (791 - 23 * v), -262 - 61 * v - f * f * 43 + 6 * Math.exp(-(((Math.abs(f) - 0.73) * 26) ** 2)),
      -935 - 990 * v + 93 * f * f, 0.69 + 0.3 * v];
  });
  b.pad(matte, seal, mid, -274, -921, 1541, 47, 175, 18, 9);
  for (const x of [44, 698]) {
    b.rod(trim, 0x23252c, [x + 279, -255, -992], [x + 63, -226, -1029], 7);
    b.rod(trim, 0x202126, [x + 64, -226, -1029], [x - 57, -224, -1048], 5);
    for (let j = -2; j < 2; j++) {
      const at = i => [x - i * 137, -213 - 2 * i * i, -1047 + 7 * i * i];
      b.rod(matte, 0x17181c, at(j), at(j + 1), 5, 6);
    }
    b.pad(trim, 0x34363b, x - 12, -216, -1035, 75, 12, 18, 4, 2);
  }
}

function headlining(root, b, m) {
  const { trim, cloth, vinyl, matte } = m;
  b.at(mid, 278, -269, Math.PI / 2, 0, 0, () => {
    b.pad(cloth, sand, 0, 519, 0, 1374, 1285, 83, 77, 27);
    b.pad(vinyl, 0xe8ceb1, 0, 1, 17, 180, 203, 30, 30, 9);
    b.pad(trim, seal, 0, -28, 19, 131, 53, 14, 14, 4);
    b.pad(trim, 0xdfd2ba, 0, -28, 22, 107, 48, 10, 8, 3);
    for (const s of [-1, 1]) {
      b.pad(vinyl, 0xe0c7a6, s * mid, 5, 25, 456, 191, 30, 34, 12);
      b.pad(matte, 0x7d695b, s * 201, -81, 18, 44, 31, 12, 10, 4);
      b.rod(vinyl, sand, [s * 177, -83, 26], [s * 228, -83, 26], 7);
    }
  });
  b.pad(matte, seal, mid, 252, -367, 1313, 47, 76, 15, 9);
  b.pad(vinyl, sand, mid, 269, -289, 1330, 53, 131, 18, 11);
  for (const s of [-1, 1]) b.pad(vinyl, sand, mid + s * 659, 249, 511, 85, 91, 840, 39, 19);
  const x = mid - 12, y = 166, z = -572, tilt = 0.126, yaw = -0.34;
  b.rod(trim, seal, [x, 233, -416], [x, 216, -617], 11);
  b.rod(trim, seal, [x, 216, -617], [x, 174, -608], 14);
  b.at(x, y, z, tilt, yaw, 0, () => {
    b.pad(trim, 0x212025, 0, 0, 0, 256, 83, 48, 18, 7);
    b.pad(matte, seal, 0, 0, 1, 244, 72, 11, 12, 3);
    b.pad(trim, 0x212124, 0, -43, -5, 41, 15, 26, 4, 3);
  });
  const shape = new T.Shape();
  shape.moveTo(-109, -32).lineTo(109, -32).quadraticCurveTo(117, -32, 117, -24)
    .lineTo(117, 24).quadraticCurveTo(117, 32, 109, 32).lineTo(-109, 32)
    .quadraticCurveTo(-117, 32, -117, 24).lineTo(-117, -24).quadraticCurveTo(-117, -32, -109, -32);
  const g = new T.ShapeGeometry(shape, 5), { position, uv } = g.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, 0.5 + position.getX(i) / 234, 0.5 + position.getY(i) / 64);
  // Subdued, unfocused rear glass for renderers without a mirror pass.
  // The host can replace either the map or the entire material.
  const image = document.createElement('canvas'), ctx = image.getContext('2d');
  image.width = 468;
  image.height = 128;
  const tint = ctx.createLinearGradient(0, 0, 0, 128);
  ['#586067', '#c4d2d7', '#9dabb1', '#717980', '#53585b'].forEach((value, i) => tint.addColorStop(i / 4, value));
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 468, 128);
  ctx.fillStyle = '#303036';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(82, 0);
  ctx.lineTo(41, 96);
  ctx.lineTo(415, 96);
  ctx.lineTo(368, 0);
  ctx.lineTo(468, 0);
  ctx.lineTo(468, 128);
  ctx.lineTo(0, 128);
  ctx.closePath();
  ctx.fill();
  for (const pos of [37, 324]) {
    ctx.fillStyle = '#605349';
    ctx.beginPath();
    ctx.roundRect(pos, 68, 96, 55, 17);
    ctx.fill();
  }
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  const mirror = new T.Mesh(g, new T.MeshBasicMaterial({ map }));
  mirror.position.set(x, y, z + 2.2);
  mirror.rotation.set(tilt, yaw, 0);
  root.add(mirror);
  return mirror;
}

function floor(root, b, m) {
  const { vinyl, matte, cloth, metal, trim, rect, badge } = m;
  b.at(mid, -900, -228, -Math.PI / 2, 0, 0, () => {
    b.pad(matte, 0x241e1b, 0, 0, 0, 1594, 1750, 55, 74, 15);
    b.pad(vinyl, 0x9b7758, 0, 0, 176, 292, 891, 192, 65, 29);
    b.pad(trim, seal, 0, 68, 182, 187, 217, 14, 52, 5);
    b.pad(metal, 0x8a8171, 0, 68, 184, 176, 206, 12, 49, 5);
    b.turn(trim, 0x302a27, 0, 68, 185, [[86, 0], [66, 12], [70, 25], [46, 40], [51, 53], [22, 76], [0, 81]]);
    b.pad(cloth, 0xb69b77, 0, -283, 257, 192, 327, 149, 49, 35);
    for (const s of [-1, 1]) {
      b.pad(cloth, 0xbea484, s * mid, -248, 222, 463, 506, 220, 74, 42);
      for (const t of [-1, 1]) b.pad(vinyl, 0xcfb394, s * mid + t * 201, -247, 257, 90, 486, 161, 41, 33);
    }
  });
  b.pad(matte, 0x211d1a, mid, -726, -771, 1548, 426, 221, 64, 18);
  for (const x of [-113, 1, 120]) {
    b.at(x, -756, -714, -0.43, 0, 0, () => {
      b.pad(trim, 0x111114, 0, 0, 0, 56, 76, 19, 9, 5);
      for (let i = -3; i <= 3; i++) b.rod(matte, 0x272324, [-23, i * 9, 1], [23, i * 9, 1], 2);
    });
  }
  // A real H gate. Rotate the shaft from its gaiter so the knob stays
  // attached when viewed from above in reverse or on a shift.
  const lever = new Forms();
  lever.at(0, 0, 0, -Math.PI / 2, 0, 0, () => {
    lever.turn(metal, 0x908679, 0, 0, 0, [[11, -25], [11, 139], [0, 140]]);
    lever.turn(vinyl, sand, 0, 0, 130, [[16, -24], [24, -12], [32, 21], [31, 40], [24, 48], [0, 50]]);
    lever.turn(trim, seal, 0, 0, 179, [[23, -3], [21, 2], [0, 3]]);
    lever.print(badge, rect.shift, 0, 0, 182.3, 32, 32);
  });
  const gearstick = lever.finish();
  gearstick.position.set(mid, -662, -296);
  root.add(gearstick);
  return gear => {
    const g = gear < 0 ? 6 : gear;
    gearstick.rotation.z = g ? (1 - Math.floor((g - 1) / 2)) * 0.18 : 0;
    gearstick.rotation.x = g ? (g % 2 ? -0.22 : 0.23) : 0;
  };
}

export function cabin(root, b, materials) {
  for (const side of [-1, 1]) sides(b, materials, side);
  glassEdge(b, materials);
  const mirror = headlining(root, b, materials);
  const shift = floor(root, b, materials);
  return { mirror, shift };
}
