// SE instruments: the needles, trip reset, rings, warning light and clear lens
// stand off the dial card. The tiny type and silk screens share a print atlas.
import * as T from '../vendor/three.module.min.js';
import { canvas, finish, tau, Forms } from './pride-forms.js';

const deg = Math.PI / 180;
const ink = '#f6f5ee', ice = '#c1eaff';

function text(c, s, x, y, size, color = ink, bold = true) {
  c.fillStyle = color;
  c.font = `${bold ? 'bold ' : ''}${size}px Arial, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}

function stroke(c, path, color, width) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(new Path2D(path));
}

function arc(c, x, y, r, a, b, color, width) {
  c.beginPath();
  c.arc(x, y, r, (a - 90) * deg, (b - 90) * deg);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function digits(c, value, x, y, h, color) {
  const mask = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];
  const strokes = ['M1 0H6', 'M6.5 .5V5.3', 'M6.5 6.7V11.5', 'M6 12H1',
    'M.5 11.5V6.7', 'M.5 5.3V.5', 'M1 6H6'];
  c.save();
  c.translate(x, y);
  c.scale(h / 12, h / 12);
  c.transform(1, 0, -0.09, 1, 0, 0);
  c.translate(-value.length * 4.5 + 1.5, -6);
  for (const n of value) {
    if (n === ':') stroke(c, 'M3.5 2V4M3.5 8V10', color, 1.7);
    else strokes.forEach((s, i) => stroke(c, s, mask[n] & (1 << i) ? color : '#ffffff10', 1.3));
    c.translate(9, 0);
  }
  c.restore();
}

function dial(c, tach) {
  c.save();
  c.translate(tach ? -87 : 87, 0);
  const grad = c.createRadialGradient(0, 6, 6, 0, 0, 50);
  grad.addColorStop(0, '#303034');
  grad.addColorStop(0.82, '#242428');
  grad.addColorStop(1, '#080708');
  c.fillStyle = grad;
  c.beginPath();
  c.arc(0, 0, 50, 0, tau);
  c.fill();
  const sweep = tach ? 112 : 114, steps = tach ? 16 : 18;
  arc(c, 0, 0, 44.6, -119, tach ? 56 : 119, '#d8d8d3', 7);
  if (tach) arc(c, 0, 0, 44.6, 56, 119, '#f12b13', 7);
  for (let i = 0; i <= steps; i++) {
    const a = sweep * (2 * i / steps - 1) * deg;
    c.save();
    c.rotate(a);
    c.fillStyle = tach && i > 12 ? '#f65538' : ink;
    c.fillRect(-0.88, -45, 1.76, i % 2 ? 6 : 8);
    c.fillStyle = '#141415';
    c.fillRect(-0.55, -45, 1.1, i % 2 ? 5.6 : 7.6);
    c.restore();
    if (!(i % 2))
      text(c, i * (tach ? 0.5 : 10), 32.2 * Math.sin(a), -32.2 * Math.cos(a), tach ? 8.6 : 7.8);
  }
  text(c, tach ? 'x1000rpm' : 'km/h', 0, -17.5, 5.8, ink, false);
  text(c, tach ? '▭     ⚿     CHECK    CNG' : 'ABS      SRS', 0, 35, 3.8, '#424144');
  c.restore();
}

function card(c) {
  c.translate(800, 320);
  c.scale(5, 5);
  const g = c.createLinearGradient(0, -64, 0, 64);
  g.addColorStop(0, '#0f0f0f');
  g.addColorStop(0.4, '#323133');
  g.addColorStop(0.86, '#29282a');
  g.addColorStop(1, '#101011');
  c.fillStyle = g;
  c.fillRect(-160, -64, 320, 128);
  dial(c, true);
  dial(c, false);
  c.fillStyle = '#202022';
  const bank = new Path2D('M-39 -41 Q0 -58 39 -41 Q44 -38 30 -19 Q28 -16 24 -18 Q0 -29 -24 -18 Q-28 -16 -30 -19 Q-44 -38 -39 -41Z');
  c.fill(bank);
  c.strokeStyle = '#111113';
  c.lineWidth = 0.9;
  c.stroke(bank);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    c.fillStyle = '#172423';
    c.fill(new Path2D('M42 -47H47V-49L53 -44L47 -39V-41H42Z'));
    c.restore();
  }
  text(c, 'ABS        (!)       SRS', 0, -36, 4.5, '#323233');
  c.fillStyle = '#081016';
  c.beginPath();
  c.arc(0, 19, 26, 0, tau);
  c.fill();
  arc(c, 0, 19, 22.8, -90, 90, ice, 0.6);
  stroke(c, 'M-23 19H23M0 -4V0M-9 5V11M-11 11H-7M8 11V6H11V11H8M10 8L13 9V11', ice, 0.6);
  for (let i = 0; i < 16; i++) if (i < 4 || i >= 11)
    arc(c, 0, 19, 20.4, i * 11.25 - 89, i * 11.25 - 80, '#a0daff', 3.3);
  for (const [s, x, y] of [['C', -15, 16], ['H', -4, 4], ['F', 4, 4], ['E', 15, 16]])
    text(c, s, x, y, 4.4, ice);
  text(c, 'ODO', -13, 33, 3.7, ice);
  digits(c, '74853', 6, 32, 6, ice);
}

function climate(c) {
  c.translate(480, 160);
  c.scale(4, 4);
  arc(c, -66, 0, 27, -114, -2, '#058de1', 4.4);
  arc(c, -66, 0, 27, 2, 114, '#e82d17', 4.4);
  arc(c, 0, 0, 25, -57, 55, ink, 1.5);
  arc(c, 66, 0, 27, -92, 92, ink, 1.4);
  for (let i = 0; i <= 4; i++) {
    const a = (i - 2) * 0.83;
    text(c, i, 26 * Math.sin(a), -26 * Math.cos(a), 5.5);
    text(c, ['⇢', '↘', '↓', '⇊', '⇈'][i], 66 + 29 * Math.sin(a), -29 * Math.cos(a), 8);
  }
  stroke(c, 'M-41 42L-33 38H-21L-15 42H-9V46H-41ZM9 42L17 38H29L35 42H41V46H9Z', ink, 1);
  text(c, '↶', -25, 41, 10);
  text(c, '→', 23, 41, 10);
}

// Embossed factory Y mark. Each branch has two parallel flanks and a
// chevron; there isn't a chrome oval around it on the airbag pad.
function emblem(c) {
  c.translate(192, 125);
  c.scale(5.3, 5.3);
  for (const [off, col, width] of [[0.35, '#a39c93', 1.3], [0, '#1a1615', 1]]) {
    c.save();
    c.translate(0, off);
    for (let arm = 0; arm < 3; arm++) {
      stroke(c, 'M0 0L17.32 10L17.32 14L14.2 15.8L0 7.6L-14.2 15.8L-17.32 14L-17.32 10Z M14.2 15.8L10.9 21.3L0 15L-10.9 21.3L-14.2 15.8', col, width);
      c.rotate(tau / 3);
    }
    text(c, 'SRS AIRBAG', 0, 45, 6.8, col);
    stroke(c, 'M-5 52H-2L3 50V55L-2 53H-5ZM5 51Q7 52 5 54', col, 0.75);
    c.restore();
  }
}

// One material for all fixed lettering, with a separate backlit dial card.
export function printing() {
  const tiles = {};
  const map = canvas(1536, 1024, c => {
    function tile(key, x, y, w, h, draw) {
      tiles[key] = [x, y, w, h];
      c.save();
      c.translate(x, y);
      c.beginPath();
      c.rect(0, 0, w, h);
      c.clip();
      draw(c);
      c.restore();
    }
    tile('climate', 0, 0, 960, 400, climate);
    tile('horn', 990, 0, 384, 448, emblem);
    tile('radio', 0, 412, 544, 126, c => {
      c.fillStyle = '#10231f';
      c.fillRect(0, 0, 544, 126);
      text(c, 'FM1', 65, 50, 38, '#acebc8');
      text(c, 'ST', 66, 90, 19, '#80e9c5');
      digits(c, '0980', 288, 61, 78, '#afffd8');
      text(c, '·', 352, 93, 62, '#afffd8');
      text(c, 'MHz', 471, 75, 30, '#afffd8');
    });
    tile('hour', 572, 436, 360, 118, c => {
      text(c, 'HOUR', 41, 38, 21);
      text(c, 'MIN', 41, 82, 21);
      text(c, 'RESET', 313, 58, 21);
    });
    tile('gear', 570, 582, 242, 240, c => {
      text(c, '1   3   5', 120, 47, 48, ink, false);
      stroke(c, 'M52 72V169M120 72V169M188 72V169M52 120H188', ink, 6);
      text(c, '2   4   R', 120, 197, 48, ink, false);
    });
    tile('dash', 0, 702, 512, 110, c => {
      text(c, 'S R S', 256, 31, 48, '#54504d');
      text(c, 'AIRBAG', 256, 82, 35, '#54504d');
    });
    tile('speaker', 1030, 520, 472, 472, c => {
      c.fillStyle = '#151414';
      for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) {
        const u = x + (y % 2) * 0.5;
        if (u * u + y * y > 194) continue;
        c.beginPath();
        c.arc(236 + 16 * u, 236 + 16 * y, 5.7, 0, tau);
        c.fill();
      }
    });
    for (const [key, x, s] of [['light', 0, '◀   ◉   ≋D'], ['wipe', 340, '◿    ♢   ⌁'],
      ['switch', 680, '⇈      D≋']]) tile(key, x, 832, 328, 74, c => text(c, s, 164, 37, 46));
    tile('hazard', 0, 910, 124, 112, c => stroke(c, 'M62 15L113 99H11Z', ink, 12));
    tile('fuse', 140, 922, 256, 74, c => text(c, 'F U S E', 128, 37, 50, '#3f3d3c'));
    tile('ac', 410, 922, 152, 74, c => text(c, 'A/C', 76, 37, 46));
    tile('keys', 575, 922, 434, 74, c => text(c, '1    2    3    4    5    6', 217, 37, 41));
  });
  const paint = finish(new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  const lit = finish(paint.mat.clone());
  const clock = finish(new T.MeshBasicMaterial({ map: canvas(256, 84, () => {}) }));
  const backlit = new Set(['radio', 'keys', 'climate', 'ac', 'switch']);
  function print(b, key, x, y, z, w, h) {
    if (key === 'clock') return b.plane(clock, x, y, z, w, h);
    const [u, v, tw, th] = tiles[key];
    const g = new T.PlaneGeometry(w, h).translate(x, y, z), uv = g.attributes.uv;
    for (let i = 0; i < 4; i++)
      uv.setXY(i, (u + 2 + uv.getX(i) * (tw - 4)) / 1536, 1 - (v + 2 + (1 - uv.getY(i)) * (th - 4)) / 1024);
    b.put(backlit.has(key) ? lit : paint, g);
  }
  // Only re-upload the little clock when its displayed minute changes.
  let minute = -1;
  print.update = (time, sky, night) => {
    paint.mat.color.setScalar(1 - night * 0.88);
    lit.mat.color.setRGB(1 - night * 0.38, 1, 1 - night * 0.2);
    const start = sky === 'night' ? 21 : sky === 'sunset' ? 18 : 13;
    const next = (start * 60 + 15 + Math.floor(time / 60)) % 1440;
    if (minute === next) return;
    minute = next;
    const two = n => String(n).padStart(2, '0');
    const c = clock.mat.map.image.getContext('2d');
    c.fillStyle = '#191b21';
    c.fillRect(0, 0, 256, 84);
    digits(c, `${two(Math.floor(minute / 60))}:${two(minute % 60)}`, 128, 42, 48, '#e0edff');
    clock.mat.map.needsUpdate = true;
  };
  return print;
}

export function instruments(root, p) {
  const cluster = new T.Group();
  cluster.position.set(0, -260, -763);
  cluster.rotation.x = -0.235;
  root.add(cluster);
  const b = new Forms();
  const face = new T.MeshBasicMaterial({ map: canvas(1600, 640, card) });
  b.plane(finish(face), 0, 0, 0, 320, 128);
  b.turn(p.well, 0, -19, 0, [[27, 0.2], [26, 1.8], [25, 1.8], [24.5, 0.25]], 64);
  const blade = finish(new T.MeshBasicMaterial({ color: 0xff4029 }));
  const hand = new Forms();
  hand.surround(blade, 0, 22, 0, [[2.3, 48, 0, 0.5], [1.7, 48, 1, 0.5], [0, 0, 1, 0]]);
  const needle = hand.finish();
  const hands = [-87, 87].map(x => {
    b.turn(p.steel, x, 0, 0, [[52, 0], [51.5, 4], [50, 5.2], [48.3, 4], [48, 0.1]], 72);
    b.turn(p.silver, x, 0, 0, [[51.3, 4.2], [50.5, 5.3], [49.3, 5.3], [48.5, 4.25]], 72);
    b.disk(p.well, x, 0, 8.5, 8.6, 4.9, 1.9);
    b.disk(p.dark, x, 0, 9.1, 6.4, 1);
    const obj = needle.clone();
    obj.position.set(x, 0, 3);
    cluster.add(obj);
    return obj;
  });
  b.disk(p.well, 52, -39, 38, 3.5, 38);
  b.disk(p.grip, 52, -39, 41, 4, 5);
  const lens = finish(new T.MeshStandardMaterial({
    map: canvas(480, 192, c => {
      const g = c.createLinearGradient(170, 0, 250, 192);
      for (const [t, a] of [[0, 0.06], [0.34, 0.04], [0.64, 0.16], [0.78, 0.35],
        [0.81, 0.18], [1, 0.09]]) g.addColorStop(t, `rgba(218,228,236,${a})`);
      c.fillStyle = g;
      c.fillRect(0, 0, 480, 192);
    }),
    roughness: 0.19, transparent: true, depthWrite: false, opacity: 0.24,
  }));
  b.plane(lens, 0, 0, 16, 317, 124);
  cluster.add(b.finish());
  const warning = new T.Mesh(new T.PlaneGeometry(36, 20), new T.MeshBasicMaterial({
    transparent: true, depthWrite: false, map: canvas(216, 120, c => {
      c.shadowColor = '#ff1c0b'; c.shadowBlur = 24;
      text(c, '(!)', 108, 61, 74, '#ff3424');
    }),
  }));
  warning.position.set(0, 36, 2);
  cluster.add(warning);
  return (speed, rpm, brake, night) => {
    hands[0].rotation.z = 112 * deg * (1 - T.MathUtils.clamp(rpm / 4000, 0, 2));
    hands[1].rotation.z = 114 * deg * (1 - T.MathUtils.clamp(speed / 90, 0, 2));
    warning.visible = brake;
    face.color.setRGB(0.88 + night * 0.1, 0.89 + night * 0.2, 0.9 + night * 0.4);
    lens.mat.opacity = 0.24 - night * 0.2;
    blade.mat.color.setRGB(1 + night * 0.7, 0.055, 0.022);
  };
}
