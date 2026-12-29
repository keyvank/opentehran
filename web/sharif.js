// Sharif Science and Technology Park, Salehi Boulevard. Coordinates in metres
// from the centre of the north elevation, on a level slab above sloping grade.
import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats } from './scenery.js';
import { beam, plaque } from './architecture.js';
import { height } from './terrain.js';
import { local } from './sites.js';
import { tower, floorY, toStreet } from './tarasht-plan.js';

const { half, depth, recess, setback } = tower;
const podium = 5.18,
  eave = tower.height - 0.48,
  course = (eave - podium) / 10;
const black = 'shFrame',
  stone = 'shPorcelain',
  glass = 'shGlazing';

// Each pair of maps has the same office divisions. Lighting changes only the
// occupied rooms, leaving the spandrels, gaskets and closed blinds dark.
function curtain(lights) {
  return graphic(1536, 2560, (ctx, w, h) => {
    ctx.fillStyle = lights ? '#000' : '#11171c';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 10; j++) {
        const x = 128 * i,
          y = j * 256,
          k = (i * 17 + j * 31 + i * j * 7) % 41;
        const zone = Math.floor(i / 2) + j * 13;
        const occupancy = Math.sin(1763.33 * zone + 77);
        if (lights && occupancy < 0.24) continue;
        const g = ctx.createLinearGradient(0, y, 0, y + 202);
        g.addColorStop(0, lights ? '#ffecca' : '#0d1318');
        g.addColorStop(
          0.32,
          lights ? (zone % 3 ? '#efc084' : '#bfdaff') : k % 4 ? '#363e42' : '#484e54',
        );
        g.addColorStop(1, lights ? '#805433' : '#13171a');
        ctx.fillStyle = g;
        ctx.globalAlpha = lights ? 0.54 + occupancy * 0.46 : 1;
        ctx.fillRect(x + 2, y + 5, 124, 187);
        ctx.globalAlpha = 1;
        ctx.fillStyle = lights ? '#fffeee' : '#818788';
        if (k % 3) ctx.fillRect(x + 24, y + 31, 72, 3);
        if (k % 4 < 2) {
          const drop = 48 + (k % 5) * 34;
          ctx.fillStyle = lights ? '#bd9b75' : '#333b40';
          ctx.fillRect(x + 3, y + 6, 122, drop);
          ctx.fillStyle = '#07081044';
          for (let l = 0; l < drop; l += 6) ctx.fillRect(x + 3, y + 6 + l, 122, 1.8);
        }
        ctx.fillStyle = lights ? '#352822' : '#101518';
        if (k % 4) {
          ctx.fillRect(x + 15 + k, y + 136, 49, 32);
          ctx.fillRect(x + 36 + k, y + 168, 6, 9);
          ctx.fillRect(x + 6, y + 176, 115, 8);
        }
        ctx.fillStyle = 'rgba(0,0,0,.37)';
        ctx.fillRect(x + 3, y + 6, 11, 186);
        ctx.fillRect(x + 2, y + 5, 124, 14);
        if (lights) continue;
        ctx.fillStyle = '#475158';
        ctx.fillRect(x + 2, y + 196, 124, 1);
        ctx.fillRect(x + 1, y, 1, 256);
      }
  });
}
function finishes() {
  const side = T.DoubleSide;
  mats[glass] = new T.MeshStandardMaterial({
    side,
    color: 0x9ca5ab,
    map: curtain(false),
    metalness: 0.58,
    roughness: 0.11,
    envMapIntensity: 0.61,
    emissive: 0xfff6ea,
    emissiveMap: curtain(true),
  });
  mats[black] = new T.MeshStandardMaterial({ side, color: 0x191d21, roughness: 0.44, metalness: 0.54 });
  const tile = graphic(256, 512, (c, w, h) => {
    c.fillStyle = '#e3e1da';
    c.fillRect(0, 0, w, h);
    c.globalAlpha = 0.105;
    c.drawImage(mats.stucco.map.image, 0, 0, w, h);
    c.globalAlpha = 1;
    for (let j = 0; j < 4; j++) {
      c.fillStyle = '#888987';
      c.fillRect(0, j * 128, w, 1.3);
      c.fillStyle = '#fff9ed';
      c.fillRect(0, j * 128 + 1.3, w, 1);
    }
    c.fillStyle = '#888986';
    c.fillRect(0, 0, 1.2, h);
  });
  mats[stone] = new T.MeshStandardMaterial({
    side,
    color: 0xdfdbd9,
    map: tile,
    roughness: 0.56,
    metalness: 0.07,
    bumpMap: tile,
    bumpScale: 0.042,
  });
  mats.shFin = new T.MeshStandardMaterial({ color: 0xdddcd6, side, metalness: 0.21, roughness: 0.46 });
  mats.shReveal = lambert(0x656462);
  mats.shBlade = new T.MeshStandardMaterial({
    side,
    roughness: 0.4,
    metalness: 0.27,
    map: graphic(128, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, '#44434a');
      g.addColorStop(0.38, '#96938e');
      g.addColorStop(1, '#d9d9d4');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#41404655';
      c.fillRect(0, h - 4, w, 4);
      c.fillRect(0, 0, w, 3);
    }),
  });
  mats.shLobby = new T.MeshStandardMaterial({
    side,
    color: 0x759096,
    metalness: 0.6,
    roughness: 0.14,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  mats.shTravertine = new T.MeshStandardMaterial({
    map: mats.walk.map,
    color: 0xeee3d2,
    side,
    roughness: 0.32,
  });
  mats.shWood = lambert(0x926142, mats.stucco.map, { emissive: 0x29170b });
  mats.shCeiling = lambert(0xd0cec5, null, { emissive: 0x36302a });
  mats.shLift = new T.MeshStandardMaterial({ color: 0xaeafb1, roughness: 0.43, metalness: 0.63, side });
  mats.shWhite = new T.MeshStandardMaterial({
    color: 0xfff7e3,
    side,
    roughness: 0.66,
    emissive: 0x473e34,
  });
}

// Blade cassettes on individual dark brackets. Each course has a narrow
// break at the floor line; alternating throw is visible from the intersection.
function blade(b, x, z, h, tall, reach, dir, s) {
  const tip = x + s * 0.13,
    end = z + dir * reach;
  const face = (u, v) => [u, h, v],
    top = (u, v) => [u, h + tall, v];
  for (const a of [-0.095, 0.095]) {
    b.quad('shBlade', face(x + a, z), face(tip + a, end), top(tip + a, end), top(x + a, z));
  }
  b.wall('shFin', [tip - 0.095, end], [tip + 0.095, end], h, tall);
  for (const p of [face, top])
    b.quad('shReveal', p(x - 0.095, z), p(x + 0.095, z), p(tip + 0.095, end), p(tip - 0.095, end));
  for (const y of [h + 0.21, h + tall - 0.26]) b.box(black, x, y, z + dir * 0.118, 0.25, 0.063, 0.34);
}
function wing(b, s, back) {
  const z = back ? depth : 0,
    dir = back ? 1 : -1;
  const x = (recess + half) * 0.5 * s,
    w = half - recess;
  const a = (u) => [s * u, z];
  b.wall(glass, a(recess), a(half), podium, eave - podium, 1, 1);
  // Avoid a mirror image of occupied offices between the two wings.
  const uv = b.parts[glass].uv;
  for (let j = uv.length - 8; j < uv.length; j += 2) {
    if (s < 0) uv[j] += 0.5;
    if (back) uv[j + 1] += 0.3;
  }
  // Left and right edges of the glazed façade are continuous stone jambs.
  for (const u of [recess + 0.32, half - 0.33]) {
    b.box(stone, u * s, podium, z + dir * 0.22, 0.68, eave - podium + 0.23, 0.67);
    b.box('shFin', u * s, podium, z + dir * 0.572, 0.67, eave - podium + 0.23, 0.057);
  }
  const first = podium + course,
    last = first + 6 * course;
  for (let i = 0; i < 10; i++) {
    const y = podium + i * course;
    b.box(black, x, y, z + dir * 0.056, w, 0.105, 0.15);
    b.box(black, x, y + course * 0.233, z + dir * 0.041, w, 0.068, 0.12);
    for (let j = 0; j < 15; j++) {
      const u = recess + 0.94 + (j * (w - 1.88)) / 14.0;
      b.box(black, s * u, y, z + dir * 0.041, 0.073, course, 0.113);
      if (i >= 1 && i <= 6 && u >= 13.3) continue;
      const high = j % 3 === 0 ? 0.22 : 0.052;
      const drop = i === 9 ? -0.42 : 0;
      blade(
        b,
        s * u,
        z + dir * 0.077,
        y + high,
        course - 0.31 - drop,
        0.56 + 0.12 * ((i + 2 * j) % 3) + 0.09 * (j % 2),
        dir,
        s * (j % 2 ? 1 : -1),
      );
    }
  }
  // The deep six-storey black window, flared white return and projecting
  // perimeter cap are separate from the staggered band of sunshades.
  const edge = 13.22,
    other = half - 0.27;
  const trim = (u, v, d, h, t) => b.box('shFin', (s * (u + v)) / 2, h, z + dir * d, v - u, t, 0.25);
  for (const h of [first - 0.11, last - 0.11]) {
    trim(edge - 0.1, half + 0.11, 1.06, h, 0.24);
    b.box(stone, (s * (half + edge)) / 2, h, z + dir * 0.49, half - edge, 0.18, 1.02);
  }
  for (const u of [edge, other]) {
    b.box('shFin', s * u, first, z + dir * 0.58, 0.214, last - first, 1.14);
    b.box(black, s * (u + (u === edge ? 0.18 : -0.18)), first, z + dir * 0.116, 0.1, last - first, 0.19);
  }
  const reveal = back ? 0.62 : 1.88;
  b.wall(
    stone,
    [s * edge, z + dir * 1.04],
    [s * (edge + reveal), z + dir * 0.1],
    first,
    last - first,
    1.65,
    6,
  );
  b.box(black, s * (edge + reveal), first, z + dir * 0.11, 0.08, last - first, 0.12);
  b.box(stone, x, eave, z, w, 0.36, 0.33);
  // Chamfered metal nosing below the first course.
  b.box(black, x, podium - 0.35, z + dir * 0.24, w, 0.35, 0.74);
  b.box('shFin', x, podium - 0.275, z + dir * 0.611, w, 0.236, 0.065);
  const split = back ? 9.12 : 8.55;
  b.wall(
    glass,
    [split * s, z - dir * 0.18],
    [half * s, z - dir * 0.18],
    -1.81,
    podium + 1.56,
    0.74,
    0.2,
  );
  b.box(stone, (s * (recess + split)) / 2, -1.95, z, split - recess, podium + 1.78, 0.74);
  for (let j = 0; j < 8; j++) {
    const u = split + ((half - split) * j) / 7;
    b.box(black, s * u, -1.93, z - dir * 0.104, 0.083, podium + 1.74, 0.184);
  }
  for (const y of [2.87, 4.35])
    b.box(black, ((split + half) * s) / 2, y, z - dir * 0.114, half - split, 0.084, 0.162);
  b.box(stone, ((split + half) * s) / 2, -2.61, z, half - split, back ? 1.86 : 2.81, 0.49);
  for (let i = 0; i < 3; i++)
    b.box('shFin', s * (split - 0.17 - i * 0.59), -1.23, z + dir * 0.49, 0.26, podium + 1.01, 0.79);
}

function sides(b, s) {
  // Alternating masonry piers and uninterrupted smoke-glass slots.
  b.wall(glass, [half * s, -0.02], [half * s, depth + 0.045], -2, eave + 2, 1.8, 1.2);
  const breaks = [0, 3.8, 7.36, 11.3, 17.92, 21.04, 24.78, 29.28, 34.4];
  for (let i = 1; i < breaks.length; i++) {
    const u = breaks[i - 1] + (i === 1 ? 0 : 1.04),
      v = breaks[i],
      w = v - u;
    const z = (v + u) / 2;
    b.box('shReveal', (half + 0.19) * s, -2.22, z, 0.42, eave + 2.52, w);
    b.wall(stone, [(half + 0.41) * s, u], [(half + 0.41) * s, v], -2.22, eave + 2.52, w / 1.26, 12);
    for (let j = 0; j < 10; j++)
      b.box(black, (half + 0.045) * s, podium + j * course, u - 0.46, 0.1, 0.116, 0.95);
  }
  b.wall(stone, [s * recess, 0], [s * recess, setback], 0, eave, 4.2, 11.6);
  b.box('shFin', s * (recess - 0.12), podium, 0.44, 0.28, eave - podium + 0.3, 1.38);
  for (let i = 0; i < 3; i++)
    b.box('shReveal', s * (recess - 0.046), podium, 1.15 + i * 1.54, 0.12, eave - podium, 0.06);
}

function crown(b, footprint) {
  // The actual outline including the shallow east stair return and the
  // projection at the south end of the central stair.
  const poly = footprint.map(([x, z]) => {
    const [u, v] = local(tower, x, z);
    return new T.Vector2(Math.min(half, u), v);
  });
  for (const [a, t, u] of T.ShapeUtils.triangulateShape(poly, [])) {
    const point = (i) => [poly[i].x, eave - 0.14, poly[i].y];
    b.quad('roof', point(a), point(u), point(t), point(t), 4, 4);
  }
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i],
      t = poly[(i + 1) % poly.length];
    beam(b, stone, [a.x, eave + 0.09, a.y], [t.x, eave + 0.09, t.y], 0.31, 0.45);
    beam(b, 'shLift', [a.x, eave + 0.33, a.y], [t.x, eave + 0.33, t.y], 0.366, 0.066);
  }
  for (const s of [-1, 1]) {
    const x = 10.14 * s;
    b.box(stone, x, eave - 0.15, 19.82, 5.25, 4.12, 6.31);
    b.box('shFin', x, eave + 3.94, 19.82, 5.53, 0.22, 6.59);
    b.box(black, x, eave - 0.08, 23, 1.42, 2.36, 0.1);
    b.box('shLift', x, eave, 23.08, 1.27, 2.25, 0.1);
    for (let i = 0; i < 3; i++) {
      const z = 8.5 + i * 2.7;
      b.box('shLift', x, eave - 0.16, z, 4.64, 1.16, 2.15);
      for (let j = 0; j < 10; j++)
        b.box(black, x, eave + 0.177 + j * 0.071, z - 1.082, 4.33, 0.034, 0.03);
      for (const u of [-1.12, 1.12]) {
        b.box('shFrame', x + u, eave + 1, z, 1.5, 0.1, 1.47);
        for (let n = 0; n < 11; n++)
          b.box('steel', x + u, eave + 1.1, z - 0.68 + n * 0.134, 1.47, 0.05, 0.024);
      }
    }
    for (const u of [x - 2.15, x + 2.15]) b.box('steel', u, eave + 0.16, 12.92, 0.17, 0.22, 10.06);
    b.box('steel', x, eave + 4, 18, 0.067, 2.14, 0.067);
    b.box('red', x, eave + 6.14, 18, 0.15, 0.18, 0.15);
  }
}

function lobby(root, b) {
  const lower = -0.015;
  b.floor('shTravertine', 0, 9.79, recess * 2 + 0.01, 12.6, lower, 1.34);
  b.floor('shCeiling', 0, 8.75, 8.97, 14.61, podium - 0.26);
  for (const u of [-3.34, -1.68, 0, 1.68, 3.34]) {
    for (let j = 0; j < 5; j++) b.box('fluorescent', u, podium - 0.34, 3 + j * 2.77, 0.122, 0.082, 1.54);
    b.box('iron', u + 0.59, podium - 0.29, 9, 0.039, 0.037, 13.76);
  }
  // Dark gasketed transoms, open central sliding doors, stainless kick rail.
  b.wall('shLobby', [-recess, setback], [recess, setback], 3.05, 1.84);
  for (const s of [-1, 1]) {
    b.wall('shLobby', [s * 1.58, setback], [s * recess, setback], 0.02, 3.04);
    b.wall('shLobby', [s * 1.62, setback - 0.16], [s * 3.13, setback - 0.16], 0.05, 2.97);
    for (const u of [1.58, 3.12, recess - 0.096]) {
      b.box(black, s * u, 0.012, setback, 0.088, 4.92, 0.13);
      b.box('shLift', s * u, 0.024, setback - 0.158, 0.044, 2.98, 0.088);
    }
    for (const y of [0.04, 1.04, 1.16, 2.94])
      b.box(
        y === 1.04 || y === 1.16 ? 'shWhite' : 'shLift',
        s * 3.01,
        y,
        setback - 0.2,
        2.84,
        0.045,
        0.02,
      );
    b.box('shLift', s * 1.71, 0.86, setback - 0.237, 0.05, 0.88, 0.056);
    b.box('shTravertine', s * 4.43, 0, 10.6, 0.19, 4.98, 10.94);
    b.box(black, s * 4.31, 0, 10.6, 0.084, 0.147, 10.94);
    for (let j = 0; j < 26; j++) b.box('shWood', s * 4.294, 0.15, 6.92 + j * 0.191, 0.12, 4.56, 0.112);
    // Lounge seating, side tables and indoor trees at the entrance.
    b.box('slate', s * 3.84, 0.16, 9.29, 0.82, 0.39, 3.02);
    b.box('slate', s * 4.1, 0.55, 9.29, 0.24, 0.46, 3.02);
    for (let j = -1; j < 2; j++) b.box('rail', s * 3.75, 0.52, 9.29 + j * 0.964, 0.66, 0.114, 0.94);
    for (const z of [7.88, 10.69]) b.box('shWood', s * 3.75, 0.51, z, 0.73, 0.282, 0.113);
    const x = 3.54 * s;
    b.box('shTravertine', x, 0.006, 3.38, 0.75, 0.66, 0.75);
    b.box('bed', x, 0.66, 3.38, 0.69, 0.018, 0.69);
    for (let j = 0; j < 33; j++) {
      const a = j * 2.4,
        r = 0.24 + (0.37 * (j % 5)) / 4,
        dx = r * Math.sin(a),
        dz = r * Math.cos(a);
      const tip = [x + dx, 1.44 + 0.38 * Math.cos(j * 0.8), 3.38 + dz];
      b.quad(
        j % 2 ? 'leaf' : 'rail',
        [x, 0.67, 3.38],
        [x + dx * 0.6 + dz * 0.18, 1.39, 3.38 + dz * 0.6 - dx * 0.18],
        tip,
        [x + dx * 0.64 - dz * 0.17, 1.36, 3.38 + dz * 0.64 + dx * 0.17],
      );
    }
  }
  b.box(black, 0, 2.99, setback, 8.96, 0.21, 0.53);
  b.box('shLift', 0, 3.034, setback - 0.26, 8.88, 0.071, 0.062);
  b.floor('iron', 0, 5.34, 3.66, 2.25, 0.021);
  for (let i = 0; i < 32; i++) b.box('metal', 0, 0.02, 4.27 + i * 0.068, 3.6, 0.015, 0.022);
  // Back wall, lift surrounds and a staffed reception counter.
  b.box('shWood', 0, 0, 15.92, 9.02, 5.21, 0.23);
  for (const s of [-1, 1]) {
    b.box(black, s * 2.87, 0, 15.77, 2.25, 3.09, 0.12);
    for (const u of [-0.5, 0.5]) b.box('shLift', s * 2.87 + u, 0, 15.667, 0.975, 2.95, 0.11);
    b.box('iron', s * 2.87, 3.18, 15.76, 0.49, 0.21, 0.13);
    b.box('goldLight', s * 2.87, 3.23, 15.68, 0.084, 0.131, 0.035);
  }
  b.box(black, 0, 0.02, 12.49, 4.23, 1.02, 1.3);
  b.box('shTravertine', 0, 0.14, 11.79, 4.36, 0.95, 0.18);
  b.box('goldLight', 0, 0.14, 11.69, 4.26, 0.033, 0.02);
  for (let i = 0; i < 30; i++) b.box('shWood', -2.06 + i * 0.052, 0.21, 11.68, 0.029, 0.87, 0.051);
  b.box('shWhite', 0, 1.046, 12.42, 4.43, 0.101, 1.49);
  for (const x of [-1.24, 1.17]) {
    b.box(black, x, 1.15, 12.19, 0.084, 0.23, 0.09);
    b.box('iron', x, 1.27, 12.19, 0.64, 0.41, 0.068);
    b.box('chrome', x, 1.43, 12.15, 0.079, 0.081, 0.017);
  }
  plaque(root, 0.53, 0.67, 11.68, 2.1, 0.49, 'پذیرش', 'RECEPTION', '#e9dfcb', '#35312e', Math.PI);
  plaque(
    root,
    0,
    2.54,
    15.72,
    3.28,
    0.97,
    'پارک علم و فناوری',
    'SHARIF TECHNOLOGY PARK',
    '#422e23',
    '#fff1d2',
    Math.PI,
  );
  b.box(black, 0, 4.11, 0.1, 9.37, 0.91, 2.12);
  b.box('shFin', 0, 4.12, -0.97, 9.56, 0.91, 0.14);
  plaque(
    root,
    0,
    4.565,
    -1.05,
    4.97,
    0.863,
    'برج فناوری شریف',
    'SHARIF TECHNOLOGY TOWER',
    '#e7e5df',
    '#1c2a38',
    Math.PI,
  );
  for (const s of [-1, 1]) {
    b.box('shFin', s * 4.89, -1, 0.05, 0.48, 6.14, 2.83);
    b.box(black, s * 4.89, 0.18, -1.389, 0.37, 1.85, 0.061);
    b.box('goldLight', s * 4.89, 1.88, -1.431, 0.25, 0.029, 0.034);
  }
  for (let j = -2; j < 3; j++) b.box('fluorescent', 1.31 * j, 4.057, 0.04, 0.48, 0.056, 0.22);
  // Low ramp from the sloping public pavement to a horizontal lobby slab.
  const ramp = (x, z) => [x, z === 3.5 ? lower : height(...toStreet(x, z)) - floorY() + 0.188, z];
  for (let i = -4; i < 4; i++) {
    const x = (i * recess) / 4,
      u = x + recess / 4;
    b.quad('shTravertine', ramp(x, -1.27), ramp(u, -1.27), ramp(u, 3.5), ramp(x, 3.5), 1, 4);
  }
}

export function sharifTower(parent, footprint) {
  finishes();
  const root = new T.Group(),
    b = new Batch();
  root.name = 'Sharif Technology Tower · 1108121954';
  root.rotation.y = tower.angle;
  root.position.set(tower.x, floorY(), tower.z);
  parent.add(root);
  for (const s of [-1, 1]) {
    wing(b, s, false);
    wing(b, s, true);
    sides(b, s);
  }
  // Deep central seam toward Salehi. The south stair core projects instead.
  for (const south of [false, true]) {
    const z = south ? 35.98 : setback,
      dir = south ? 1 : -1;
    const low = south ? -1.98 : podium - 0.37;
    b.wall(glass, [-recess, z], [recess, z], low, eave - low, 7 / 12, south ? 1.2 : 1);
    for (let j = -6; j <= 6; j++)
      b.box(south ? 'shLift' : black, j * 0.73, low, z + dir * 0.096, 0.074, eave - low, 0.156);
    for (let i = 0; i < 11; i++)
      b.box(black, 0, podium + i * course - 0.23, z + dir * 0.112, 8.96, 0.118, 0.181);
    for (const s of [-1, 1])
      if (south) b.wall(stone, [5.96 * s, depth], [s * recess, z], low, eave - low, 1.6, 12);
  }
  b.box(stone, 22.94, -2.25, 31.54, 2.17, 6.15, 5.69);
  b.box('shFin', 22.94, 3.9, 31.54, 2.36, 0.21, 5.76);
  b.box('shutter', 24.06, -2.21, 31.54, 0.106, 4.78, 3.17);
  // The mapped low east return terminates below level two.
  b.box(stone, 22.94, 4.1, 31.54, 2.17, 1.03, 5.69);
  crown(b, footprint);
  lobby(root, b);
  b.finish(root);
  for (const m of root.children)
    if ([mats[glass], mats[stone], mats.shFin, mats.shBlade, mats.shWood].includes(m.material))
      m.castShadow = true;
  const light = new T.PointLight(0xffdfb4, 32, 14, 1.7);
  light.position.set(0, 3.65, 9.3);
  root.add(light);
  return (x, z, sky) => {
    const d = Math.hypot(x - tower.x, z - tower.z);
    root.visible = d < 500;
    light.visible = d < 43;
    mats[glass].emissiveIntensity = sky === 'night' ? 0.91 : sky === 'sunset' ? 0.36 : 0.016;
  };
}
