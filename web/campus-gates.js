import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from './scenery.js';
import { height } from './terrain.js';
import { beam, plaque } from './architecture.js';
import { portals } from './campus-plan.js';
import { world } from './sites.js';

const pi = Math.PI;
const sides = [-1, 1];
export const campusPhotos = {};
export async function loadCampusPhotos() {
  const loader = new T.TextureLoader();
  await Promise.all(
    ['sharif', 'sharif-seal', 'beheshti', 'amirkabir', 'library', 'clock'].map(async (name) => {
      const map = await loader.loadAsync(`/assets/universities/${name}.webp`);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 6;
      campusPhotos[name] = map;
    }),
  );
}
export function universityMaterials() {
  if (mats.utConcrete) return;
  const cast = graphic(1024, 1024, (c, w, h) => {
    c.fillStyle = '#efe8d6';
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.38;
    c.drawImage(mats.stucco.map.image, 0, 0, w, h);
    c.globalAlpha = 0.27;
    c.drawImage(mats.cladding.map.image, 0, 0, w, h);
    c.globalAlpha = 1;
    for (let i = 0; i < 32; i++) {
      c.fillStyle = '#42362320';
      c.fillRect(0, i * 32, w, 2);
      c.fillStyle = '#4c473c55';
      for (let j = 0; j < 4; j++) if (i % 8 === 1) c.fillRect(48 + j * 256, i * 32, 7, 7);
    }
  });
  mats.utConcrete = new T.MeshStandardMaterial({
    map: cast,
    bumpMap: cast,
    bumpScale: 0.061,
    roughness: 0.88,
    side: T.DoubleSide,
  });
  mats.utSoffit = lambert(0xa19788, cast);
  mats.autPanel = lambert(0xf4debb, cast);
  mats.autCut = lambert(0x342f2b);
  for (const name of ['autWhite', 'autGreen', 'autRed'])
    mats[name] = new T.MeshBasicMaterial({ side: T.DoubleSide, color: 0x372f29 });
  mats.campusIron = lambert(0x20372f);
  mats.campusGlass = new T.MeshStandardMaterial({
    color: 0x293d39,
    metalness: 0.41,
    roughness: 0.27,
    side: T.DoubleSide,
  });
  const brick = graphic(1024, 1024, (c, w, h) => {
    c.fillStyle = '#885239';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 32; i++)
      for (let j = -1; j < 11; j++) {
        const x = (j + (i % 2) * 0.5) * 102.4,
          y = i * 32;
        c.fillStyle = ['#bc7650', '#c58461', '#c37c56', '#b97350', '#ae6649'][
          Math.abs(13 * i + j * 7 + i * j) % 5
        ];
        c.fillRect(x + 2, y + 2, 98, 28);
        c.fillStyle = '#e7b891';
        c.fillRect(x + 2, y + 2, 98, 1.67);
      }
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.23;
    c.drawImage(mats.stucco.map.image, 0, 0, w, h);
  });
  mats.campusBrick = lambert(0xfff5ef, brick);
}

export function panel(parent, map, x, y, z, w, h, glow = 0.22) {
  return mesh(
    parent,
    new T.PlaneGeometry(w, h),
    new T.MeshStandardMaterial({
      map,
      emissiveMap: map,
      emissive: 0xffffff,
      emissiveIntensity: glow,
      transparent: true,
      alphaTest: 0.22,
      roughness: 0.49,
    }),
    x,
    y,
    z,
  );
}
export function script(parent, text, x, y, z, w, h, ink = '#fefbf0') {
  const map = graphic(1024, 192, (c, w, h) => {
    c.direction = 'rtl';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = ink;
    c.font = 'bold 142px Vazir';
    c.shadowColor = '#16110f';
    c.shadowBlur = 5;
    c.shadowOffsetY = 6;
    c.fillText(text, w / 2, h * 0.45, w - 22);
  });
  return panel(parent, map, x, y, z, w, h);
}
// A continuous return wall below the twisted concrete shells. Its front
// corner and the high back tip belong to the same ruled surface.
function tehran(b, root) {
  for (const s of sides) {
    for (const dir of sides) {
      const start = s * (8.13 + dir * 0.56),
        end = s * (8.13 + dir * 7.52);
      const curve = (t) => 4.35 + 3.32 * Math.sqrt(Math.max(0, 1 - (1 - t) ** 1.56));
      const roof = (u, v, o = 0) => [
        start + (end - start) * u,
        curve(u) * (1 - v) + curve(1 - u) * v + 1.23 * Math.sin(pi * v) + o,
        2.71 - 5.62 * v + 0.71 * Math.sin(pi * u) * (1 - 2 * v),
      ];
      // Cluster vertices at the steep spring line. Continuous UVs prevent
      // repeating the board marks at every tiny strip of the fan.
      const f = (i) => (1 - Math.cos((pi * i) / 42)) / 2;
      for (let i = 0; i < 42; i++) {
        const l = f(i),
          r = f(i + 1);
        for (let j = 0; j < 12; j++) {
          const v = j / 12,
            t = (j + 1) / 12;
          for (const [dy, key] of [
            [0, 'utConcrete'],
            [-0.245, 'utSoffit'],
          ]) {
            b.quad(key, roof(l, v, dy), roof(r, v, dy), roof(r, t, dy), roof(l, t, dy));
            b.parts[key].uv.splice(-8, 8, 2 * l, v, 2 * r, v, 2 * r, t, 2 * l, t);
          }
        }
        for (const v of [0, 1])
          b.quad(
            'utConcrete',
            roof(l, v),
            roof(r, v),
            roof(r, v, -0.245),
            roof(l, v, -0.245),
            r - l,
            0.063,
            l,
          );
      }
      for (const u of [0, 1]) {
        const offset = s * dir * (u ? -0.34 : 0.38);
        for (let i = 0; i < 16; i++) {
          const p = (j, r, y) => {
            const [x, h, z] = roof(u, j / 16);
            return [x + r * offset, y ?? h - 0.012, z];
          };
          for (const r of [0, 1])
            b.quad(
              r ? 'utSoffit' : 'utConcrete',
              p(i, r, -1),
              p(i + 1, r, -1),
              p(i + 1, r),
              p(i, r),
              0.071,
              1.8,
              i * 0.071,
            );
          b.quad('utConcrete', p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1), 0.072, 0.09);
          if (i === 0 || i === 15) {
            const j = i ? 16 : 0;
            b.quad('utConcrete', p(j, 0, -1), p(j, 1, -1), p(j, 1), p(j, 0), 0.15, 1.85);
          }
        }
      }
    }
    b.box('utSoffit', s * 8.13, -0.93, 2.2, 1.98, 1.29, 1.69);
    b.box('utConcrete', s * 8.13, 0.36, 2.51, 2.25, 0.78, 1.86);
    b.box('utConcrete', s * 8.13, 1.14, 2.6, 2.27, 0.086, 1.71);
    for (const [l, r] of [
      [0.68, 4.62],
      [7.1, 7.53],
      [8.93, 15.46],
      [15.48, 24.5],
    ]) {
      for (let i = l; i <= r; i += 0.128) b.box('campusIron', s * i, -0.41, 0.35, 0.038, 2.82, 0.041);
      for (const h of [0.31, 1.96, 2.31])
        b.box('campusIron', (s * (l + r)) / 2, h, 0.35, r - l, 0.063, 0.078);
      for (const i of [l, r]) b.box('campusIron', s * i, -0.5, 0.35, 0.112, 2.99, 0.114);
    }
    for (const u of [-1, 1]) b.box('campusIron', s * 5.86 + 1.23 * u, -0.24, -0.91, 0.068, 2.65, 2.56);
    script(root, 'دانشگاه تهران', s * 8.13, 0.825, 3.456, 1.72, 0.34, '#372e26');
    plaque(
      root,
      s * 12.7,
      1.62,
      0.405,
      1.28,
      0.6,
      'دانشگاه تهران',
      'UNIVERSITY OF TEHRAN',
      '#214275',
      '#f2f4ff',
    );
  }
  b.box('campusIron', 0, -0.8, 0.34, 1.16, 3.23, 0.092);
  b.box('steel', 0, -0.52, -2.62, 0.092, 11.3, 0.092);
  flag(b, 0, 10.7, -2.62);
}

export function flag(b, x, y, z) {
  for (const [j, key] of ['green', 'white', 'red'].entries()) {
    const p = (i, t) => [
      x + i * 0.151,
      y - 0.37 * (j + t) - 0.19 * Math.sin(i * 0.22),
      z + 0.21 * Math.sin(i * 0.64),
    ];
    for (let i = 0; i < 14; i++) b.quad(key, p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1));
  }
}

function booth(b, x, z, w) {
  b.box('utConcrete', x, -0.89, z, w, 4.39, 4.64);
  for (const s of sides) {
    b.box('campusGlass', x, 0.73, z + 2.335 * s, w - 0.75, 2.23, 0.076);
    b.box('campusGlass', x + (w / 2 + 0.033) * s, 0.73, z, 0.076, 2.23, 3.81);
    for (let i = 1; i < 5; i++)
      b.box('campusIron', x + w * (i / 5 - 0.5), 0.72, z + 2.4 * s, 0.073, 2.28, 0.061);
    b.box('steel', x, 2.47, z + 2.4 * s, w - 0.7, 0.065, 0.074);
    b.box('utConcrete', x, 0.63, z + 2.41 * s, w - 0.36, 0.14, 0.23);
  }
  b.box('utConcrete', x, 3.44, z, w + 0.67, 0.36, 5.27);
  b.box('light', x, 3.41, z + 2.48, 1.45, 0.063, 0.09);
}

// Each band climbs from a separate corner. Sweep rectangular stone cassettes
// on a curved steel rib, retaining a narrow open joint between panels.
function amirkabir(b, root) {
  for (const s of sides) {
    const path = (t) =>
      new T.Vector3(
        -7.23 + 15.58 * t + 1.48 * s * Math.sin(2 * pi * t),
        -0.44 + 9.62 * Math.sin(pi * t),
        s * (3.52 - 7.04 * t) + (0.53 + s * 1.38) * Math.sin(pi * t),
      );
    const rim = (t, d, h) => {
      const p = path(t),
        along = path(t + 0.0001)
          .sub(path(t - 0.0001))
          .normalize();
      const side = new T.Vector3().crossVectors(along, new T.Vector3(0, 0, 1)).normalize();
      const across = new T.Vector3().crossVectors(side, along).normalize();
      return p.addScaledVector(side, h).addScaledVector(across, d).toArray();
    };
    const section = (t, w, h) => [rim(t, -w, -h), rim(t, w, -h), rim(t, w, h), rim(t, -w, h)];
    for (let i = 0; i < 28; i++) {
      const u = i / 28,
        v = (i + 1) / 28;
      const a = section(u + 0.00151, 1.24, 0.742),
        t = section(v - 0.00151, 1.24, 0.742);
      const light = i < 4 ? 'autRed' : i >= 24 ? 'autGreen' : 'autWhite';
      for (const [l, r, k] of [
        [a, t, 'autPanel'],
        [section(u, 1.163, 0.674), section(v, 1.163, 0.674), light],
      ]) {
        for (let j = 0; j < 4; j++) b.quad(k, l[j], l[(j + 1) % 4], r[(j + 1) % 4], r[j], 0.62, 0.36);
      }
      for (const cap of [a, t]) b.quad('autCut', ...cap);
      for (const dir of sides)
        b.quad(
          'autCut',
          rim(u, dir * 1.25, -0.055),
          rim(v, dir * 1.25, -0.055),
          rim(v, dir * 1.25, 0.055),
          rim(u, dir * 1.25, 0.055),
        );
    }
  }
  booth(b, 12.95, 1.12, 6.32);
  b.box('utConcrete', 14.71, -0.86, 3.12, 3.69, 7.64, 4.99);
  b.box('utConcrete', 11.52, 3.44, 2.8, 9.25, 1.14, 2.27);
  for (let i = 0; i < 12; i++) b.box('facultyFrame', 14.71, 0.14 + i * 0.55, 5.621, 3.68, 0.016, 0.018);
  b.box('steel', 14.71, 6.77, 3.12, 3.81, 0.079, 5.16);
  b.box('metal', 11.52, 3.44, 4.01, 2.29, 0.061, 0.16);
  b.box('light', 11.52, 3.4, 4.03, 1.84, 0.041, 0.11);
  b.box('metal', 10.91, 1.61, 3.71, 0.38, 0.77, 0.32);
  b.box('light', 10.91, 2.16, 3.88, 0.27, 0.12, 0.038);
  b.box('steel', 16.95, -0.2, 5.16, 1.16, 0.94, 0.71);
  for (let j = 0; j < 11; j++) b.box('metal', 16.95, 0.04 + j * 0.054, 5.52, 0.88, 0.022, 0.035);
  panel(root, campusPhotos.amirkabir, 14.71, 3.8, 5.64, 3.06, 5.21, 0.31);
  for (const s of sides)
    for (let i = 0; i < 5; i++) {
      const u = s * (3.74 + 0.84 * i);
      b.box('steel', u, -0.28, 5.23, 0.051, 1.09, 0.051);
      if (i)
        for (const y of [0.34, 0.75]) beam(b, 'metal', [u, y, 5.23], [u - s * 0.84, y, 5.23], 0.027);
    }
}

function science(b) {
  // Two pointed parabolas over the west entrance to the IUST campus.
  for (const s of sides)
    for (let i = 0; i < 40; i++) {
      const p = (j, h, z) => {
        const t = j / 20 - 1;
        return [t * 7.8, 10.5 * (1 - Math.abs(t) ** 1.72) + h - 0.54, s * (2.88 - 1.42 * t * t) + z];
      };
      for (const z of [-1.34, 1.34])
        b.quad('utConcrete', p(i, 0, z), p(i + 1, 0, z), p(i + 1, 1.11, z), p(i, 1.11, z));
      for (const h of [0, 1.11])
        b.quad(
          h ? 'utConcrete' : 'utSoffit',
          p(i, h, -1.34),
          p(i + 1, h, -1.34),
          p(i + 1, h, 1.34),
          p(i, h, 1.34),
        );
    }
  for (const s of sides) {
    b.box('utConcrete', s * 11, -0.86, 0, 7, 5.37, 3.4);
    for (let i = 0; i < 24; i++) b.box('campusIron', s * (2.56 + 0.19 * i), 0, 0.41, 0.069, 2.41, 0.069);
  }
}
function modares(b, root) {
  for (let i = 0; i < 64; i++) {
    const x = (i - 32) * 0.53125;
    const p = (u, z, top) => [
      u,
      top ? 11.82 + 0.009 * u * u : Math.sqrt(Math.max(0, 1 - (u / 7.42) ** 2)) * 10 - 0.73,
      z + 0.009 * u * u,
    ];
    const a = x + 0.53125;
    for (const z of [-2, 2])
      b.quad('campusBrick', p(x, z, 0), p(a, z, 0), p(a, z, 1), p(x, z, 1), 0.182, 4, i * 0.182);
    b.quad('utSoffit', p(x, -2, 0), p(x, 2, 0), p(a, 2, 0), p(a, -2, 0));
    b.quad('bronze', p(x, -2, 1), p(x, 2, 1), p(a, 2, 1), p(a, -2, 1));
  }
  for (const s of sides) {
    b.box('campusBrick', s * 9.15, -1, 1.04, 0.63, 13.58, 3.84);
    b.box('utConcrete', s * 12.42, -0.8, 4, 4.63, 2.61, 1.2);
  }
  script(root, 'دانشگاه تربیت مدرس', 11.96, 1.15, 4.63, 3.42, 0.64, '#3f2a22');
}
function alzahra(b, root) {
  for (let i = 0; i < 24; i++) {
    const p = (j, z, y) => [-2.26 + (4.52 * j) / 24, y ?? 10.19 + 4.17 * (1 - Math.sqrt(j / 24)), z];
    for (const z of [-1.4, 1.4])
      b.quad('campusBrick', p(i, z, -1), p(i + 1, z, -1), p(i + 1, z), p(i, z), 0.07, 5, i * 0.07);
    b.quad('campusBrick', p(i, -1.4), p(i, 1.4), p(i + 1, 1.4), p(i + 1, -1.4));
  }
  b.box('campusBrick', 0, -1, -0.28, 4.52, 10.96, 2.81);
  script(root, 'دانشگاه الزهرا', 0, 8.17, 1.43, 3.77, 0.87);
  for (const s of sides) {
    booth(b, s * 9.14, -1, 3.6);
    beam(b, 'utConcrete', [s * 10.4, 3.38, 0], [s * 8.09, 6.54, 0], 4, 0.62);
    beam(b, 'utConcrete', [s * 8.09, 6.54, 0], [0, 5.09, 0], 4, 0.62);
  }
}

export function campusGate(parent, id) {
  const s = portals[id],
    b = new Batch(),
    root = new T.Group();
  root.position.set(s.x, height(s.x, s.z) + 0.193, s.z);
  root.rotation.y = s.angle;
  parent.add(root);
  const build = { ut: tehran, aut: amirkabir, iust: science, tmu: modares, alzahra }[id];
  if (build) build(b, root);
  else {
    for (const side of sides) booth(b, side * 6.28, 0, 4.73);
    b.box('utConcrete', 0, 4.2, 0, 16.75, 2.33, 2.02);
    plaque(
      root,
      0,
      5.35,
      1.026,
      13.88,
      1.68,
      id === 'atu' ? 'دانشگاه علامه طباطبائی' : 'دانشگاه صنعتی خواجه نصیرالدین طوسی',
      id === 'atu' ? 'ALLAMEH TABATABA’I UNIVERSITY' : 'K. N. TOOSI UNIVERSITY OF TECHNOLOGY',
      '#173753',
      '#fffdf0',
    );
  }
  b.finish(root);
  for (const m of root.children) if (m.isMesh && !m.material.transparent) m.castShadow = true;
  const lights = sides.map((side) => {
    const light = new T.PointLight(id === 'aut' ? 0xe5f1ff : 0xffe6a3, 0, 13, 1.6);
    const x = side * (id === 'ut' ? 7.78 : 5.48);
    light.position.set(x, 1.76 + height(...world(s, x, 3)) - root.position.y, 4.04);
    root.add(light);
    return light;
  });
  return (x, z, sky) => {
    const d = Math.hypot(s.x - x, s.z - z);
    root.visible = d < 338;
    for (const l of lights) {
      l.visible = d < 62 && sky !== 'day';
      l.intensity = sky === 'sunset' ? 14 : 36;
    }
    if (id === 'aut') {
      const dark = sky !== 'day';
      mats.autRed.color.setHex(dark ? 0xff132b : 0x29221e);
      mats.autGreen.color.setHex(dark ? 0x16ff91 : 0x29221e);
      mats.autWhite.color.setHex(dark ? 0xfff9f2 : 0x29221e);
    }
  };
}
