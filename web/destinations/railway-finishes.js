import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { angle, origin } from './railway-plan.js';
import { groundGroup } from '../terrain.js';

// Keep all the destination plates, clocks, carriage glazing and station
// lettering in one texture. The board is an illustrative, not live, timetable.
const services = [
  ['Mashhad', 'مشهد', '17:40', 1], ['Yazd', 'یزد', '18:05', 1],
  ['Qom', 'قم', '18:25', 2], ['Tabriz', 'تبریز', '19:10', 3],
  ['Shiraz', 'شیراز', '19:30', 3], ['Rasht', 'رشت', '20:15', 4],
];
const tiles = {};
function lettering(c) {
  const navy = '#122d46', amber = '#ffc66a', cream = '#fff8de', blue = '#164578';
  function tile(id, x, y, w, h, bg) {
    tiles[id] = [(x + 2) / 1024, 1 - (y + h - 2) / 1024,
      (x + w - 2) / 1024, 1 - (y + 2) / 1024];
    c.setTransform(1, 0, 0, 1, x, y);
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
  }
  function text(str, x, y, size, color, width, font = 'Inter') {
    c.fillStyle = color;
    c.font = `bold ${size}px ${font}, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(str, x, y, width);
  }
  tile('board', 0, 0, 704, 352, '#0b1821');
  c.fillStyle = blue;
  c.fillRect(0, 0, 704, 60);
  text('DEPARTURES', 156, 31, 33, cream, 261);
  text('حرکت قطارها', 529, 31, 41, cream, 300, 'Vazir');
  for (const [i, [en, fa, time, platform]] of services.entries()) {
    const y = 84 + 46 * i;
    c.fillStyle = i % 2 ? '#202f40' : '#101e2b';
    c.fillRect(0, y - 22, 704, 44);
    text(time, 72, y, 34, amber, 125, 'monospace');
    text(en.toUpperCase(), 258, y, 27, cream, 207);
    text(fa, 462, y, 35, amber, 171, 'Vazir');
    text(`P ${platform}`, 630, y, 32, '#80e7d2', 106);
  }
  tile('clock', 704, 0, 320, 320, '#263746');
  c.translate(160, 160);
  c.beginPath();
  c.arc(0, 0, 148, 0, tau);
  c.fillStyle = cream;
  c.fill();
  c.fillStyle = navy;
  for (let i = 0; i < 60; i++) {
    const hour = !(i % 5);
    c.fillRect(hour ? -5 : -1.5, -140, hour ? 10 : 3, hour ? 25 : 10);
    c.rotate(tau / 60);
  }
  text('تهران', 0, -67, 25, navy, 87, 'Vazir');
  c.rotate(5.5 * tau / 12);
  c.fillRect(-6, -85, 12, 100);
  c.rotate(0.5 * tau / 12);
  c.fillRect(-4, -114, 8, 131);
  c.rotate(1.7);
  c.fillStyle = '#d0392a';
  c.fillRect(-2, -125, 4, 154);
  for (const [id, x, y, w, fa, en, bg, ink] of [
    ['station', 0, 352, 512, 'ایستگاه راه‌آهن تهران', 'TEHRAN  RAILWAY  STATION', navy, cream],
    ['taxi', 512, 352, 256, 'تاکسی', 'TAXI', '#ffc746', navy],
    ['exit', 768, 352, 256, 'خروج', 'EXIT   •   METRO', '#086257', cream],
    ['tickets', 0, 480, 256, 'فروش بلیت', 'TICKETS', blue, cream],
    ['food', 256, 480, 256, 'چای و قهوه', 'TEA   •   COFFEE', '#883932', cream],
    ['baggage', 512, 480, 256, 'توشه', 'BAGGAGE', navy, amber],
    ['way', 768, 480, 256, 'سکوها', 'PLATFORMS  →', blue, cream],
  ]) {
    tile(id, x, y, w, 128, bg);
    text(fa, w / 2, 42, 60, ink, w - 24, 'Vazir');
    text(en, w / 2, 96, 30, ink, w - 29);
  }
  for (const [i, [en, fa]] of services.entries()) {
    tile(en, i * 168, 608, 168, 96, navy);
    text(fa, 84, 31, 42, amber, 145, 'Vazir');
    text(en.toUpperCase(), 84, 72, 22, cream, 142);
  }
  for (let i = 0; i < 5; i++) {
    tile('p' + i, 128 * i, 704, 128, 128, blue);
    text('سکو', 64, 24, 30, cream, 109, 'Vazir');
    text(`${i + 1}`, 64, 83, 79, cream, 110);
  }
  tile('rail', 640, 704, 192, 128, cream);
  text('راه‌آهن', 96, 41, 52, blue, 167, 'Vazir');
  text('R  A  I', 96, 95, 37, blue, 162);
  tile('cab', 832, 704, 192, 128, navy);
  text('۱۵۰۶', 96, 36, 44, cream, 166, 'Vazir');
  text('1506', 96, 93, 46, cream, 166);
  for (let i = 0; i < 4; i++) {
    tile('window' + i, i * 256, 832, 256, 192, '#101f2a');
    const gradient = c.createLinearGradient(0, 0, 0, 183);
    gradient.addColorStop(0, '#112435');
    gradient.addColorStop(0.45, i === 3 ? '#f3bd75' : '#628192');
    gradient.addColorStop(1, '#162734');
    c.fillStyle = gradient;
    c.fillRect(7, 7, 242, 178);
    c.fillStyle = '#182531';
    for (const x of [48, 182]) {
      c.fillRect(x - 25, 143, 62, 42);
      if (i !== 1 && x === (i === 0 ? 48 : 182)) {
        c.beginPath();
        c.arc(x + 4, 113, 24, 0, tau);
        c.fill();
        c.fillRect(x - 5, 130, 23, 16);
      }
    }
    for (let j = 0; j < (i === 1 ? 17 : 5); j++) {
      c.fillStyle = j % 2 ? '#deb987' : '#b59268';
      c.fillRect(7 + 7 * j, 9, 7, 172);
      c.fillRect(242 - 7 * j, 9, 7, 172);
    }
    c.fillStyle = '#b7d7e71f';
    c.beginPath();
    c.moveTo(65, 8); c.lineTo(151, 8); c.lineTo(61, 182); c.lineTo(9, 182);
    c.fill();
    c.fillStyle = '#222f37';
    c.fillRect(7, 49, 242, 6);
  }
}

// Four metres across, eight sleeper spacings along. The rails themselves
// are separate raised geometry, so the train wheels meet a real railhead.
function ballast(c, w, h) {
  let state = 79;
  const rnd = () => (state = state * 16807 % 2147483647) / 2147483647;
  c.fillStyle = '#7b736b';
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 17500; i++) {
    c.fillStyle = ['#8b847b', '#a0988b', '#504943', '#6a6865', '#615749'][i % 5];
    c.fillRect(w * rnd(), h * rnd(), 2 + rnd() * 5, 2 + rnd() * 4);
  }
  for (let i = 0; i < 8; i++) {
    const x = 32 + i * 64;
    c.fillStyle = '#282525';
    c.fillRect(x - 15, 83, 31, 346);
    c.fillStyle = i % 3 ? '#a19383' : '#877667';
    c.fillRect(x - 13, 85, 24, 342);
    for (const y of [164, 348]) {
      c.fillStyle = '#3a3028';
      c.fillRect(x - 11, y - 24, 22, 48);
      c.fillStyle = '#aea79b';
      for (const sign of [-1, 1]) c.fillRect(x - 3, y + sign * 18 - 3, 6, 6);
    }
  }
}

export function finishes() {
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    signs: new T.MeshBasicMaterial({ map: graphic(1024, 1024, lettering), side: T.DoubleSide }),
    sleepers: lambert(0xffffff, graphic(512, 512, ballast)),
  };
}

// Flat finishes, including the dozens of small enamel and upholstery colours,
// share one vertex-coloured draw. Textured surfaces still use shared materials.
const colors = new Map();
export class RailBatch extends Plaza {
  constructor(surface = false) {
    super({});
    // Terrain splitting interpolates UVs, not vertex colours. Keep flat
    // colours on the ground as separate shared materials through that pass.
    this.surface = surface;
  }
  quad(key, a, b, c, d, u, v, offset) {
    const flat = key[0] === '#' || (mats[key]?.isMeshLambertMaterial && !mats[key].map);
    if (!flat || this.surface) return super.quad(key, a, b, c, d, u, v, offset);
    if (!colors.has(key)) colors.set(key, (mats[key]?.color ?? new T.Color(key)).toArray());
    const rgb = colors.get(key);
    super.quad('paint', a, b, c, d);
    (this.parts.paint.tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
  }
  // Sign centre, width, height, normal in the island frame (+v by default).
  label(id, x, y, z, w, h, dx = 0, dz = 1) {
    const a = w * dz / 2, b = -w * dx / 2;
    this.wall('signs', [x - a, z - b], [x + a, z + b], y - h / 2, h);
    const [l, t, r, u] = tiles[id];
    this.parts.signs.uv.splice(-8, 8, l, t, r, t, r, u, l, u);
  }
  pieces(materials, emit) {
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      emit(g, materials[key] ?? mats[key], key);
    }
  }
  ground(root, materials, rotation = angle) {
    const group = new T.Group();
    group.position.set(origin[0], 0, origin[1]);
    this.pieces(materials, (g, m, key) => {
      const part = mesh(group, g.rotateY(-rotation), m);
      part.castShadow = !this.surface && key === 'paint';
    });
    const draped = this.surface ? group.children.map(m => m.material) : [mats.shadow, mats.lampPool];
    groundGroup(group, ...origin, draped);
    root.add(group);
  }
}
