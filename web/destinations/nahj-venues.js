import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { Garden, both, point } from './nahj-park.js';
import { cafes } from './nahj-plan.js';

const { sin, cos, PI } = Math, tau = PI * 2;

function table(b, x, z, shade, game) {
  const y = height(x, z);
  b.rod('slate', [x, y - 0.21, z], [x, y + 0.91, z], 0.13, 0.07);
  b.disc('umber', x, z, y + 0.89, 0.83, 0.83, 0.096, 10);
  for (const s of both) {
    const u = x + s * 1.08, h = height(u, z);
    b.rod('slate', [u, h - 0.17, z], [u, h + 0.5, z], 0.11, 0.079, 5);
    b.disc('bronze', u, z, h + 0.47, 0.32, 0.32, 0.07, 8);
    b.disc('ivory', x + 0.51 * s, z, y + 0.99, 0.14, 0.14, 0.03, 7);
    b.lathe('honey', x + 0.51 * s, z, y + 1.01, [[0.08, 0], [0.061, 0.081], [0.083, 0.18]], 7);
  }
  if (game) {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++)
      b.floor((i + j) % 2 ? 'slate' : 'ivory', x + (i - 3.5) * 0.082, z + (j - 3.5) * 0.082,
        0.082, 0.082, y + 0.994);
    for (let i = 0; i < 8; i++) for (const s of both)
      b.lathe(s > 0 ? 'red' : 'teal', x + (i - 3.5) * 0.082, z + s * 0.23, y + 1,
        [[0.034, 0], [0.014, 0.057], [0.028, 0.09], [0, 0.103]], 5);
  } else {
    b.rod('ivory', [x, y + 0.98, z], [x, y + 3.21, z], 0.039);
    const p = i => [x + 1.91 * cos(i * PI / 6), y + 2.45 + 0.11 * (i % 2), z + 1.91 * sin(i * PI / 6)];
    for (let i = 0; i < 12; i++)
      b.quad(i % 2 ? 'ivory' : shade, p(i), p(i + 1), [x, y + 3.15, z], [x, y + 3.15, z]);
  }
  b.land.floor('shadow', x, z, 4.7, 4.7, 0.152);
}

export function cafe(b, id) {
  const [x, z, w, en, fa, style] = cafes[id];
  const key = { sea: 'teal', rose: 'cherry', game: 'plum', sun: 'orange', wood: 'earth' }[style];
  const y = height(x, z + 3), long = w >= 6, bays = long ? 5 : 3;
  const heavy = id > 5;
  b.land.floor('pavers', x, z + 3, 2 * w + 3.8, 15, 0.08, 3.8);
  b.box('nahjStone', x, y - 4.2, z, w * 2, 5.19, 6);
  b.box('umber', x, y + 0.94, z, w * 2, 2.92, 5.95);
  for (let i = 0; i < bays; i++) {
    const a = x + w * ((i * 2 + 1) / bays - 1), r = w / bays;
    b.box(i % 2 ? 'teal' : 'slate', a, y + 1.1, z + 2.98, 2 * r - 0.16, 2.03, 0.09);
    b.box('bronze', a, y + 1.01, z + 3, 2 * r, 0.115, 0.64);
    for (let j = -2; j <= 2; j++)
      b.box('goldLight', a + j * r * 0.36, y + 2.61, z + 3.035, 0.14, 0.41, 0.025);
    b.rod('light', [a, y + 3.24, z + 3.83], [a, y + 2.52, z + 3.83], 0.025);
    b.lathe(key, a, z + 3.83, y + 2.43, [[0.22, 0], [0.13, 0.24], [0, 0.3]], 8);
    b.disc('light', a, z + 3.83, y + 2.395, 0.19, 0.19, 0.025, 8);
    if (heavy || style === 'wood') {
      for (let j = -3; j <= 3; j++)
        b.box('bronze', a + j * r * 0.3, y + 3.28, z + 3.2, 0.11, 0.24, 4.7);
      b.rod('earth', point(a - r, z + 4.83, -0.15), [a - r, y + 3.42, z + 4.83], 0.145, 0.11);
      if (!i) b.box('umber', x, y + 3.21, z + 4.83, w * 2 + 0.7, 0.165, 0.2);
    } else {
      for (const s of both) {
        const u = a + s * 0.5 * r;
        const shade = s > 0 ? 'ivory' : key;
        b.quad(shade, [u - r / 2, y + 3.52, z + 2.9], [u + r / 2, y + 3.52, z + 2.9],
          [u + r / 2, y + 2.98, z + 4.9], [u - r / 2, y + 2.98, z + 4.9]);
        b.box(shade, u, y + 2.72, z + 4.9, r, 0.265, 0.05);
      }
    }
  }
  b.box(key, x, y + 3.71, z, w * 2 + 0.66, 0.64, 6.63);
  b.box('ivory', x, y + 4.34, z, w * 2 + 0.84, 0.13, 6.79);
  b.panel(x, y + 4.03, z + 3.42, Math.min(5.8, w * 1.16), fa, en, 0,
    style === 'game' ? '#502751' : style === 'sea' ? '#095058' : '#643827');
  for (const s of both) {
    const u = x + s * w * 0.7, v = z + 7;
    if (id !== 5) table(b, u, v, key, style === 'game');
    b.blooms(x + s * (w - 0.38), z + 3.97, 0.87, s > 0 ? 'honey' : 'rose');
    b.land.floor('lampPool', u, z + 4, 10, 10, 0.165);
    if (heavy) {
      for (let j = 0; j < 3; j++) b.land.tree(x + s * (w + 1.75), z - 2 + j * 6, 8 + j, 'cypress');
      b.lantern(x + s * w, z + 10);
    }
  }
}

function cupola(b, x, y, z, r, colour = 'azure') {
  const profile = [[0.87, 0], [1, 0.29], [1.01, 0.53], [0.9, 0.83],
    [0.67, 1.13], [0.34, 1.37], [0.12, 1.61], [0, 1.83]];
  b.lathe('faience', x, z, y, [[r * 0.9, -1.03], [r * 0.9, 0.15]], 24);
  b.lathe(colour, x, z, y, profile.map(([a, h]) => [a * r, h * r]), 36);
  const p = (t, [a, h]) => [x + a * r * cos(t), y + h * r, z + a * r * sin(t)];
  for (let i = 0; i < 16; i++)
    for (let j = 1; j < profile.length; j++)
      b.rod(i % 2 ? 'jade' : 'honey', p(i * PI / 8, profile[j - 1]), p(i * PI / 8, profile[j]), 0.046, 0.038, 4);
  b.lathe('honey', x, z, y + 1.65 * r, [[0.24,0],[0.06,0.65],[0.22,0.83],[0,1.56]], 10);
}

// 0 = mosque; 1 = riverside prayer hall; 2 = Punak shrine, seen from north.
export function hall(b, id) {
  const [x, z, w, d, h, fa, en] = [
    [-5169,-6378,7,11,8.2,'مسجد بوستان نهج‌البلاغه','Nahj al-Balagheh Mosque'],
    [-5246,-4839,6.5,8,5.2,'نمازخانه','Prayer Hall'],
    [-5346.7,-7366,4.8,4.9,6.2,'عینعلی و زینعلی','Eynali & Zeynali'],
  ][id];
  const s = id ? -1 : 1, v = z + s * d, y = height(x, v);
  b.land.floor('sidewalk', x, v + s * 3, w * 2 + 3, 15, 0.083, 4);
  b.box('nahjStone', x, y - 3, z, w * 2, h + 3, 2 * d);
  b.box('faience', x, y + h - 0.81, z, w * 2 + 0.1, 0.73, 2 * d + 0.08);
  b.box('ivory', x, y + h, z, w * 2 + 0.45, 0.33, 2 * d + 0.49);
  const crest = y + h + 1.72;
  b.box('teal', x, y - 0.74, v + s * 0.13, 5.96, crest - y + 0.81, 0.72);
  b.box('faience', x, y - 0.52, v + s * 0.57, 5.44, crest - y + 0.22, 0.25);
  b.box('umber', x, y - 0.76, v + s * 0.76, 3.95, 4.01, 0.2);
  for (let i = -10; i < 10; i++) {
    const u = i * 0.19, a = u + 0.19;
    const cap = t => y + 3.12 + (h - 3.28) * Math.sqrt(1 - Math.abs(t / 1.91));
    b.quad('slate', [x+u,y+3,v+s*0.88], [x+a,y+3,v+s*0.88],
      [x+a,cap(a),v+s*0.88], [x+u,cap(u),v+s*0.88]);
    beam(b, 'honey', [x+u,cap(u),v+s*0.92], [x+a,cap(a),v+s*0.92], 0.12, 0.12);
  }
  for (const t of both) {
    b.box('honey', x + t * 1.93, y - 0.44, v + s * 0.92, 0.13, 3.83, 0.12);
    b.box('bronze', x + t * 0.78, y - 0.42, v + s * 0.905, 1.49, 3.2, 0.11);
    for (let j = 0; j < 4; j++)
      b.box('umber', x + t * (0.25 + 0.356 * j), y - 0.32, v + s * 0.97, 0.18, 2.97, 0.053);
    for (let j = -2; j <= 2; j++) {
      const m = x + t * (w + 0.045), n = z + j * d * 0.36;
      b.box('teal', m, y + 1.45, n, 0.16, h - 2.8, d * 0.24);
      b.box('goldLight', m + t * 0.1, y + 1.65, n, 0.06, h - 3.2, d * 0.17);
      b.box('umber', m + t * 0.17, y + 1.6, n, 0.064, h - 3.1, 0.09);
    }
    if (!id) {
      const a = x + t * 5.65, u = v - 1.22;
      b.lathe('ivory', a, u, y, [[0.98,-1],[0.77,11.4],[1.23,12],[0.63,12.5],[0.55,14.4]], 14);
      b.lathe('faience', a, u, y, [[0.97,9.3],[0.93,11.7]], 14);
      b.disc('light', a, u, y + 12.1, 1.11, 1.11, 0.16, 14);
      cupola(b, a, y + 14.86, u, 0.62);
    }
    b.blooms(x + t * (w - 1), v + s * 2.48, 1.31);
    b.lantern(x + t * w, v + s * 5);
  }
  if (id === 1) {
    for (let i = -6; i <= 6; i++)
      b.box('teal', x + i, y + h + 0.42, z, 0.165, 0.18, 2 * d + 0.7);
  } else cupola(b, x, y + h + 1.15, z, id ? 3.25 : 5.24, id ? 'teal' : 'azure');
  b.panel(x, crest - 0.89, v + s * 0.82, 5.12, fa, en, id ? PI : 0, '#103a62');
  b.land.floor('lampPool', x, v + s * 2, 14, 14, 0.159);
}

export function memorial(b) {
  const x = -5168, z = -6327, y = height(x, z);
  b.land.floor('sidewalk', x, z, 14, 18, 0.095, 3);
  b.box('nahjStone', x, y - 1.23, z, 4.86, 1.84, 2.97);
  for (const s of [-1, 0, 1]) {
    b.box('slate', x + s * 1.53, y + 0.62, z, 1.2, 0.17, 2.42);
    b.blooms(x + s * 1.53, z - 1.81, 0.57);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * PI / 4;
    const start = [x + 4.5 * cos(a), y + 3.51, z + 4.5 * sin(a)];
    b.rod('ivory', point(start[0], start[2], -0.15), start, 0.22, 0.155);
    for (let j = 1; j <= 7; j++) {
      const p = (t, r) => [x + r * cos(a + t * 0.22), y + 3.51 + t * t * 4.26, z + r * sin(a + t * 0.22)];
      const r = t => 4.5 * (1 - 0.93 * t);
      b.rod('ivory', p((j - 1) / 7, r((j - 1) / 7)), p(j / 7, r(j / 7)), 0.22, 0.21, 6);
    }
  }
  b.panel(x, y + 3.68, z + 4.22, 3.92, 'شهدای گمنام', 'Unknown Martyrs', 0, '#16483b');
  b.disc('light', x, z, y + 7.72, 0.57, 0.57, 0.25);
  b.land.floor('lampPool', x, z, 13, 13, 0.173);
}

export function cinema(b) {
  const x = -5170, z = -6487, y = height(x, z);
  b.land.floor('pavers', x, z, 14, 13, 0.099, 3);
  b.box('cobalt', x, y - 2.24, z, 8.6, 8.32, 8);
  for (let i = 0; i < 3; i++)
    b.box(i === 1 ? 'nahjLed' : 'red', x, y + 3.55 + 0.54 * i, z, 9.9 - i * 0.4, 0.32, 9.46 - i * 0.3);
  b.box('slate', x, y - 0.8, z + 3.98, 4.2, 4.2, 0.22);
  for (let j = 0; j < 19; j++) {
    b.box('light', x - 4.5 + j * 0.5, y + 3.68, z + 4.8, 0.14, 0.14, 0.12);
    b.box('light', x - 5, y + 3.68, z - 4.5 + j * 0.5, 0.14, 0.14, 0.12);
  }
  // Film reel seen from the west promenade.
  const face = (a, v, r, m) => b.rod(m, [x - 4.6, y + a, z + v], [x - 4.9, y + a, z + v], r, r, 16);
  face(2, 0, 1.66, 'steel');
  for (let i = 0; i < 6; i++) face(2 + sin(i * PI / 3), cos(i * PI / 3), 0.42, 'goldLight');
  for (const t of both) {
    b.panel(x - (t > 0 ? 4.45 : 0), y + 5.77, z + (t > 0 ? 0 : 4.14),
      6.42, 'سینما شش بعدی', '6D  CINEMA', t > 0 ? -PI / 2 : 0, '#78203a');
  }
  b.land.floor('lampPool', x - 2, z + 5.2, 16, 16, 0.164);
}

// A rotating observation wheel with independently levelled passenger baskets.
export function fair(b) {
  const x = -5243, z = -4912, y = height(x, z) + 9.35;
  b.land.floor('pavers', x + 6, z + 3, 31, 26, 0.085, 4);
  const hub = new T.Group(), wheel = new Garden(hub);
  hub.position.set(x, y, z);
  b.parent.add(hub);
  const pos = (a, r, k) => [cos(a) * r, sin(a) * r, k];
  for (const s of both) {
    for (const t of both)
      b.rod('ivory', point(x + t * 5.8, z + s * 3.71, -0.5), [x, y, z + s * 1.42], 0.35, 0.217);
    for (let i = 0; i < 36; i++) {
      const p = (r, j = 0) => pos(tau * (i + j) / 36, r, s * 0.94);
      wheel.rod('teal', p(6.7), p(6.7, 1), 0.153, 0.153, 6);
      wheel.rod('light', p(5.86), p(5.86, 1), 0.06, 0.06, 4);
      if (!(i % 3)) {
        wheel.rod('orange', p(0.1), p(6.67), 0.096, 0.064, 5);
        wheel.rod('ivory', p(1.42), p(6.68, 3), 0.054, 0.042, 4);
      }
    }
  }
  wheel.paint();
  b.rod('slate', [x, y, z - 1.83], [x, y, z + 1.83], 0.56);
  b.ball('honey', x, y, z + 1.87, 0.87, 0.87, 0.3);
  const g = new Garden(new T.Group());
  g.box('white', 0, -1.67, 0, 1.56, 0.77, 1.6);
  g.box('white', 0, -0.16, 0, 1.74, 0.145, 1.71);
  for (const s of both) for (const t of both)
    g.box('ivory', s * 0.68, -1.13, t * 0.76, 0.065, 1.1, 0.085);
  g.box('light', 0, -0.95, 0.81, 1.51, 0.09, 0.034);
  g.paint();
  const matrix = new T.Matrix4(), tint = new T.Color();
  const cars = g.parent.children.map(mesh => {
    const instances = new T.InstancedMesh(mesh.geometry, mesh.material, 12);
    instances.position.copy(hub.position);
    instances.boundingSphere = new T.Sphere(new T.Vector3(), 9);
    if (mesh.material.vertexColors)
      for (let i = 0; i < 12; i++)
        instances.setColorAt(i, tint.setHex([0xff5542,0xfabf34,0x27adce,0x58dcc4][i % 4]));
    b.parent.add(instances);
    return instances;
  });
  b.motion.push(t => {
    hub.rotation.z = t * 0.000123;
    for (let i = 0; i < 12; i++) {
      matrix.makeTranslation(...pos(i * PI / 6 + hub.rotation.z, 6.7, 0));
      for (const car of cars) car.setMatrixAt(i, matrix);
    }
    for (const car of cars) car.instanceMatrix.needsUpdate = true;
  });
  const u = -5229, v = -4903, h = height(u, v) + 0.94;
  b.disc('teal', u, v, h - 3.2, 4.9, 4.9, 3.76, 24);
  b.disc('ivory', u, v, h + 0.58, 4.81, 4.81, 0.17, 24);
  b.disc('bronze', u, v, h + 0.7, 1.06, 1.06, 4.34, 18);
  for (let i = 0; i < 16; i++) {
    const p = j => [u + 5 * cos((i + j) * PI / 8), h + 4.21, v + 5 * sin((i + j) * PI / 8)];
    const cap = [u, h + 6.47, v];
    b.quad(i % 2 ? 'cherry' : 'ivory', p(0), p(1), cap, cap);
    beam(b, 'honey', p(0), p(1), 0.18, 0.36);
    if (i % 2) continue;
    const a = u + 3.54 * cos(i * PI / 8), d = v + 3.54 * sin(i * PI / 8);
    b.rod('honey', [a,h+0.74,d], [a,h+5,d], 0.049);
    b.ball(i % 4 ? 'azure' : 'rose', a, h + 1.5, d, 0.76, 0.44, 0.42, 7);
    b.ball('ivory', a + 0.49, h + 1.94, d, 0.34, 0.42, 0.31, 7);
  }
  b.sign(-5238, -4898, 'شهربازی نهج‌البلاغه', 'Phase 2  ·  Funfair', -0.52, 4.5);
  for (const i of [-5254,-5245,-5222]) b.lantern(i, -4899, 4.4);
}

export function bilino(b) {
  b.land.floor('pavers', -5237, -6021, 29, 27, 0.09, 3);
  // Little crawler cranes, two hydraulic cylinders, boom, stick and teeth.
  for (const [x, z, s] of [[-5235,-6026,1],[-5244,-6017,-1]]) {
    const y = height(x, z);
    for (const j of both) {
      b.box('iron', x, y - 0.46, z + j, 4.61, 1.35, 0.75);
      for (let k = -4; k <= 4; k++)
        b.box('metal', x + k * 0.49, y + 0.09, z + j * 1.36, 0.29, 0.64, 0.15);
    }
    b.disc('slate', x, z, y + 0.77, 1.33, 1.33, 0.48, 12);
    b.box('honey', x, y + 1.18, z, 4, 1.17, 2.37);
    b.box('teal', x, y + 2.27, z + 0.5, 1.66, 1.46, 1.23);
    b.box('honey', x, y + 3.73, z + 0.5, 1.88, 0.17, 1.49);
    for (const j of both) b.box('slate', x + j * 0.82, y + 2.29, z + 1.13, 0.13, 1.46, 0.08);
    const p = (u, v, w = -0.52) => [x + u * s, y + v, z + w];
    const ls = [[0.55,2],[2.65,4.91],[4.57,5.66],[5.74,1.35]];
    for (let j = 1; j < ls.length; j++) {
      const a = p(...ls[j - 1]), c = p(...ls[j]);
      b.rod('orange', a, c, 0.35, 0.25, 6);
      b.ball('slate', ...c, 0.32, 0.32, 0.42, 7);
    }
    for (const [a, c] of [[[1.65,1.95],[2.66,4.79]],[[3.12,5.47],[4.8,5.96]]]) {
      b.rod('steel', p(...a, -0.18), p(...c, -0.18), 0.093);
      b.rod('slate', p(...a, -0.18), p((a[0]+c[0])/2, (a[1]+c[1])/2, -0.18), 0.15);
    }
    b.box('bronze', x + 5.45 * s, y + 0.38, z - 0.56, 1.21, 1.13, 1.32);
    for (let j = -2; j <= 2; j++)
      b.rod('earth', p(5, 0.47, -0.55 + j * 0.26), p(4.44, 0.25, -0.55 + j * 0.26), 0.17, 0.04, 5);
  }
  b.sign(-5227, -6013, 'شهربازی بیلینو', 'BILINO', -0.49, 4.4);
  for (let i = 0; i < 8; i++) {
    const x = -5247 + 3 * i;
    b.box(i % 2 ? 'ivory' : 'orange', x, height(x,-6034) - 0.32, -6034, 2.96, 1.04, 0.49);
  }
}
