import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup } from '../terrain.js';
import { places } from './tabiat-plan.js';

const { cos, sin } = Math;
export const sides = [-1, 1];
export function frame([x, y, z], angle, grade = 0) {
  const c = cos(angle), s = sin(angle);
  return (u, v, h) => [x + u*c - v*s, y + h + grade*u, z + u*s + v*c];
}

// End joints, countersunk screws and fine streaks in the transverse boards.
function timber() {
  return graphic(512, 512, c => {
    c.fillStyle = '#51372a';
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16; i++) {
      const x = i * 32;
      c.fillStyle = ['#d4a875','#b78453','#bd915f','#c5925f','#cfa376'][i*7%5];
      c.fillRect(x+1, 0, 30, 512);
      for (let j = 0; j < 23; j++) {
        const u = x + 3 + j*1.14;
        c.strokeStyle = j % 3 ? '#7531132e' : '#ffe3a854';
        c.beginPath();
        c.moveTo(u, 0);
        c.bezierCurveTo(u+3*sin(j+i), 210, u-4*cos(i-j), 370, u, 512);
        c.stroke();
      }
      c.fillStyle = '#503525';
      for (const u of [7, 24]) for (const v of [7, 505]) c.fillRect(x+u, v, 2, 2);
    }
  });
}

// A repeating strip of low groundcover; alpha tested rather than blended so
// the second planting row, cable mesh and rails remain in depth order.
function plants() {
  return graphic(512, 128, c => {
    for (let i = 0; i < 410; i++) {
      const x = (i*177.63)%512, y = 31 + 39*sin(x*0.075)**2 + (i*11.1)%48;
      c.fillStyle = ['#3d5924','#7b8d2a','#496934','#91a337','#55712a'][i%5];
      c.beginPath();
      c.ellipse(x, y+14, 8, 24, 0.96*sin(i*5.7), 0, tau);
      c.fill();
      if (i%6) continue;
      c.fillStyle = ['#ffe2ac','#d44b50','#f2a42e','#fffcdb','#ed6978'][(i/6)%5];
      for (let j = 0; j < 5; j++) {
        c.beginPath();
        c.arc(x+5*cos(j*tau/5), y+5*sin(j*tau/5), 4, 0, tau);
        c.fill();
      }
      c.fillStyle = '#c88023';
      c.fillRect(x-2, y-2, 4, 4);
    }
  });
}

const labels = [
  ['Tabiat Bridge', 'پل طبیعت'], [places[0][0], 'گذر گل‌های پل طبیعت'],
  ['Coffee Terrace', 'تراس کافه پل طبیعت'], ['Steel Tree Walk', 'گذر درختان فولادی'],
  ['Alborz Mountains', 'کوه‌های البرز'], ['Taleghani Park', 'بوستان طالقانی'],
  ['Ab-o-Atash Park', 'بوستان آب و آتش'], ['Tea  ·  Coffee  ·  Cake', 'چای   قهوه   کیک'],
  ['Tabiat Food Court', 'فودکورت طبیعت'], ['Modarres Expressway', 'بزرگراه مدرس'],
];

function lettering() {
  return graphic(1024, 1024, c => {
    c.fillStyle = '#123b40';
    c.fillRect(0, 0, 1024, 1024);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < labels.length; i++) {
      const [en, fa] = labels[i], x = 256+i%2*512, y = (i>>1)*128;
      c.fillStyle = [2,7,8].includes(i) ? '#623123' : '#123b40';
      c.fillRect(x-256, y, 512, 128);
      c.fillStyle = '#fff9dc';
      c.font = 'bold 47px Vazir';
      c.direction = 'rtl';
      c.fillText(fa, x, y+40, 464);
      c.direction = 'ltr';
      c.font = 'bold 30px Inter';
      c.fillStyle = '#ffcb79';
      c.fillText(en.toUpperCase(), x, y+93, 454);
      for (const k of sides) c.fillRect(x+240*k, y+16, 3, 96);
    }
    // West entrance: an elevation sketch and a compass for the two parks.
    c.fillStyle = '#fff9dc';
    c.font = 'bold 51px Vazir';
    c.fillText('پل طبیعت', 512, 690);
    c.font = 'bold 28px Inter';
    c.fillText('TABIAT    /    2014', 512, 746);
    const line = (x, y, a, b, w, ink) => {
      c.strokeStyle = ink;
      c.lineWidth = w;
      c.beginPath(); c.moveTo(x, y); c.lineTo(a, b); c.stroke();
    };
    for (const x of [214, 514, 834]) {
      for (const s of sides) {
        line(x+13*s, 941, x+4*s, 873, 9, '#f7be6d');
        line(x+4*s, 873, x+69*s, 832, 8, '#f7be6d');
        line(x+4*s, 873, x+28*s, 832, 5, '#f7be6d');
      }
    }
    for (let k = 0; k < 40; k++) line(52+k*23, k%2 ? 831:793, 75+k*23, k%2 ? 793:831, 4, '#a9dbca');
    for (const y of [793,831]) line(52, y, 972, y, 7, '#fff0d0');
    for (const x of [514,834]) line(x-42, 776, x+42, 776, 8, '#fff0d0');
    c.font = 'bold 35px Vazir';
    c.fillText('آب و آتش', 150, 711);
    c.fillText('طالقانی', 870, 711);
    c.font = 'bold 24px Inter';
    c.fillText('W  /  AB-O-ATASH', 150, 752);
    c.fillText('TALEGHANI  /  E', 870, 752);
    c.fillStyle = '#ffcb79';
    c.fillText('DIBA   ·   LEILA ARAGHIAN   +   ALIREZA BEHZADI', 512, 987);
  });
}

// This palette and the two time-of-day adjustments are local to the span.
// The shared glass, contact shadows and lamp pools retain their city settings.
export function materials() {
  const alloy = lambert(0x9ca8a9, null, { emissive: 0x416695 });
  const glow = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true });
  const net = graphic(64, 64, c => {
    c.strokeStyle = '#758080'; c.lineWidth = 2.8;
    c.beginPath();
    c.moveTo(0,0); c.lineTo(64,64); c.moveTo(0,64); c.lineTo(64,0); c.stroke();
  });
  return {
    alloy, glow, plain: lambert(0xffffff, null, { vertexColors: true }),
    label: new T.MeshBasicMaterial({ map: lettering() }),
    wood: lambert(0xffffff, timber(), { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    cable: lambert(0xffffff, net, { alphaTest: 0.35 }),
    plant: lambert(0xffffff, plants(), { alphaTest: 0.45 }),
    setSky(sky) {
      alloy.emissiveIntensity = sky === 'night' ? 0.91 : sky === 'sunset' ? 0.25 : 0;
      glow.color.setScalar(sky === 'night' ? 1.6 : sky === 'sunset' ? 1 : 0.6);
    },
  };
}

const glow = { amber: 0xffc15f, ice: 0x8eeeff, opal: 0xfff0ca };
export class Trim extends Plaza {
  constructor() { super({}); }

  // Face the +v direction in a local frame. Reverse the handedness for
  // lettering on the far side of the walkway.
  sign(i, p, w, reverse = false) {
    const large = i === 'diagram', h = large ? w*0.375 : w*0.25;
    const a = reverse ? w/2 : -w/2;
    this.quad('label', p(a,0,-h/2), p(-a,0,-h/2), p(-a,0,h/2), p(a,0,h/2));
    const u = large ? 0 : (i%2)/2, v = large ? 0.375 : 1 - (i>>1)/8;
    const l = u+0.002, r = u+(large ? 1:0.5)-0.002, t = v-0.002, b = v-(large ? 0.375:0.125)+0.002;
    this.parts.label.uv.splice(-8, 8, l,b,r,b,r,t,l,t);
  }

  // Group all the untextured swatches into two vertex-coloured draws. Leave
  // textured materials in their normal batches. Only paving follows the DEM.
  place(parent, palette, terrain = false) {
    const parts = {};
    for (const [key, src] of Object.entries(this.parts)) {
      if (palette[key] || mats[key]?.map || key === 'clear') {
        parts[key] = src;
        continue;
      }
      const col = glow[key] ? new T.Color(glow[key]) : mats[key].color;
      const dst = parts[glow[key] ? 'glow' : 'plain'] ??= { pos: [], idx: [], uv: [], tint: [] };
      const offset = dst.pos.length/3;
      for (const i of src.idx) dst.idx.push(i+offset);
      for (const v of src.pos) dst.pos.push(v);
      for (const v of src.uv) dst.uv.push(v);
      for (let i = 0; i < src.pos.length; i += 3) dst.tint.push(col.r, col.g, col.b);
    }
    for (const [key, { pos, idx, uv, tint }] of Object.entries(parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(parent, g, palette[key] || mats[key]);
      m.castShadow = !terrain && (key === 'alloy' || key === 'plain');
    }
    if (terrain) groundGroup(parent, 0, 0, parent.children.map(m => m.material));
  }
}
