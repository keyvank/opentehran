// Ring 1: the book and cinema frontage on Enghelab, Vesal forecourt,
// and the two Nazari stops on Aboreyhan and Daneshgah.
import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh, polygon } from './scenery.js';
import { height, groundGroup } from './terrain.js';
import { beam, display, plaque } from './architecture.js';
import { sign, lamp } from './tarasht.js';
import { pedestrians } from './pedestrians.js';
import { streetFleet } from './traffic.js';
import { coreSites } from './enghelab-plan.js';

const pi = Math.PI;
const sides = [-1, 1];
function artwork(root, x, y, z, w, h, draw) {
  const map = graphic(1024, 512, draw);
  return mesh(
    root,
    new T.PlaneGeometry(w, h),
    lambert(0xffffff, map, { emissive: 0x9a8b7c, emissiveMap: map }),
    x,
    y,
    z,
  );
}
function sepideh(parent) {
  const root = new T.Group(),
    b = new Batch();
  root.position.set(-38.83, height(-38.83, -143.4) + 0.153, -143.4);
  root.rotation.y = 0.021;
  parent.add(root);
  // The mapped 19.16 m frontage widens into the auditorium behind it.
  const p = [
    [-9.58, 0],
    [9.58, 0],
    [9.38, -14.2],
    [8.46, -45.42],
    [-21.9, -36.96],
    [-14, -12.84],
  ];
  polygon(b, 'roof', p, 17.13, 4);
  for (let i = 1; i < p.length; i++) b.wall('cladding', p[i], p[(i + 1) % p.length], -2, 19.13, 5, 4);
  b.box('slate', 0, -1, -0.28, 19.12, 5.25, 0.62);
  const front = artwork(root, 0, 10.48, 0.078, 19.17, 13.43, (c, w, h) => {
    c.fillStyle = '#efe2d3';
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.22;
    c.drawImage(mats.stucco.map.image, 0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
    for (let i = 0; i < 94; i++) {
      c.fillStyle = i % 4 ? '#5544384b' : '#371e187e';
      c.beginPath();
      c.moveTo(0, i * 11);
      c.lineTo(w, i * 11 - 454);
      c.lineTo(w, i * 11 - 453);
      c.lineTo(0, i * 11 + 1);
      c.fill();
    }
    for (let i = 0; i < 3; i++) {
      const y = 386 + i * 19;
      for (const [a, t, color] of [
        [0, 429, '#00876d'],
        [429, 1024, '#057faa'],
      ]) {
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(a, y - a * 0.443);
        c.lineTo(t, y - t * 0.443);
        c.lineTo(t, y - t * 0.443 + 15);
        c.lineTo(a, y - a * 0.443 + 15);
        c.fill();
      }
      c.fillStyle = '#9f233e';
      c.beginPath();
      c.moveTo(206, 248 + i * 19);
      c.lineTo(429, 149 + i * 19);
      c.lineTo(429, 164 + i * 19);
      c.lineTo(206, 263 + i * 19);
      c.fill();
    }
    c.fillStyle = '#a72536';
    c.font = 'bold 114px serif';
    c.textAlign = 'center';
    c.direction = 'rtl';
    c.shadowColor = '#38202d';
    c.shadowOffsetY = 3;
    c.shadowBlur = 6;
    c.fillText('سپیده', 249, 121, 371);
  });
  front.material.emissiveIntensity = 0.1;
  b.box('red', 6.82, 3.8, 0.29, 0.45, 10.64, 0.55);
  b.box('metal', 0, 17.19, -0.24, 19.45, 0.12, 1.08);
  for (const x of [-5.64, 1.16, 6.12]) {
    b.box('iron', x, 7.23, 0.23, 0.62, 0.65, 0.56);
    for (let j = 0; j < 4; j++) b.box('metal', x, 7.31 + j * 0.136, 0.526, 0.47, 0.026, 0.031);
  }
  b.box('red', 0, 3.27, 0.53, 19.58, 1.73, 1.12);
  b.box('metal', 0, 5, 0.53, 19.7, 0.089, 1.25);
  artwork(root, 0, 4.14, 1.127, 19.45, 1.59, (c, w, h) => {
    c.fillStyle = '#981729';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffefd6';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.save();
    c.scale(1, 3.5);
    c.font = 'bold 48px Georgia, serif';
    c.fillText('CINEMA SEPIDEH', 213, 74, 398);
    c.font = 'bold 113px Vazir';
    c.direction = 'rtl';
    c.fillText('سینما سپیده', 727, 63, 526);
    c.restore();
  });
  for (let i = 0; i < 8; i++) {
    const x = -8.26 + i * 2.35;
    b.box('glass', x, -0.21, 0.074, 2.14, 3.41, 0.092);
    b.box(i === 3 || i === 4 ? 'red' : 'metal', x - 1.11, -0.15, 0.22, 0.11, 3.41, 0.18);
    if (i === 3 || i === 4) {
      for (const s of sides) b.box('red', x + 1.04 * s, 0, 0.24, 0.122, 2.84, 0.165);
      b.box('red', x, 2.78, 0.24, 2.23, 0.21, 0.17);
      b.box('steel', x + 0.81, 1.02, 0.36, 0.059, 0.67, 0.072);
    } else {
      // Illustrated mini-posters, rather than a single picture of a street.
      artwork(root, x, 1.64, 0.19, 1.81, 2.05, (c, w, h) => {
        c.fillStyle = ['#5d1018', '#112635', '#124651', '#764a39'][i % 4];
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#efac5d';
        c.beginPath();
        c.ellipse(664, 167, 245, 114, 0, 0, pi * 2);
        c.fill();
        c.fillStyle = '#14191b';
        for (let j = 0; j < 32; j++) c.fillRect(j * 32, 195 + ((j * i * 43) % 109), 34, 205);
        c.fillStyle = '#fcdfab';
        c.font = 'bold 96px Vazir';
        c.textAlign = 'center';
        c.fillText(
          ['پاییز', 'کوچه', 'سپیده', 'سحر', 'مهتاب', 'شب‌های تهران', 'آسمان', 'نور'][i],
          512,
          437,
          933,
        );
      });
    }
    b.box('light', x, 3.222, 0.82, 1.58, 0.045, 0.089);
  }
  plaque(
    root,
    -1.7,
    5.98,
    0.253,
    7.55,
    1.57,
    'اکران ویژه • سینما سپیده',
    'SPECIAL SCREENING',
    '#273047',
    '#fff2c6',
  );
  b.box('steel', -1.7, 5.1, 0.19, 7.8, 0.082, 0.28);
  b.finish(root);
  for (const m of root.children)
    if (m.material === mats.red || m.material === mats.cladding) m.castShadow = true;
}

function bookstore(parent) {
  const b = new Batch(),
    g = new T.Group();
  g.position.set(-57.45, height(-57.45, -142.78) + 0.13, -142.78);
  g.rotation.y = 0.041;
  parent.add(g);
  b.box('cladding', 0, -1, -6.32, 17.72, 13.51, 12.64);
  b.box('iron', 0, 0, 0.11, 17.45, 3.82, 0.33);
  b.box('glass', 0, 0, 0.32, 17.32, 3.1, 0.08);
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * 2.85;
    b.box('bronze', x - 1.415, -0.22, 0.42, 0.099, 3.48, 0.119);
    if (j === 3) continue;
    for (let k = 0; k < 6; k++) {
      b.box('umber', x, 0.26 + k * 0.396, 0.447, 2.69, 0.062, 0.36);
      for (let i = 0; i < 21; i++) {
        const key = ['teal', 'red', 'ivory', 'stoneRose', 'trainBlue', 'lemon', 'cherry'][
          (i * 3 + j + k * 2) % 7
        ];
        b.box(
          key,
          x - 1.19 + i * 0.119,
          0.326 + k * 0.396,
          0.489,
          0.108,
          0.239 + 0.071 * Math.sin(i * j + k),
          0.155,
        );
      }
    }
    b.box('light', x, 2.81, 0.49, 2.41, 0.045, 0.12);
  }
  plaque(g, 0, 3.47, 0.45, 17.54, 1.07, 'کتابفروشی افق', 'OFOQ BOOKSTORE', '#12453c', '#fff0b7');
  for (let i = 0; i < 2; i++) {
    const y = 4.75 + 3.46 * i;
    for (let j = 0; j < 7; j++) {
      const x = -7.26 + j * 2.42;
      b.box('glass', x, y, 0.04, 2.16, 2.18, 0.19);
      b.box('steel', x, y, 0.15, 0.067, 2.16, 0.045);
      b.box('cladding', x, y - 0.134, 0.17, 2.24, 0.148, 0.52);
    }
  }
  b.finish(g);
}
function vesal(b, root) {
  b.floor('walk', 52.1, -153.82, 11.44, 15.87, 0.157, 3.6);
  b.box('white', 52.16, 4.91, -153.9, 11.87, 0.78, 15.72);
  b.box('green', 52.16, 4.95, -153.9, 12, 0.54, 15.86);
  b.box('red', 52.16, 4.89, -153.9, 12.1, 0.108, 15.91);
  b.floor('cladding', 52.16, -153.9, 11.89, 15.76, 4.89, 3.45);
  b.box('curb', 52.6, 0.118, -153.1, 1.95, 0.236, 9.81);
  for (const z of [-156.82, -149.47]) {
    b.box('steel', 52.6, 0.304, z, 0.48, 4.79, 0.52);
    for (const x of [49.3, 55.22]) b.box('light', x, 4.795, z, 0.17, 0.082, 1.87);
    b.floor('lampPool', 52.6, z, 14, 14, 0.203);
  }
  for (const z of [-155.16, -151.31]) {
    b.box('white', 52.6, 0.35, z, 1.46, 1.99, 0.92);
    b.box('green', 52.6, 0.35, z, 1.48, 0.82, 0.96);
    b.box('iron', 52.6, 1.63, z, 1.51, 0.49, 0.95);
    for (const side of sides) {
      b.box('teal', 52.6 + 0.77 * side, 1.75, z, 0.035, 0.23, 0.72);
      b.box('iron', 52.6 + 0.84 * side, 0.61, z + 0.41, 0.048, 1.03, 0.057);
    }
  }
  plaque(root, 52.16, 5.27, -145.9, 5.1, 0.77, 'جایگاه سوخت وصال', 'VESAL', '#007342', '#fff');
  sign(root, b, 46.6, -142.48, 'وصال شیرازی', 'Vesal Shirazi', 0.23);
  sign(root, b, 72.34, -143.82, 'انقلاب اسلامی', 'Enghelab', -0.76);
}

function shelter(root, b, x, z, side) {
  const yaw = (side * pi) / 2;
  for (const v of [-2.64, 0, 2.64]) {
    b.box('rail', x - side * 0.66, 0.14, z + v, 0.11, 2.62, 0.11);
    b.box('steel', x, 2.6, z + v, 1.71, 0.123, 0.11);
  }
  b.box('glass', x - side * 0.68, 0.48, z, 0.065, 1.97, 5.31);
  b.box('teal', x, 2.74, z, 2.04, 0.19, 5.72);
  b.box('light', x, 2.66, z, 0.105, 0.052, 4.86);
  b.box('umber', x, 0.54, z, 0.51, 0.133, 4.03);
  for (const v of [-1.76, 1.76]) b.box('metal', x, 0.14, z + v, 0.27, 0.43, 0.12);
  b.box('rail', x, 1.08, z + 2.01, 0.75, 1.11, 0.048);
  plaque(root, x + 1.035 * side, 2.72, z, 5.65, 0.53, 'ایستگاه نظری', 'NAZARI', '#125655', '#fff', yaw);
  b.box('metal', x, 0.12, z - 3.52, 0.083, 3.05, 0.081);
  plaque(root, x + 0.078 * side, 2.88, z - 3.52, 1.41, 0.86, 'اتوبوس', 'BUS', '#13498b', '#fff', yaw);
  b.floor('lampPool', x, z, 9, 9, 0.215);
}

function streets(b, root, lanes) {
  // Keep the 2 carriageways distinct. Crosswalks have a break in the
  // green-and-yellow BRT rails at Qods and Vesal.
  const path = (a, t, width, holes = [], trees = true) => {
    const dx = t[0] - a[0],
      dz = t[1] - a[1],
      l = Math.hypot(dx, dz),
      c = dx / l,
      s = dz / l;
    const p = (u, v) => [a[0] + u * c - v * s, a[1] + u * s + v * c];
    b.road(a, t, width, 0.074, 'roadway');
    for (const side of sides) {
      const d = (width / 2 + 1.56) * side;
      const blocked = (u) => holes.some(([x, r]) => Math.abs(u - x) < r);
      for (let u = 0; u < l; u += 2) {
        if (blocked(u)) continue;
        const end = Math.min(l, u + 2);
        b.road(p(u, d), p(end, d), 3.12, 0.146, 'walk');
        const curb = (q) => {
          const [x, z] = p(q, (width / 2) * side);
          return [x, 0.14, z];
        };
        beam(b, u % 4 ? 'curbo' : 'curb', curb(u), curb(end), 0.189, 0.167);
        if (trees && u % 16 === 4 && !blocked(u + 2)) {
          const [x, z] = p(u, (width / 2 + 0.92) * side);
          if (
            Math.hypot(x - 18, z - 50) < 7 ||
            Math.hypot(x + 164, z - 48) < 7 ||
            Math.hypot(x - 31, z - 71) < 5 ||
            Math.hypot(x + 177, z - 69) < 5
          )
            continue;
          b.tree(x, z, 6.31 + 1.18 * Math.cos(u), 'plane', 0.164);
          if (u % 48 === 4) lamp(b, x, z, -s, c);
        }
      }
      for (let u = 3; u < l - 22; u += 35)
        lanes.push([...p(u, d + side * 0.54), ...p(u + 21, d + side * 0.54), 0.161]);
    }
  };
  path(
    [-238, -118.15],
    [238, -129.77],
    26.86,
    [
      [85, 10],
      [275, 18],
    ],
    false,
  );
  path([-153, -106], [-186, 185], 9.24, [
    [95, 6],
    [138, 6],
    [188, 7],
  ]);
  path([45, -110], [6.4, 185], 9.21, [
    [96, 7],
    [141, 6],
    [188, 7],
  ]);
  path([-238, 82.83], [230, 70.28], 7.11, [
    [63, 8],
    [105, 5],
    [259, 9],
    [337, 5],
    [416, 5],
  ]);
  for (const x of [-166, -142, 18, 53])
    for (let i = 0; i < 15; i++) {
      const z = -136.1 - 0.024 * x + 1.69 * i;
      b.floor('wear', x, z, 3.46, 0.596, 0.093);
    }
  for (let i = 0; i < 24; i++) {
    const u = -60 + i * 2.83;
    const p = (a, h) => [u + a, h, -123.86 - (u + a) * 0.024];
    for (const d of [0, 2.72]) b.box('rail', ...p(d, 0.074), 0.075, 1.06, 0.076);
    for (const h of [0.142, 1.1]) beam(b, 'rail', p(0, h), p(2.72, h), 0.073);
    for (let j = 0; j < 6; j++)
      beam(b, 'yellow', p(0.093 + j * 0.356, 0.986), p(0.61 + j * 0.356, 0.266), 0.038, 0.052);
    for (const h of [0.218, 1.01]) beam(b, 'yellow', p(0.073, h), p(2.61, h), 0.042);
  }
  for (const [i, [x, z]] of coreSites.slice(3).entries()) shelter(root, b, x, z, i ? -1 : 1);
  for (const [x, z, fa, en] of [
    [27, 70, 'ابوریحان', 'Aboreyhan'],
    [-168, 75, 'دانشگاه', 'Daneshgah'],
  ]) {
    sign(root, b, x, z, fa, en, 0.16);
    sign(root, b, x - 12, z + 11, 'وحید نظری', 'Vahid Nazari', -pi / 2);
  }
  for (const [x, z, w, yaw, fa, en] of [
    [16.2, 46.7, 10.21, pi / 2, 'کلینیک دندانپزشکی', 'DENTAL CLINIC'],
    [-161.65, 57.4, 10.48, -1.5, 'خدمات دانشجویی', 'COPY · PRINT'],
    [-175.6, 5.65, 7.15, 1.414, 'کافه گریز', 'CAFE GORIZ'],
  ]) {
    const s = Math.sin(yaw),
      c = Math.cos(yaw);
    const p = (u, v) => [x + u * c + v * s, z - u * s + v * c];
    display(b, p(-w / 2, 0.286), p(w / 2, 0.286), 0.21, 2.47, 8);
    for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) {
      const [a, t] = p(w * u, 0.33);
      b.box('metal', a, 0.12, t, 0.095, 3.44, 0.093);
    }
    const [a, t] = p(0, 0.41);
    plaque(root, a, 3.27, t, w, 0.98, fa, en, '#183856', '#fff', yaw);
  }
  for (const x of [-210, -186, -124, -88, 12, 123, 164, 203]) lamp(b, x, -138.24 - x * 0.024, 0, 1);
  for (const x of [-196, -115, -89, -68, -17, 9, 102, 151, 192, 224])
    b.tree(x, -109.09 - x * 0.024, 7.87, 'plane', 0.14);
  lanes.push(
    [-69, -140, -27, -141, 0.159],
    [-47, -141.27, 11, -142.19, 0.163],
    [19, 49, 19, 53, 0.17],
    [-166, 50, -166, 46, 0.159],
  );
}
export function enghelab(game) {
  let root, traffic, crowd;
  return (x, z, t) => {
    const active = Math.abs(x) < 542 && Math.abs(z) < 470;
    if (root) root.visible = active;
    if (!active) return false;
    if (!root) {
      root = new T.Group();
      root.name = 'Enghelab · Ring 1';
      game.scene.add(root);
      const b = new Batch(),
        ground = new T.Group(),
        lanes = [];
      root.add(ground);
      sepideh(root);
      bookstore(root);
      streets(b, ground, lanes);
      vesal(b, ground);
      b.finish(ground);
      groundGroup(ground, 0, 0, [mats.walk, mats.roadway, mats.wear, mats.lampPool, mats.shadow]);
      const line = (a, v, u, w) => new T.LineCurve3(new T.Vector3(a, 0, v), new T.Vector3(u, 0, w));
      traffic = streetFleet(
        root,
        game.streets.district.pool,
        game.software,
        [0, 0],
        [],
        [
          [line(-273, -108.2, 266, -121.4), 13, 0, 9.25],
          [line(276, -139.5, -261, -126.44), 13, 0, 10.25],
          [line(-267, -115.3, 270, -128.43), 2, 0, 8.48, true],
          [line(45, -108, 6, 185), 6, 1.3, 6.23],
          [line(-186, 185, -153, -106), 7, 1.12, 6.49],
          [line(-244, 83, 238, 70), 9, 1, 7.2],
        ],
      );
      pedestrians(root, [], lanes, [0, 0]).then((update) => {
        crowd = update;
        game.dirty = true;
      });
    }
    traffic.update(x, z, t, game.drive);
    crowd?.(x, z, t);
    return true;
  };
}
