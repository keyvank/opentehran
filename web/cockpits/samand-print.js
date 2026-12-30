import * as T from '../vendor/three.module.min.js';
import { rad } from './samand-forms.js';

// The Crouse dials have radial lettering, a broad silver-grey printed band
// and *inward* hashes. Artwork and hand pivots share these drawing units.
export const scale = 0.32;
export const pivots = [[402, 229], [798, 229], [146, 329], [1054, 329]];
export const sweep = f => (Math.max(0, Math.min(1, f)) * 230 - 115) * rad;

function linear(c, h, ...colors) {
  const gradient = c.createLinearGradient(0, 0, 0, h);
  colors.forEach((value, i) => gradient.addColorStop(i / (colors.length - 1), value));
  return gradient;
}

function letter(c, text, x, y, size, color = '#fff', font = 'bold') {
  c.fillStyle = color;
  c.font = `${font} ${size}px Arial, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

function arc(c, radius, from, to, ink, width) {
  c.beginPath();
  c.arc(0, 0, radius, from - Math.PI / 2, to - Math.PI / 2);
  c.lineWidth = width;
  c.strokeStyle = ink;
  c.stroke();
}

function path(c, points, color = '#fff', width = 4) {
  c.strokeStyle = color;
  c.lineJoin = 'round';
  c.lineWidth = width;
  c.stroke(new Path2D(points));
}

function plate(c, x, y, w, h, corner, color) {
  c.beginPath();
  c.roundRect(x, y, w, h, corner);
  c.fillStyle = color;
  c.fill();
}

function digits(c, text, x, y, size, color) {
  // Segmented LCD, including the skinny 1 and the individual colon lamps.
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.transform(1, 0, -0.07, 1, 0, 0);
  c.strokeStyle = color;
  c.lineWidth = 2.2;
  c.lineCap = 'round';
  for (const char of text) {
    if (char === ':') {
      for (const py of [5, 15]) plate(c, 0, py, 2.8, 2.8, 0.8, color);
      c.translate(8, 0);
      continue;
    }
    const mask = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111][Number(char)];
    for (let i = 0; i < 7; i++) {
      if (!(mask & (1 << i))) continue;
      const [x0, y0, x1, y1] = [
        [1.5, 0, 8.5, 0], [10, 1.5, 10, 8.5], [10, 11.5, 10, 18.5],
        [1.5, 20, 8.5, 20], [0, 11.5, 0, 18.5], [0, 1.5, 0, 8.5], [1.5, 10, 8.5, 10],
      ][i];
      c.beginPath();
      c.moveTo(x0, y0);
      c.lineTo(x1, y1);
      c.stroke();
    }
    c.translate(15.6, 0);
  }
  c.restore();
}

function instruments(c) {
  c.fillStyle = linear(c, 410, '#050609', '#1d1d21', '#28282c', '#212229', '#0b0d12');
  c.fillRect(0, 0, 1200, 410);
  // Inactive warning lamps behind the smoked print.
  const off = '#13141a';
  path(c, 'M541 62l22 -18v9h22v18h-22v9Z M659 62l-22 -18v9h-22v18h22v9Z', off, 7);
  path(c, 'M1015 156h35v22h-35Z M1022 153v6 M1040 153v6 M1022 167h8 M1034 167h8 M1038 163v8', off, 3);
  path(c, 'M135 152h9l5 -9h23l6 9h8l6 16h-5v7h-5v-6h-40v6h-5v-7h-6Z M146 154h29', off, 3);
  letter(c, 'ABS', 981, 168, 19, off);
  letter(c, 'CHECK', 402, 344, 15, off);
  for (let dial = 0; dial < 4; dial++) {
    const [x, y] = pivots[dial];
    c.save();
    c.translate(x, y);
    if (dial < 2) {
      const tach = dial === 0;
      const count = tach ? 8 : 11;
      arc(c, 137, -124 * rad, 124 * rad, '#7b7f88', 54);
      arc(c, 164, -124 * rad, 124 * rad, '#9a9ba3', 1.5);
      for (let i = 0; i <= count * 2; i++) {
        c.save();
        c.rotate(sweep(i / (count * 2)));
        const red = tach ? i >= 13 : i === 5 || i === 9 || i === 13;
        c.fillStyle = red ? '#ff4a32' : '#f8faf8';
        const w = i % 2 === 0 ? 5.3 : 2;
        c.fillRect(-w / 2, -131, w, 21);
        if (i % 2 === 0) letter(c, i * (tach ? 5 : 10), 0, -145, tach ? 27 : 26);
        c.restore();
      }
      letter(c, tach ? '×100 rpm' : 'km/h', 0, -68, 20, '#fafbff', '500');
      if (tach) letter(c, 'CROUSE', 0, 59, 12, '#ccced4', 'italic bold');
      else {
        plate(c, -61, 81, 122, 64, 5, '#06070a');
        const lcd = c.createLinearGradient(0, 81, 0, 145);
        lcd.addColorStop(0, '#797766');
        lcd.addColorStop(0.24, '#bbbba8');
        lcd.addColorStop(1, '#e3dcbf');
        plate(c, -56, 86, 112, 54, 4, lcd);
        letter(c, 'ODO', -37, 100, 11, '#20201e');
        digits(c, '124861', -47, 111, 1.1, '#131712');
      }
    } else {
      const fuel = dial === 2;
      arc(c, 77, -53 * rad, 53 * rad, '#868a92', 28);
      for (let i = 0; i < 5; i++) {
        c.save();
        c.rotate((i - 2) * 21 * rad);
        const red = fuel ? i === 0 : i === 4;
        c.fillStyle = red ? '#eb442b' : '#fff';
        c.fillRect(red ? -6 : -2, -82, red ? 12 : 4, 19);
        c.restore();
      }
      letter(c, fuel ? 'E' : 'C', -66, -33, 21);
      letter(c, fuel ? 'F' : 'H', 66, -33, 21);
      path(c, fuel
        ? 'M-8 -39v-17H3v17H-8M-8 -49H3M3 -47Q8 -49 8 -44T12 -45L11 -52L7 -56'
        : 'M0 -58v16M0 -55h5m-5 5h5M-10 -43q3 -3 6 0t6 0t6 0M-10 -38q3 -3 6 0t6 0t6 0', '#fff', 2);
    }
    const shadow = c.createRadialGradient(2, 4, 18, 2, 4, 45);
    shadow.addColorStop(0, '#000b');
    shadow.addColorStop(1, '#0000');
    c.fillStyle = shadow;
    c.fillRect(-50, -50, 100, 100);
    c.restore();
  }
  // Soft curved reflection along the upper edge of the clear binnacle lens.
  c.fillStyle = '#b3d5ff09';
  c.beginPath();
  c.ellipse(616, -90, 705, 216, -0.075, 0, 2 * Math.PI);
  c.fill();
}

function crest(c) {
  // Horse-head relief, facing the passenger side, over a shallow shield.
  const shield = new Path2D('M128 13Q183 11 231 43L225 119Q211 196 128 240Q42 198 30 119L24 43Q71 12 128 13Z');
  c.fillStyle = linear(c, 256, '#433f3a', '#fff6db', '#18191b', '#a5977f', '#fff');
  c.fill(shield);
  c.save();
  c.translate(8, 8);
  c.scale(0.938, 0.938);
  c.fillStyle = linear(c, 256, '#a08f74', '#ddc8a9', '#ecdec9');
  c.fill(shield);
  c.restore();
  const horse = new Path2D('M64 127Q80 66 138 61L159 44L162 71L192 112L178 130L158 115L141 116Q152 149 126 186Q115 148 64 127Z');
  c.shadowBlur = 7;
  c.shadowColor = '#1c100a';
  c.shadowOffsetY = 4;
  c.fillStyle = linear(c, 185, '#2b2c2d', '#393935', '#fdfbf4', '#292925', '#8e8b81', '#fffef9');
  c.fill(horse);
  c.shadowBlur = c.shadowOffsetY = 0;
  c.strokeStyle = '#fffffc';
  c.lineWidth = 2.5;
  c.stroke(horse);
  path(c, 'M79 122Q93 78 134 72L103 113L123 157', '#fffefa9e', 7);
}

// A common print sheet for all markings, separate from the dynamic meshes.
export function artwork() {
  const canvas = document.createElement('canvas'), c = canvas.getContext('2d');
  canvas.width = 2048;
  canvas.height = 1024;
  const rect = {};
  function draw(name, x, y, w, h, fn) {
    rect[name] = [x, y, w, h];
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    fn(c);
    c.restore();
  }
  draw('dials', 8, 8, 1200, 410, instruments);
  draw('crest', 1224, 8, 256, 256, crest);
  draw('brake', 1504, 8, 128, 128, () => {
    c.translate(64, 64);
    c.shadowBlur = 12;
    c.shadowColor = '#ff3011';
    for (const [r, a, b] of [[35, 0, 360], [50, 45, 135], [50, -135, -45]]) arc(c, r, a * rad, b * rad, '#ff3524', 9);
    letter(c, '!', 0, 6, 64, '#ff4e3b');
  });
  draw('srs', 1504, 170, 390, 63, () => {
    letter(c, 'S R S   A I R B A G', 195, 32, 38, '#ebddc5');
    letter(c, 'S R S   A I R B A G', 195, 28, 38, '#806d55');
  });
  draw('hazard', 1224, 284, 114, 94, () => path(c, 'M57 7L104 85H10ZM57 31L82 72H32Z', '#fff', 6));
  draw('defrost', 1354, 284, 114, 94, () => {
    path(c, 'M9 10H105V75H9Z', '#fff', 6);
    for (const x of [30, 57, 84]) path(c, `M${x} 83q7 -10 0 -21t0 -23l0 -8m-7 12l7 -12l7 12`, '#fff', 6);
  });
  draw('trunk', 1480, 284, 166, 94, () => path(c, 'M31 70H6V49L36 42L65 23H100L130 47L155 52V70H138 M55 70H112M137 39l16 -20 M28 71a12 12 0 1 1 24 0a12 12 0 1 1 -24 0 M113 71a12 12 0 1 1 24 0a12 12 0 1 1 -24 0', '#fff', 6));
  draw('climate', 8, 436, 1080, 266, () => {
    for (let n = 0; n < 3; n++) {
      c.save();
      c.translate(180 + 360 * n, 137);
      if (n === 0) {
        arc(c, 107, -139 * rad, 0, '#2aa8d8', 13);
        arc(c, 107, 0, 139 * rad, '#ee5c41', 13);
      } else {
        for (let i = 0; i < 5; i++) {
          c.save();
          c.rotate((-123 + i * 61.5) * rad);
          if (n === 1) letter(c, i, 0, -111, 29);
          else {
            path(c, 'M-20 -99l12 -7l13 3l9 -12 M13 -121a4 4 0 1 1 8 0a4 4 0 1 1 -8 0 M-16 -118h13l-6 -5m6 5l-6 5', '#fff', 3.8);
          }
          c.restore();
        }
      }
      c.restore();
    }
    letter(c, 'A/C', 347, 45, 27);
    path(c, 'M703 60v-20l24 -9l27 10v19z M713 56h30M720 51l-6 5l6 5');
  });
  draw('radio', 8, 716, 1080, 280, () => {
    plate(c, 247, 66, 576, 115, 11, linear(c, 115, '#160e0a', '#40261c', '#24120d'));
    letter(c, 'FM 1', 308, 108, 27, '#ff9351');
    digits(c, '94', 424, 92, 3.2, '#ff9e48');
    plate(c, 517, 149, 10, 10, 2, '#ff9e48');
    digits(c, '00', 545, 92, 3.2, '#ff9e48');
    letter(c, 'MHz', 734, 146, 32, '#ffc477');
    for (let i = 1; i <= 6; i++) letter(c, i, 209 + 91 * i, 228, 24);
    for (let i = 0; i < 3; i++) letter(c, ['SRC', 'BAND', 'TA'][i], 960, 62 + 79 * i, 22);
    letter(c, 'PWR • VOL', 127, 239, 19);
    letter(c, 'IRAN   KHODRO', 510, 34, 20);
  });
  draw('alarm', 1104, 436, 920, 220, () => {
    letter(c, 'INTELLIGENT  CENTRAL CODED ALARM', 200, 16, 15);
    plate(c, 42, 34, 316, 144, 9, linear(c, 178, '#15212a', '#5b91c3', '#9fd3f6'));
    path(c, 'M68 99H98L115 64H166L183 95H209V132H66ZM82 132a11 11 0 1 1 22 0a11 11 0 1 1 -22 0M165 132a11 11 0 1 1 22 0a11 11 0 1 1 -22 0', '#102f49', 6);
    letter(c, 'ایران خودرو', 277, 111, 26, '#162b44');
    letter(c, 'VOICE ALARM & NOTIFIER', 179, 197, 15);
    [...'123L456*789PC0OK'].forEach((key, i) => letter(c, key, 434 + (i % 4) * 82, 36 + Math.floor(i / 4) * 49, 19));
  });
  draw('shift', 1110, 680, 270, 250, () => {
    path(c, 'M38 68V180M133 68V180M228 68V180M38 124H228', '#e7e0c8', 9);
    [...'13524R'].forEach((v, i) => letter(c, v, 38 + (i % 3) * 95, i < 3 ? 32 : 215, 54, '#e7e0c8'));
  });
  draw('lights', 1404, 683, 356, 126, () => {
    path(c, 'M116 22Q204 64 116 102Q104 64 116 22ZM97 30H46 M97 54H46 M97 78H46 M97 101H46', '#fff', 9);
    letter(c, '0', 288, 68, 78);
  });
  draw('wipe', 1404, 824, 356, 126, () => {
    path(c, 'M31 40Q105 -2 179 40L153 103Q105 80 57 103ZM105 96L78 36', '#fff', 9);
    letter(c, 'I  II', 283, 66, 65);
  });
  draw('window', 1780, 683, 118, 200, () => path(c, 'M59 16L100 77H18ZM59 184L100 123H18Z', '#fff', 9));
  draw('contact', 1912, 689, 124, 124, () => {
    const shadow = c.createRadialGradient(62, 62, 0, 62, 62, 61);
    shadow.addColorStop(0, '#170c069b');
    shadow.addColorStop(0.44, '#170c0651');
    shadow.addColorStop(0.76, '#170c0620');
    shadow.addColorStop(1, '#170c0600');
    c.fillStyle = shadow;
    c.fillRect(0, 0, 124, 124);
  });
  draw('lens', 1912, 843, 124, 124, () => {
    const flare = c.createLinearGradient(0, 0, 90, 43);
    flare.addColorStop(0, '#cfdef995');
    flare.addColorStop(0.27, '#ccdfff25');
    flare.addColorStop(0.39, '#d0e0ff1c');
    flare.addColorStop(0.42, '#becbf30b');
    flare.addColorStop(0.83, '#dae8ff02');
    flare.addColorStop(1, '#8391aa18');
    c.fillStyle = flare;
    c.fillRect(0, 0, 124, 124);
  });
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const ink = () => new T.MeshBasicMaterial({ map, vertexColors: true, transparent: true, depthWrite: false });
  // Only this tiny screen changes with time. Keep it separate so a minute
  // tick doesn't upload the entire atlas to the GPU.
  const lcd = document.createElement('canvas'), screen = lcd.getContext('2d');
  lcd.width = 316;
  lcd.height = 96;
  rect.clock = [0, 0, lcd.width, lcd.height];
  const clock = new T.MeshBasicMaterial({ map: new T.CanvasTexture(lcd), vertexColors: true });
  clock.map.colorSpace = T.SRGBColorSpace;
  let minute = -1;
  function setTime(sky, seconds = 0) {
    const offset = sky === 'night' ? 21 : sky === 'sunset' ? 18 : 15;
    const next = (offset * 60 + 42 + Math.floor(seconds / 60)) % 1440;
    if (minute === next) return;
    minute = next;
    const two = v => String(v).padStart(2, '0');
    plate(screen, 0, 0, 316, 96, 7, linear(screen, 96, '#030918', '#144089', '#3155a3'));
    digits(screen, `${two(Math.floor(minute / 60))}:${two(minute % 60)}`, 60, 17, 3.2, '#c6eeff');
    clock.map.needsUpdate = true;
  }
  return { rect, clock, setTime, legends: ink(), badge: ink(), lens: ink(),
    dials: new T.MeshBasicMaterial({ map, vertexColors: true }) };
}
