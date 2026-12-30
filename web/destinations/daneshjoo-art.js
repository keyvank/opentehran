import { graphic } from '../scenery.js';
import { tau } from '../plaza.js';

// One print sheet for the pardeh, playbills, carpet, library and wayfinding.
export const sheets = {
  pardeh: [0, 0, 1024, 512], park: [1024, 0, 512, 512],
  bird: [1536, 0, 256, 512], puppet: [1792, 0, 256, 512],
  story: [0, 512, 1024, 128], booth: [0, 640, 1024, 128],
  books: [0, 768, 1024, 128], verse: [0, 896, 1024, 128],
  folio: [1024, 512, 512, 256], rain: [1024, 768, 512, 256],
  rug: [1536, 512, 512, 512],
};
const gold = '#ffc968', ivory = '#fff1cb', blue = '#122d49', red = '#ad2938', jade = '#187f83';
function oval(c, color, x, y, w, h = w, angle = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, tau);
  c.fill();
}
function type(c, text, x, y, size, w, color, fa = true) {
  c.font = `bold ${size}px ${fa ? 'Vazir' : 'Georgia, serif'}`;
  c.direction = fa ? 'rtl' : 'ltr';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = color;
  c.fillText(text, x, y, w);
}
function bloom(c, x, y, r, color) {
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    oval(c, i % 2 ? ivory : color, x + r * Math.cos(a), y + r * Math.sin(a), r, r * 0.39, a);
  }
  oval(c, gold, x, y, r * 0.8);
  oval(c, red, x, y, r * 0.42);
}

// The Simorgh flying towards the white-haired child in the Alborz.
function simorgh(c) {
  c.lineWidth = 3;
  c.strokeStyle = gold;
  const feather = (x, y, dx, dy, w, color) => {
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(dy, dx));
    const l = Math.hypot(dx, dy);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(l * 0.42, -w * 2, l * 0.42, -w, l, 0);
    c.bezierCurveTo(l * 0.59, w * 0.2, l * 0.31, w * 1.8, 0, 0);
    c.fillStyle = color;
    c.fill();
    c.stroke();
    oval(c, gold, l * 0.59, -w * 0.33, w * 0.67, w * 0.43);
    c.restore();
  };
  const tones = [red, '#ff8152', '#1dabb1', '#ecb236', '#24447b'];
  for (let i = 0; i < 9; i++)
    feather(472, 253, -325 - 15 * i, 182 - 32 * i, 37, tones[i % 5]);
  for (let i = 0; i < 8; i++)
    feather(510, 234, -275 + 47 * i, -109 - 15 * i + i * i * 0.85, 44, tones[i % 5]);
  oval(c, gold, 531, 226, 121, 62, -0.36);
  oval(c, red, 531, 226, 113, 56, -0.36);
  for (let i = 0; i < 7; i++)
    feather(546, 222, -264 + 52 * i, 40 + i * 37 - i * i * 3, 32, tones[i % 5]);
  for (let i = 0; i < 3; i++)
    feather(675, 147, -95 + i * 32, -40 - 23 * i, 13, red);
  oval(c, gold, 628, 183, 85, 38, -0.62);
  oval(c, '#f14b32', 627, 186, 78, 29, -0.62);
  feather(695, 159, 60, 53, 18, gold);
  oval(c, gold, 680, 155, 41);
  oval(c, jade, 680, 155, 37);
  oval(c, ivory, 690, 147, 15, 11);
  oval(c, blue, 695, 147, 7);
}

function scroll(c) {
  for (let i = 0; i < 123; i++)
    oval(c, gold, 30 + (i * 199) % 963, 22 + (i * 101) % 261, 1 + i % 3);
  oval(c, '#db9740', 815, 148, 88);
  oval(c, ivory, 815, 148, 79);
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    c.moveTo(0, 512);
    for (let i = 0; i <= 32; i++) {
      const y = 265 + 65 * j + 48 * Math.cos(i * 0.71 - j) + 32 * Math.sin(i * 1.7);
      c.lineTo(i * 32, y);
    }
    c.lineTo(1024, 512);
    c.fillStyle = ['#486493', '#439697', '#185461'][j];
    c.fill();
    c.strokeStyle = gold;
    c.lineWidth = 3;
    c.stroke();
  }
  for (const x of [70, 127, 927, 969]) oval(c, blue, x, 342, 22, x < 100 || x > 945 ? 130 : 91);
  simorgh(c);
  oval(c, '#eda130', 800, 383, 74, 37);
  oval(c, ivory, 793, 312, 36);
  oval(c, '#c17849', 788, 322, 31, 25);
  oval(c, blue, 772, 319, 4);
  oval(c, red, 798, 364, 58, 25, 0.29);
  oval(c, '#fbba89', 751, 332, 31, 10, 0.66);
  for (let j = 0; j < 34; j++) bloom(c, 86 + (j * 97) % 864, 423 + (j * 13) % 38, 6, '#ed4557');
}
function playbill(c, bird) {
  oval(c, gold, 128, 191, 105);
  if (bird) {
    c.save();
    c.translate(-30, 114);
    c.scale(0.33, 0.44);
    simorgh(c);
    c.restore();
  } else {
    for (const x of [63, 117, 184]) {
      c.fillStyle = ivory;
      c.fillRect(x, 20, 2, 210);
    }
    oval(c, blue, 123, 243, 44, 80, -0.3);
    oval(c, blue, 80, 218, 48, 12, 0.49);
    oval(c, blue, 154, 216, 50, 11, -0.74);
    oval(c, ivory, 108, 146, 41);
    oval(c, blue, 108, 122, 48, 22);
    for (const x of [93, 123]) oval(c, blue, x, 148, 6);
  }
  type(c, bird ? 'زال و سیمرغ' : 'خیمه‌شب‌بازی', 128, 378, 41, 216, ivory);
  type(c, bird ? 'NAQQĀLI' : 'PUPPETS', 128, 437, 30, 208, gold, false);
}

export function prints() {
  return graphic(2048, 1024, c => {
    const panel = (key, bg, draw) => {
      const [x, y, w, h] = sheets[key];
      c.save();
      c.translate(x, y);
      c.beginPath();
      c.rect(0, 0, w, h);
      c.clip();
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      draw();
      c.strokeStyle = gold;
      c.lineWidth = 4;
      c.strokeRect(9, 9, w - 18, h - 18);
      c.lineWidth = 2;
      c.strokeRect(15, 15, w - 30, h - 30);
      c.restore();
    };
    panel('pardeh', blue, () => scroll(c));
    panel('bird', '#113853', () => playbill(c, true));
    panel('puppet', '#8f1b3a', () => playbill(c, false));
    panel('park', '#065344', () => {
      type(c, 'بوستان', 256, 108, 57, 407, ivory);
      type(c, 'دانشجو', 256, 237, 129, 440, ivory);
      type(c, 'دانشجو', 256, 237, 122, 440, '#ff5044');
      type(c, 'DANESHJOO PARK', 256, 373, 42, 454, ivory, false);
      type(c, 'تهران  •  منطقه ۱۱', 256, 443, 31, 430, ivory);
    });
    for (const [key, bg, fa, en] of [
      ['story', red, 'نقالی شاهنامه  •  زال و سیمرغ', 'ZĀL & THE SIMORGH'],
      ['booth', blue, 'خیمه‌شب‌بازی', 'STRING PUPPET THEATRE'],
      ['books', '#144d56', 'کتابخانه عمومی دانشجو', 'DANESHJOO LIBRARY'],
      ['verse', blue, 'توانا بود هر که دانا بود', 'ز دانش دل پیر برنا بود'],
    ]) panel(key, bg, () => {
      type(c, fa, 751, 62, 56, 466, ivory);
      type(c, en, 276, 66, key === 'verse' ? 56 : 35, 428, gold, key === 'verse');
      bloom(c, 505, 64, 13, '#46cbce');
    });
    panel('rain', jade, () => {
      type(c, 'پردهٔ آب', 256, 83, 68, 420, ivory);
      type(c, 'RAIN CURTAIN', 256, 180, 39, 424, gold, false);
    });
    panel('folio', ivory, () => {
      c.save();
      c.translate(25, 46);
      c.scale(0.21, 0.32);
      simorgh(c);
      c.restore();
      c.fillStyle = '#c4894d';
      c.fillRect(254, 15, 4, 226);
      type(c, 'شاهنامه', 380, 64, 39, 188, red);
      type(c, 'توانا بود هر که دانا بود', 380, 126, 20, 195, blue);
      type(c, 'ز دانش دل پیر برنا بود', 380, 161, 20, 195, blue);
      type(c, 'فردوسی', 380, 205, 20, 196, jade);
    });
    panel('rug', '#922638', () => {
      c.fillStyle = blue;
      c.fillRect(27, 27, 458, 458);
      c.fillStyle = red;
      c.fillRect(73, 73, 366, 366);
      for (let j = 0; j < 10; j++) for (const p of [50, 462]) {
        bloom(c, p, 50 + 41 * j, 9, jade);
        bloom(c, 91 + 41 * j, p, 9, jade);
      }
      for (let x = 106; x < 440; x += 50)
        for (let y = 106; y < 440; y += 50) bloom(c, x, y, 7, '#17b7ab');
      for (const r of [74, 49, 32, 19]) bloom(c, 256, 256, r, r > 40 ? blue : jade);
    });
  });
}
