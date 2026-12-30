import * as T from '../vendor/three.module.min.js';
import { graphic, lambert } from '../scenery.js';
import { places } from './niavaran-plan.js';

const tau = Math.PI * 2;
function oval(c, x, y, a, b, ink, angle = 0) {
  c.fillStyle = ink;
  c.beginPath();
  c.ellipse(x, y, a, b, angle, 0, tau);
  c.fill();
}

// Draw a repeating panel of gol-o-morgh for the wood ceiling of Jahan Nama.
function paintedWood(c) {
  c.fillStyle = '#22474c';
  c.fillRect(0, 0, 384, 384);
  for (const i of [6, 14, 33, 39]) {
    c.lineWidth = i === 14 ? 7 : 2;
    c.strokeStyle = '#e0ab58';
    c.strokeRect(i, i, 384 - i * 2, 384 - i * 2);
  }
  c.translate(192, 192);
  for (let i = 0; i < 4; i++) {
    c.rotate(tau / 4);
    c.strokeStyle = '#d1be81';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-92, -98);
    c.bezierCurveTo(170, -176, -16, 5, 0, 0);
    c.stroke();
    for (let j = -5; j <= 5; j++) oval(c, j * 30, -168, 11, 6, '#f3bd75', 0.73);
    for (let j = 0; j < 5; j++)
      oval(c, -64 + j * 20, -123 + 8 * Math.sin(j), 17, 7, '#7b9b76', j % 2 ? 0.7 : -1);
    // Paired songbirds and open roses.
    oval(c, -67, -88, 30, 13, '#d79564', 1.2);
    oval(c, -69, -76, 26, 9, '#95b3a5', 1.25);
    oval(c, -48, -104, 13, 13, '#eab076');
    oval(c, -45, -106, 2.6, 2.6, '#232427');
    oval(c, -33, -102, 9, 2, '#f0d7b6', 0.34);
    for (const [x, y, r] of [[-117, -117, 24], [1, -60, 17], [-90, -28, 12]]) {
      for (let j = 0; j < 7; j++) {
        const a = j * tau / 7;
        oval(c, x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66,
          r * 0.64, r * 0.42, j % 2 ? '#f5bc99' : '#dc6a5a', a);
      }
      oval(c, x, y, r * 0.45, r * 0.45, '#a02f2e');
      oval(c, x, y, r * 0.21, r * 0.21, '#ffd48e');
    }
    oval(c, 12, 12, 19, 9, '#fae2a8', 0.78);
  }
}

// One small atlas for the exhibition. Original studies, not reproductions
// of the collection. Cells 0–5 are framed works; 6–8 are architectural.
function folio(c) {
  for (let i = 0; i < 9; i++) {
    c.save();
    c.translate(i % 3 * 384, Math.floor(i / 3) * 384);
    c.beginPath();
    c.rect(0, 0, 384, 384);
    c.clip();
    c.fillStyle = ['#eabb77', '#152740', '#f4d8ac', '#ae4735', '#e7dcb6', '#1d605f',
      '#4a3022', '#b88558', '#235e6a'][i];
    c.fillRect(0, 0, 384, 384);
    if (i === 0 || i === 4) {
      oval(c, 260, 100, 54, 54, i ? '#c17842' : '#a6392a');
      for (let j = 0; j < 5; j++) {
        c.fillStyle = ['#b9a183', '#c3704d', '#924837', '#396765', '#263749'][j];
        c.beginPath();
        c.moveTo(0, 384);
        for (let k = 0; k <= 18; k++)
          c.lineTo(k * 22, 126 + j * 45 + 44 * Math.sin(0.45 * k + j * 5 + i) + 10 * Math.cos(k * 4));
        c.lineTo(384, 384);
        c.fill();
      }
      for (let j = 0; j < 12; j++) {
        const x = 56 + 23 * j, h = 47 + Math.cos(j + i) * 33;
        oval(c, x, 324 - h, 7 + j % 3, h, j % 2 ? '#1d3132' : '#152124');
      }
    } else if (i === 1 || i === 5) {
      c.translate(192, 192);
      for (let j = 0; j < 40; j++) {
        c.rotate(i === 1 ? 0.082 : 0.024);
        const r = 230 * Math.pow(0.94, j);
        c.strokeStyle = ['#e5af53', '#fce5b5', '#359c99', '#bf5531'][j % 4];
        c.lineWidth = r * 0.044;
        c.strokeRect(-r, -r, 2 * r, 2 * r);
      }
    } else if (i === 2 || i === 3) {
      for (let j = 1; j < 21; j++) {
        c.globalAlpha = 0.83;
        c.fillStyle = ['#1a6466', '#d7874c', '#214455', '#e8be8b', '#a22c33'][(j + i) % 5];
        const x = j * 137 % 360, y = j * 67 % 340;
        if (j % 3) c.fillRect(x, y, 16 + 7 * (j % 9), 47 + (j % 8) * 25);
        else oval(c, x, y, 28 + j * 2, 49, c.fillStyle, j);
      }
      c.globalAlpha = 1;
      c.strokeStyle = '#211b22';
      for (let j = 0; j < 9; j++) {
        c.beginPath();
        c.lineWidth = 3 + j % 4;
        c.moveTo(-2, 182 + j * 13);
        c.bezierCurveTo(142, 440 - j * 33, 263, -48, 388, 52 + j * 11);
        c.stroke();
      }
    } else if (i === 6) {
      for (let j = 0; j < 6; j++) {
        const y = j * 64;
        for (let x = 1; x < 381;) {
          const w = 5 + (j * 17 + x * 27) % 11, h = 38 + (x * 19 + j) % 21;
          c.fillStyle = ['#933d29', '#cdc197', '#2c605c', '#775536', '#385471',
            '#6d2532', '#aa8036', '#434646'][(x + 3 * j) % 8];
          c.fillRect(x, y + 60 - h, w - 1, h);
          c.fillStyle = '#e8d095';
          for (const a of [9, 15, 44]) c.fillRect(x + 1, y + 60 - h + a, w - 3, 2);
          x += w;
        }
        c.fillStyle = '#271915';
        c.fillRect(0, y + 60, 384, 4);
      }
    } else if (i === 7) {
      for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
        c.save();
        c.translate(x * 96 + 48, y * 96 + 48);
        if ((x + y) % 2) c.rotate(tau / 4);
        for (let j = -48; j < 48; j += 3) {
          c.fillStyle = `rgba(51,19,10,${0.13 + 0.09 * Math.sin(7 * x + j + y)})`;
          c.fillRect(-48, j, 96, 3);
          if (j % 24 === 0) c.fillRect(-48, j, 96, 1.9);
        }
        c.restore();
      }
    } else paintedWood(c);
    c.restore();
  }
}

function grille(c) {
  c.strokeStyle = '#242623';
  c.lineWidth = 7;
  c.strokeRect(0, 0, 256, 256);
  c.translate(128, 128);
  for (let j = 0; j < 4; j++) {
    c.rotate(tau / 4);
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(38 * s, -41, 118 * s, -45, 114 * s, -87);
      c.bezierCurveTo(110 * s, -132, 47 * s, -113, 79 * s, -78);
      c.stroke();
    }
    oval(c, 0, 13, 11, 18, '#eac277');
  }
  oval(c, 0, 0, 11, 11, '#8e5729');
}

function labels(c) {
  places.forEach(([en, fa], i) => {
    const x = i % 2 * 512, y = Math.floor(i / 2) * 128;
    c.fillStyle = '#163f40';
    c.fillRect(x, y, 512, 128);
    c.strokeStyle = '#d3b36c';
    c.lineWidth = 3;
    c.strokeRect(x + 8, y + 8, 496, 112);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#ffe4a0';
    c.font = 'bold 47px Vazir';
    c.fillText(fa, x + 256, y + 44, 454);
    c.fillStyle = '#fff6e3';
    c.font = 'bold 31px Inter';
    c.fillText(en, x + 256, y + 91, 457);
  });
}

export function palette() {
  const brick = graphic(256, 256, c => {
    c.fillStyle = '#95744e';
    c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 16; y++) for (let x = -1; x < 6; x++) {
      const u = (x + (y % 2) * 0.5) * 256 / 6, v = y * 16;
      c.fillStyle = ['#dfbf8a', '#d7b681', '#d6b179', '#ebcd9e'][(x + 7 + y * y) % 4];
      c.fillRect(u, v, 41.3, 14.2);
      c.fillStyle = '#ffe3ad';
      c.fillRect(u, v, 41.3, 1.9);
    }
  });
  const pane = graphic(128, 256, c => {
    const gradient = c.createLinearGradient(0, 0, 57, 256);
    gradient.addColorStop(0, '#78959e');
    gradient.addColorStop(0.46, '#29424c');
    gradient.addColorStop(0.48, '#41605f');
    gradient.addColorStop(1, '#1e3037');
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#ded3a821' : '#080f191f';
      c.fillRect(i * 16, 0, 16, 256);
    }
  });
  const art = graphic(1152, 1152, folio);
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    buffs: lambert(0xffffff, brick),
    pane: lambert(0xffffff, pane, { emissive: 0xffb661, emissiveIntensity: 0 }),
    grille: lambert(0xffffff, graphic(256, 256, grille), { alphaTest: 0.36 }),
    folio: lambert(0xffffff, art, { emissiveMap: art, emissive: 0xffe6bc, emissiveIntensity: 0.2 }),
    labels: new T.MeshBasicMaterial({ map: graphic(1024, 384, labels), side: T.DoubleSide }),
  };
}
