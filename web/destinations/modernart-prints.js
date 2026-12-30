import { graphic } from '../scenery.js';

// One plate per work, from the large paintings down to the bookshop postcards.
// The bottom of the same sheet holds the wall captions and wayfinding.
const labels = {
  summit: ['خط برف', 'Snow Line'],
  roof: ['بام‌های تهران', 'Tehran Rooftops'],
  reed: ['خوشنویسی باد', 'Handwriting of the Wind'],
  sun: ['مدار آفتاب', 'Solar Path'],
  tulip: ['لاله‌های شهر', 'City Tulips'],
  pool: ['آب و سایه', 'Water & Shade'],
  night: ['شب البرز', 'Alborz at Night'],
  loom: ['دار قالی', 'On the Loom'],
  air: ['نفس', 'Breath  /  Bronze'],
  flock: ['پرواز', 'Flight  /  Painted steel'],
  rain: ['باران', 'Rain  /  Aluminium'],
  letters: ['حروف', 'Letters  /  Brass'],
  wave: ['موج', 'Swell  /  Bronze'],
  garden: ['باغ مجسمه', 'SCULPTURE GARDEN'],
  hall: ['نگارخانه', 'GALLERY'],
  show: ['کوه و باد', 'MOUNTAIN & WIND'],
  cafe: ['تم‌کافه', 'TEM CAFÉ'],
  books: ['کتاب‌فروشی موزه', 'ART BOOKSHOP'],
  tower: ['حیاط نورگیرها', 'LIGHTWELL COURT'],
  print: ['چاپ و کارت‌پستال', 'PRINTS & CARDS'],
  desk: ['انتشارات موزه', 'TMoCA  /  EDITIONS'],
  tea: ['چای   قهوه   کیک', 'TEA   COFFEE   CAKE'],
  right: ['نگارخانه و کتاب‌فروشی', 'GALLERY  ·  BOOKS   →'],
  north: ['باغ مجسمه', '←   SCULPTURE GARDEN'],
};
const keys = Object.keys(labels);
const { cos, sin, PI } = Math;
const paper = '#f6e5bb', ink = '#121d31', red = '#e84025', blue = '#16438b', ochre = '#ffac22';

function paint(c, i) {
  let seed = 7 + i;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const rect = (color, ...p) => { c.fillStyle = color; c.fillRect(...p); };
  const disc = (color, x, y, r) => {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fillStyle = color;
    c.fill();
  };
  const field = (color, ...p) => {
    c.beginPath();
    for (let j = 0; j < p.length; j += 2) c.lineTo(p[j], p[j + 1]);
    c.fillStyle = color;
    c.fill();
  };
  rect([red, paper, '#eac89e', ink, '#e4b481', '#93d6c9', ink, '#8a1f25'][i], 0, 0, 384, 384);
  if (i === 0 || i === 6) {
    // Broken snow ribbons on a succession of knife-painted ridges.
    disc(i ? '#ffde8a' : '#ffba41', i ? 291 : 95, 92, 63);
    for (let j = 0; j < 5; j++) {
      const shade = (i ? ['#89789f', '#55659c', '#404579', '#242b52', '#070f28']
        : ['#f5d399', '#b37867', '#5a6788', '#2c4465', '#161f31'])[j];
      let a = 198 + 39 * j;
      for (let x = -30; x < 384; x += 30) {
        const b = 95 + j * 57 + 52 * rand() + Math.abs(x - 184) * 0.38 + 21 * sin(x / 32);
        field(shade, x, a, x + 31, b, x + 31, 384, x, 384);
        if (j < 3) {
          field('#fff4dd', x, a, x + 30, b, x + 12, (a + b) / 2 + 8, x + 17, a + 33);
          for (let k = 0; k < 8; k++) {
            const t = rand(), u = x + t * 30, v = a + t * (b - a);
            field('#fff8d990', u, v, u + 2, v, u - rand() * 20, v + rand() * 46);
          }
        }
        a = b;
      }
    }
    for (let j = 0; j < 300; j++)
      rect(j % 3 ? '#ffb547' : '#f6dbc4', rand() * 384, 325 + rand() * 59, rand() * 6, 2);
  } else if (i === 1) {
    disc('#d05a27', 247, 112, 80);
    for (let j = 0; j < 5; j++) for (let x = -25; x < 384; x += 42) {
      const y = 110 + 62 * j - rand() * 64;
      rect([blue, '#ae5a44', '#1d8289', '#c69957', ink][Math.floor(rand() * 5)], x, y, 42, 155);
      rect(ink, x, y - 2, 45, 4);
      if (j === 0) {
        rect(ink, x + 12, y - 42, 1, 44);
        rect(ink, x + 2, y - 28, 29, 1);
      }
      for (let k = 0; k < 4; k++)
        rect(k % 2 ? paper : ochre, x + 3 + k * 9, y + 9, 6, 14 + rand() * 19);
    }
  } else if (i === 2) {
    disc(red, 246, 122, 102);
    for (let j = 0; j < 11; j++) {
      const x = rand() * 285, y = 38 + rand() * 232;
      c.beginPath();
      c.moveTo(x, y + 87);
      c.bezierCurveTo(x + 190, y + 34, x - 170, y + 47, x + 107, y - 97);
      c.quadraticCurveTo(x - 15, y + 5, x + 72, y + 49);
      c.quadraticCurveTo(x + 74, y + 77, x, y + 87);
      c.fillStyle = j % 3 === 1 ? '#fff1cb' : ink;
      c.fill();
      disc(ink, x + 100, y + 78, 4 + rand() * 7);
    }
  } else if (i === 3) {
    c.translate(196, 203);
    for (let j = 0; j < 30; j++) {
      c.rotate(PI / 15);
      field(j % 3 ? '#2250ae' : paper, 7, 0, 187 - j * 3, 0, 164 - j * 3, 25);
    }
    disc(red, 0, 0, 67);
    disc(ochre, 21, -20, 32);
  } else if (i === 4) {
    for (let j = 0; j < 22; j++) {
      const x = rand() * 384, y = 60 + j * 13, v = 50 + rand() * 40;
      field(ink, x, y, x + 3, y, x + 15, 384, x - 17, y + v);
      field(j % 4 ? red : paper, x - 32, y - v, x - 7, y - 34, x, y - v,
        x + 7, y - 38, x + 34, y - v, x + 17, y - 4, x, y, x - 24, y - 9);
    }
  } else if (i === 5) {
    for (let j = 0; j < 61; j++) {
      c.beginPath();
      for (let x = -1; x < 388; x += 3)
        c.lineTo(x, j * 7 + 25 * sin(x / 52 + j * 0.19) + 10 * cos(x / 36));
      c.lineWidth = j % 3 ? 5 : 2;
      c.strokeStyle = [blue, '#00847e', paper, ink][j % 4];
      c.stroke();
    }
    disc(red, 132, 229, 39);
  } else {
    for (let j = -1; j < 9; j++) for (let k = 0; k < 10; k++) {
      const x = 48 * k + (j % 2 ? -24 : 0), y = j * 48;
      for (const r of [41, 28, 12]) field([blue, paper, ochre, ink, red][(r + k + j) % 5],
        x, y + r, x + r / 2, y, x, y - r, x - r / 2, y);
    }
  }
  // Dry-brush flecks, seeded identically on every copy of a print.
  for (let j = 0; j < 1450; j++)
    rect(j % 3 ? '#1f0a061b' : '#fffed83b', rand() * 384, rand() * 384, rand() * 9, 1 + rand());
}

export function printMap() {
  return graphic(1536, 1344, c => {
    for (let i = 0; i < 8; i++) {
      c.save();
      c.translate(i % 4 * 384, Math.floor(i / 4) * 384);
      c.beginPath();
      c.rect(0, 0, 384, 384);
      c.clip();
      paint(c, i);
      c.restore();
    }
    keys.forEach((key, i) => {
      const [fa, en] = labels[key];
      c.save();
      c.translate(i % 4 * 384, 768 + Math.floor(i / 4) * 96);
      c.fillStyle = i < 8 ? '#fff8ec' : i === 15 ? '#af2722' : '#18222d';
      c.fillRect(0, 0, 384, 96);
      c.fillStyle = i < 8 ? ink : '#fff1d2';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = 'bold 35px Vazir, sans-serif';
      c.direction = 'rtl';
      c.fillText(fa, 205, 31, 320);
      c.font = 'bold 21px Inter, sans-serif';
      c.direction = 'ltr';
      c.fillText(en, 205, 69, 318);
      for (let j = 0; j < 3; j++) {
        c.fillStyle = [red, ochre, '#57c6bf'][j];
        c.fillRect(14 + j * 6, 42 - j * 10, 5, 37);
      }
      c.restore();
    });
  });
}

// Numeric IDs denote canvases; names or "title0".."title7" select captions.
export function print(b, id, a, p, q, d) {
  const art = typeof id === 'number';
  const i = art ? id : id.startsWith('title') ? +id[5] : keys.indexOf(id);
  const h = art ? 384 : 96, x = i % 4 * 384, y = (art ? 0 : 768) + Math.floor(i / 4) * h;
  const u = (x + 4) / 1536, v = 1 - (y + h - 4) / 1344;
  const r = (x + 380) / 1536, t = 1 - (y + 4) / 1344;
  b.quad('print', a, p, q, d);
  b.parts.print.uv.splice(-8, 8, u, v, r, v, r, t, u, t);
}
