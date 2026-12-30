// Original enamel nameplates, illustrated menus, textile and street signs.
// One atlas for the entire walk. The dishes also supply the vendors' colours.
import { graphic } from '../scenery.js';
import { tau } from '../plaza.js';

export const dishes = {
  kebab: [0xd6422d, 'جگر و کباب', 'CHARCOAL GRILL', 'جگر گوسفندی', 'Lamb liver', 'جوجه زعفرانی', 'Saffron chicken'],
  coffee: [0x00a89a, 'کافه سی تیر', 'SI TIR COFFEE', 'قهوه ترک', 'Turkish coffee', 'شیر قهوه', 'Café au lait'],
  falafel: [0xf8a719, 'فلافل آبادان سیتی', 'ABADAN CITY', 'فلافل تند', 'Spicy falafel', 'ساندویچ بندری', 'Bandari roll'],
  bandari: [0xf16a20, 'بندری', 'BANDARI', 'سمبوسه', 'Samosa', 'بندری تند', 'Spicy roll'],
  curry: [0xb62b63, 'مستر پاتوالیا', 'MR PATWALIA', 'کاری مرغ', 'Chicken curry', 'چای ماسالا', 'Masala chai'],
  gilani: [0x007e63, 'قاتوق کده', 'GHATOGH KADEH', 'باقلا قاتق', 'Fava bean stew', 'میرزا قاسمی', 'Smoked aubergine'],
  ash: [0x275993, 'آش و حلیم', 'ASH & HALEEM', 'آش رشته', 'Herb noodle soup', 'حلیم گندم', 'Wheat haleem'],
  juice: [0xe4314f, 'شربت‌خانه', 'SHARBAT BAR', 'خاکشیر', 'Khakshir', 'شربت به‌لیمو', 'Lemon verbena'],
  fruit: [0x9b2054, 'آب انار', 'POMEGRANATE', 'آب انار تازه', 'Fresh juice', 'انار دانه‌شده', 'Pomegranate cup'],
  chai: [0x036998, 'چای زغالی', 'SAMOVAR TEA', 'چای و نبات', 'Tea & rock candy', 'چای هل', 'Cardamom tea'],
  corn: [0xf09017, 'بلال داغ', 'ROAST CORN', 'بلال نمکی', 'Salted corn', 'بلال کره‌ای', 'Buttered corn'],
  ice: [0x19bda8, 'بستنی سنتی', 'BASTANI', 'بستنی زعفرانی', 'Saffron ice cream', 'فالوده شیرازی', 'Shirazi faloodeh'],
};
const keys = Object.keys(dishes);
export const tiles = [...keys, ...keys.map(k => `${k}-menu`), 'street', 'photo', 'rug', 'flowers', 'music'];
export const atlasRows = Math.ceil(tiles.length / 4);
const cream = '#fff2c7', red = '#b22238', gold = '#ffc13d', ink = '#102433';

function oval(c, colour, x, y, a, b = a, tilt = 0) {
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y, a, b, tilt, 0, tau);
  c.fill();
}

function icon(c, id) {
  oval(c, cream, 0, 0, 47);
  oval(c, ink, 0, 0, 42);
  if (id === 'ice') {
    c.fillStyle = '#e3944a';
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(16, 0); c.lineTo(1, 33); c.fill();
    oval(c, '#f68682', -12, -6, 12); oval(c, cream, 12, -6, 12); oval(c, gold, 0, -20, 13);
  } else if (['chai', 'coffee'].includes(id)) {
    oval(c, gold, 19, 5, 12); oval(c, ink, 19, 5, 8);
    oval(c, cream, -4, 5, 19, 16);
    c.fillStyle = cream; c.fillRect(-23, -5, 38, 11);
    oval(c, '#743624', -4, -5, 17, 4); oval(c, gold, -4, 23, 24, 3);
    for (const x of [-14, -4, 6]) oval(c, cream, x, -20, 2, 9, 0.33);
  } else if (['juice', 'fruit'].includes(id)) {
    oval(c, red, 0, 4, 28); oval(c, cream, 0, 4, 24);
    for (let i = 0; i < 21; i++) {
      const r = i < 14 ? 18 : 10;
      oval(c, i % 2 ? red : '#f64a42', r * Math.cos(i * 0.9), 4 + r * Math.sin(i * 0.9), 3.6);
    }
    oval(c, '#77db84', 9, -24, 13, 5, -0.5);
  } else if (['kebab', 'corn'].includes(id)) {
    c.rotate(0.52);
    for (const x of [-13, 0, 13]) {
      c.fillStyle = cream; c.fillRect(x - 1, -30, 2, 64);
      for (let i = -3; i <= 2; i++) {
        c.fillStyle = x === 13 || id === 'corn' ? gold : i === -3 ? '#f54438' : '#c16e42';
        c.fillRect(x - 5, i * 8, 10, 7);
      }
    }
  } else {
    oval(c, cream, 0, 0, 31); oval(c, '#c66426', 0, 0, 26);
    for (let i = 0; i < 6; i++) {
      c.rotate(tau / 6);
      oval(c, i % 2 ? gold : '#9ec45b', 0, 16, 7);
    }
    oval(c, '#fdecac', 0, 0, 10); oval(c, red, 0, 0, 6);
  }
}

function ornament(c, textile) {
  c.fillStyle = textile ? '#9a2434' : '#045c54'; c.fillRect(0, 0, 512, 128);
  for (const y of [5, 123]) for (let x = 0; x < 514; x += 16) {
    oval(c, x % 32 ? gold : cream, x, y, 4, 3);
  }
  for (let i = 0; i < 7; i++) {
    c.save(); c.translate(37 + 73 * i, 64);
    for (let k = 0; k < 8; k++) {
      c.rotate(tau / 8);
      if (textile) {
        c.fillStyle = k % 2 ? '#075664' : ink;
        c.fillRect(-10, -31, 20, 28);
        c.fillStyle = gold; c.fillRect(-4, -28, 8, 14);
      } else {
        oval(c, '#83cf87', 4, -25, 4, 11, 0.54);
        oval(c, i % 2 ? '#ff8b93' : cream, 0, -13, 6, 9);
      }
    }
    oval(c, gold, 0, 0, 9); oval(c, red, 0, 0, 5);
    c.restore();
  }
}

export function atlas() {
  return graphic(2048, atlasRows * 128, c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const text = (s, x, y, size, w, rtl, colour = cream) => {
      c.fillStyle = colour;
      c.direction = rtl ? 'rtl' : 'ltr';
      c.font = `700 ${size}px ${rtl ? 'Vazir' : 'Inter'}, sans-serif`;
      c.fillText(s, x, y, w);
    };
    for (const [i, id] of tiles.entries()) {
      c.save(); c.translate(512 * (i % 4), 128 * Math.floor(i / 4));
      const menu = id.endsWith('-menu');
      const [paint, fa, en, fa1, en1, fa2, en2] = dishes[id.split('-')[0]] || [];
      c.fillStyle = id === 'street' ? '#143f9f' : ink;
      c.fillRect(0, 0, 512, 128);
      if (paint && !menu) {
        c.fillStyle = `#${paint.toString(16).padStart(6, '0')}`;
        c.globalAlpha = 0.46;
        c.fillRect(0, 0, 512, 128); c.globalAlpha = 1;
      }
      c.lineWidth = 3; c.strokeStyle = paint ? gold : cream;
      c.beginPath(); c.roundRect(7, 7, 498, 114, 13); c.stroke();
      if (menu) {
        c.fillStyle = gold; c.fillRect(255, 17, 2, 94);
        for (const [x, a, b] of [[132, fa1, en1], [380, fa2, en2]]) {
          text(a, x, 44, 37, 220, true);
          text(b, x, 91, 24, 219, false, gold);
        }
      } else if (id === 'photo') {
        text('I', 56, 67, 87, 30, false);
        c.fillStyle = '#ff3b4e'; c.beginPath(); c.moveTo(132, 103);
        c.bezierCurveTo(32, 38, 113, 7, 132, 43);
        c.bezierCurveTo(151, 7, 232, 38, 132, 103); c.fill();
        text('TEHRAN', 338, 67, 80, 296, false);
      } else if (id === 'flowers' || id === 'rug') {
        ornament(c, id === 'rug');
      } else if (!paint) {
        text(id === 'music' ? 'موسیقی خیابانی' : 'خیابان سی تیر', 256, 43, 53, 465, true);
        text(id === 'music' ? 'LIVE  ·  TAR & DAF' : 'SI TIR STREET', 256, 94, 33, 466, false);
      } else {
        text(fa, 304, 43, 52, 363, true);
        text(en, 304, 94, 33, 362, false, '#ffe784');
        c.translate(64, 64); icon(c, id);
      }
      c.restore();
    }
  });
}

// Small, offset stone setts with bevelled edges.
export function setts() {
  return graphic(512, 512, c => {
    c.fillStyle = '#655e5a'; c.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 32; j++) for (let i = -1; i < 16; i++) {
      const x = 32 * i + (j % 2) * 16;
      const shade = Math.round(151 + 10 * Math.sin((i + 16) % 16 * 97 + j * 23));
      c.fillStyle = '#c9c1b6';
      c.beginPath(); c.roundRect(x, j * 16, 31, 15, 3); c.fill();
      c.fillStyle = `rgb(${shade},${shade - 6},${shade - 11})`;
      c.beginPath(); c.roundRect(x + 1, j * 16 + 1, 30, 14, 3); c.fill();
    }
  });
}
