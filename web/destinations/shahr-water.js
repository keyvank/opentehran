import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { at, channels, gate, lake } from './shahr-plan.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];

function basin(b, line, key) {
  polygon(b, key, line, 0.21, key === 'ripple' ? 8 : 3.2);
  let a = line.at(-1);
  for (const p of line) {
    const n = Math.ceil(Math.hypot(p[0] - a[0], p[1] - a[1]) / 3);
    const q = (i, y) => [a[0] + (p[0] - a[0]) * i / n, y, a[1] + (p[1] - a[1]) * i / n];
    for (let i = 0; i < n; i++) {
      beam(b, 'carved', q(i, .21), q(i + 1, .21), .52, .33);
      beam(b, 'teal', q(i, .38), q(i + 1, .38), .09, .02);
    }
    a = p;
  }
}

function jets(b, x, z, y, r, h, count, out) {
  for (let i = 0; i < count; i++) {
    const t = tau * i / count;
    const p = k => {
      const d = out ? 0.14 + k * r : (1 - 0.8 * k) * r;
      return [x + cos(t) * d, y + 4 * h * k * (1 - k), z + sin(t) * d];
    };
    for (let j = 0; j < 8; j++)
      b.rod('jet', p(j / 8), p((j + 1) / 8), .048, .039, 3);
    const [u,,v] = p(0);
    b.disc('aquamarine', u, v, y - .055, .125, .125, .09, 6);
  }
}

// Keep each spray rooted to the local slope. The central streams ripple
// outwards while each row of stepped jets runs towards the south gate.
export function spray(group) {
  const jets = group.getObjectByName('jet');
  if (!jets) return;
  const position = jets.geometry.attributes.position;
  const y = new Float32Array(position.count), phase = new Float32Array(y.length);
  const scale = new Float32Array(y.length);
  for (let i = 0; i < y.length; i++) {
    const x = position.getX(i), z = position.getZ(i);
    const centre = Math.abs(z - 1886) < 7;
    y[i] = height(x, z) + (centre ? Math.hypot(x - 1266, z - 1886) < .24 ? 4.46 : .55 : .21);
    scale[i] = position.getY(i) - y[i];
    phase[i] = centre ? Math.round(Math.atan2(z - 1886, x - 1266) * 8 / PI) * PI * .375 : z * .29;
  }
  return t => {
    for (let i = 0; i < y.length; i++)
      position.setY(i, y[i] + scale[i] * (0.82 + 0.17 * sin(t * 3 - phase[i])));
    position.needsUpdate = true;
  };
}

function entry(b) {
  b.frame(gate, () => {
    b.floor('pavers', 0, 0, 22.2, 13, .115, 3.3);
    b.floor('walk', 0, 0, 7.7, 17, .126, 4);
    for (const s of sides) {
      for (const i of [4.45, 10.44]) {
        const x = i * s, h = i < 6 ? 4.65 : 3;
        b.box('bond', x, .09, 0, 1.1, h, 1.1);
        b.box('faience', x, .61, 0, 1.12, h - 1.16, 1.12);
        b.box('carved', x, h, 0, 1.37, .25, 1.37);
        b.ball('light', x, h + .55, 0, .28, .36);
        b.floor('lampPool', x, 0, 12, 12, .23);
      }
      for (let i = 0; i <= 21; i++) {
        const x = s * (5 + i * .235), h = 2.85 - i * .055 + .32 * sin(i * .61);
        b.rod('rail', [x,.15,0], [x,h,0], .042, .032, 5);
        b.rod('bronze', [x,h,0], [x,h+.21,0], .079, 0, 4);
      }
      for (const y of [.44, 1.43]) b.box('rail', s * 7.5, y, 0, 5.2, .08, .11);
      b.bed(s * 7.4, 1.6, 4.6, 1.2, 'rose', 58);
      b.bed(s * 7.4, -1.6, 4.6, 1.2, 'honey', 58);
    }
    for (let i = 0; i < 24; i++) {
      const p = (j, d) => [-4.6 + j * 9.2 / 24, 4.44 + (1.32 + d) * sin(PI * j / 24), 0];
      for (const d of [0, .73]) b.rod('rail', p(i,d), p(i+1,d), .084, .084, 5);
      b.rod('bronze', p(i,0), p(i+1,.73), .04, .04, 4);
    }
    b.box('rail', 0, 4.02, 0, 9.5, .15, .41);
    b.sign(20, 0, 4.7, .27, 6.1);
    b.sign(9, 0, 4.7, -.27, 6.1, PI);
  });
}

export function pools(b) {
  entry(b);
  for (const [j, outline] of channels.entries()) {
    basin(b, outline, 'poolTile');
    const f = j ? [1264,1910,.091] : [1281,1754,.121];
    for (let i = 0; i < 19; i++) {
      const [x, z] = at(f, 0, i * 5 + 2);
      const h = 1.6 + 2.9 * sin(i * PI / 6) ** 2;
      b.rod('jet', [x,.17,z], [x,h,z], .153, .055, 6);
      b.disc('aquamarine', x, z, .184, .49, .49, .049, 10);
      if (i % 3 === 0) jets(b, x, z, .22, 1.82, h * .46, 5, true);
      else b.ring('spray', x, z, .241, 1.3, .92, .055, 12);
      b.floor('lampPool', x, z, 7, 7, .26);
    }
    b.frame(f, () => {
      for (const s of sides) {
        b.floor('pavers', s * 9, 47, 5.1, 105, .094, 4);
        b.floor('walk', s * 9.2, 47, 3.27, 104, .108, 4);
        for (let k = 0; k < 10; k++) {
          if (j === 0 && (k === 4 || (s === 1 && k < 3))) continue;
          if (j === 1 && (k === 4 || k > 7 || s === -1 && k < 3)) continue;
          b.bed(s * 12.35, 10 * k + 1, 1.05, 6.8, k % 2 ? 'honey' : 'rose', 42);
        }
      }
    });
  }
  b.road([1163,1873], [1248,1883], 5.5, .107, 'pavers');
  b.road([1285,1887], [1469,1907], 5.4, .11, 'pavers');
  b.road([1289,1801], [1365,1805], 4.8, .109, 'pavers');
  const x = 1266, z = 1886;
  b.disc('pavers', x, z, .05, 21.6, 21.6, .08, 64);
  for (const r of [7.6, 15.1, 18.9]) b.ring('porcelain', x, z, .15, r, r, .31, 64);
  b.disc('carved', x, z, .12, 5.22, 5.22, .46, 48);
  b.disc('poolTile', x, z, .58, 4.93, 4.93, .02, 48);
  b.ring('teal', x, z, .603, 5.18, 5.18, .24);
  b.lathe('carved', x, z, .59, [[1.45,0],[1.21,.32],[.55,.47],[.34,1.56],
    [1.71,1.84],[2.13,2.25],[2.13,2.43],[.37,2.44],[.28,3.24],[1.12,3.64],
    [1.22,3.88],[0,3.92]], 32, 1, .1);
  for (const [r,y] of [[2.14,2.9],[1.23,4.36]]) {
    b.lathe('faience', x, z, y, [[r,0],[r,.12],[r-.13,.14]], 32, 1, .098);
    for (let i = 0; i < 16; i++) {
      const a = i * PI / 8;
      b.rod('spray', [x+r*cos(a),y,z+r*sin(a)],
        [x+(r+.36)*cos(a),r > 2 ? .59 : 3.02,z+(r+.36)*sin(a)], .038, .074, 4);
    }
  }
  jets(b, x, z, .61, 4.42, 3.08, 16, false);
  b.rod('jet', [x,4.46,z], [x,6.52,z], .145, .047, 6);
  for (let i = 0; i < 8; i++) {
    const t = (i + .5) * PI / 4 + .11;
    const point = r => [x + r * cos(t), z + r * sin(t)];
    b.frame([...point(11), t], () => {
      b.bed(0, 0, 5.6, 2.05, i % 2 ? 'rose' : 'honey', 90);
      for (const s of sides) b.bed(.12, 1.45 * s, 4.46, .71, i % 2 ? 'ivory' : 'rose', 35);
    });
    b.floor('lampPool', ...point(3), 7, 7, .63);
  }
  b.board(20, 1256, 1893, .53, 3.1);
}

// Twin-hulled pedal craft. The bow, swept neck, bill, seats and the wake
// move together; the orbit follows the low-resolution terrain under the lake.
function swan(b, colour) {
  for (const s of sides) {
    b.ball('ivory', .61*s, .23, 0, .35, .39, 1.86, 10);
    b.ball(colour, .61*s, .39, 0, .37, .15, 1.8);
    b.box(colour, .34*s, .46, -.39, .59, .14, .59);
    b.box(colour, .34*s, .57, -.68, .59, .48, .12);
    b.rod('steel', [.34*s,.48,.32], [.34*s,.7,.58], .048);
    b.rod('spray', [.91*s,.08,0], [1.93*s,.09,-3.18], .044, .017, 4);
  }
  b.box('carved', 0, .21, 0, 1.44, .23, 2.48);
  const neck = [[0,.5,1.04],[0,.91,1.25],[0,1.46,1.03],[0,1.77,1.18],[0,1.78,1.47]];
  for (let i = 0; i < neck.length - 1; i++)
    b.rod('ivory', neck[i], neck[i+1], .257-i*.038, .229-i*.03, 8);
  b.ball('ivory', 0, 1.74, 1.46, .22, .236, .31);
  b.rod('orange', [0,1.69,1.67], [0,1.58,2], .146, .025);
  for (const s of sides) b.ball('iron', s*.2, 1.78, 1.54, .04,.044,.044,5);
}

export function shore(b, moving) {
  basin(b, lake, 'ripple');
  for (const [x,z,r,d,colour] of [[1518,1790,8,7,'red'],[1553,1794,15,11,'enamelBlue'],
    [1495,1775,10,9,'honey']]) {
    moving(m => swan(m, colour), (g, t) => {
      const a = t * .126 + x, u = x + r * sin(a), v = z + d * cos(a);
      g.position.set(u, height(u,v) + .21 + .032 * sin(t * 1.93 + z), v);
      g.rotation.set(.012 * sin(t), a + PI/2, .024 * cos(t * 1.9 + x), 'YXZ');
    });
  }
  // Edge promenade and life rings. The south-west bay remains in open view.
  for (const [a,p] of [[[1463,1811],[1506,1813]],[[1506,1813],[1531,1827]],
    [[1531,1827],[1580,1827]],[[1580,1827],[1597,1807]]])
    b.road(a,p,4.7,.117,'pavers');
  b.board(1, 1508, 1806, .36, 3.77);
  b.frame([1556,1816,-.297], () => {
    for (let i = -10; i <= 10; i++) b.box('earth', i*.55, .07, 3.37, .53, .16, 5);
    for (const s of sides) {
      for (let i = 0; i <= 5; i++) b.rod('iron', [s*(1+i*.92),.05,.56], [s*(1+i*.92),1.17,.56], .05);
      b.box('rail', 3.3*s, 1.15, .56, 4.82, .13, .13);
      for (let j = 0; j < 16; j++) {
        const p = a => [s*2 + .34*cos(a),.77 + .34*sin(a),.69];
        b.rod(j % 4 ? 'orange' : 'white', p(j*PI/8), p((j+1)*PI/8), .073, .073, 5);
      }
    }
  });
  // The smaller, separately mapped pool below the east shore.
  b.disc('poolTile',1579,1818,.08,6.52,6.24,.148,18);
  b.ring('carved',1579,1818,.24,6.6,6.35,.35,18);
  jets(b,1579,1818,.24,3.4,2.48,7,true);
  for (const [x,z] of [[1479,1793],[1484,1754],[1537,1769],[1577,1779],[1580,1799],[1536,1820]]) {
    for (let i = 0; i < 14; i++) {
      const u = x + 1.82*cos(i*19), v = z + 1.24*sin(i*8);
      const y = 1.02 + .35 * sin(i*17);
      b.rod('leaf',[u,.11,v],[u+.21,y,v],.042,.016,3);
      b.rod('cast',[u+.21,y-.18,v],[u+.27,y+.15,v],.05,.026,4);
      b.quad('green',[u,.16,v],[u,.16,v+.08],[u-.44,y*.7,v],[u-.22,y*.63,v-.08]);
    }
  }
}
