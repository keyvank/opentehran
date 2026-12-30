import { graphic } from '../scenery.js';
import { tau } from '../plaza.js';

const cream = '#fff1cb', ink = '#182431', gold = '#ffcb79';
const signs = [
  ['garden', 'باغ فردوس', 'FERDOWS  GARDEN'],
  ['viuna', 'کافه ویونا', 'C A F É    V I U N A', '#673320'],
  ['tea', 'چای  •  قهوه  •  کیک', 'TEA   /   COFFEE   /   CAKE', '#253e34'],
  ['cameras', 'دوربین‌های موزه سینما', 'CAMERAS   /   CINEMA MUSEUM'],
  ['camera', 'دوربین ۳۵ میلی‌متری', '35 mm  •  MOVIE CAMERA'],
  ['reels', 'دستگاه نمایش فیلم', 'FILM PROJECTOR'],
  ['sound', 'صدا و دوبله', 'SOUND  &  DUBBING'],
  ['desk', 'میز تدوین', 'EDITING  TABLE'],
  ['box', 'موزه سینمای ایران', 'CINEMA  MUSEUM  OF  IRAN', '#153c41'],
  ['ferdows', 'سینما فردوس', 'FERDOWS', '#712733'],
  ['tamadon', 'سینما تمدن', 'TAMADON', '#712733'],
  ['graph', 'سینماتوگراف', 'CINEMATOGRAPH', '#712733'],
  ['ticket', 'گیشه بلیت', 'TICKETS', '#712733'],
  ['screen', 'سینمای روباز باغ فردوس', 'GARDEN  SCREEN', '#712733'],
];
const posters = [
  ['rail', 'قطار سحر', 'DAWN TRAIN', '#087176', '#f69155'],
  ['moon', 'شبِ انار', 'POMEGRANATE NIGHT', '#45253e', '#e34b43'],
  ['tree', 'باد در باغ', 'GARDEN WIND', '#d96340', '#193d49'],
  ['bird', 'پرواز', 'FLIGHT', '#314c6c', '#edb753'],
];

function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function shape(c, color, ...points) {
  c.fillStyle = color;
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.closePath();
  c.fill();
}
function text(c, fa, en, x, y, size, w) {
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = cream;
  c.font = `bold ${size}px Vazir, sans-serif`;
  c.direction = 'rtl';
  c.fillText(fa, x, y, w);
  c.direction = 'ltr';
  c.fillStyle = gold;
  c.font = `bold ${size * 0.53}px Inter, sans-serif`;
  c.fillText(en, x, y + size * 0.89, w);
}
function bird(c, x, y, size, color) {
  shape(c, color, [x - size, y - size * 0.48], [x, y], [x + size, y - size * 0.6],
    [x + size * 0.25, y + size * 0.08], [x, y + size * 0.4]);
}
function print(c, [id, fa, en, bg, accent]) {
  c.fillStyle = bg;
  c.fillRect(0, 0, 256, 384);
  dot(c, 129, 128, 88, accent);
  if (id === 'rail') {
    shape(c, ink, [12, 160], [84, 105], [119, 142], [164, 87], [244, 180], [244, 257], [12, 257]);
    shape(c, cream, [115, 160], [131, 160], [82, 257], [45, 257]);
    shape(c, accent, [137, 160], [143, 160], [190, 257], [149, 257]);
  } else if (id === 'moon') {
    dot(c, 175, 76, 49, cream);
    for (let k = 0; k < 48; k++)
      dot(c, 118 + 10 * Math.sqrt(k) * Math.cos(2.4 * k), 142 + 10 * Math.sqrt(k) * Math.sin(2.4 * k),
        6, k % 5 ? '#9a2434' : gold);
    shape(c, bg, [86, 62], [64, 18], [110, 39], [149, 21], [125, 62]);
  } else if (id === 'tree') {
    for (let i = 0; i < 6; i++)
      shape(c, i % 2 ? ink : cream, [34 + i * 32, 250], [118 + i * 13, 30 + 16 * i],
        [73 + i * 31, 250]);
  } else {
    for (let i = 0; i < 6; i++) bird(c, 60 + i * 26, 217 - 31 * i, 19 + 6 * i, i % 2 ? ink : cream);
  }
  c.fillStyle = ink;
  c.fillRect(10, 268, 236, 106);
  text(c, fa, en, 128, 303, 41, 211);
  c.strokeStyle = cream;
  c.lineWidth = 3;
  c.strokeRect(10, 10, 236, 364);
}

// One sheet for all lettering and the original linocut-style film bills.
const rects = {};
const H = Math.ceil(signs.length / 2) * 128 + 384;
export function printMap() {
  return graphic(1024, H, c => {
    signs.forEach(([id, fa, en, bg], i) => {
      const x = i % 2 * 512, y = Math.floor(i / 2) * 128;
      rects[id] = [x, y, 512, 128];
      c.fillStyle = bg || ink;
      c.fillRect(x, y, 512, 128);
      c.strokeStyle = gold;
      c.lineWidth = 2;
      c.strokeRect(x + 7, y + 7, 498, 114);
      text(c, fa, en, x + 256, y + 43, 52, 460);
      for (const a of [23, 489]) dot(c, x + a, y + 64, 4, gold);
    });
    posters.forEach((p, i) => {
      rects[p[0]] = [256 * i, H - 384, 256, 384];
      c.save();
      c.translate(i * 256, H - 384);
      print(c, p);
      c.restore();
    });
  });
}

export function panel(b, id, x, y, z, w, h, angle = 0) {
  const [a, t, dx, dy] = rects[id];
  const point = (u, v) => [x + Math.cos(angle) * u, y + v, z - Math.sin(angle) * u];
  b.quad('print', point(-w / 2, -h / 2), point(w / 2, -h / 2), point(w / 2, h / 2), point(-w / 2, h / 2));
  const u = (a + 2) / 1024, U = (a + dx - 2) / 1024;
  const v = 1 - (t + dy - 2) / H, V = 1 - (t + 2) / H;
  b.parts.print.uv.splice(-8, 8, u, v, U, v, U, V, u, V);
}

// A tiny original short for the outdoor screen. The viaduct, passing train
// and birds have different cadences; only this small canvas changes in play.
export function dawnTrain(c, t) {
  c.fillStyle = '#e99368';
  c.fillRect(0, 0, 640, 320);
  dot(c, 413, 126 + 30 * Math.cos(t * 0.22), 84, '#ffe4a3');
  shape(c, '#bd645c', [0, 126], [114, 55], [212, 130], [349, 37], [514, 139],
    [590, 86], [640, 116], [640, 224], [0, 224]);
  shape(c, cream, [275, 87], [349, 37], [413, 77], [356, 65], [343, 78], [335, 65]);
  shape(c, '#623c54', [0, 74], [159, 151], [278, 112], [396, 186], [640, 106], [640, 243], [0, 243]);
  c.fillStyle = '#387780';
  c.fillRect(0, 217, 640, 103);
  for (let k = 0; k < 27; k++) {
    c.fillStyle = k % 2 ? '#fdb473' : '#79a59a';
    c.fillRect(343 + 87 * Math.sin(k * 73 + t * 1.7), 219 + k * 3, 32 + k, 1.7);
  }
  c.fillStyle = ink;
  c.fillRect(0, 201, 640, 17);
  for (let x = 0; x < 640; x += 80) {
    shape(c, ink, [x - 34, 217], [x + 34, 217], [x + 8, 239], [x + 8, 274], [x - 8, 274], [x - 8, 239]);
  }
  const lead = (t * 99 % 1130) - 74;
  for (let i = 0; i < 6; i++) {
    const x = lead - i * 64;
    c.fillStyle = ink;
    c.fillRect(x, 179, 62, 20);
    c.fillRect(x + 2, 198, 55, 4);
    c.fillStyle = i ? '#b2312b' : '#d79535';
    c.fillRect(x, 190, 62, 4);
    c.fillStyle = cream;
    for (let j = 0; j < 5; j++) c.fillRect(x + 5 + j * 11, 182, 8, 6);
  }
  for (let i = 0; i < 5; i++)
    bird(c, 625 - ((t * 39 + 43 * i) % 685), 60 + i * 9 + Math.cos(t * 2 + i) * 6, 12 - i, ink);
  for (let i = 0; i < 15; i++) {
    const x = i * 46 + 18 * Math.sin(i);
    shape(c, '#112333', [x - 60, 320], [x, 281 - 33 * Math.cos(i * 1.25)], [x + 60, 320]);
  }
  c.fillStyle = '#0a1720';
  c.fillRect(0, 0, 640, 14);
  c.fillRect(0, 300, 640, 20);
}
