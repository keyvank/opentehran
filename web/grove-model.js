import * as T from './vendor/three.module.min.js';

const tau = Math.PI * 2,
  up = new T.Vector3(0, 1, 0);
const vec = (x, y, z) => new T.Vector3(x, y, z);
const direction = (a, h, r) => vec(Math.sin(a) * r, h, Math.cos(a) * r);
const grow = (p, a, h, r) => p.clone().add(direction(a, h, r));
const buffer = () => ({ pos: [], uv: [], rgb: [], idx: [], seams: [] });
const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function vertex(g, p, u, v, r, green = r, b = r) {
  g.pos.push(p.x, p.y, p.z);
  g.uv.push(u, v);
  g.rgb.push(r, green, b);
}
function geometry(data) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(data.pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2));
  g.setAttribute('color', new T.Float32BufferAttribute(data.rgb, 3));
  g.setIndex(data.idx);
  g.computeVertexNormals();
  // The repeated first point on each ring is a UV seam, not a sharp edge.
  const n = g.attributes.normal,
    a = vec(),
    b = vec();
  for (const [i, j] of data.seams) {
    a.fromBufferAttribute(n, i).add(b.fromBufferAttribute(n, j)).normalize();
    n.setXYZ(i, a.x, a.y, a.z);
    n.setXYZ(j, a.x, a.y, a.z);
  }
  return g;
}

// Sweep a fluted section along a crooked branch. Transport the grain around
// bends, with a different starting point and texture scale for each limb.
function limb(g, nodes, widths, n, tone = 1) {
  const start = g.pos.length / 3,
    base = nodes[0],
    offset = base.y * 0.63 + base.x * 0.41,
    repeat = Math.min(2.4, 0.21 / widths[0]);
  let ref = vec(1, 0, 0),
    length = 0;
  for (let i = 0; i < nodes.length; i++) {
    const p = nodes[i],
      q = nodes[Math.min(i + 1, nodes.length - 1)],
      a = nodes[Math.max(0, i - 1)],
      axis = q.clone().sub(a).normalize(),
      side = vec().crossVectors(axis, ref).normalize();
    ref = vec().crossVectors(side, axis).normalize();
    length += p.distanceTo(a);
    const first = start + i * (n + 1);
    g.seams.push([first, first + n]);
    for (let j = 0; j <= n; j++) {
      const t = (j / n) * tau,
        rib = Math.cos(t * 5 + length * 0.91) + 0.5 * Math.sin(t * 3 - length),
        w = widths[i] * (1 + (p.y < 0.4 ? 0.11 : 0.045) * rib),
        light = (0.9 + 0.08 * rib) * tone * Math.min(1, 0.51 + Math.max(0, p.y) * 0.77);
      vertex(
        g,
        p.clone().addScaledVector(ref, w * Math.cos(t)).addScaledVector(side, w * Math.sin(t)),
        j / n + offset,
        length * repeat + offset,
        light,
      );
      const k = first + j;
      if (i && j) g.idx.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1);
    }
  }
}

// Centre the painted stem (u=.5, v=0) on its actual twig. The second row
// arches over the stem; twisting the third breaks up the flat card edges.
function shoot(g, near, p, angle, rise, roll, size, light, warmth) {
  const dir = direction(angle, rise, 1).normalize(),
    side = vec().crossVectors(dir, up).normalize().applyAxisAngle(dir, roll),
    first = g.pos.length / 3,
    rows = near ? 2 : 1;
  for (let row = 0; row <= rows; row++) {
    const t = row / rows,
      q = p.clone().addScaledVector(dir, size * t);
    if (row === 1 && near) q.y += size * 0.115;
    if (row === 2) side.applyAxisAngle(dir, 0.32 * roll);
    for (let j = 0; j < 2; j++) {
      const c = light * (0.5 + 0.73 * t + (j - 0.5) * 0.1);
      vertex(
        g,
        q.clone().addScaledVector(side, (j - 0.5) * size * 1.09),
        j,
        t,
        c * (1 + warmth * t),
        c,
        c * (1 - 0.32 * warmth * t),
      );
    }
    if (row) {
      const k = first + 2 * row;
      g.idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
  }
}

// Low, sheared mounds, not full trees buried in a planter. The outer skirt
// meets the soil and the smaller upright shoots fill in the top.
function hedge(near) {
  const leaf = buffer(),
    rand = random(4352);
  for (const [count, r, y, rise] of [
    [15, 5, 0.42, 0.49],
    [13, 4.4, 2.4, 0.85],
    [8, 2.6, 3.52, 1.6],
    [4, 0.68, 3.63, 2.4],
  ]) {
    for (let i = 0; i < count; i++) {
      const a = (i * tau) / count + r,
        p = direction(a, y - (near ? 0 : 1.2), r - (near ? 0 : 1.5));
      for (let j = 0; j < (near ? 4 : 1); j++) {
        shoot(
          leaf, near, p,
          a + (rand() - 0.5) * 1.9,
          rise + rand() * 0.46,
          (rand() - 0.5) * 2.6,
          (near ? 3.1 : 5.2) + rand() * 0.85,
          (0.62 + y * 0.11) * (0.78 + rand() * 0.42),
          rand() * 0.44,
        );
      }
    }
  }
  // Keep the skirt out of the sides of raised window boxes.
  for (let i = 1; i < leaf.pos.length; i += 3) {
    if (leaf.pos[i] < 0) leaf.pos[i] *= 0.05;
    if (leaf.pos[i] > 6.1) leaf.pos[i] = 6.1 + (leaf.pos[i] - 6.1) * 0.27;
  }
  return [null, geometry(leaf)];
}

// Persistent pairs of plane-tree seed heads on pendulous stalks. Even the
// stalks and old pruning scars are part of the one instanced bark mesh.
function fruit(g, p, a) {
  const twig = grow(p, a, -0.21, 0.43),
    end = grow(twig, a, -0.32, 0.02);
  limb(g, [p, twig, end], [0.012, 0.004, 0.003], 3);
  for (const t of [0.61, 1]) {
    const c = twig.clone().lerp(end, t);
    limb(g, [grow(c, a, 0.026, 0), c, grow(c, a, -0.026, 0)], [0.003, 0.03, 0.003], 5, 1.34);
  }
}

// Both resolutions use the same fork locations, crown outline and shoot
// directions. Only the twig and leaf tessellation and spray count change.
export function treeModel(id, near) {
  if (id === 'hedge') return hedge(near);
  const bark = buffer(),
    leaf = buffer(),
    seed = { ash: 213, oak: 87, cypress: 1234, cedar: 604 }[id],
    rand = random(seed),
    spire = id === 'cypress',
    cedar = id === 'cedar',
    plane = !spire && !cedar,
    tall = id === 'ash',
    knots = [];

  const fork = plane ? (tall ? 2.97 : 2.35) : 2.22;
  const trunk = [
    vec(0, -0.19, 0),
    vec(0, 0.09, 0),
    vec(-0.02, 0.39, 0.02),
    vec(0.04, 1.32, -0.05),
    vec(plane ? 0.16 : 0.04, fork, -0.02),
  ];
  if (plane) {
    trunk.push(vec(0.04, fork + 0.53, 0.09), vec(-0.19, fork + 1.14, 0.01));
    limb(bark, trunk, [0.44, 0.354, 0.279, 0.236, 0.247, 0.193, 0.149], near ? 16 : 6);
  } else {
    trunk.push(vec(-0.07, 4.61, 0.1), vec(0.05, 7.03, -0.11), vec(-0.09, 9.53, 0));
    limb(bark, trunk, [0.34, 0.25, 0.204, 0.171, 0.15, 0.121, 0.081, 0.019], near ? 11 : 5);
  }
  if (near) {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047 + 0.18 * Math.sin(3.1 * i + seed),
        r = (plane ? 0.74 : 0.56) + 0.12 * Math.cos(4 * i);
      const root = [
        direction(a, 0.48 + 0.16 * Math.sin(i), r * 0.17),
        direction(a + 0.08, 0.12, r * 0.39),
        direction(a, 0.012, r * 0.71),
        direction(a - 0.15, -0.1, r),
      ];
      limb(bark, root, [0.118, 0.132, 0.081, 0.028], 5, 0.89);
    }
    if (plane) {
      for (const [i, a] of [[3, tall ? 1.24 : -1.97], [5, 2.83]]) {
        const p = trunk[i],
          scar = [p, grow(p, a, 0.119, 0.207), grow(p, a, 0.17, 0.279), grow(p, a, 0.171, 0.281)];
        limb(bark, scar, [0.132, 0.108, 0.071, 0.001], 9, 0.81);
      }
    }
  }

  function bough(base, a, rise, span, w) {
    const joint = grow(base, a - 0.23, rise * 0.42, span * 0.35),
      elbow = grow(base, a + 0.06, rise * 0.64 - (cedar ? 0.19 : 0.09), span * 0.68),
      end = grow(base, a, rise, span);
    if (near) limb(bark, [base, joint, elbow, end], [w, w * 0.69, w * 0.43, 0.014], 5);
    else limb(bark, [base, elbow, end], [w, w * 0.43, 0.017], 3);
    knots.push([end, a]);
    for (let k = 0; k < (spire ? 2 : 4); k++) {
      const angle = a + (k % 2 ? 1 : -1) * (0.52 + rand() * 0.81),
        p = k < 2 ? elbow : k === 2 ? joint : end,
        lift = spire ? 0.29 + rand() * 0.28 : cedar ? rand() * 0.38 : rand() * 1.12 - 0.21,
        reach = spire ? Math.min(0.23, span * 0.46) : cedar ? 1.03 : 0.79,
        tip = grow(p, angle, lift, reach * (0.6 + rand() * 0.62));
      if (near) {
        const bend = p.clone().lerp(tip, 0.57).add(vec(0, -0.106, 0.068));
        limb(bark, [p, bend, tip], [w * 0.39, w * 0.24, 0.007], 3);
        if (plane && k === 3 && base.y < 5.4) fruit(bark, tip, angle);
      }
      knots.push([near ? tip : tip.lerp(p, 0.35), angle]);
    }
  }

  if (plane) {
    // Chénar: three unequal leaders break from successive swellings rather
    // than a regular spiral of branches around a single straight pole.
    for (let i = 0; i < 3; i++) {
      const p = trunk[4 + i],
        a = i * 2.11 + 0.42 * rand(),
        r = [2.27, 1.89, 1.23][i] * (tall ? 0.82 : 1),
        h = [7.71, 8.52, 9.24][i] - p.y,
        leader = [
          p,
          grow(p, a, h * 0.19, r * 0.41),
          grow(p, a + 0.27, h * 0.39, r * 0.66),
          grow(p, a + 0.14, h * 0.58, r * 0.76),
          grow(p, a - 0.11, h * 0.81, r),
          grow(p, a - 0.18, h, r * 0.88),
        ];
      limb(bark, leader, [0.154, 0.123, 0.091, 0.074, 0.052, 0.017], near ? 8 : 4);
      knots.push([leader[5], a]);
      for (let j = 0; j < 5; j++) {
        const t = 1 + j * 0.72 + rand() * 0.24,
          index = Math.floor(t),
          base = leader[index].clone().lerp(leader[index + 1], t - index),
          angle = a + (j % 2 ? 1 : -1) * (0.41 + rand() * 1.11),
          span = (1.84 + rand() * 0.92) * (1 - 0.085 * j);
        bough(base, angle, 0.43 + rand() * 0.91, span, 0.079 - j * 0.009);
      }
    }
  } else {
    // Sarv keeps a narrow taper, while cedar limbs dip, then turn up in
    // loose shelves. Small irregular gaps let the trunk show between tiers.
    const count = spire ? 26 : 20;
    for (let i = 0; i < count; i++) {
      const t = i / count,
        a = i * 2.399 + rand() * 0.52,
        y = spire ? 0.64 + t * 8.48 : 2.35 + Math.floor(i / 4) * 1.39 + rand() * 0.5,
        j = trunk.findIndex((p) => p.y >= y),
        p = trunk[j - 1],
        base = p.clone().lerp(trunk[j], (y - p.y) / (trunk[j].y - p.y)),
        span = (0.82 + rand() * 0.31) * (spire ? 0.78 * (1 - t ** 2) : 4.18 - 3.14 * t);
      const rise = spire ? 0.69 + rand() * 0.32 : 0.09 + rand() * 0.33;
      bough(base, a, rise, span, spire ? 0.043 : 0.096 - t * 0.061);
    }
    knots.push([trunk.at(-1), 0]);
  }

  for (const [index, [p, a]] of knots.entries()) {
    // Separate random streams keep the first few fans common to both LODs.
    const next = random(seed + 39769 * (index + 1)),
      taper = spire ? Math.max(0.62, Math.min(1, 2.89 - p.y * 0.23)) : 1,
      sprays = near ? (spire ? 5 : cedar ? 6 : 7) : spire ? 2 : 3,
      size = (spire ? 0.91 * taper : cedar ? 1.63 : 1.56) * (near ? 1 : 1.28),
      exposure = 0.56 + p.y * 0.049 + Math.min(0.14, Math.hypot(p.x, p.z) * 0.038),
      warmth = plane ? 0.09 + 0.92 * next() ** 5 : 0.03;
    for (let i = 0; i < sprays; i++) {
      const angle = a + i * 2.399 + next() * 0.85,
        rise = spire ? 1.88 + next() * 1.91 : cedar ? next() * 0.91 - 0.48 : next() * 1.92 - 0.8;
      shoot(
        leaf, near, p, angle, rise,
        (next() - 0.5) * 2.84,
        size * (0.74 + next() * 0.44),
        exposure * (0.77 + next() * 0.39),
        warmth,
      );
    }
  }
  return [geometry(bark), geometry(leaf)];
}
