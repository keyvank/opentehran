// One sheet for the whole city, including the old number plates. Keep a
// couple of texels inside each cell; windows and rails share the same cutout.
const row = (n, x, y, w, h, cols = n) => Array.from({ length: n }, (_, i) =>
  [x + (i % cols) * w, y + Math.floor(i / cols) * h, w, h]);

export const tiles = {
  plate: row(8, 0, 0, 128, 64),
  rail: row(2, 0, 64, 384, 192),
  fan: [768, 64, 256, 192],
  cooler: [0, 256, 192, 192],
  bell: [192, 256, 96, 192],
  meter: [288, 256, 160, 192],
  door: [448, 256, 128, 192],
  flowers: [576, 256, 256, 192],
  glass: [832, 256, 192, 192],
  rack: [0, 448, 384, 192],
  kilim: [384, 448, 192, 192],
  tank: [576, 448, 192, 192],
  fruit: [768, 448, 256, 192],
  trade: row(16, 0, 640, 256, 64, 4),
  cloth: row(4, 0, 896, 256, 92),
  hem: row(4, 0, 988, 256, 36),
};

export function detailQuad(batch, [x, y, w, h], a, b, c, d) {
  batch.quad('laneDetail', a, b, c, d, (w - 4) / 1024, (h - 4) / 1024, (x + 2) / 1024);
  const uv = batch.parts.laneDetail.uv;
  for (let i = uv.length - 7; i < uv.length; i += 2) uv[i] += 1 - (y + h - 2) / 1024;
}

// The first fourteen labels follow the merchandise in azadi/displays.webp,
// in reading order (see azadi/credits.txt). These are trades, not POI names.
const trades = [
  'میوه و تره‌بار', 'خشکبار', 'لوازم برقی', 'لوازم خانگی',
  'آبمیوه و بستنی', 'آبمیوه طبیعی', 'مواد غذایی', 'کیف و کفش',
  'لوازم بهداشتی', 'لوازم تحریر', 'سوپرمارکت', 'شیرینی‌سرا',
  'ابزار و یراق', 'لوازم یدکی', 'تعمیرگاه', 'خیاطی',
];

export function drawDetails(c) {
  const at = ([x, y, w, h], draw) => {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    draw();
    c.restore();
  };
  const box = (color, x, y, w, h) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const disk = (color, x, y, radius) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2);
    c.fill();
  };
  const stroke = (color, width, ...xy) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    c.stroke();
  };
  const label = (text, x, size, width) => {
    c.fillStyle = '#fffbea';
    c.direction = 'rtl';
    c.font = `700 ${size}px Vazir`;
    c.textAlign = 'center';
    c.fillText(text, x, size > 40 ? 48 : 42, width);
  };
  const dark = '#222a2e', cream = '#e9e1d1', brass = '#c9a264';
  tiles.plate.forEach((rect, i) => at(rect, () => {
    box('#164493', 0, 0, 128, 64);
    c.strokeStyle = '#fffae8';
    c.lineWidth = 2;
    c.strokeRect(7, 6, 114, 52);
    label((7 + i * 11).toLocaleString('fa-IR'), 64, 46, 96);
    for (const x of [13, 115]) disk('#ddd6b8', x, 32, 2.5);
  }));
  // Bent iron over basement lights in the Zanjani alley; lighter diagonal
  // lattice in the recessed balconies in the Alvand reference.
  tiles.rail.forEach((rect, i) => at(rect, () => {
    const iron = i ? '#e5dcc4' : '#26312f';
    for (let x = 0; x < 384; x += 64) {
      box(iron, x, 1, 6, 190);
      box(iron, x + 31, 16, 4, 160);
      stroke(iron, 5, x + 2, 96, x + 32, 24, x + 62, 96, x + 32, 168, x + 2, 96);
      if (!i) for (const side of [-1, 1]) {
        c.beginPath();
        c.ellipse(x + 32, 96 + side * 19, 16, 11, 0, 0, Math.PI * 2);
        c.stroke();
      }
      disk(i ? '#667e84' : brass, x + 32, 96, 6);
    }
    box(iron, 376, 1, 8, 190);
    for (const y of [0, 18, 168, 183]) {
      box(iron, 0, y, 384, y % 2 ? 10 : 8);
      box('#9c9886', 0, y + 1, 384, 2);
    }
  }));
  at(tiles.fan, () => {
    box('#928c7d', 0, 0, 256, 192);
    box('#e8e5d8', 6, 6, 244, 179);
    disk(dark, 98, 96, 80);
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5;
      c.fillStyle = '#424b52';
      c.beginPath();
      c.ellipse(98 + 41 * Math.cos(a), 96 + 41 * Math.sin(a), 40, 23, a + 0.41, 0, 2 * Math.PI);
      c.fill();
    }
    c.lineWidth = 2;
    c.strokeStyle = '#c6c2b9';
    for (let r = 16; r < 81; r += 7) {
      c.beginPath();
      c.arc(98, 96, r, 0, Math.PI * 2);
      c.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      stroke('#c6c2b9', 3, 98, 96, 98 + 80 * Math.cos(a), 96 + 80 * Math.sin(a));
    }
    disk('#babab0', 98, 96, 15);
    box('#abac9f', 189, 7, 3, 177);
    box('#297797', 199, 31, 42, 16);
    for (let y = 112; y < 169; y += 7) box('#6e7877', 201, y, 35, 3);
  });
  at(tiles.cooler, () => {
    box('#29798a', 0, 0, 192, 192);
    box('#6ebabf', 8, 14, 176, 158);
    for (const x of [16, 101]) for (let y = 24; y < 165; y += 9) {
      box('#164757', x, y, 75, 4);
      box('#aadfe1', x, y + 4, 75, 2);
    }
    box('#c8e1de', 0, 5, 192, 6);
    box('#87ced2', 0, 174, 192, 5);
  });
  at(tiles.bell, () => {
    box('#37383a', 0, 0, 96, 192);
    box('#c6c1b6', 8, 7, 80, 177);
    box('#38393b', 14, 13, 68, 51);
    disk('#87999c', 48, 37, 18);
    disk('#181a1b', 48, 37, 11);
    disk('#b5cfd7', 44, 34, 3);
    for (let y = 70; y < 96; y += 6) box('#3c4647', 25, y, 46, 3);
    for (let y = 103; y < 180; y += 19) {
      box('#55504d', 15, y, 44, 14);
      box(cream, 17, y + 2, 40, 10);
      disk(dark, 72, y + 7, 8);
      disk('#a9a69c', 72, y + 6, 6);
    }
  });
  at(tiles.meter, () => {
    for (const x of [46, 116]) stroke('#67635b', 13, x, 67, x, 14, 80, 14);
    box('#4f5553', 10, 52, 140, 136);
    box('#9eaca5', 15, 54, 130, 123);
    box('#576561', 33, 75, 94, 40);
    box('#252628', 38, 79, 84, 31);
    for (let x = 45; x < 120; x += 13) box(x > 98 ? '#dc5846' : cream, x, 86, 7, 15);
    disk('#607472', 80, 145, 22);
    disk('#c7cbc1', 80, 145, 17);
    stroke('#963d27', 4, 80, 145, 70, 138);
  });
  at(tiles.door, () => {
    box('#443e34', 0, 0, 128, 192);
    box('#d9cdb2', 7, 7, 114, 178);
    box('#384343', 15, 14, 98, 111);
    for (let x = 20; x < 113; x += 13) box('#c1b498', x, 15, 4, 109);
    box(cream, 11, 41, 107, 6);
    box('#2c3232', 34, 136, 60, 10);
    box('#b2a288', 35, 137, 58, 4);
    box('#524d45', 100, 112, 7, 19);
    box(brass, 88, 114, 20, 4);
  });
  at(tiles.glass, () => {
    box('#584e40', 0, 0, 192, 192);
    box('#b5b4aa', 5, 8, 182, 180);
    for (const x of [12, 100]) {
      box('#314047', x, 15, 80, 163);
      for (let j = 0; j < 80; j += 8) box(j % 16 ? '#798b91' : '#64777b', x + j, 63, 8, 114);
      box('#c3bda9', x, 55, 80, 8);
    }
    box('#e1d9c6', 0, 179, 192, 8);
  });
  // Two staggered terracotta pots. Use fixed distribution for the leaf sprays.
  at(tiles.flowers, () => {
    for (const x of [69, 187]) {
      box('#753c24', x - 38, 133, 76, 57);
      box('#c1673e', x - 34, 133, 56, 55);
      box('#dc8052', x - 46, 119, 92, 20);
      for (let i = 0; i < 31; i++) {
        const u = x + Math.sin(i * 5 + x) * 51, y = 121 - (i * 13 + x) % 86;
        stroke('#516f32', 4, x, 120, u, y);
        disk(['#3a652e', '#769641', '#244723'][i % 3], u, y, 13);
        if (i % 4 === 1) {
          disk('#b82438', u, y - 17, 14);
          disk('#f64e56', u - 5, y - 20, 8);
        }
      }
    }
  });
  at(tiles.rack, () => {
    for (const x of [24, 355]) box('#c4bcb0', x, 24, 6, 168);
    box('#f0e5c4', 9, 22, 366, 6);
    ['#f5f0d7', '#427c99', '#d2b88c', '#9d4c37'].forEach((color, i) => {
      const x = 34 + i * 80;
      box(color, x, 24, 74, 88 + (i % 3) * 19);
      for (let u = 4; u < 64; u += 14) box('#21232126', x + u, 24, 5, 88 + (i % 3) * 19);
      for (const u of [5, 57]) box('#c28c42', x + u, 15, 8, 20);
      for (const y of [0, 9]) box('#fff9ec88', x, 88 + (i % 3) * 19 + y, 74, 5);
    });
  });
  at(tiles.kilim, () => {
    box('#8d3122', 0, 0, 192, 182);
    for (let x = 5; x < 190; x += 7) box(cream, x, 182, 4, 10);
    for (const x of [6, 166]) {
      box('#18333e', x, 0, 20, 181);
      for (let y = 10; y < 179; y += 16) disk(brass, x + 10, y, 5);
    }
    for (const y of [4, 83, 162]) box(cream, 26, y, 140, 5);
    for (const x of [61, 131]) for (const y of [46, 124]) {
      stroke('#1a3444', 10, x, y - 28, x + 27, y, x, y + 28, x - 27, y, x, y - 28);
      stroke(brass, 6, x, y - 16, x + 15, y, x, y + 16, x - 15, y, x, y - 16);
      disk(cream, x, y, 5);
    }
  });
  at(tiles.tank, () => {
    box('#dddacf', 0, 0, 192, 192);
    for (const y of [8, 39, 139, 170]) {
      box('#a09d8f', 0, y, 192, 10);
      box('#fff9ed', 0, y, 192, 5);
    }
    box('#b6c1bf', 0, 94, 192, 6);
  });
  at(tiles.fruit, () => {
    for (const x of [0, 128]) for (const y of [0, 96]) {
      box('#433323', x, y + 19, 128, 75);
      for (let i = 0; i < 14; i++) {
        const u = x + 12 + i * 17 % 105, v = y + 17 + i * 31 % 40;
        const color = x ? (y ? '#7ea233' : '#c9472f') : (y ? '#df8b1c' : '#b6b942');
        disk('#68422b', u, v, 14);
        disk(color, u, v, 12);
        disk('#fff1aa99', u - 4, v - 4, 4);
      }
      for (const u of [3, 111]) box('#9c6d41', x + u, y + 25, 13, 67);
      for (const v of [56, 76]) box('#d3a66e', x + 3, y + v, 121, 15);
      box('#f9efcb', x + 47, y + 42, 40, 22);
      box('#31464b', x + 52, y + 50, 29, 4);
    }
  });
  tiles.trade.forEach((rect, i) => at(rect, () => {
    const colors = ['#176546', '#713c22', '#164f83', '#aa352a', '#b74926', '#286443', '#183a54', '#472c28'];
    box(colors[i % colors.length], 0, 0, 256, 64);
    for (const y of [6, 55]) box('#e9c076', 7, y, 242, 3);
    for (const x of [18, 238]) {
      stroke('#e9c076', 3, x, 20, x + 8, 32, x, 44, x - 8, 32, x, 20);
      disk(cream, x, 32, 3);
    }
    label(trades[i], 128, 34, 184);
  }));
  tiles.cloth.forEach((rect, i) => {
    const stripe = j => j % 2 ? '#f4e3bf' : ['#a63929', '#1d6660', '#416783', '#bd7733'][i];
    at(rect, () => {
      for (let j = 0; j < 16; j++) {
        box(stripe(j), j * 16, 0, 16, 92);
        box('#39171033', j * 16, 0, 2, 92);
      }
      box('#291c1944', 0, 0, 256, 13);
    });
    at(tiles.hem[i], () => {
      for (let j = 0; j < 16; j++) {
        disk(stripe(j), j * 16 + 8, 24, 8);
        box(stripe(j), j * 16, 0, 16, 24);
      }
      box('#291c1955', 0, 0, 256, 7);
    });
  });
}
