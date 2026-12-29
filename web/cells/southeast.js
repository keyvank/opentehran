// Labafinejad, from the café by Parsa to the clothes passages at Amir Akram.
// Positions are in scene.pack metres. The two open interiors fit between lots;
// thin shopfronts elsewhere follow the actual south or west edge of a lot.
import { arch, beam, display, plaque } from '../architecture.js';
import { height } from '../terrain.js';

export const cells = [
  {
    id: 'R130-C130',
    name: 'Kashani Passage · Amir Akram',
    view: [410.33, 322.3, -1.25, 0.175],
    walk: [[381.49, 329.57], [383.51, 314.71], [394.02, 316.14], [395.77, 303.26]],
    sites: [[393, 316], [266, 311], [279, 317], [270, 328], [392, 326], [418, 324]],
    notes: 'The tiled gallery links Labafinejad to the Valiasr footway between garment windows and the arched entrance of Kashani Passage.',
  },
  {
    id: 'R130-C129',
    name: 'Zee Café · Labafinejad',
    view: [18.95, 314.83, 0.448, 0.132],
    walk: [[10, 304.48], [25.72, 304.13], [25.53, 295.6]],
    sites: [[26, 301], [45, 303], [214, 280], [208, 353]],
    notes: 'A green awning, planted balcony and outdoor tables mark the walk from the tree-lined pavement into Zee Café by the Parsa corner.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive = false) {
  if (x < -2 || x > 434 || z < 246 || z > 368) return false;
  const pad = drive ? 0.86 : 0.21;
  return solids.some(([cx, cz, c, s, w, d, carsOnly]) => {
    if (carsOnly && !drive) return false;
    const dx = x - cx, dz = z - cz;
    return Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad;
  });
}

// Work along a pair of surveyed endpoints. Local +Z points into the street.
// Reuse the batch primitives, transforming only at quad submission so that
// the parent can drape everything (including the inside floors) in one pass.
function front(b, [x, z], [a, t]) {
  const w = Math.hypot(a - x, t - z), c = (a - x) / w, s = (t - z) / w;
  const at = (u, v) => [x + c * (u + w / 2) - s * v, z + s * (u + w / 2) + c * v];
  const vertex = ([u, y, v]) => {
    const [px, pz] = at(u, v);
    return [px, y, pz];
  };
  return {
    w, at, box: b.box, floor: b.floor, wall: b.wall, parts: b.parts,
    quad(key, p, q, r, h, ...uv) {
      b.quad(key, vertex(p), vertex(q), vertex(r), vertex(h), ...uv);
    },
    solid(u, v, width, depth, carsOnly = false) {
      solids.push([...at(u, v), c, s, width / 2, depth / 2, carsOnly]);
    },
    label(root, u, y, v, width, h, fa, en, bg, ink = '#fff3ce') {
      const m = plaque(root, ...vertex([u, y, v]), width, h, fa, en, bg, ink, Math.atan2(-s, c));
      const rise = height(...at(u + width / 2, v)) - height(...at(u - width / 2, v));
      m.rotation.z = Math.atan2(rise, width);
    },
  };
}

function awning(f, x, w, y, depth, fabric) {
  const n = Math.ceil(w / 0.46);
  for (let i = 0; i < n; i++) {
    const l = x - w / 2 + w * i / n, r = l + w / n;
    const key = i % 2 ? fabric : 'ivory';
    f.quad(key, [l,y,0.12], [r,y,0.12], [r,y-0.46,depth], [l,y-0.46,depth]);
    f.wall(key, [l,depth], [r,depth], y - 0.65, 0.19);
  }
  for (const dir of sides) {
    const u = x + dir * (w / 2 - 0.1);
    beam(f, 'metal', [u,y-0.87,0.1], [u,y-0.47,depth], 0.05);
  }
  f.box('bronze', x, y - 0.68, depth, w + 0.05, 0.04, 0.055);
}

// Dress forms: faceted hems and fitted bodices, brass belts and neck blocks.
function gown(f, x, z, cloth, short) {
  const hem = short ? 0.91 : 0.48, r = short ? 0.32 : 0.47;
  f.box('bronze', x, 0.35, z, 0.36, 0.05, 0.26);
  f.box('metal', x, 0.4, z, 0.04, 1.14, 0.04);
  f.box('stoneRose', x, 1.82, z, 0.14, 0.17, 0.13);
  const p = (i, y, width) => {
    const a = i * Math.PI / 4;
    return [x + width * Math.sin(a), y, z + width * 0.47 * Math.cos(a)];
  };
  for (let i = 0; i < 8; i++) {
    const strip = (key, y, w, t, d) =>
      f.quad(key, p(i,y,w), p(i+1,y,w), p(i+1,t,d), p(i,t,d));
    strip(cloth, hem, r, 1.35, 0.14);
    strip('bronze', 1.35, 0.14, 1.4, 0.145);
    strip(cloth, 1.4, 0.145, 1.78, 0.24);
    strip(cloth, 1.78, 0.24, 1.86, 0.08);
  }
}

function showcase(f, x, z, w, colors) {
  f.wall('slate', [x-w/2,z], [x+w/2,z], 0.16, 2.73);
  f.box('ivory', x, 0.13, z + 0.28, w, 0.22, 0.57);
  for (const dir of sides) f.box('bronze', x + dir*w/2, 0.13, z + 0.28, 0.072, 2.79, 0.57);
  f.box('light', x, 2.67, z + 0.36, w - 0.26, 0.046, 0.16);
  for (const [i, color] of colors.entries())
    gown(f, x + (i + 0.5 - colors.length / 2) * Math.min(1.23, w / colors.length), z + 0.285, color, i % 2);
  f.wall('clear', [x-w/2,z+0.54], [x+w/2,z+0.54], 0.35, 2.4);
}

// Recessed windows, projecting sills and transoms for the workshop floors.
function windows(f, x, y, w, count, trim) {
  const span = w / count;
  f.box('granite', x, y - 0.13, 0.16, w, 0.14, 0.45);
  for (let j = 0; j < count; j++) {
    const u = x - w/2 + (j + 0.5) * span;
    f.box('glass', u, y, 0.11, span - 0.25, 1.93, 0.16);
    f.box(trim, u, y + 1.38, 0.217, span - 0.23, 0.062, 0.078);
    f.box(trim, u, y, 0.222, 0.06, 1.93, 0.072);
  }
  f.box(trim, x, y + 1.92, 0.16, w, 0.12, 0.42);
}

function boutique(root, f, fa, en, bg, accent, cloth) {
  const w = f.w - 0.08, bay = (w - 2.28) / 2;
  f.solid(0, 0.37, w, 0.74);
  f.box('cladding', 0, 0, 0.07, w, 4.12, 0.16);
  f.box('glass', 0, 0.15, 0.19, 2.36, 2.84, 0.06);
  for (const dir of sides) {
    const u = dir * (bay / 2 + 1.11);
    showcase(f, u, 0.17, bay - 0.09, dir < 0 ? cloth : [...cloth].reverse());
    f.box('bronze', dir * 0.07, 0.22, 0.25, 0.055, 2.57, 0.08);
    f.box('steel', dir * 0.19, 1.06, 0.35, 0.042, 0.51, 0.13);
    f.box('cladding', dir * (w/2 - 0.08), 0.07, 0.36, 0.17, 3.93, 0.68);
  }
  f.box(accent, 0, 2.83, 0.35, w, 1.12, 0.68);
  const signWidth = Math.min(w * 0.74, 6.24);
  f.label(root, 0, 3.4, 0.708, signWidth, 1.05, fa, en, bg);
  for (const y of [2.78, 3.94]) f.box('bronze', 0, y, 0.56, w, 0.08, 0.68);
  f.box('cladding', 0, 4.04, 0.51, w + 0.05, 0.17, 1.17);
  f.floor('ivory', 0, 0.56, w, 1.09, 4.037);
  f.floor('shadow', 0, 0.44, w, 2.3, 0.165);
}

function kashani(root, b) {
  // Parallel to (399,272) -> (390,338). The short leg of the L opens onto
  // Valiasr; the long aisle runs behind the shop windows to Labafinejad.
  const f = front(b, [388.629,327.515], [391.871,303.735]);
  const side = front(b, f.at(-12,-10.6), f.at(-12,0));
  f.solid(0, -5.3, 24, 10.6, true);
  f.floor('tile', 0, -5.18, 24.2, 10.94, 0.178, 2.4);
  f.floor('plaster', 0, -5.25, 24.05, 10.71, 3.87, 3.6);
  f.box('cladding', 0, 3.88, -5.3, 24, 6.91, 10.6);
  f.box('slate', 0, 0, -9.83, 24, 3.91, 1.54);
  f.solid(0, -9.56, 24, 2.08);
  f.box('bond', 11.88, 0, -5.3, 0.24, 3.94, 10.6);
  f.solid(11.88, -5.3, 0.24, 10.6);
  for (let i = 0; i < 6; i++) {
    const u = -10 + i * 4;
    showcase(f, u, -9.04, 3.89, i % 2 ? ['jade','white','brick'] : ['plum','stoneRose','ivory']);
    f.wall('faience', [u-2,-8.99], [u+2,-8.99], 2.83, 0.92, 4, 1);
    f.box('light', u, 3.79, -6.8, 2.61, 0.09, 0.19);
    f.box('bronze', u - 1.98, 3.67, -6.8, 0.11, 0.21, 3.75);
  }
  for (const dir of sides) {
    const x = dir * 7.12;
    f.box('stucco', x, 0, -2.52, 9.76, 3.89, 4.41);
    f.solid(x, -2.39, 9.76, 6);
    // Both sides of the arcade have lit window cases and doors.
    const inside = front(b, f.at(x+4.88,-4.73), f.at(x-4.88,-4.73));
    const outside = front(b, f.at(x-4.88,-0.32), f.at(x+4.88,-0.32));
    for (const face of [inside, outside]) {
      face.box('glass', 0, 0.18, 0.1, 2.06, 2.73, 0.16);
      for (const s of sides) {
        showcase(face, s * 2.93, 0.09, 3.68, s === dir ? ['ivory','lemon','plum'] : ['red','jade','white']);
        face.box('bronze', s*0.1, 0.17, 0.24, 0.066, 2.6, 0.09);
        face.box('light', s*1.72, 3.75, 0.56, 1.61, 0.06, 0.11);
      }
    }
    const left = dir < 0;
    f.box(left ? 'cherry' : 'rail', x, 2.83, 0.18, 9.72, 1.01, 0.61);
    f.label(root, x, 3.36, 0.51, 5.41, 0.89, left ? 'تولیدی مانتو تارا' : 'پوشاک زنانه',
      left ? 'TARA' : 'WOMENSWEAR', left ? '#751c2a' : '#124b46');
    awning(f, x, 9.47, 2.99, 1.29, left ? 'canopy' : 'rail');
    f.box('bronze', dir*2.35, 0.1, 0.26, 0.27, 4.42, 0.63);
    f.box('teal', dir*2.78, 0.08, 0.22, 0.56, 10.96, 0.42);
    f.wall('faience', [dir*2.78-0.24,0.449], [dir*2.78+0.24,0.449], 0.4, 10.39, 1, 16);
    for (const y of [4.57, 7.82]) windows(f, dir * 7.5, y, 8.67, 3, 'bronze');
    for (let j = 0; j < 4; j++)
      f.box('ivory', dir*(3.165+j*2.89), 4.09, 0.22, 0.19, 6.36, 0.54);
    f.floor('bronze', 0, -6.8+dir*1.25, 24, 0.074, 0.187);
    f.floor('bronze', dir*1.72, -2.52, 0.074, 5.16, 0.188);
  }
  for (const d of [-3.35, -1.14]) f.box('light', 0, 3.79, d, 2.82, 0.09, 0.18);
  f.box('ivory', 0, 6.91, 0.12, 24.14, 0.26, 0.57);
  f.box('cladding', 0, 10.56, -0.07, 24.31, 0.49, 0.93);
  f.box('teal', 0, 10.68, 0.423, 24.25, 0.12, 0.05);
  f.box('stucco', -5.41, 10.79, -5.8, 4.57, 2.43, 3.09);
  // Fanlight under a gilded arch. The tile field behind it rises above the roof.
  f.box('teal', 0, 3.88, -0.05, 5.93, 7.79, 0.89);
  f.wall('faience', [-2.49,0.424], [2.49,0.424], 4.3, 7.09, 4, 6);
  f.box('ivory', 0, 11.48, -0.04, 6.21, 0.26, 1.18);
  const arc = i => [2.26 * Math.sin(i*Math.PI/24), 4.49 + 3.91 * Math.cos(i*Math.PI/24)];
  for (let i = -12; i < 12; i++) {
    const [x,y] = arc(i), [a,h] = arc(i+1);
    f.quad('glass', [x,4.43,0.46], [a,4.43,0.46], [a,h,0.46], [x,y,0.46]);
    if (i % 3 === 0)
      f.quad('bronze', [-0.04,4.46,0.49], [0.04,4.46,0.49], [x+0.04,y,0.49], [x-0.04,y,0.49]);
  }
  arch(f, 'bronze', 0, 4.49, 0.56, 2.24, 3.91, 0.18);
  arch(f, 'ivory', 0, 4.49, 0.53, 2.42, 4.09, 0.12);
  f.box('bronze', 0, 3.29, 0.48, 6.7, 1.33, 0.71);
  f.label(root, 0, 3.96, 0.86, 6.55, 1.2, 'پاساژ کاشانی', 'KASHANI PASSAGE', '#103b43');
  f.box('light', 0, 3.255, 0.7, 4.21, 0.059, 0.19);
  side.box('teal', -1.49, 3.02, 0.14, 4.18, 1.23, 0.31);
  side.label(root, -1.49, 3.64, 0.32, 4.09, 1.07, 'پاساژ کاشانی', 'KASHANI', '#103b43');
  for (const y of [4.62, 7.78]) windows(side, 0, y, 9.9, 4, 'bronze');
  side.wall('shutter', [0.68,0.04], [4.67,0.04], 0.17, 2.96, 2, 1);
}

function coffeeTable(f, x, z) {
  f.solid(x, z, 2.02, 0.76);
  f.floor('shadow', x, z, 2.75, 1.64, 0.191);
  f.box('iron', x, 0.15, z, 0.42, 0.06, 0.45);
  f.box('iron', x, 0.21, z, 0.074, 0.65, 0.074);
  f.box('walnut', x, 0.86, z, 0.81, 0.083, 0.72);
  for (const dir of sides) {
    const u = x + dir * 0.74, v = z + dir * 0.12;
    for (const side of sides)
      f.box('iron', u, 0.14, z + side * 0.17, 0.37, 0.44, 0.044);
    f.box('rail', u, 0.58, z, 0.46, 0.087, 0.47);
    f.box('walnut', u + dir*0.21, 0.656, z, 0.068, 0.47, 0.47);
    f.box('porcelain', x + dir*0.23, 0.943, v, 0.18, 0.023, 0.18);
    f.box('ivory', x + dir*0.23, 0.966, v, 0.1, 0.088, 0.1);
    f.box('earth', x + dir*0.23, 1.053, v, 0.079, 0.007, 0.079);
  }
}

function zee(root, b) {
  // The west jamb meets (20,301), the corner of the existing 15 m block.
  const f = front(b, [20,301], [31.3,300.754]);
  const east = front(b, f.at(5.65,0), f.at(5.65,-11));
  f.solid(0, -5.5, 11.3, 11, true);
  f.floor('tile', 0, -5.23, 11.3, 11.53, 0.181, 2.4);
  f.floor('plaster', 0, -5.47, 11.34, 11.06, 3.78, 4);
  f.box('brick', 0, 3.79, -5.5, 11.3, 4.65, 11);
  f.wall('bond', [-5.65,0.021], [5.65,0.021], 3.79, 4.64, 7, 3.3);
  east.wall('bond', [-5.5,0.021], [5.5,0.021], 0, 8.44, 7, 6);
  for (const y of [0.86, 5.21]) windows(east, -0.5, y, 8.47, 3, 'umber');
  f.box('cladding', 0, 8.38, -5.5, 11.57, 0.22, 11.27);
  f.box('stucco', -2.66, 8.6, -7.98, 3.21, 2.06, 4.3);
  f.box('metal', 2.6, 8.6, -4.47, 1.57, 1.35, 1.69);
  for (let i = 0; i < 7; i++) f.box('steel', 2.6, 8.81+i*0.135, -3.58, 1.38, 0.064, 0.14);
  f.box('stucco', 0, 0, -10.86, 11.3, 3.84, 0.28);
  f.solid(0, -10.86, 11.3, 0.28);
  f.wall('bond', [-5.4,-10.7], [5.4,-10.7], 0, 3.8, 6, 3);
  for (const dir of sides) {
    const x = dir * 3.32;
    f.box('stucco', dir*5.49, 0, -5.5, 0.32, 3.84, 11);
    f.solid(dir*5.49, -5.5, 0.32, 11);
    f.box('rail', x, 0.12, 0, 4.53, 0.49, 0.29);
    f.solid(x, 0.01, 4.53, 0.34);
    f.wall('clear', [x-2.17,0.02], [x+2.17,0.02], 0.6, 2.56);
    for (let i = -2; i <= 2; i++)
      f.box('umber', x + i*1.065, 0.39, 0.04, 0.087, 2.79, 0.145);
    for (const y of [0.56, 2.47, 3.02]) f.box('walnut', x, y, 0.09, 4.42, 0.09, 0.22);
    for (const u of [1.01, 5.45]) {
      f.box('bond', u*dir, 0, 0.035, 0.34, 4.17, 0.49);
      f.box('teal', u*dir, 0.09, 0.078, 0.37, 0.6, 0.49);
      f.box('bronze', u*dir, 0.68, 0.08, 0.39, 0.061, 0.52);
      f.solid(u*dir, 0.05, 0.36, 0.5);
    }
    // Timber-framed projecting bays and planted balcony.
    windows(f, dir * 2.66, 4.96, 4.54, 2, 'umber');
    f.box('walnut', dir*2.66, 4.31, 0.63, 4.89, 0.18, 1.45);
    f.floor('umber', dir*2.66, 0.68, 4.89, 1.33, 4.3);
    for (let i = -6; i <= 6; i++)
      f.box('iron', dir*2.66 + i*0.39, 4.49, 1.25, 0.045, 0.94, 0.045);
    f.box('iron', dir*2.66, 5.4, 1.25, 4.85, 0.079, 0.085);
    for (const offset of [-1.57, 1.57]) {
      const u = dir*2.66 + offset;
      f.box('brick', u, 4.51, 1.13, 1.29, 0.31, 0.41);
      b.tree(...f.at(u,1.14), 0.94, 'hedge', 4.78);
    }
    awning(f, x, 4.23, 3.13, 1.91, 'rail');
    coffeeTable(f, x, 1.28);
    for (const z of [-1.94, -4.42]) coffeeTable(f, x, z);
    f.box('brick', dir*5.16, 0.15, 1.61, 0.77, 0.5, 0.77);
    f.box('stoneRose', dir*5.16, 0.62, 1.61, 0.83, 0.11, 0.83);
    b.tree(...f.at(dir*5.16,1.61), 1.72, 'hedge', 0.68);
    f.solid(dir*5.16, 1.61, 0.8, 0.8);
  }
  // Shelved back bar, coffee packets, brass pendant lights and espresso machine.
  f.box('rail', 0, 0.18, -7.07, 7.6, 1.05, 0.87);
  f.box('walnut', 0, 1.22, -7.07, 7.8, 0.12, 1);
  f.solid(0, -7.07, 7.8, 1);
  for (let i = -12; i <= 12; i++) f.box('bronze', i*0.3, 0.2, -6.62, 0.036, 1.02, 0.058);
  for (const x of [-2.49, 0, 2.49]) {
    f.box('metal', x, 2.72, -6.93, 0.032, 1.09, 0.032);
    f.box('bronze', x, 2.54, -6.93, 0.38, 0.19, 0.38);
    f.box('goldLight', x, 2.47, -6.93, 0.32, 0.08, 0.32);
  }
  f.box('steel', -1.84, 1.34, -7, 1.28, 0.56, 0.54);
  f.box('iron', -1.84, 1.43, -6.71, 1.14, 0.36, 0.07);
  for (const x of [-2.16,-1.84,-1.52]) {
    f.box('ivory', x, 1.44, -6.6, 0.14, 0.12, 0.12);
    f.box('bronze', x, 1.69, -6.6, 0.09, 0.11, 0.29);
  }
  for (const y of [1.22, 1.82, 2.42]) {
    f.box('walnut', -2.19, y, -10.4, 4.79, 0.084, 0.61);
    for (let i = 0; i < 14; i++)
      f.box(['teal','earth','ivory','red'][i%4], -4.31+i*0.32, y+0.086, -10.34, 0.23, 0.34, 0.19);
  }
  f.label(root, 2.67, 2.21, -10.61, 4.09, 1.31, 'اسپرسو  •  قهوه  •  کیک', 'ESPRESSO   /   BREW   /   CAKE', '#172625');
  f.box('rail', 0, 3.07, 0.21, 11.24, 1.13, 0.57);
  for (const y of [3.05, 4.16]) f.box('bronze', 0, y, 0.51, 11.36, 0.064, 0.11);
  f.label(root, 0, 3.65, 0.523, 4.67, 1.03, 'زی کافه', 'ZEE CAFÉ', '#0d4135');
  // A projecting double-faced blade can be read from either approach.
  f.box('iron', 5.22, 4.07, 1.23, 0.082, 0.079, 2.5);
  f.box('rail', 5.22, 2.72, 1.8, 0.14, 1.28, 1.28);
  for (const dir of sides) {
    const blade = front(b, f.at(5.22,1.8+dir*0.61), f.at(5.22,1.8-dir*0.61));
    blade.label(root, 0, 3.36, 0.086, 1.2, 1.17, 'زی', 'ZEE', '#103c32');
  }
  f.box('walnut', -1.28, 0.16, 1.78, 0.75, 1.12, 0.12);
  f.label(root, -1.28, 0.82, 1.854, 0.68, 0.75, 'قهوه', 'COFFEE', '#222921');
  f.solid(-1.28, 1.78, 0.75, 0.27);
}

function shops(root, b) {
  // The mapped block at (263,312) is only seven metres high between two
  // taller passages. Carry its setback and roofline through the new facade.
  const amir = front(b, [263,312], [277,314]);
  boutique(root, amir, 'پاساژ امیر اکرم', 'AMIR AKRAM', '#102f4c', 'cobalt', ['teal','red','ivory']);
  amir.box('porcelain', 0, 4.21, -0.02, amir.w, 2.89, 0.24);
  amir.box('cladding', 0, 6.92, 0.29, amir.w, 0.29, 0.81);
  windows(amir, 0, 4.62, 13.42, 5, 'steel');
  for (const dir of sides) {
    amir.box('cobalt', dir*2.83, 4.21, 0.33, 0.43, 2.7, 0.28);
    amir.wall('faience', [dir*2.83-0.18,0.49], [dir*2.83+0.18,0.49], 4.26, 2.61, 1, 5);
  }
  for (const [a,t,fa,en,bg,trim,cloth] of [
    [[277,314],[293,316],'پاساژ امید','OMID PASSAGE','#82272e','cherry',['orange','plum','jade']],
    [[270,331],[258,329],'مزون عروس مرسانا','MERSANA BRIDE','#622f4e','plum',['ivory','stoneRose','white']],
    [[365,324],[377,326],'پوشاک نوجوان','TEEN TOP','#214141','rail',['orange','teal','ivory']],
    [[217,279],[216,289],'روزتی','ROZETI','#692247','plum',['jade','red']],
    [[206,341],[205,353],'تولیدی پوشاک زنانه چیمن','CHIMEN','#163153','cobalt',['plum','lemon','white']],
  ]) boutique(root, front(b,a,t), fa, en, bg, trim, cloth);

  const kids = front(b, [43.7,300], [54,300]);
  kids.box('stucco', 0, 0, -5.21, 10.3, 7.24, 10.42);
  kids.solid(0, -5.21, 10.3, 10.42);
  boutique(root, kids, 'سیسمونی ببتو آلدیانا', 'BEBETTO ALDIANA', '#125967', 'teal', ['jade','lemon','red']);
  windows(kids, 0, 4.69, 9.69, 3, 'ivory');
  kids.box('cladding', 0, 7.13, -0.07, 10.56, 0.28, 0.94);

  const juice = front(b, [10,301], [20,301]);
  juice.solid(0, 0.34, 9.98, 0.71);
  juice.box('walnut', 0, 0, 0.17, 9.96, 4.11, 0.42);
  for (const dir of sides) {
    const x = dir*2.9;
    display(juice, [x-1.83,0.401], [x+1.83,0.401], 0.54, 2.53, dir < 0 ? 4 : 5);
    for (const i of [-1,0,1]) juice.box('iron', x+i*1.82, 0.14, 0.48, 0.087, 3, 0.12);
    juice.box('ivory', x, 0.12, 0.51, 3.83, 0.43, 0.31);
  }
  juice.box('glass', 0, 0.13, 0.41, 1.84, 2.83, 0.07);
  juice.label(root, 0, 3.54, 0.411, 7.54, 0.94, 'آبمیوه و بستنی', '', '#80311c');
  awning(juice, 0, 9.73, 3.17, 1.54, 'canopy');

  const bank = front(b, [415,315], [414,327]);
  bank.box('porcelain', 0, 0, 0.09, 12, 4.56, 0.3);
  bank.solid(0, 0.27, 12, 0.72);
  for (const u of [-4.6,-2.3,0,2.3]) {
    bank.box('glass', u, 0.34, 0.32, 2.02, 2.8, 0.13);
    bank.box('steel', u, 2.36, 0.43, 2.04, 0.09, 0.12);
  }
  bank.box('enamelBlue', 0, 3.17, 0.31, 12.14, 1.23, 0.82);
  bank.label(root, 0, 3.79, 0.745, 5.63, 1.15, 'بانک رفاه کارگران', 'REFAH BANK', '#184c90');
  bank.box('yellow', 0, 3.13, 0.57, 12.03, 0.086, 0.41);
  bank.box('steel', 4.58, 0.14, 0.61, 1.69, 2.55, 0.71);
  bank.box('slate', 4.58, 0.97, 0.99, 1.08, 1.24, 0.089);
  bank.box('teal', 4.58, 1.52, 1.047, 0.71, 0.48, 0.055);
  bank.box('metal', 4.58, 1.18, 1.14, 0.88, 0.076, 0.29);
  bank.solid(4.58, 0.94, 1.72, 0.71);
}

// Keep the packed carriageways. Lay out green/white kerbs, the open juy
// and tactile tiles from the local centreline, breaking at every side road.
function pavement(b, a, t, side, half, depth) {
  const f = front(b, a, t);
  const edge = side * half, n = Math.ceil(f.w / 1.67), step = f.w / n;
  f.floor('walk', 0, edge + side*depth/2, f.w, depth, 0.143, 3.6);
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5)*step - f.w/2;
    const color = i % 2 ? 'curbo' : 'curb';
    f.floor(color, x, edge, step, 0.21, 0.196);
    const v = edge - side*0.104;
    f.wall(color, [x-step/2,v], [x+step/2,v], 0.028, 0.168);
    if (depth < 3.8) continue;
    const drain = edge + side*0.41;
    f.floor('sump', x, drain, step, 0.42, 0.156, 0.81);
    f.floor('tactile', x, edge + side*1.73, step, 0.35, 0.166, 0.35);
    if (i % 7 === 1)
      for (let j = -4; j <= 4; j++)
        f.box('metal', x+j*0.149, 0.157, drain, 0.065, 0.04, 0.51);
  }
}

function streets(root, b) {
  for (const [a,t,side,half,depth] of [
    [[0.2,310.78],[32.5,310.08],-1,4.5,5.87],
    [[40.4,310],[77,310],-1,4.5,6.11],
    [[0.2,310.78],[36,310],1,4.5,6.81],
    [[36,310],[89,310],1,4.5,5.93],
    [[36.75,304.64],[42.56,263.2],-1,3.5,2.85],
    [[36.81,304.15],[42.48,263.76],1,3.5,2.77],
    [[95,310],[124,309.14],-1,4.5,6.8],
    [[132,309],[193,309],-1,4.5,5.24],
    [[97,310],[128,309],1,4.5,5.91],
    [[128,309],[193,309],1,4.5,5.15],
    [[203.5,270],[199.57,303.7],-1,5.5,9.12],
    [[198.19,314.85],[192.07,359.4],-1,5.5,6.85],
    [[205,310],[297.2,323.31],-1,4.5,2.49],
    [[205,310],[297.2,323.31],1,4.5,4.83],
    [[307.4,324.86],[389,337.84],-1,4.5,5.6],
    [[307.4,324.86],[389,337.84],1,4.5,2.71],
    [[400.99,333.3],[410.04,272],-1,6.5,7.44],
    [[401.03,333],[412.49,255.5],1,6.5,5.82],
  ]) pavement(b, a, t, side, half, depth);
  for (const [a,t,n] of [
    [[27.7,310.18],[30.9,310.11],9], [[283,321.26],[286,321.69],9],
    [[381,336.57],[384,337.05],9], [[401.07,332.77],[401.56,329.45],13],
  ]) {
    const f = front(b,a,t);
    f.floor('street', 0, 0, 4.35, n, 0.064, 5);
    for (let i = 0; i < n; i++) f.floor('wear', 0, i-(n-1)/2, f.w, 0.48, 0.072, 1.75);
  }
  for (const [x,z,h] of [
    [6.8,305.08,7.62], [44,304.49,7.93], [62,304.49,6.28], [75,315.42,7.47],
    [108,303.91,7.14], [143,314.43,8.73], [170,303.49,7.08], [187,314.42,7.46],
    [210,279.5,6.91], [201.34,339,7.41], [242,320.93,8.54], [290,327.89,7.21],
    [321,321.61,7.04], [348.2,325.78,7.36], [363,328.34,8.14],
    [399.1,295.4,9.82], [394.24,329.8,9.14], [413.92,297.35,8.76],
  ]) {
    b.floor('bed', x, z, 1.23, 1.16, 0.176, 1.24);
    b.tree(x,z,h,'plane',0.17);
    solids.push([x,z,1,0,0.19,0.19,false]);
  }
  for (const [a,t,fa,en] of [
    [[32.18,303.28],[31.83,305.85],'پارسا','Parsa'],
    [[388.04,331.34],[390.71,331.73],'مرتضی لبافی نژاد','Labafinejad'],
    [[393.87,329.05],[394.26,326.42],'چهارراه امیراکرم','Amir Akram'],
  ]) {
    const f = front(b,a,t);
    f.box('metal', 0, 0.11, 0, 0.084, 3.12, 0.084);
    f.solid(0, 0, 0.084, 0.084);
    f.box('steel', 0, 2.53, 0, 2.79, 0.74, 0.097);
    f.label(root, 0, 2.9, 0.068, 2.73, 0.69, fa, en, '#164584', '#ffffff');
  }
}

export function build(root, b) {
  solids.length = 0;
  streets(root, b);
  shops(root, b);
  kashani(root, b);
  zee(root, b);
}
