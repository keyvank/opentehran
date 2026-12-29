import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh, polygon, inside } from './scenery.js';
import { beam, plaque } from './architecture.js';
import { height } from './terrain.js';
import { gate, gatePoint } from './velenjak-plan.js';
import { dome } from './sights.js';
import { campusPhotos } from './campus-gates.js';

function finishes() {
  if (mats.sbuBrick) return;
  const brick = graphic(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#644c40';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 32; i++)
      for (let j = -1; j < 11; j++) {
        const x = 102.4 * (j + 0.5 * (i % 2)),
          y = i * 32;
        ctx.fillStyle = ['#b57659', '#aa6e51', '#bc8566', '#b3785c', '#c38664'][
          Math.abs(13 * i + 7 * j + i * j) % 5
        ];
        ctx.fillRect(x + 2, y + 2, 98, 28);
        ctx.fillStyle = '#edc4a4';
        ctx.fillRect(x + 2, y + 2, 98, 1.8);
        ctx.fillStyle = '#6d4a3f';
        ctx.fillRect(x + 1, y + 30, 100, 2);
      }
    ctx.globalAlpha = 0.27;
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(mats.stucco.map.image, 0, 0, w, h);
  });
  mats.sbuBrick = new T.MeshStandardMaterial({
    map: brick,
    bumpMap: brick,
    bumpScale: 0.047,
    roughness: 0.83,
    side: T.DoubleSide,
  });
  mats.sbuReveal = lambert(0xa67259, brick);
  mats.sbuHeader = lambert(0xc28668, mats.stucco.map);
  mats.sbuStone = lambert(0xc7c5be, mats.cladding.map);
  mats.sbuCoping = lambert(0x382a26);
  mats.sbuTrim = new T.MeshBasicMaterial({ side: T.DoubleSide, color: 0xff9f50 });
  mats.sbuWall = lambert(0xe5ccab, mats.stucco.map);
  mats.sbuGlass = new T.MeshStandardMaterial({
    color: 0x394550,
    roughness: 0.27,
    metalness: 0.57,
    side: T.DoubleSide,
  });
  const glazing = (lit) =>
    graphic(1024, 256, (c, w, h) => {
      c.fillStyle = lit ? '#000' : '#17232d';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        if (lit && i !== 1 && i !== 2 && i !== 6) continue;
        const x = i * 128 + 3;
        const pane = c.createLinearGradient(0, 0, 0, h);
        pane.addColorStop(0, lit ? '#eee2b6' : '#7390a0');
        pane.addColorStop(0.52, lit ? '#e1ba7d' : '#394858');
        pane.addColorStop(1, lit ? '#6a4928' : '#232d34');
        c.fillStyle = pane;
        c.fillRect(x, 4, 122, h - 8);
        const d = [26, 74, 74, 162, 28, 30, 122, 52][i];
        c.fillStyle = lit ? '#dfb680' : '#948d80';
        c.fillRect(x, 7, 122, d);
        c.fillStyle = lit ? '#684736' : '#393833';
        for (let j = 7; j < d; j += 7) c.fillRect(x, j, 122, 2);
        c.fillStyle = lit ? '#080705' : '#232124';
        c.fillRect(x, 62, 122, 6);
        c.fillStyle = lit ? '#050402' : '#bcb8ae';
        c.fillRect(x, 61, 122, 2);
      }
    });
  mats.sbuWindows = lambert(0xffffff, glazing(false), {
    emissive: 0xffe6bc,
    emissiveMap: glazing(true),
  });
}
function lettering(parent, map, x, y, z, w, h) {
  const m = mesh(
    parent,
    new T.PlaneGeometry(w, h),
    new T.MeshStandardMaterial({
      map,
      transparent: true,
      alphaTest: 0.32,
      roughness: 0.44,
      metalness: 0.41,
    }),
    x,
    y,
    z,
  );
  m.castShadow = true;
}

// SBU's gateway stands on the falling edge of Davoudian. Keep the brick
// courses level; take up the grade in the stone bases under the piers.
export function universityGate(parent) {
  finishes();
  const root = new T.Group(),
    b = new Batch();
  root.name = 'Shahid Beheshti University · main portico';
  root.position.set(gate.x, height(gate.x, gate.z) + 0.17, gate.z);
  root.rotation.y = gate.angle;
  parent.add(root);
  const spring = 6.04,
    inner = 5.56,
    outer = 7.21;
  const base = (u, v) => height(...gatePoint(u, v)) + 0.19 - root.position.y;
  function block(x, y, z, w, h, d) {
    b.box('sbuReveal', x, y, z, w, h, d);
    for (const s of [-1, 1]) {
      const face = z + s * (d / 2 + 0.011),
        edge = x + s * (w / 2 + 0.012);
      b.wall('sbuBrick', [x - w / 2, face], [x + w / 2, face], y, h, w / 2.5, h / 2.5);
      b.wall('sbuBrick', [edge, z - d / 2], [edge, z + d / 2], y, h, d / 2.5, h / 2.5);
    }
  }
  const arc = (a, r, z) => [Math.cos(a) * r, spring + Math.sin(a) * r, z];
  for (let i = 0; i < 84; i++) {
    const a = pi(i),
      t = pi(i + 1);
    for (const [lo, hi, z, key] of [
      [inner, outer, -2, 'sbuBrick'],
      [inner, outer, 2, 'sbuBrick'],
      [inner, inner + 0.16, 2.088, 'sbuCoping'],
      [inner + 0.16, inner + 0.23, 2.103, 'sbuTrim'],
      [inner + 0.23, inner + 0.55, 2.124, 'sbuBrick'],
      [inner + 0.55, inner + 0.64, 2.105, 'sbuReveal'],
      [outer - 0.13, outer + 0.026, 2.09, 'sbuCoping'],
    ])
      b.quad(
        key,
        arc(a, lo, z),
        arc(t, lo, z),
        arc(t, hi, z),
        arc(a, hi, z),
        0.113,
        (hi - lo) / 2.46,
        0.113 * i,
      );
    b.quad('sbuCoping', arc(a, outer, -2), arc(t, outer, -2), arc(t, outer, 2), arc(a, outer, 2));
    b.quad(
      'sbuBrick',
      arc(a, inner, -2),
      arc(t, inner, -2),
      arc(t, inner, 2),
      arc(a, inner, 2),
      0.086,
      1.6,
    );
    // Brick tympanum set back behind the concentric archivolts.
    for (const z of [-1.92, 1.85]) {
      const l = arc(a, inner + 0.02, z),
        r = arc(t, inner + 0.02, z);
      b.quad('sbuBrick', [l[0], spring, z], [r[0], spring, z], r, l);
      b.parts.sbuBrick.uv.splice(
        -8,
        8,
        l[0] / 2.56,
        0,
        r[0] / 2.56,
        0,
        r[0] / 2.56,
        (r[1] - spring) / 2.56,
        l[0] / 2.56,
        (l[1] - spring) / 2.56,
      );
    }
  }
  function pi(i) {
    return (i * Math.PI) / 84;
  }
  b.floor('sbuBrick', 0, -0.035, 2 * inner, 3.77, spring, 2.48);
  // Shallow, drooping brick stringcourse above the English inscription.
  const lip = (i, y, z) => [i * 0.213, 7.61 + i * i * 0.00096 + y, z];
  for (let i = -24; i < 24; i++) {
    b.quad(
      'sbuCoping',
      lip(i, 0, 1.854),
      lip(i + 1, 0, 1.854),
      lip(i + 1, 0.077, 1.854),
      lip(i, 0.077, 1.854),
    );
    b.quad(
      'sbuHeader',
      lip(i, 0.05, 1.965),
      lip(i + 1, 0.05, 1.965),
      lip(i + 1, 0.12, 1.965),
      lip(i, 0.12, 1.965),
    );
    b.quad(
      'sbuReveal',
      lip(i, 0.05, 1.85),
      lip(i + 1, 0.05, 1.85),
      lip(i + 1, 0.05, 1.965),
      lip(i, 0.05, 1.965),
    );
  }
  for (const s of [-1, 1]) {
    block(s * 6.66, -1.47, 0, 2.21, 7.53, 4);
    block(s * 10.91, -1.47, 0, 1.44, 5.12, 4.48);
    block(s * 9.41, 3.65, 0, 4.44, 7.95, 4.48);
    block(s * 6.89, 6.04, 0, 0.68, 4.54, 3.58);
    b.box('sbuCoping', s * 9.41, 11.58, 0, 4.63, 0.121, 4.76);
    b.floor('sbuReveal', s * 9.41, 0, 4.44, 4.48, 3.65, 2.51);
    // Three plinth steps on the short uphill returns of each pier.
    for (const [x, w, d] of [
      [6.66, 2.28, 4.1],
      [10.91, 1.51, 4.58],
    ]) {
      for (let j = 0; j < 3; j++) {
        const z = ((j - 1) * d) / 3,
          h = base(s * x, z);
        b.box('sbuStone', x * s, h - 0.43, z, w, 0.82, d / 3);
      }
    }
    const foot = base(s * 5.76, 2.12);
    b.box('sbuCoping', s * 5.64, foot, 2.07, 0.15, spring - foot, 0.116);
    b.box('sbuTrim', s * 5.754, foot, 2.115, 0.068, spring - foot, 0.078);
    block(s * 5.96, foot + 0.34, 2.072, 0.342, spring - foot - 0.34, 0.095);
    b.box('sbuReveal', s * 9.4, 4.21, 2.33, 4.39, 0.086, 0.25);
    b.box('sbuCoping', s * 9.4, 4.17, 2.312, 4.39, 0.055, 0.21);
    for (const v of [-1.6, 0, 1.6]) b.box('sbuTrim', s * 10.157, 2.25, v, 0.083, 0.25, 0.123);
    // Raised lozenges laid with projecting header bricks.
    for (let row = 0; row < 7; row++)
      for (let j = -3; j <= 3; j++) {
        const y = 4.98 + row * 0.957 + j * 0.114;
        const inset = (row % 2 ? 3 - Math.abs(j) : Math.abs(j)) * 0.152;
        for (const u of new Set([-inset, inset])) {
          const x = s * 9.52 + u;
          b.box('sbuCoping', x, y - 0.031, 2.26, 0.216, 0.104, 0.036);
          b.box('sbuHeader', x, y, 2.29, 0.214, 0.094, 0.093);
          b.floor('sbuCoping', x, 2.29, 0.212, 0.094, y - 0.002);
        }
      }
    for (const x of [6.41, 11.23])
      b.box('sbuTrim', s * x, base(s * x, 2.34) + 0.58, 2.34, 0.12, 0.17, 0.07);
    const g = base(s * 14, 1.7);
    b.box('iron', s * 14, g, 0, 3.97, 3.12, 3.98);
    for (let j = 0; j < 3; j++)
      b.box('sbuGlass', s * 14 + (j - 1) * 1.21, g + 0.88, 2.02, 1.17, 1.86, 0.086);
    block(s * 14, g - 0.71, 0, 4.12, 1.64, 4.06);
    block(s * 14, g + 2.83, 0, 4.51, 0.59, 4.49);
    b.box('sbuCoping', s * 14, g + 3.4, 0, 4.68, 0.083, 4.71);
    b.box('light', s * 14, g + 2.79, 2.107, 1.7, 0.044, 0.036);
    for (const [a, t] of [
      [4.46, 7.42],
      [11.52, 22.89],
    ]) {
      const pt = (d, h) => [s * d, base(s * d, 2.4) + h, 2.4];
      for (let x = a; x < t; x += 0.174) b.box('iron', ...pt(x, 0.03), 0.039, 1.86, 0.051);
      for (const x of [a, t]) b.box('iron', ...pt(x, 0), 0.095, 1.98, 0.096);
      for (const y of [0.12, 0.56, 1.46, 1.81]) beam(b, 'iron', pt(a, y), pt(t, y), 0.077, 0.058);
    }
    for (let j = 0; j < 6; j++) {
      const u = s * 4.09,
        v = -1.52 + j * 1.021;
      b.box('steel', u, base(u, v) - 0.04, v, 0.17, 0.09, 0.26);
      b.box('sbuTrim', u, base(u, v) + 0.048, v, 0.11, 0.031, 0.18);
    }
  }
  lettering(
    root,
    graphic(2048, 144, (c, w, h) => {
      c.font = 'bold 110px Georgia, serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#201c1a';
      c.fillText('SHAHID BEHESHTI UNIVERSITY', w / 2, h / 2, w - 18);
    }),
    0,
    6.98,
    1.93,
    9.12,
    0.712,
  );
  lettering(root, campusPhotos.beheshti, 0, 9.39, 1.952, 2.41, 2.35);
  lettering(
    root,
    graphic(256, 48, (c) => {
      c.font = 'bold 44px Vazir';
      c.fillStyle = '#241f1b';
      c.textAlign = 'center';
      c.fillText('۱۳۳۸', 128, 41);
    }),
    0,
    8.127,
    1.952,
    1.18,
    0.216,
  );
  for (const [x, y, z] of [
    [0, 10.73, 1.97],
    [0, 7.96, 1.97],
  ])
    b.box('sbuTrim', x, y, z, 2.78, 0.036, 0.042);
  for (const x of [-1.37, 1.37]) b.box('sbuTrim', x, 7.96, 1.97, 0.036, 2.79, 0.042);
  b.finish(root);
  for (const m of root.children)
    if ([mats.sbuBrick, mats.sbuCoping].includes(m.material)) m.castShadow = true;
  const lights = [-1, 1].map((s) => {
    const light = new T.PointLight(0xffa253, 0, 10.4, 1.55);
    light.position.set(s * 4.21, 1.39 + base(s * 4.21, 2.91), 2.91);
    root.add(light);
    return light;
  });
  return (x, z, sky) => {
    const near = Math.hypot(x - gate.x, z - gate.z);
    root.visible = near < 408;
    mats.sbuTrim.color.setHex(sky === 'day' ? 0x766050 : 0xffb665);
    for (const l of lights) {
      l.visible = near < 59 && sky !== 'day';
      l.intensity = sky === 'sunset' ? 27 : 59;
    }
  };
}

// The library drive reaches the west end of the long southern elevation.
// Align the canopy with that edge of the quantized footprint.
export function libraryPorch(parent) {
  const root = new T.Group(),
    b = new Batch();
  const x = -530,
    z = -10921 - (8 * 10) / 45;
  root.rotation.y = Math.atan2(10, 45);
  root.position.set(x, height(x, z) + 0.18, z);
  parent.add(root);
  b.box('sbuStone', 0, -1.34, 1.32, 12.4, 1.43, 3.55);
  for (let i = 0; i < 4; i++) b.box('sbuStone', 0, -1.41, 3.25 + 0.36 * i, 9.81, 1.41 - 0.134 * i, 0.39);
  b.box('iron', 0, 0.08, 0.23, 10.96, 3.49, 0.18);
  for (let j = -4; j <= 4; j++) {
    const u = j * 1.202;
    b.box('sbuGlass', u, 0.14, 0.351, 1.132, 2.52, 0.04);
    b.box('sbuGlass', u, 2.74, 0.351, 1.132, 0.73, 0.04);
    if (Math.abs(j) === 1 || Math.abs(j) === 2) {
      b.box(
        'steel',
        u + Math.sign(j) * (Math.abs(j) === 1 ? 0.45 : -0.45),
        0.93,
        0.44,
        0.038,
        0.76,
        0.046,
      );
      b.box('steel', u, 0.19, 0.39, 1.17, 0.125, 0.043);
      b.box('light', u, 2.74, 0.383, 0.72, 0.034, 0.02);
    }
  }
  for (const s of [-1, 1]) {
    for (const d of [0.65, 2.72]) {
      b.box('sbuStone', 5.51 * s, 0, d, 0.57, 3.77, 0.57);
      b.box('steel', 5.51 * s, 0, d, 0.62, 0.34, 0.62);
    }
    for (const u of [3.7, 4.71]) b.box('steel', u * s, -0.76, 4.04, 0.054, 1.59, 0.055);
    beam(b, 'steel', [4.71 * s, 1.01, 2.93], [4.71 * s, 0.62, 4.48], 0.059);
  }
  b.box('metal', 0, 3.58, 1.66, 12.05, 0.47, 4.04);
  b.floor('sbuStone', 0, 1.66, 12.05, 4.04, 3.57, 2.51);
  b.box('sbuStone', 0, 4.04, 1.68, 12.25, 0.134, 4.28);
  for (let i = -2; i <= 2; i++) b.box('light', i * 2.15, 3.52, 2.84, 0.85, 0.047, 0.142);
  b.box('rail', 0, 3.44, 3.97, 7.56, 1.05, 0.11);
  plaque(
    root,
    0,
    3.98,
    4.039,
    7.48,
    1.01,
    'کتابخانه مرکزی و مرکز اسناد',
    'Central Library & Documentation Center',
    '#18435d',
    '#fff3d4',
  );
  b.finish(root);
}

// Campus teaching blocks: long runs of shaded windows with masonry fins
// and narrow service bays. Each roof stays level above its own hillside lot.
export function faculty(solid, detail, { points: p, h, seed }) {
  finishes();
  const x = p.reduce((a, t) => a + t[0] / p.length, 0),
    z = p.reduce((a, t) => a + t[1] / p.length, 0);
  const y = height(x, z),
    library = inside(-521, -10943, p),
    mosque = inside(-769, -10960, p);
  const floors = library ? 3 : mosque ? 4 : Math.min(6, Math.max(2, Math.round(h / 3.67)));
  const top = y + floors * 3.67;
  const key = seed % 3 === 0 ? 'sbuWall' : 'sbuBrick';
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      t = p[(i + 1) % p.length],
      w = Math.hypot(t[0] - a[0], t[1] - a[1]);
    if (w < 0.1) continue;
    const base = Math.min(height(...a), height(...t), y) - 0.88;
    solid.wall(key, a, t, base, top + 0.41 - base, w / 2.83, (top + 0.41 - base) / 2.83);
    beam(solid, 'curb', [a[0], top + 0.39, a[1]], [t[0], top + 0.39, t[1]], 0.41, 0.138);
    if (w < 4.2) continue;
    for (let j = 0; j < floors; j++) {
      const v = y + 1.91 + j * 3.67;
      const dx = (t[0] - a[0]) / w,
        dz = (t[1] - a[1]) / w;
      // The pack contains polygons of both windings.
      const side = inside((a[0] + t[0]) / 2 - dz * 0.08, (a[1] + t[1]) / 2 + dx * 0.08, p) ? -1 : 1;
      solid.wall(
        'sbuWindows',
        [a[0] - side * dz * 0.106, a[1] + side * dx * 0.106],
        [t[0] - side * dz * 0.106, t[1] + side * dx * 0.106],
        v - 0.89,
        1.78,
        Math.max(1, Math.round(w / 8.35)),
        1,
      );
      beam(detail, 'cladding', [a[0], v + 1, a[1]], [t[0], v + 1, t[1]], 0.86, 0.16);
    }
    for (let j = 0; j < w; j += 2.29) {
      const d = j / w,
        post = Math.round(j / 2.29) % 3 === 0;
      if (post)
        detail.box(
          'sbuWall',
          a[0] + (t[0] - a[0]) * d,
          base,
          a[1] + (t[1] - a[1]) * d,
          0.46,
          top - base,
          0.47,
        );
    }
  }
  polygon(solid, 'roof', p, top, 4);
  if (mosque) dome(solid, x, z, top - 5, 9.3, 'teal');
  else if (inside(x, z, p)) {
    solid.box(key, x, top, z, 4.72, 2.41, 4.42);
    solid.box('steel', x, top + 2.41, z, 4.91, 0.176, 4.6);
  }
}
