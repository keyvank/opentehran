import * as T from './vendor/three.module.min.js';

// Keep the atlas slots used by tools/azadi_people.py for hair and faces.
// The remaining surfaces use their own (local 0..1) textile coordinates.
export const part = {
  shoe: 0, coat: 1, pants: 2, hair: 3, scarf: 4, face: 5, sleeve: 6, sole: 7,
  skin: 8, collar: 9, hood: 10, lapel: 11, pack: 12, strap: 13, pouch: 14,
  sling: 15, crown: 16, tail: 17, frames: 18, locks: 19, forearm: 20,
};

const { sin, cos, PI, abs } = Math;
const tau = PI * 2;
const square = (x) => Math.sign(x) * abs(x) ** .55;

// All templates use a common 1.82 m rest skeleton. Tailoring dimensions are
// in cm; convert only at the buffer boundary. rig = surface, leg, arm, shade.
class Pattern {
  pos = [];
  uv = [];
  rig = [];
  indices = [];

  point(x, y, z, u, v, slot, leg = 0, arm = 0, shade = 1) {
    this.pos.push(x * .01, y * .01, z * .01);
    this.uv.push(u, v);
    this.rig.push(slot, leg, arm, shade);
    return this.pos.length / 3 - 1;
  }

  surface(slot, rows, n, sample, leg, arm) {
    for (let j = 0; j < rows.length; j++) {
      for (let i = 0; i <= n; i++) {
        const u = i / n, v = j / (rows.length - 1);
        const [x, y, z, shade, s = u, t = v] = sample(rows[j], u, v, tau * (u - .5));
        const k = this.point(x, y, z, s, t, slot, leg, arm, shade);
        if (j && i) this.indices.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
      }
    }
  }

  rings(slot, rows, n, leg, arm) {
    this.surface(slot, rows, n, ([y, rx, rz, x = 0, z = 0, shade], u, v, a) =>
      [x + rx * sin(a), y, z + rz * cos(a), shade], leg, arm);
  }

  finish() {
    const g = new T.BufferGeometry();
    g.setIndex(this.indices);
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('rig', new T.Float32BufferAttribute(this.rig, 4));
    g.computeVertexNormals();
    return g;
  }
}

// Extract just the surfaces we use, keeping the indexed seams and original
// UVs. Both source heads look off-axis; undo that turn before adding gaze.
function original(p, buf, side, female) {
  const [count, len] = new Uint32Array(buf, 0, 2);
  const raw = new Int16Array(buf, 8, 8 * count);
  const tris = new Uint16Array(buf, 8 + count * 16, len);
  const remap = new Int32Array(count).fill(-1);
  for (let i = 0; i < count; i++) {
    const j = i * 8, slot = raw[j + 5], arm = raw[j + 7];
    if (side ? slot !== part.face || arm <= 0 : (slot !== part.face && slot !== part.hair) || arm) continue;
    const x = raw[j] / 100, y = raw[j + 1] / 100, z = raw[j + 2] / 100;
    const u = raw[j + 3] / 16384, v = raw[j + 4] / 16384;
    if (side) {
      // Mirror the relaxed hand instead of inheriting the fixed elbow pose.
      remap[i] = p.point(side * (x + .6), y - 10, z - 7, u, v, part.skin, 0, side,
        .77 + .22 * T.MathUtils.smoothstep(y, 82, 91));
    } else if (female) {
      remap[i] = p.point(
        (x - .64 + (y - 155 + z) * .1) * 1.1,
        157 + (y - 146 - (x - .64) * .1) * 1.12,
        (z - (x - .64) * .1) * 1.13, u, v, slot,
      );
    } else {
      remap[i] = p.point(x * .788 + z * .616 - .15, y, z * .788 - x * .616 - 1, u, v, slot);
    }
  }
  for (let i = 0; i < len; i += 3) {
    const a = remap[tris[i]], b = remap[tris[i + 1]], c = remap[tris[i + 2]];
    if (a >= 0 && b >= 0 && c >= 0) p.indices.push(a, side < 0 ? c : b, side < 0 ? b : c);
  }
}

function glasses(p, female) {
  const y = female ? 167.8 : 169.6, z = female ? 12 : 12.9;
  for (const s of [-1, 1]) {
    p.surface(part.frames, [1.035, .92], 18, (scale, u, v, a) => {
      const x = 3.65 + 2.85 * square(sin(a)) * scale;
      return [s * x, y + 1.94 * square(cos(a)) * scale, z + .7 - x * x * .044, .85 + .15 * cos(a)];
    });
    p.surface(part.frames, [[0, z + .94], [1, z + .72], [1.28, z + .58]], 1,
      ([x, d], u) => [s * x, y + .81 - .4 * x + .24 * u, d]);
    p.surface(part.frames, [[6.5, z - 1.14], [7, z - 1.5], [8, 6], [8.2, 1]], 1,
      ([x, d], u) => [s * x, y + .38 * u, d]);
  }
}

function head(p, female, far) {
  if (!far) glasses(p, female);
  p.rings(part.skin, [[165, 5, 5, 0, 1, .6], [157, 5.9, 6.3, 0, 1, .74], [149, 7.7, 7, 0, 0, .54]], far ? 6 : 16);
  if (far) {
    p.rings(part.skin, [[178, 7, 7, 0, 2], [167, 8.5, 11, 0, 2], [159, 5, 6, 0, 4]], 8);
  }
  // Sculpted cap under the hair cards. The hairline climbs at the temples
  // and dips behind the ears, with a part and small ridges across the crown.
  const cap = [
    // height at nape, height at forehead, half-width, depth, centre
    [182.2, 182.2, .1, .1, 2], [181.5, 182, 4, 5, 2], [179.5, 181, 6.7, 8, 2],
    [176.5, 179, 8, 10, 2], [173, 177, 8.5, 10.7, 2], [169, 175, 8.4, 11, 1.9],
    [164, 174, 7.9, 10.8, 1.4], [161, 174, 6.7, 9, 1.2],
  ];
  p.surface(part.crown, cap, far ? 8 : 36, ([y, line, rx, rz, z], u, v, a) => {
    const front = T.MathUtils.smoothstep(-cos(a), -.64, .79);
    const lock = .38 * sin(18 * a + v * 3) * sin(v * PI);
    const rise = front * (line - y + sin(4 * a) ** 2 * v);
    return [-(rx + lock) * sin(a), y + rise + lock,
      z - (rz + lock) * cos(a), .85 + lock * .24, .51 + .228 * u, .46 - .43 * v];
  });
  if (!female) return;

  if (!far) {
    p.surface(part.locks, [[170, 8, 9], [161, 9, 10.1], [154, 9.5, 11],
      [148, 10.4, 12], [139, 11.6, 14.5], [129, 10, 15.7]], 24, ([y, rx, rz], u, v) => {
        const a = 1.06 + u * (tau - 2.12);
        const lock = .56 * sin(18 * a + 8 * v);
        return [(rx + lock) * sin(a), y + v ** 3 * sin(a * 9) * 2.4, (rz + lock) * cos(a),
          .93 + .25 * lock, .51 + .157 * u, .35 - .28 * v];
      });
  }

  // The hood has an open, rolled edge. Independent bias-cut pleats continue
  // around the neck so the same wrap can also be worn off the hair.
  const hood = [
    [184.1, .05, .1, 0], [183.1, 5.5, 6.5, 0], [180.7, 8.5, 10.8, 0],
    [177, 10.4, 12.7, .22], [173, 11.2, 12.9, .65], [166, 11, 12.7, .78],
    [159, 11.5, 12.1, .65], [155, 12.3, 12.7, .42], [152, 13.7, 13.4, .04],
    [149, 14.4, 14.3, 0], [147, 13, 13, 0],
  ];
  p.surface(part.hood, hood, far ? 12 : 32, ([y, rx, rz, gap], u, v) => {
    const a = gap + u * (tau - 2 * gap), edge = Math.min(u, 1 - u);
    const fall = T.MathUtils.smoothstep(v, .46, 1);
    const fold = (.18 + .63 * fall) * (.8 * sin(9 * a + 3 * v) + .43 * sin(15 * a - 4 * v));
    const turn = edge < .025 ? .5 : 0;
    return [(rx + fold) * sin(a), y - fall * (5 + 2 * sin(a)) * cos(a) ** 2,
      1.6 + (rz + fold + turn) * cos(a), .92 + fold * .18 - turn * .28];
  });
  p.surface(part.scarf, [[157, 5, 6], [156, 11, 10], [155, 13, 12], [154, 14, 14],
    [153, 14.7, 13], [152, 16, 15.3], [151.8, 16.9, 15.7], [151, 17.4, 15.7], [150, 16, 13]],
  far ? 12 : 32, ([y, rx, rz], u, v, a) => {
    const front = Math.max(0, cos(a)) ** 3;
    const pleat = sin(17 * v + 2 * sin(a * 2) + a) + .4 * sin(9 * a);
    return [(rx + pleat) * sin(a), y - front * (4 + 19 * v) - Math.min(0, cos(a)) ** 2 * v * 11
      + 2.4 * cos(a) ** 2 * sin(a * 2 + 2 * v), .4 + (rz + pleat + front * 1.7) * cos(a), .83 + .23 * pleat];
  });
  p.surface(part.tail, [[148, -7, 12], [141, -6, 15], [132, -6, 17], [125, -7, 16.4],
    [112, -9, 15.4], [102, -9, 15], [92, -7, 15.3]], far ? 4 : 12, ([y, x, z], u, v) => {
    const ripple = 1.2 * sin(16 * u + 2 * v) + .54 * cos(29 * u - 3 * v);
    return [x + (u - .5) * (9 + v * 5), y + (u - .5) * 9 * v, z + ripple, .86 + .21 * ripple];
  });
}

function jacket(p, female, far) {
  const chest = female ? 18.6 : 20.6, waist = female ? 16.4 : 18.7;
  const rows = [
    [155, 6, 6, 0, .62], [152, 15, 9.5, -.8, .97], [148, chest, 11.6, -.4, 1],
    [142, chest, 13.2, 0, 1], [133, chest, 14, .3, 1], [127, chest - 1, 13.5, .4, .94],
    [116, waist, 12.3, .3, .96], [109, waist + .4, 12.7, .4, .88],
    [105, waist + .1, 12.1, .7, .96], [99, waist + .9, 13.1, .4, .97],
    [93, 20, 13.7, .2, .99], [85, 20.4, 14, 0, 1], [84, 19.7, 13, 0, .65],
    [84, 0, 0, 0, .38],
  ];
  p.surface(part.coat, far ? rows.filter((_, i) => [0, 2, 4, 7, 10, 11, 13].includes(i)) : rows,
    far ? 10 : 24, ([y, rx, rz, z, shade], u, v, a) => {
      const fold = (.36 + .42 * v) * (sin(10 * a + 2 * v) + .4 * sin(16 * a - 2 * v));
      const f = rx ? fold : 0;
      return [(rx + f) * sin(a), y + f * v, (rz + f) * cos(a) + z,
        shade * (1 + f * .16 - .24 * sin(a) ** 8), u, (155 - y) / 71];
    });
  p.rings(part.collar, [[158, 6.1, 6.4], [157.8, 7.6, 8], [156, 8, 8.3], [151, 9.7, 9], [149, 11, 9]], far ? 8 : 20);
  if (far) return;
  for (const s of [-1, 1]) {
    p.surface(part.lapel, [[156.5, 6.6, 2, 4], [151, 7, 9.5, 6], [145, 7.6, 12.4, 6],
      [143, 7, 12.9, 3], [141, 8, 13.7, 6], [135, 7, 14.6, 5], [123, 5, 14, .3]], 4,
    ([y, x, z, w], u, v) => [s * x + (u - .5) * w, y + s * (u - .5) * w * .5,
      z + .9 * sin(u * PI) - s * (u - .5) * 1.8, .83 + .32 * sin(u * PI) - .16 * v]);
  }
}

function limbs(p, side, hand, far) {
  const s = side;
  const sleeve = [
    [151, 2.3, 2, 17, -.3], [149.7, 5, 5, 18.4, -.4], [146, 6.7, 7.4, 19.6, -.5],
    [135, 6.4, 7.4, 21, -1.6], [121, 5.8, 6.2, 22.8, -3.2], [118, 6.5, 6.2, 23.2, -3.1],
    [116, 5.9, 6, 23.5, -2.5], [112, 6, 6.5, 24.2, -1.6], [104, 5.3, 5.6, 25.1, -.4],
    [96, 4.7, 5.2, 25.4, 1.1], [93, 5.1, 5.4, 25.4, 1.4], [91, 4, 4.8, 25.6, 1.5],
    [88, 4.1, 4.8, 25.6, 2.3], [88, 2, 3, 25.6, 2.3],
  ];
  p.surface(part.sleeve, far ? sleeve.filter((_, i) => [0, 2, 4, 7, 10, 12].includes(i)) : sleeve,
    far ? 6 : 12, ([y, rx, rz, x, z], u, v, a) => {
      const f = .37 * sin(5 * a + 14 * v);
      return [s * x + (rx + f) * sin(a), y + f, z + (rz + f) * cos(a),
        .98 + f * .19 - .36 * Math.max(0, -s * sin(a)), u, (151 - y) / 63];
    }, 0, side);
  p.rings(part.forearm, [[112, 3.9, 4.2, s * 24.3, -1.5, .76], [104, 3.6, 4, s * 25.6, -.6],
    [97, 3.4, 4, s * 25.6, .7], [90, 2.8, 3.7, s * 25.4, 1.8]], far ? 5 : 10, 0, side);
  if (far) {
    p.rings(part.skin, [[91, 3, 4, s * 25, 2], [79, 3, 4, s * 24, 6], [72, 1, 3, s * 22, 7]], 5, 0, side);
  } else original(p, hand, side);
  const leg = [
    [100, 8.2, 10, 8, 0, .58], [90, 9.8, 11.8, 9, -.6, .68], [79, 9.7, 11, 9.1, -.6, .86],
    [65, 8.6, 9.4, 9.5, 0], [53, 7.5, 8.1, 9.7, 0], [48, 7.1, 7.6, 9.7, 0],
    [45, 7.3, 7.5, 9.8, -.3], [42, 6.8, 7.3, 9.8, -.6], [36, 7, 7.8, 9.9, -1],
    [23, 6.2, 6.4, 10, -.5], [17, 5.9, 6.2, 10, 0], [14, 6.4, 6.9, 10, .2],
    [12, 5.8, 6, 10, .1], [9, 6.4, 7.3, 10, .8], [8, 6.2, 6.9, 10, .4, .75],
  ];
  p.surface(part.pants, far ? leg.filter((_, i) => [0, 1, 4, 5, 8, 10, 14].includes(i)) : leg,
    far ? 6 : 12, ([y, rx, rz, x, z, shade = 1], u, v, a) => {
      const fold = .42 * sin(6 * a - v * 2) + .25 * cos(16 * v + 5 * a);
      return [s * x + (rx + fold) * sin(a), y + .8 * fold, z + (rz + fold) * cos(a),
        shade * (1 + fold * .19 - .16 * Math.max(0, -s * sin(a))), u, (100 - y) / 92];
    }, side);
  const shoe = far ? [[12, 5, 5, 0], [4, 5.6, 13, 5.4], [0, 5.5, 13, 5.4]] :
    [[13, 4, 4, 0], [10, 5.2, 6.7, .3], [7, 5.6, 10, 3], [5.4, 5.6, 12.7, 5.1], [2, 5.6, 13, 5.4]];
  for (const [slot, rows] of [[part.shoe, shoe], [part.sole, [[2.3, 5.8, 13.3, 5.4],
    [.4, 5.8, 13.3, 5.4], [0, 5.3, 12.9, 5.4], [0, 0, 0, 5.4]]]]) {
    if (slot === part.sole && far) break;
    p.surface(slot, rows, far ? 8 : 16, ([y, rx, rz, z], u, v, a) => {
      const front = Math.sign(cos(a)) * abs(cos(a)) ** .73;
      return [s * (10 + front) + rx * sin(a), y, z + rz * front, .66 + .34 * v];
    }, side);
  }
}

function bags(p, far) {
  // Two independent webbing paths bridge the front and back of the shoulder.
  const harness = [[115, 14, -15], [112, 18, -3], [116, 17, 7], [123, 15, 11],
    [135, 12, 13.1], [145, 12, 11.6], [151, 12, 8.6], [154, 12, 2], [152, 12, -9], [143, 11, -16]];
  if (!far) {
    for (const s of [-1, 1]) {
      p.surface(part.strap, harness, 3, ([y, x, z], u, v) =>
        [s * x + (u - .5) * 5, y, z + Math.sign(z) * (.65 * sin(PI * u) - s * (u - .5) * 1.5),
          (u === 0 || u === 1 ? .56 : 1) * (v < .4 ? .71 : 1)]);
    }
    p.surface(part.sling, [[93, 18, 11], [105, 13, 12], [117, 6, 13.8], [130, -2, 16.3],
      [142, -9, 15.3], [150, -13, 10.1], [154, -14, 0], [149, -14, -10], [133, -6, -15],
      [118, 4, -14], [105, 13, -12], [98, 18.5, -8], [97, 21, 0], [94, 20, 7], [93, 18, 11]], 3,
    ([y, x, z], u) => [x + (u - .5) * 4.2, y + (u - .5) * 2, z, u === 0 || u === 1 ? .64 : 1]);
  }
  const pack = [[151, .2, .1], [149, 10, 6], [143, 14.6, 8], [132, 15.6, 8],
    [117, 15.8, 8.6], [108, 15.6, 8.6], [105, 13, 7], [104, .2, .1]];
  p.surface(part.pack, pack, far ? 8 : 16, ([y, w, d], u, v, a) =>
    [w * square(sin(a)), y, -19 - d * square(cos(a)), 1.03 - .25 * v]);
  if (!far)
    p.surface(part.pack, [[127, 9, 1], [125, 12, 3.4], [112, 12, 3.4], [110, 9, 1]],
      12, ([y, w, d], u, v, a) => [w * square(sin(a)), y, -27 - d * square(cos(a)), .87]);
  p.surface(part.pouch, [[103, 1, 1], [102, 10, 3.4], [100, 12, 4.2], [95, 12.4, 4.6],
    [83, 12.6, 4.4], [81, 11, 3.8], [80, 2, 1]], far ? 8 : 16, ([y, w, d], u, v, a) => {
      const x = .87 * w * square(sin(a)), z = d * square(cos(a));
      return [13 + .85 * x + .53 * z, y - .12 * x, 14.5 - .53 * x + .85 * z, 1 - .24 * v];
    });
}

export function tailor(body, hand, female, far) {
  const p = new Pattern();
  if (!far) original(p, body, 0, female);
  head(p, female, far);
  jacket(p, female, far);
  for (const side of [-1, 1]) limbs(p, side, hand, far);
  bags(p, far);
  return p.finish();
}
