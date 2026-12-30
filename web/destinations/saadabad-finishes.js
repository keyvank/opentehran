import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats } from '../scenery.js';
import { places } from './saadabad-plan.js';

const tau = Math.PI * 2;
function star(c, x, y, r, ink, n = 8) {
  c.fillStyle = ink;
  c.beginPath();
  for (let i = 0; i < 2 * n; i++) {
    const d = i % 2 ? r * 0.6 : r, a = tau * i / (2 * n);
    c.lineTo(x + d * Math.cos(a), y + d * Math.sin(a));
  }
  c.fill();
}

// Two columns, four rows. Leave a bleed around each cell for mipmaps.
function plates(c) {
  const labels = [
    ...places.map(([en, fa]) => [fa, en]),
    ['کاخ سبز', 'Green Palace  ↑'],
    ['خط و کتابت  •  مینیاتور', 'Mir Emad  ·  Behzad'],
    ['باغ سعدآباد', 'Palace Garden  ↑'],
  ];
  labels.forEach(([fa, en], i) => {
    c.save();
    c.translate(i % 2 * 512, Math.floor(i / 2) * 128);
    c.fillStyle = i === 1 ? '#3d393a' : i === 3 ? '#243b61' : '#0a413c';
    c.fillRect(0, 0, 512, 128);
    c.strokeStyle = '#d7b477';
    c.lineWidth = 2;
    c.strokeRect(7, 7, 498, 114);
    for (const x of [30, 482]) {
      star(c, x, 64, 15, '#f2ce86');
      star(c, x, 64, 9, '#893f2d');
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff6db';
    c.font = 'bold 43px Vazir, sans-serif';
    c.fillText(fa, 256, 43, 409);
    c.font = 'bold 25px Inter, sans-serif';
    c.fillStyle = '#ffdb91';
    c.fillText(en, 256, 91, 416);
    c.restore();
  });
}

// Mineral streaks broken at staggered joints, with a lighter dressed edge.
function masonry(c) {
  c.fillStyle = '#646858';
  c.fillRect(0, 0, 512, 512);
  let state = 1737;
  const rand = () => (state = state * 16807 % 2147483647) / 2147483647;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) {
    c.save();
    c.translate(i * 128 + (j % 2 ? 64 : 0), j * 64);
    c.beginPath();
    c.rect(0, 0, 126.9, 63.1);
    c.clip();
    c.fillStyle = ['#b2b499','#a5bba0','#8ca598','#b5b79e','#a6b29a','#bcb595'][Math.floor(rand() * 6)];
    c.fillRect(0, 0, 128, 64);
    for (let n = 0; n < 21; n++) {
      const y = rand() * 110 - 30, slope = rand() * 0.8 - 0.35;
      c.strokeStyle = ['#e7e2b663', '#506b623a', '#31495241', '#fee5b957'][n % 4];
      c.lineWidth = n % 3 ? rand() * 8 : 1;
      c.beginPath();
      for (let u = -5; u < 134; u += 4)
        c.lineTo(u, y + slope * u + Math.sin(u * 0.11) * 6 + rand() * 4);
      c.stroke();
    }
    c.fillStyle = '#fbf4d875';
    c.fillRect(0, 0, 128, 1.7);
    c.restore();
  }
}

// Repeated figure-eight scrolls over a blue-black reflection. Bars remain
// cool when the light behind them comes on.
function casement(c, mask) {
  const g = c.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0, mask ? '#eee5cb' : '#203638');
  g.addColorStop(0.65, mask ? '#bea374' : '#537174');
  g.addColorStop(1, mask ? '#281a1b' : '#241f21');
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 384);
  const bar = mask ? '#090807' : '#e5d7b7';
  for (let i = 0; i < 6; i++) {
    const x = 21.33 + i * 42.67;
    c.strokeStyle = mask ? bar : '#433b33';
    for (const w of [6, 3]) {
      c.lineWidth = w;
      if (w === 3) c.strokeStyle = bar;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, 384);
      for (const y of [63, 191, 319]) for (const s of [-1, 1]) {
        c.moveTo(x, y - 64);
        c.lineTo(x + 16 * s, y - 13);
        c.bezierCurveTo(x + 17 * s, y + 7, x - 5 * s, y - 9, x + 7 * s, y - 12);
        c.moveTo(x, y + 64);
        c.lineTo(x + 16 * s, y + 13);
        c.bezierCurveTo(x + 17 * s, y - 7, x - 5 * s, y + 9, x + 7 * s, y + 12);
      }
      c.stroke();
    }
  }
  c.fillStyle = bar;
  for (const y of [14, 122, 256, 366]) c.fillRect(0, y, 256, 5);
}

function mirror(c) {
  c.fillStyle = '#ba9461';
  c.fillRect(0, 0, 256, 256);
  for (let i = -1; i < 16; i++) for (let j = -1; j < 16; j++) {
    const x = i * 16, y = j * 16;
    for (let k = 0; k < 4; k++) {
      c.save();
      c.translate(x, y);
      c.rotate(k * Math.PI / 2);
      const tone = Math.floor(52 * Math.cos(i * 6.1 + j * 14 + k * 4.7));
      c.fillStyle = `rgb(${182 + tone},${176 + tone},${158 + tone})`;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(7.7, -7.7);
      c.lineTo(7.7, 7.7);
      c.fill();
      c.restore();
    }
    if ((i + j) % 4 === 0) star(c, x, y, 6, '#fff0b8');
  }
}
function rug(c) {
  c.fillStyle = '#8f2325';
  c.fillRect(0, 0, 384, 640);
  for (let i = 0; i < 8; i++) {
    c.lineWidth = 5;
    c.strokeStyle = ['#f9dca0','#1b3653','#10314f','#9f562b'][i % 4];
    c.strokeRect(5 * i, 5 * i, 384 - 10 * i, 640 - 10 * i);
  }
  for (let x = 16; x < 384; x += 32) for (let y = 16; y < 640; y += 32) {
    star(c, x, y, 13, '#f7d197');
    star(c, x, y, 9, x % 64 === y % 64 ? '#1f4664' : '#ad623c');
  }
  for (const y of [104, 320, 536]) {
    const scale = y === 320 ? 1 : 0.51;
    ['#f6d997','#0f3351','#237173','#eec57e','#721f21','#e89d5e','#133954'].forEach((col, i) =>
      star(c, 192, y, (158 - i * 22) * scale, col, 12));
  }
}
function flowers(c) {
  for (let i = 0; i < 3; i++) for (let j = 0; j < 35; j++) {
    const x = i * 192 + 16 + (j * 73 % 160), y = 28 + (j * 113 % 66) + j;
    c.strokeStyle = '#365837';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.sin(j) * 8, 192);
    c.stroke();
    c.fillStyle = j % 3 ? '#47743b' : '#7b9832';
    for (const s of [-1, 1]) {
      c.beginPath();
      c.ellipse(x + s * 5, y + 34, 6, 17, -s * 0.52, 0, tau);
      c.fill();
    }
    star(c, x, y, 12, j % 6 ? ['#ec3852','#ffc12d','#b147ac'][i] : '#fff1c5', 6);
    star(c, x, y, 4, '#ffd568');
  }
}

// Small, original pictures for the galleries: mountain orchards, night
// pavilions, cedar miniatures and three upright sheets of verse.
function pictures(c) {
  for (let i = 0; i < 12; i++) {
    c.save();
    c.translate(i % 4 * 256, Math.floor(i / 4) * 320);
    c.fillStyle = '#f9e2b1';
    c.fillRect(0, 0, 256, 320);
    for (const d of [6, 11, 20]) {
      c.strokeStyle = d === 11 ? '#b47928' : '#263c50';
      c.lineWidth = d === 20 ? 2 : 4;
      c.strokeRect(d, d, 256 - d * 2, 320 - d * 2);
    }
    c.beginPath();
    c.rect(24, 24, 208, 272);
    c.clip();
    if (i < 9) {
      c.fillStyle = ['#346787','#cea05e','#24395f','#91c2bc'][i % 4];
      c.fillRect(0, 0, 256, 320);
      c.fillStyle = '#ffdc85';
      c.beginPath();
      c.arc(62 + i * 47 % 135, 73, 24, 0, tau);
      c.fill();
      for (let j = 0; j < 6; j++) {
        c.fillStyle = ['#f4e3ba','#7596ab','#4e546e','#417875','#d29862','#904831'][j];
        c.beginPath();
        c.moveTo(0, 320);
        for (let x = 0; x <= 264; x += 12)
          c.lineTo(x, 113 + 31 * j + 31 * Math.sin(x / 39 + i + j * 0.5) + 10 * Math.cos(x * 0.11));
        c.lineTo(264, 320);
        c.fill();
      }
      if (i % 2) {
        c.fillStyle = '#f4d99e';
        c.fillRect(54, 158, 103, 63);
        c.fillStyle = '#205770';
        c.beginPath();
        c.arc(105, 158, 48, Math.PI, tau);
        c.fill();
        for (const x of [65, 98, 131]) c.fillRect(x, 175, 14, 37);
      }
      for (let j = 0; j < 5; j++) {
        const x = 201 - (i * 13 + 19 * j) % (i % 2 ? 46 : 141), y = 210 + j * 17;
        c.fillStyle = j % 2 ? '#0c4442' : '#26362f';
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x - 24, y - 6, x + 5, y - 130 + j * 13);
        c.quadraticCurveTo(x + 25, y, x, y);
        c.fill();
      }
      for (let n = 0; n < 26; n++)
        star(c, n * 79 % 229, 264 + 22 * Math.sin(n), 5, n % 2 ? '#ffb68a' : '#f5d490');
    } else {
      const text = [['توانا بود هر که','دانا بود'],['بنی آدم اعضای','یکدیگرند'],['به جهان خرّم از آنم','که جهان خرّم از اوست']][i - 9];
      c.translate(128, 160);
      c.rotate(-0.25);
      for (const s of [-1, 1]) {
        star(c, 0, s * 93, 26, '#c58e41');
        star(c, 0, s * 93, 18, '#2b4d60');
        star(c, 0, s * 93, 10, '#cf8051');
      }
      c.textAlign = 'center';
      c.fillStyle = '#211c2b';
      c.font = 'bold 35px Vazir, serif';
      text.forEach((line, j) => c.fillText(line, 0, j * 56 - 16, 173));
    }
    c.restore();
  }
}

// Build each texture once, only when a visible batch asks for its material.
export function palette() {
  const make = {
    pigment: () => lambert(0xffffff, null, { vertexColors: true }),
    label: () => new T.MeshBasicMaterial({ map: graphic(1024, 512, plates) }),
    picture: () => new T.MeshBasicMaterial({ map: graphic(1024, 960, pictures) }),
    jade: () => lambert(0xffffff, graphic(512, 512, masonry)),
    marble: () => lambert(0x807d7d, mats.walk.map),
    pane: () => lambert(0xffffff, graphic(256, 384, c => casement(c, false)),
      { emissive: 0xffc073, emissiveMap: graphic(256, 384, c => casement(c, true)) }),
    glass: () => new T.MeshStandardMaterial({ color: 0x3b5660, metalness: 0.26,
      roughness: 0.25, side: T.DoubleSide, emissive: 0xf3b877 }),
    shard: () => new T.MeshStandardMaterial({ map: graphic(256, 256, mirror), metalness: 0.65,
      roughness: 0.27, side: T.DoubleSide, emissive: 0x463925, emissiveIntensity: 0.9 }),
    rug: () => lambert(0xffffff, graphic(384, 640, rug)),
    petal: () => lambert(0xffffff, graphic(576, 192, flowers), { alphaTest: 0.47 }),
    shrub: () => lambert(0x93bd74, mats.grass.map),
    spray: () => new T.MeshBasicMaterial({ color: 0xc6f6ff, transparent: true, opacity: 0.7,
      depthWrite: false, side: T.DoubleSide, forceSinglePass: true }),
    ripple: () => new T.MeshStandardMaterial({ map: mats.poolTile.map, color: 0x96dac1,
      roughness: 0.22, metalness: 0.34, emissive: 0x0b434b, side: T.DoubleSide }),
  };
  const local = {};
  return {
    get: key => make[key] ? (local[key] ??= make[key]()) : mats[key],
    sky(mode, time, flow) {
      const light = mode === 'night' ? 1 : mode === 'sunset' ? 0.3 : 0;
      if (local.pane) local.pane.emissiveIntensity = 0.06 + light * 0.86;
      if (local.glass) local.glass.emissiveIntensity = 0.015 + light * 0.54;
      if (local.ripple) local.ripple.emissiveIntensity = light + 0.15;
      if (local.spray && flow) local.spray.opacity = 0.63 + 0.13 * Math.sin(time * 0.005);
    },
  };
}
