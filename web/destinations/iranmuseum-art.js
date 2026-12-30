// One sheet for the two museums. The object illustrations are drawn for
// this walk, not scans of the originals. All rectangles are in canvas px.
import { graphic } from '../scenery.js';
import { both } from './iranmuseum-plan.js';

const captions = {
  entry: ['موزه دوران اسلامی', 'Museum of Islamic Archaeology and Art of Iran'],
  west: ['موزه ایران باستان', 'Ancient Iran   ·   Galleries'],
  east: ['باستان‌شناسی و هنر اسلامی ایران', 'Islamic Archaeology and Art'],
  garden: ['باغ موزه ملی ایران', 'National Museum Garden'],
  route: ['ایران باستان       •       دوران اسلامی', '←  Ancient Iran      •      Islamic Art  →'],
  gate: ['محراب در بهشت', 'Gate of Paradise   ·   Qom   ·   1333'],
  jug: ['تنگ مشبک دوپوسته', 'Openwork jug   ·   Gorgan'],
  luster: ['سفال زرین‌فام', 'Lustreware   ·   Kashan'],
  metal: ['فلزکاری سلجوقی', 'Seljuq metalwork   ·   11th–12th c.'],
  star: ['اسطرلاب برنجی', 'Brass astrolabe   ·   1162'],
  stucco: ['گچ‌بری', 'Carved stucco'],
  folio: ['تالار قرآن', 'Quran Hall   ·   Baysonghor folio'],
  plates: ['سفالینه‌های نیشابور', 'Painted bowls   ·   Nishapur'],
  glass: ['شیشه‌گری گرگان', 'Glass vessels   ·   Gorgan'],
  blue: ['چینی آبی و سفید', 'Blue and white   ·   Safavid'],
  tiles: ['کاشی معرق', 'Mosaic tiles   ·   Timurid'],
  apadana: ['سرستون آپادانا', 'Bull capital   ·   Persepolis'],
  relief: ['نقش برجسته بارعام', 'Royal audience   ·   Persepolis'],
  gold: ['جام زرین', 'Gold beaker   ·   Marlik'],
  bull: ['گاو سفالین مارلیک', 'Terracotta bull   ·   Marlik'],
  spout: ['سفال لوله‌دار', 'Spouted vessels   ·   Iron Age'],
  goat: ['جام شهر سوخته', 'Burnt City   ·   Five views of a leap'],
  pottery: ['سفال منقوش', 'Painted pottery   ·   Bronze Age'],
  halls: ['تالارهای ایران باستان', 'Pottery   ·   Persepolis'],
};
export const tiles = {
  niche: [0, 0, 512, 768], page: [512, 0, 512, 768],
  dial: [1024, 0, 512, 512], bowl: [1536, 0, 512, 512],
  arabesque: [1024, 512, 1024, 256], leap: [0, 768, 1280, 256],
  silk: [1280, 768, 768, 256],
  bird: [0, 1792, 256, 256], stars: [256, 1792, 768, 256],
};
Object.keys(captions).forEach((key, j) => {
  tiles[key] = [(j % 4) * 512, 1024 + Math.floor(j / 4) * 128, 512, 128];
});

const tau = Math.PI * 2;
const gold = '#eabc70', lapis = '#173965', mint = '#5bccbd', umber = '#5c3126';
function ring(c, r, color, width, x = 0, y = 0) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, 0, tau); c.stroke();
}
function flower(c, x, y, r, a, b) {
  c.save();
  c.translate(x, y);
  for (let i = 0; i < 8; i++) {
    c.rotate(tau / 8);
    c.fillStyle = i % 2 ? a : b;
    c.beginPath();
    c.moveTo(0, 0); c.quadraticCurveTo(-r * .48, r * .64, 0, r);
    c.quadraticCurveTo(r * .48, r * .64, 0, 0); c.fill();
  }
  c.fillStyle = gold; c.beginPath(); c.arc(0, 0, r * .17, 0, tau); c.fill();
  c.restore();
}
function scroll(c, x, y, w, h, bg, ink, n) {
  c.fillStyle = bg; c.fillRect(x, y, w, h);
  c.strokeStyle = gold; c.lineWidth = 3; c.strokeRect(x, y, w, h);
  c.save(); c.translate(x, y + h / 2);
  const step = w / n;
  for (let i = 0; i < n; i++) {
    c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(step / 3, h * .53, step * .67, -h * .53, step, 0);
    c.stroke(); flower(c, step * .5, 0, h * .41, ink, gold);
    c.translate(step, 0);
  }
  c.restore();
}
function niche(c) {
  c.fillStyle = '#725234'; c.fillRect(0, 0, 512, 768);
  for (let j = 0; j < 19; j++) for (let i = 0; i < 13; i++)
    flower(c, 16 + i * 40, 25 + j * 40, 21, '#cb9e60', '#b9894d');
  for (const [x, y, w, h] of [[12, 12, 488, 78], [110, 340, 292, 44], [189, 536, 134, 22]]) {
    scroll(c, x, y, w, h, '#344664', '#b8dbdb', 8);
    for (const k of both) {
      c.save(); c.translate(k < 0 ? x + h : x + w, y + h); c.rotate(Math.PI / 2);
      scroll(c, 0, 0, 760 - y - h, h, '#946a42', lapis, 10); c.restore();
    }
    const r = (w - h * 2) / 2;
    const base = y + h + r * .9;
    c.beginPath(); c.moveTo(256 - r, base + r * .5); c.lineTo(256 - r, base);
    c.lineTo(256, base - .65 * r); c.lineTo(256 + r, base); c.lineTo(256 + r, base + r * .5);
    for (const [ink, scale] of [[gold, .3], [lapis, .26], ['#bf8640', .16]]) {
      c.lineWidth = r * scale; c.strokeStyle = ink; c.stroke();
    }
    flower(c, 256, base + .13 * r, .51 * r, '#ffe4ab', '#46818e');
  }
  for (let i = 0; i < 10; i++) {
    c.fillStyle = '#25140866'; c.fillRect(0, 13 + 75 * i, 512, 2);
  }
}
function page(c) {
  c.fillStyle = '#bd925d'; c.fillRect(0, 0, 512, 768);
  c.fillStyle = '#f3ddb0'; c.fillRect(18, 12, 476, 744);
  c.strokeStyle = umber; c.lineWidth = 1.8;
  for (const p of [32, 38, 48, 65]) c.strokeRect(p, p, 512 - p * 2, 768 - p * 2);
  for (const y of [44, 626]) scroll(c, 44, y, 424, 98, lapis, mint, 6);
  c.fillStyle = '#3e251e'; c.textAlign = 'center';
  c.font = '44px serif'; c.direction = 'rtl';
  const lines = [
    'بسم الله الرحمن الرحيم', 'الحمد لله رب العالمين', 'الرحمن الرحيم', 'مالك يوم الدين',
    'إياك نعبد وإياك نستعين', 'اهدنا الصراط المستقيم', 'صراط الذين أنعمت عليهم',
    'غير المغضوب عليهم ولا الضالين',
  ];
  lines.forEach((s, j) => {
    c.fillStyle = j === 0 ? '#923c21' : '#261e1d'; c.fillText(s, 256, 187 + 58 * j, 350);
    for (const x of [51, 461]) flower(c, x, 178 + 58 * j, 15, lapis, '#ac5228');
  });
}
function dial(c) {
  c.translate(256, 256);
  c.fillStyle = '#534326'; c.fillRect(-256, -256, 512, 512);
  for (let i = 0; i < 8; i++) ring(c, 232 - 29 * i, '#c69154', 2);
  for (const k of both) {
    for (let d = 49; d < 256; d += 43) ring(c, Math.hypot(d, 147), '#c9b47d', 1.6, k * d, 0);
  }
  for (let j = 0; j < 9; j++) ring(c, 10 + 16 * j, gold, 1.4, 0, 71);
  ring(c, 223, '#3c2c24', 64); ring(c, 223, '#c99445', 59);
  ring(c, 168, gold, 7, 0, -22); ring(c, 209, umber, 2);
  c.fillStyle = umber; c.font = 'bold 24px serif'; c.textAlign = 'center';
  for (let i = 0; i < 144; i++) {
    c.rotate(tau / 144);
    c.fillRect(-1, -251, 2, i % 6 ? 14 : 42);
    if (i % 6 === 3) c.fillText(String(i / 6 + .5).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[+d]), 0, -215);
  }
  flower(c, 0, 0, 42, gold, lapis);
}
function bowl(c) {
  c.translate(256, 256);
  c.fillStyle = '#eed8a0'; c.fillRect(-256, -256, 512, 512);
  ring(c, 232, umber, 9);
  for (let i = 0; i < 24; i++) {
    c.rotate(tau / 24);
    c.beginPath(); c.moveTo(0, 36); c.lineTo(-23, 178);
    c.quadraticCurveTo(0, 271, 23, 178); c.closePath();
    c.fillStyle = i % 2 ? '#0d7b7a' : '#b4702c'; c.fill();
    c.lineWidth = 4; c.strokeStyle = '#38281c'; c.stroke();
    c.fillStyle = '#ffdf93'; c.fillRect(-3, 104, 6, 78);
  }
  flower(c, 0, 0, 76, '#087e70', umber);
}

// Slip-painted bird and stepped interlace, for the eastern end wall.
function bird(c) {
  c.fillStyle = '#edce90'; c.fillRect(0, 0, 256, 256);
  ring(c, 116, umber, 6, 128, 128); ring(c, 105, '#af5b26', 3, 128, 128);
  c.fillStyle = umber;
  c.beginPath(); c.moveTo(44, 104); c.lineTo(156, 129);
  c.bezierCurveTo(158, 109, 133, 64, 170, 61);
  c.lineTo(206, 80); c.lineTo(177, 82);
  c.bezierCurveTo(167, 127, 209, 157, 138, 178);
  c.lineTo(65, 155); c.lineTo(88, 142); c.fill();
  c.fillRect(138, 173, 5, 28); c.fillRect(125, 173, 5, 28);
  ring(c, 3, gold, 3, 164, 74);
  c.fillStyle = '#b3572e'; c.beginPath();
  c.moveTo(137, 151); c.lineTo(66, 68); c.quadraticCurveTo(155, 73, 137, 151); c.fill();
  flower(c, 110, 97, 17, gold, umber);
  flower(c, 75, 181, 14, umber, '#b3572e'); flower(c, 201, 111, 14, umber, '#b3572e');
}
function stars(c) {
  c.fillStyle = '#115260'; c.fillRect(0, 0, 768, 256);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
    c.save(); c.translate(64 + i * 128, 64 + j * 128);
    c.lineWidth = 3;
    for (let k = 0; k < 2; k++) {
      c.rotate(Math.PI / 4);
      c.fillStyle = (i + j) % 2 ? '#0c2862' : '#1a8796';
      c.fillRect(-43, -43, 86, 86);
      c.strokeStyle = '#ffeac5'; c.strokeRect(-43, -43, 86, 86);
      c.strokeStyle = gold; c.strokeRect(-49, -49, 98, 98);
    }
    flower(c, 0, 0, 30, gold, mint);
    c.restore();
  }
}

// The painted ibex reaches higher and higher into the tree. Reuse these
// five panels for the band on the cup and the changing frame on the wall.
function ibex(c, i) {
  c.fillStyle = '#e7bf83'; c.fillRect(0, 0, 256, 256);
  c.strokeStyle = umber; c.fillStyle = umber;
  c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(209, 219); c.lineTo(209, 37); c.stroke();
  for (const side of both) for (let j = 0; j < 4; j++) {
    const y = 64 + j * 29;
    c.beginPath(); c.moveTo(209, y); c.lineTo(209 + side * 32, y - 28);
    c.lineTo(209 + side * 25, y - 6); c.fill();
  }
  c.translate(79 + i * 6, 158 - i * 10);
  c.rotate(-.07 - i * .172);
  c.beginPath(); c.ellipse(0, 0, 46, 19, .06, 0, tau); c.fill();
  c.beginPath(); c.moveTo(7, -4); c.lineTo(55, -34); c.lineTo(45, 0); c.fill();
  c.beginPath(); c.ellipse(56, -29, 21, 10, .35, 0, tau); c.fill();
  c.beginPath(); c.moveTo(51, -33); c.bezierCurveTo(12, -106, -77, -46, -16, -24); c.stroke();
  for (const k of both) {
    c.beginPath(); c.moveTo(k * 35, -4); c.lineTo(k * 34 + 11, 27);
    c.lineTo(k * (22 + i * 7), 52 - (k > 0 ? i * 10 : 0));
    c.moveTo(k * 28, 1); c.lineTo(k * (40 + 7 * i), 47 - (k > 0 ? i * 12 : 0)); c.stroke();
  }
}
export function sheet() {
  return graphic(2048, 2048, c => {
    for (const [key, [x, y, w, h]] of Object.entries(tiles)) {
      c.save(); c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      if (captions[key]) {
        const [fa, en] = captions[key];
        c.fillStyle = '#112933'; c.fillRect(0, 0, w, h);
        c.strokeStyle = gold; c.lineWidth = 2; c.strokeRect(7, 7, 498, 114);
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.direction = 'rtl'; c.fillStyle = '#ffdc93'; c.font = 'bold 48px Vazir, sans-serif';
        c.fillText(fa, 256, 43, 470);
        c.direction = 'ltr'; c.fillStyle = '#fff6db'; c.font = 'bold 29px Inter, sans-serif';
        c.fillText(en, 256, 93, 474);
      } else if (key === 'leap') {
        for (let i = 0; i < 5; i++) {
          c.save(); c.translate(256 * i, 0); ibex(c, i); c.restore();
        }
      } else if (key === 'arabesque' || key === 'silk') {
        const red = key === 'silk';
        scroll(c, 0, 0, w, h, red ? '#9a4032' : lapis, red ? '#f6f1db' : mint, red ? 4 : 5);
        for (const y of [9, h - 43]) scroll(c, 0, y, w, 34, '#006c76', '#ffedca', 26);
      } else ({ niche, page, dial, bowl, bird, stars })[key](c);
      c.restore();
    }
  });
}
