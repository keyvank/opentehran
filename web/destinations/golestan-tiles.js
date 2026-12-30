// Haft-rang revetments: original drawings, shared between both elevations
// and the close-up bays of the garden walk. All sizes below are atlas pixels.
import { graphic, lambert } from '../scenery.js';
import { places } from './golestan-plan.js';

const { cos, sin, PI } = Math, tau = 2 * PI;
const navy = '#132653', cream = '#fff2ca', gold = '#ffcb45', turquoise = '#23b8b2';
const signs = places.map((_, i) => [1024, 512 + 128 * i, 512, 128]);
export const tiles = {
  bridge: [0, 0, 512, 512], birds: [512, 0, 512, 512], roses: [1024, 0, 512, 512],
  band: [0, 512, 512, 192], sunburst: [0, 704, 512, 320],
  clock: [512, 512, 256, 256], knot: [768, 512, 256, 256], carpet: [512, 768, 512, 256],
  sign0: signs[0], sign1: signs[1], sign2: signs[2], sign3: signs[3],
};
function oval(c, colour, x, y, a, b = a, tilt = 0) {
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y, a, b, tilt, 0, tau);
  c.fill();
}
function stroke(c, colour, width) {
  c.strokeStyle = colour;
  c.lineWidth = width;
  c.stroke();
}
function star(c, x, y, a, b, colour, n = 8) {
  c.beginPath();
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? b : a;
    c.lineTo(x + r * cos(k * PI / n), y + r * sin(k * PI / n));
  }
  c.closePath();
  c.fillStyle = colour;
  c.fill();
}
function rose(c, x, y, r) {
  oval(c, '#7f2341', x, y, r);
  for (let i = 0; i < 10; i++) {
    const t = i * 2.4, d = r * (0.7 - 0.051 * i);
    oval(c, ['#e75866', '#ffa6a1', '#fff1db'][i % 3],
      x + d * cos(t), y + d * sin(t), r * 0.42, r * 0.31, t - PI / 2);
  }
  oval(c, '#a4314e', x, y, 0.28 * r);
  oval(c, gold, x + 1, y - 2, 0.12 * r);
}
function vine(c, x, y, angle, scale, colour) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(scale, scale);
  const point = t => [(102 - 13 * t) * cos(t), (102 - 13 * t) * sin(t)];
  c.beginPath();
  for (let i = 0; i < 62; i++) c.lineTo(...point(i / 10));
  stroke(c, navy, 9);
  stroke(c, colour, 5);
  for (let i = 0; i < 15; i++) {
    const t = i * 0.385, [u, v] = point(t), a = t + (i % 2 ? -0.75 : 0.74);
    const len = 17 - i / 2;
    oval(c, i % 2 ? '#0d6457' : '#058090', u + len * cos(a), v + len * sin(a), len, len / 3, a);
    stroke(c, cream, 1.4);
    oval(c, colour, u, v, 3.2);
    if (i % 4 === 1) rose(c, u + 2 * len * cos(a), v + 2 * len * sin(a), 10);
  }
  rose(c, 0, 0, 20);
  c.restore();
}

function miniature(c) {
  for (const [r, fill] of [[121, navy], [117, gold], [111, '#98c8de']])
    oval(c, fill, 256, 253, r, r * 1.1);
  c.save();
  c.clip();
  oval(c, cream, 290, 203, 32);
  for (const [x, h] of [[152, 189], [213, 171], [268, 204], [337, 185]]) {
    c.beginPath();
    c.moveTo(x - 86, 257);
    c.lineTo(x, h);
    c.lineTo(x + 76, 257);
    c.fillStyle = '#777fad';
    c.fill();
    c.beginPath();
    c.moveTo(x - 26, h + 26);
    c.lineTo(x, h);
    c.lineTo(x + 18, h + 24);
    c.lineTo(x, h + 14);
    c.fillStyle = cream;
    c.fill();
  }
  for (const [x, y] of [[139, 218], [177, 229], [300, 203], [337, 221]]) {
    c.fillStyle = '#ffe4b4';
    c.fillRect(x, y, 34, 57);
    oval(c, '#14678b', x + 17, y, 18, 12);
    for (let i = 0; i < 3; i++) {
      c.fillStyle = navy;
      c.fillRect(x + 5 + i * 10, y + 15, 5, 23);
    }
    oval(c, '#276045', x - 5, y + 10, 5, 44);
  }
  c.fillStyle = '#3486b1';
  c.fillRect(131, 265, 256, 135);
  c.fillStyle = '#916349';
  c.fillRect(135, 253, 256, 29);
  c.fillStyle = cream;
  c.fillRect(135, 252, 256, 5);
  for (let i = 0; i < 8; i++) oval(c, navy, 150 + 30 * i, 282, 11, 17);
  for (let i = 0; i < 31; i++) {
    c.fillStyle = '#a1e2db';
    c.fillRect(150 + (i * 43) % 219, 286 + (i * 17) % 84, 19, 2);
  }
  c.restore();
}

function panel(c, name) {
  const blue = name === 'birds', field = blue ? '#086d88' : name === 'bridge' ? '#eeb33f' : '#173781';
  c.fillStyle = field;
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) {
    const x = i * 32 + j % 2 * 16, y = j * 32;
    star(c, x, y, 5.5, 2.4, cream, 5);
    oval(c, '#ab2748', x, y, 1.8);
  }
  for (const s of [1, -1]) {
    c.save();
    if (s < 0) { c.translate(512, 0); c.scale(-1, 1); }
    const colour = name === 'bridge' ? '#185491' : gold;
    vine(c, 102, 100, -0.6, 0.84, colour);
    vine(c, 93, 242, 0.9, 0.64, colour);
    vine(c, 130, 397, -2.7, 1, colour);
    vine(c, 217, 67, -1, 0.47, turquoise);
    if (blue) {
      // Facing birds with fan tails and slender necks.
      for (let i = -3; i <= 3; i++) {
        const x = 119 + i * 13, y = 309 + 0.6 * (119 - x);
        oval(c, navy, x, y, 64, 10, -1);
        stroke(c, gold, 2);
        oval(c, turquoise, x - 22, y + 40, 10, 6, -1);
      }
      oval(c, cream, 166, 272, 64, 36, -0.55);
      oval(c, '#293c8a', 159, 266, 47, 21, -0.5);
      for (let i = 0; i < 5; i++) oval(c, gold, 141 + i * 10, 274 - i * 4, 3);
      oval(c, cream, 199, 222, 15, 46, 0.17);
      oval(c, cream, 207, 183, 20);
      oval(c, navy, 213, 178, 4);
      c.beginPath(); c.moveTo(224, 182); c.lineTo(246, 191); c.lineTo(224, 193);
      c.fillStyle = gold; c.fill();
      for (let i = 0; i < 3; i++) oval(c, gold, 190 + i * 9, 153, 4, 15, -0.3);
    }
    for (let j = 0; j < 3; j++) rose(c, 211 + j * 22, 400 - (j % 2) * 21, 21 - j);
    c.restore();
  }
  if (name === 'bridge') miniature(c);
  if (name === 'roses') {
    for (let i = 0; i < 6; i++) {
      const t = i * PI / 3;
      vine(c, 256 + 92 * cos(t), 250 + 92 * sin(t), t, 0.65, '#86d9ca');
    }
    rose(c, 256, 250, 47);
  }
  for (const [d, colour, w] of [[8, navy, 16], [15, gold, 3], [20, cream, 2]]) {
    c.strokeStyle = colour;
    c.lineWidth = w;
    c.strokeRect(d, d, 512 - d * 2, 512 - d * 2);
  }
}

function musicians(c) {
  c.fillStyle = '#a8d7dc';
  c.fillRect(0, 0, 512, 192);
  c.fillStyle = '#95b85e';
  c.fillRect(0, 122, 512, 70);
  c.fillStyle = '#307590';
  c.fillRect(0, 79, 512, 41);
  for (let i = 0; i < 10; i++) {
    c.save();
    c.translate(i * 49 + 34, 0);
    if (i > 4) c.scale(-1, 1);
    oval(c, '#507346', 4, 167, 21, 4);
    for (const s of [-1, 1]) {
      c.fillStyle = navy;
      c.fillRect(s * 6 - 4, 103, 9, 61);
      c.fillRect(s * 6 - 5, 161, 15, 6);
      oval(c, '#342532', s * 10, 68, 8, 24, s * -0.25);
    }
    c.fillStyle = '#362231';
    c.fillRect(-13, 49, 26, 73);
    c.fillRect(-16, 94, 32, 29);
    c.fillStyle = gold;
    c.fillRect(-14, 86, 28, 4);
    for (let j = 0; j < 5; j++) oval(c, gold, 2, 55 + j * 6, 1.7);
    oval(c, '#f4c38b', 3, 37, 10, 13);
    oval(c, navy, 5, 43, 7, 1.5);
    oval(c, navy, 6, 37, 1.4);
    oval(c, navy, 0, 23, 11, 14);
    c.fillStyle = navy;
    c.fillRect(-11, 21, 22, 11);
    if (i === 4 || i === 5 || i === 7) {
      oval(c, gold, 6, 84, 20, 19);
      oval(c, cream, 6, 84, 15);
      c.beginPath(); c.moveTo(-14, 64); c.lineTo(8, 87); stroke(c, navy, 3);
    } else {
      c.beginPath(); c.moveTo(10, 44); c.lineTo(32, 54); stroke(c, gold, 5);
      oval(c, gold, 31, 54, 4, 12, 0.4);
      c.beginPath(); c.moveTo(-13, 77); c.lineTo(22, 53); stroke(c, navy, 8);
      oval(c, '#f6bf8c', 21, 52, 4);
    }
    c.restore();
  }
}

function dial(c) {
  c.fillStyle = '#906341'; c.fillRect(0, 0, 256, 256);
  for (const [r, col] of [[127, navy], [120, gold], [115, navy], [109, cream]])
    oval(c, col, 128, 128, r);
  c.translate(128, 128);
  c.fillStyle = navy;
  c.font = 'bold 24px serif'; c.textAlign = 'center';
  for (const numeral of ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']) {
    c.fillText(numeral, 0, -75);
    c.rotate(PI / 6);
  }
  c.beginPath(); c.moveTo(-52, -30); c.lineTo(0, 0); c.lineTo(62, -44);
  stroke(c, navy, 8);
  oval(c, '#a56a20', 0, 0, 9);
}

function atlas(c) {
  for (const [name, [x, y, w, h]] of Object.entries(tiles)) {
    c.save();
    c.translate(x, y);
    c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (name.startsWith('sign')) {
      const [en, fa] = places[Number(name.at(-1))];
      c.fillStyle = '#103851'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff1cd'; c.textAlign = 'center';
      c.font = 'bold 50px Vazir'; c.fillText(fa, 256, 57, 470);
      c.font = 'bold 30px Inter'; c.fillText(en, 256, 105, 480);
    } else if (name === 'clock') dial(c);
    else if (name === 'band') musicians(c);
    else if (name === 'sunburst') {
      c.fillStyle = '#145688'; c.fillRect(0, 0, w, h);
      vine(c, 82, 171, -1, 0.78, gold); vine(c, 425, 171, 2, 0.78, gold);
      star(c, 256, 160, 157, 89, gold, 24);
      oval(c, '#f78b34', 256, 160, 85);
      rose(c, 256, 160, 71);
    } else if (name === 'knot' || name === 'carpet') {
      c.fillStyle = name === 'knot' ? '#138d9e' : '#991f34'; c.fillRect(0, 0, w, h);
      for (let i = 0; i <= w; i += 32) for (let j = 0; j <= h; j += 32) {
        star(c, i, j, 17, 7, gold);
        star(c, i, j, 11, 5, navy);
        oval(c, cream, i, j, 2);
      }
      if (name === 'carpet') {
        c.fillStyle = navy; c.fillRect(22, 22, w - 44, h - 44);
        for (const u of [120, 256, 392]) {
          star(c, u, 128, u === 256 ? 98 : 65, 50, turquoise, 12);
          star(c, u, 128, 49, 30, gold); rose(c, u, 128, 21);
        }
      }
    } else panel(c, name);
    // Thin grout and slight differences in the fired glaze.
    if (!name.startsWith('sign') && name !== 'clock') {
      for (let i = 0; i < w; i += 32) for (let j = 0; j < h; j += 32) {
        c.fillStyle = `rgba(32,24,61,${0.095 + 0.075 * sin(i * 2 + j * 7)})`;
        c.fillRect(i, j, 32, 32);
        c.strokeStyle = '#19132455'; c.lineWidth = 1; c.strokeRect(i, j, 32, 32);
      }
    }
    c.restore();
  }
}

function orsi(c) {
  c.fillStyle = '#341c20'; c.fillRect(0, 0, 256, 256);
  for (let x = 0; x <= 256; x += 64) for (let y = 0; y <= 256; y += 64) {
    const odd = (x + y) % 128;
    star(c, x, y, 36, 22, odd ? '#128584' : '#195292');
    stroke(c, '#be8954', 2);
    star(c, x, y, 21, 13, odd ? '#edb954' : '#cc3d48');
    stroke(c, '#442420', 3);
    oval(c, '#ffe595', x, y, 5);
    star(c, x + 32, y + 32, 19, 9, '#c0dace', 4);
  }
  c.strokeStyle = '#462726'; c.lineWidth = 14; c.strokeRect(0, 0, 256, 256);
  c.strokeStyle = '#c89b5c'; c.lineWidth = 3; c.strokeRect(7, 7, 242, 242);
}

function mirrors(c) {
  c.fillStyle = '#342923'; c.fillRect(0, 0, 256, 256);
  const hues = ['#9ea6a1', '#fdf9dd', '#a8cdca', '#e3b976', '#788385'];
  for (let i = -1; i <= 16; i++) for (let j = 0; j <= 16; j++) {
    const x = 16 * i + (j % 2) * 8, y = j * 16;
    star(c, x, y, 10, 6.4, hues[Math.abs(i * i + j * 3 + i * j) % hues.length], 4);
  }
  for (let x = 0; x <= 256; x += 128) for (let y = 0; y <= 256; y += 128) {
    star(c, x, y, 52, 28, '#bb873e'); stroke(c, '#f7d582', 3);
    star(c, x, y, 42, 18, '#7b8b94'); stroke(c, '#614326', 2);
    star(c, x, y, 22, 15, '#fff0bd');
  }
}

function glazedShaft(c) {
  const palette = ['#d3a044', '#2e938b', '#68bdb4', '#faf2d1', navy, '#f3e5b3'];
  for (let u = 0; u < 64; u++) for (let v = 0; v < 64; v++) {
    const d = Math.abs(u % 16 - 8) + Math.abs(v % 16 - 8);
    const i = Math.min(d, 16 - d);
    c.fillStyle = palette[i > 5 ? (i + 1) % 2 + 3 : i];
    c.fillRect(u * 4, v * 4, 4, 4);
  }
}

function brick(c) {
  c.fillStyle = '#96714d'; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 32; i++) for (let j = -1; j < 8; j++) {
    const x = 32 * j + i % 2 * 16;
    c.fillStyle = ['#e8c690', '#d2ab77', '#dab47a', '#dfb788'][Math.abs(i * i + j * 3 + i * j) % 4];
    c.fillRect(x, i * 8, 31, 7.3);
  }
}

// These materials live with the batch. Neither a shared map offset nor the
// city's emissive settings are touched when the time of day changes.
export function finishes() {
  const paint = (w, h, draw) => {
    const map = graphic(w, h, draw);
    return lambert(0xffffff, map, { emissive: 0xffe6c6, emissiveMap: map });
  };
  return {
    detail: lambert(0xffffff, null, { vertexColors: true }),
    enamel: paint(1536, 1024, atlas), brickwork: paint(256, 256, brick),
    glasswork: paint(256, 256, orsi), facets: paint(256, 256, mirrors),
    shaft: paint(256, 256, glazedShaft),
    rill: paint(256, 256, c => {
      c.fillStyle = '#168e92'; c.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 135; j++) {
        const x = (j * 73) % 256, y = (j * 47) % 256;
        oval(c, j % 2 ? '#abf7dc55' : '#133f5955', x, y, 8 + j % 9, 1.5, 0.45 * sin(j));
      }
    }),
  };
}

export function light(m, sky) {
  const night = sky === 'night', dusk = sky === 'sunset';
  m.enamel.emissiveIntensity = night ? 0.51 : dusk ? 0.18 : 0.035;
  m.shaft.emissiveIntensity = m.brickwork.emissiveIntensity = night ? 0.26 : dusk ? 0.13 : 0;
  m.glasswork.emissiveIntensity = night ? 1.83 : dusk ? 0.97 : 0.22;
  m.facets.emissiveIntensity = night ? 0.83 : 0.42;
  m.rill.emissiveIntensity = night ? 0.34 : 0.12;
  m.detail.emissive.setHex(night ? 0x251810 : 0);
}
