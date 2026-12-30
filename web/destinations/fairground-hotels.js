import { beam } from '../architecture.js';
import { frames, sofaSets } from './fairground-plan.js';
import { sides } from './fairground-kit.js';

const pearl = '#efe3ca', walnut = '#482d2b', brass = '#c49c59', dark = '#223339';

// The Hyatt-era tower has a strongly asymmetric green glass spine and
// scalloped stair ends. Keep the high-rise horizontal across the Evin slope.
function azadiTower(stand) {
  const b = stand(frames.azadi, 'level');
  b.box(pearl, 0, -0.5, -6.5, 61.5, 11.6, 31);
  b.box('#c9b698', 0, 10.9, 0, 56, 70.7, 20.6);
  for (const s of sides) {
    const z = s * 10.61, x = s * 28;
    for (const [a, u, n] of [[-27.9, 4.1, 10], [12.1, 27.9, 5]]) {
      b.wall('rooms', [s*a, z], [s*u, z], 11.2, 67.2, n/8, 21/8);
      for (let j = 0; j <= 21; j++) {
        b.box(pearl, s*(u+a)/2, 10.95+j*3.2, z, u-a, 0.79, 0.56);
        b.box('#a78e75', s*(u+a)/2, 10.78+j*3.2, z, u-a, 0.14, 0.51);
      }
      for (let j = 0; j <= n; j++)
        b.box(pearl, s*(a+(u-a)*j/n), 11.2, z, 0.17, 67.2, 0.41);
    }
    b.box('glass', s*8.1, 10.5, s*11, 7.98, 65.8, 1.1);
    for (let j = 0; j <= 4; j++)
      b.box('#284853', s*(4.1+j*2), 10.5, s*11.57, 0.13, 65.8, 0.16);
    b.box(walnut, s*8.1, 73.4, s*11.6, 9.7, 1.65, 1.2);
    b.box(pearl, s*8.1, 74.4, s*11.4, 9.6, 9.9, 2.4);
    b.sign(s*8.1, 80.4, s*12.69, 8.6, 2.38, 'هتل آزادی', 'A Z A D I', '#584135', s < 0 ? Math.PI : 0);
    b.box(pearl, x, 9, 0, 2, 74, 21);
    b.box(dark, x + s*1.6, 10.4, 0, 3.2, 70.8, 17.5);
    for (let j = -4; j <= 4; j++) {
      const d = 2.3 - 0.09*j*j;
      b.box(pearl, x + s*(1.9+d/2), 10.1, j*2.15, d+1, 72.6, 1.33);
    }
    b.box(brass, 0, 81.4, s*10.47, 55.8, 0.52, 0.4);
    b.box('goldLight', 0, 81.2, s*10.48, 55.8, 0.13, 0.35);
  }
  b.box('#b6a797', 1, 81.5, -2, 23, 2, 11);
  for (let i = 0; i < 5; i++) b.box('metal', -8+i*4, 83.4, -3, 3, 1.2, 3.2);
  for (const s of sides) {
    // Low banquet rotundas either side of the lobby.
    const x = s * 30;
    b.box(pearl, s*22, -0.3, 18, 16, 8.45, 22);
    b.lathe(pearl, x, 22, 0, [[13, -0.3], [13, 4.8], [13.35, 5.3]], 12);
    b.lathe('glass', x, 22, 0, [[13.05, 5.15], [13.05, 7.92]], 12);
    b.lathe(pearl, x, 22, 0, [[13.55,7.8], [13.55,8.5], [12,8.7], [0,8.7]], 12);
    for (let i = 0; i < 12; i++) {
      const t = i*Math.PI/6;
      b.box(brass, x+13.05*Math.cos(t), 5, 22+13.05*Math.sin(t), 0.18, 3.2, 0.18);
    }
  }
}

function esteghlalTowers(stand) {
  for (const east of [false, true]) {
    const b = stand(east ? frames.east : frames.independence, 'level');
    const w = east ? 26 : 27, d = east ? 10.6 : 9.5, levels = east ? 15 : 14;
    const cap = levels * 3.43 + 8.6;
    const stone = east ? '#ccae7e' : '#f7f3e7', glow = east ? 'goldLight' : 'neon';
    b.box(dark, 0, 8.3, 0, w*2-0.8, cap-8, d*2-1);
    b.slab(stone, 0, cap, 0, 2*w+0.9, east ? 4.2 : 2.7, d*2+2.7);
    b.slab(stone, 0, cap + (east ? 4.1 : 2.5), 1.1, 2*w+2, 0.51, d*2+5.8);
    b.box('#91827a', 2, cap+2.88, 0, 21, 2, 11);
    if (east) b.box(pearl, 0, -0.25, 0, 52, 8.8, 20.9);
    for (const s of sides) {
      const z = s*d;
      b.wall('rooms', [-s*(w-1), z], [s*(w-1), z], 8.6, cap-8.6, 2.5, levels/8);
      for (let i = 0; i <= levels; i++) {
        const y = 8.43 + 3.43*i;
        if (east) {
          // Projecting horizontal balcony decks and continuous parapets.
          b.slab(stone, 0, y, z+s*0.68, w*2-2, 0.29, 1.9);
          b.wall('glass', [-w+1, z+s*1.55], [w-1, z+s*1.55], y+0.24, 0.79);
          b.box(brass, 0, y+1.02, z+s*1.55, 2*w-2, 0.09, 0.12);
          b.box(glow, 0, y+0.19, z+s*1.67, w*2-2, 0.072, 0.07);
        } else {
          b.box(stone, 0, y, z+s*0.2, 2*w, 0.24, 0.58);
        }
      }
      for (let j = 0; j <= 20; j++) {
        const x = (w-1)*(j/10-1);
        b.box(stone, x, 8.6, z+s*0.24, east ? 0.21 : 0.3, cap-8.6, east ? 1.1 : 0.66);
      }
      b.box(stone, s*(w-0.9), 8, 0, 1.95, cap-6.95, 2*d+2.3);
      b.box(glow, s*(w-0.32), 8.5, d+1.2, 0.64, cap-8, 0.12);
      b.box(glow, 0, cap, z+s*1.41, w*2, 0.15, 0.12);
      if (east) {
        b.wall('glass', [-26, z], [26, z], -0.3, 7.7);
      } else {
        b.box(stone, s*21, -0.3, 0, 12, 9, 19.3);
        b.wall('glass', [15*s, 9.75], [26.9*s, 9.75], 0, 7);
      }
    }
    if (east) {
      b.slab(stone, 0, 5.9, 12.86, 53, 0.5, 5.2);
      for (let i = -6; i <= 6; i++) {
        b.box(stone, i*4, 0, 13.55, 0.62, 6, 0.62);
        b.box('goldLight', i*4, 5.7, 13.55, 0.74, 0.19, 0.74);
      }
      b.sign(0, 4.92, 14.43, 10, 1.96, 'برج شرقی', 'EAST TOWER', '#644125');
    }
    b.sign(0, cap+1.5, d+1.49, 26, 2.6, 'هتل پارسیان استقلال', 'P A R S I A N   E S T E G H L A L', '#283654');
  }
}

export function piano(b, x, z, y) {
  for (const [a, v] of [[-0.69, 0.6], [0.69, 0.6], [-0.28, -1.03]])
    b.box('#151820', x+a, y, z+v, 0.11, 0.76, 0.12);
  b.disc('#10151b', x, z-0.35, y+0.68, 0.93, 1.05, 0.36, 16);
  b.box('#121517', x, y+0.69, z+0.46, 1.86, 0.35, 0.69);
  b.box('ivory', x, y+0.76, z+0.89, 1.67, 0.04, 0.21);
  for (let j = -13; j <= 13; j++) if (j % 4)
    b.box('slate', x+0.06*j, y+0.8, z+0.85, 0.032, 0.036, 0.16);
  b.quad('#121318', [x-0.94,y+1,z+0.65], [x+0.92,y+1.81,z+0.65],
    [x+0.35,y+1.63,z-1.24], [x-0.82,y+1,z-1.33]);
  b.rod(brass, [x+0.68,y+1,z+0.18], [x+0.68,y+1.7,z+0.18], 0.03);
  b.box(walnut, x, y, z+1.55, 0.85, 0.47, 0.45);
}

function lounge(stand, azadi) {
  const f = azadi ? frames.azadi : frames.independence;
  const b = stand(f), p = stand(f, 'pave'), roof = stand(f, 'level');
  const v = azadi ? 18 : 0, door = v+14;
  const trim = azadi ? walnut : '#1a3043', cushion = azadi ? '#913f3b' : '#8ca6a6';
  // Reception is entered at grade; the interior floor has the same
  // triangulation as the walk outside, including the lobby threshold.
  p.floor('porcelain', 0, v+2.5, 30, 23, 0.168, 4.8);
  p.floor('kilim', 0, v+7.5, 5, 12, 0.186);
  roof.slab(pearl, 0, 8.1, v+2.5, 31.7, 0.82, 24.7);
  b.box(trim, 0, 0, v-9, 30, 8.65, 0.53);
  for (const s of sides) {
    b.box(trim, s*15, 0, v+2.6, 0.5, 8.6, 23);
    b.wall('clear', [s*3.45,door], [s*15.1,door], 0, 6.05);
    b.box(trim, s*9.24, 0.11, door, 11.56, 0.33, 0.23);
    for (let j = 0; j <= 5; j++) {
      b.box(brass, s*(3.45+j*2.3), 0.1, door, 0.12, 6.18, 0.19);
      b.box(brass, s*(5.2+j*1.55), 0.31, v-8.55, 0.1, 6.64, 0.16);
    }
    b.box('goldLight', s*3.45, 0.22, door+0.12, 0.075, 4.5, 0.17);
    b.box(trim, s*3.67, 0.11, door-0.52, 0.3, 4.4, 1.2);
    b.box(brass, s*3.68, 1, door+0.21, 0.07, 0.78, 0.1);
    for (let j = 0; j < 5; j++) {
      const z = v - 5.6 + j*3.9;
      b.box(brass, s*14.64, 0.26, z, 0.21, 6.1, 0.18);
      b.box('light', s*14.45, 1.8, z, 0.19, 1.27, 0.23);
      p.floor('lampPool', s*13.4, z, 6, 6, 0.2);
    }
  }
  b.wall('clear', [-3.45, door], [3.45, door], 4.52, 1.53);
  b.box(pearl, 0, 6, door-0.06, 30.5, 2.7, 0.38);
  // Lobby nameboard and concierge desk, inset panels and a wall of key boxes.
  b.sign(0, 3.65, v-8.61, 8.4, 1.93, 'پذیرش', 'R E C E P T I O N', azadi ? '#4e231d' : '#192736');
  b.box(trim, 0, 0.15, v-5.1, 9.78, 1.21, 1.28);
  b.box(brass, 0, 1.33, v-5.1, 10, 0.09, 1.45);
  b.box('goldLight', 0, 0.34, v-4.43, 9.54, 0.043, 0.05);
  for (const x of [-3.9, -1.3, 1.3, 3.9]) {
    b.box(pearl, x, 0.46, v-4.43, 1.85, 0.68, 0.13);
    b.box(dark, x, 1.43, v-5.28, 0.59, 0.34, 0.086);
    b.box(brass, x, 1.41, v-5.25, 0.24, 0.06, 0.29);
  }
  for (const [x, a] of sofaSets) {
    const z = v + a;
    p.floor('kilim', x, z, 5.8, 3.8, 0.182);
    b.disc(walnut, x, z, 0.36, 0.72, 0.58, 0.27, 12);
    b.lathe(brass, x, z, 0.63, [[0.08,0], [0.17,0.12], [0.08,0.33]], 8);
    b.ball('rose', x, 1.07, z, 0.21, 0.15, 0.17, 6);
    for (const s of sides) {
      const u = x + s*1.72;
      b.box(trim, u, 0.17, z, 1.31, 0.26, 2.72);
      b.box(cushion, u+s*0.53, 0.4, z, 0.37, 0.83, 2.72);
      for (const t of sides) {
        b.box(cushion, u, 0.4, z+t*0.63, 1.1, 0.32, 1.21);
        b.box(cushion, u, 0.4, z+t*1.25, 1.23, 0.52, 0.2);
        b.box(pearl, u+s*0.28, 0.71, z+t*0.84, 0.22, 0.39, 0.45);
      }
    }
  }
  piano(b, 9, v-1, 0.165);
  for (const z of [v+0.35, v+9.2]) {
    // Stepped glass-drop chandeliers and pool of warm light.
    roof.rod(brass, [0,8.1,z], [0,6.45,z], 0.05);
    for (let j = 0; j < 3; j++) {
      const y = 6.45-j*0.45, r = 1.64-j*0.49;
      roof.lathe(brass, 0, z, y, [[r,-0.09], [r,0.12], [0,0.12]], 18);
      for (let k = 0; k < 18; k++) {
        const t = k*Math.PI/9;
        roof.box(k%3 ? 'light' : 'goldLight', r*Math.cos(t), y-0.69, z+r*Math.sin(t), 0.085, 0.62, 0.085);
      }
    }
    p.floor('lampPool', 0, z, 13, 13, 0.218);
  }
}

function porch(stand, azadi) {
  const f = azadi ? frames.azadi : frames.independence, b = stand(f);
  const p = stand(f, 'pave'), start = azadi ? 32 : 14, end = azadi ? 44.6 : 25.2;
  const width = azadi ? 8.7 : 8.5;
  const en = azadi ? 'PARSIAN AZADI HOTEL' : 'PARSIAN ESTEGHLAL HOTEL';
  const fa = azadi ? 'هتل پارسیان آزادی' : 'هتل پارسیان استقلال';
  p.floor('pavers', 0, start+2.5, 29, 5.3, 0.139, 4);
  p.floor('kilim', 0, start+1.7, 5, 3.6, 0.181);
  if (!azadi) p.floor('street', 0, 21.3, 25, 5.6, 0.069, 6);
  const trim = azadi ? walnut : dark;
  for (const s of sides) {
    const x = width*s, z = azadi ? 43.5 : 24;
    b.box(pearl, x, 0.12, z, 0.68, 4.6, 0.64);
    b.box(brass, x, 0.09, z, 0.79, 0.43, 0.77);
    b.box('goldLight', x, 0.6, z+0.34, 0.077, 3.48, 0.067);
    b.slab(trim, x, 4.52, (start+end)/2, 0.54, 0.5, end-start);
    b.quad(azadi ? 'clear' : pearl, [x,4.87,start], [x,4.87,end], [0,6.71,end], [0,6.71,start]);
    for (let i = 0; i <= 7; i++) {
      const w = start + i*(end-start)/7;
      beam(b, brass, [x,4.93,w], [0,6.75,w], 0.16, 0.22);
      b.box('light', x, 4.45, w, 0.32, 0.095, 0.5);
    }
    beam(b, 'goldLight', [x,4.93,end+0.11], [0,6.75,end+0.11], 0.09, 0.1);
    const a = (azadi ? 11.5 : 17.8)*s, v = azadi ? 54 : 24.5;
    b.box(pearl, a, 0.075, v, 6.35, 0.4, 13.4);
    b.box('leaf', a, 0.47, v, 6.05, 0.17, 13.15);
    for (let j = -1; j <= 1; j++) {
      b.tree(a+1.6*s, v+j*4, j ? 6.7 : 8.5, 'cypress', 0.5);
      b.flowerBed(a-1.2*s, v+j*4, 1.2, 1.85, j ? 'rose' : 'honey');
    }
    b.flagpole(a, v-5.9, 9.4, 2);
    b.lamp(a-4.18*s, v+4.4, 3.2);
    b.lathe(brass, x*0.74, start+0.9, 0.14, [[0.33,0],[0.59,0.81],[0.48,0.99],[0,0.99]], 12);
    b.tree(x*0.74, start+0.9, 1.67, 'hedge', 1);
  }
  b.slab(trim, 0, 4.04, end, width*2+0.8, 0.82, 0.51);
  b.sign(0, 4.84, end+0.28, 10.8, 1.96, fa, en, azadi ? '#593922' : '#15283e');
  p.floor('lampPool', 0, end-3.1, 17, 13, 0.182);
}

export function hotels(zone) {
  zone(frames.azadi, 628, azadiTower);
  zone(frames.independence, 685, esteghlalTowers);
  for (const azadi of [true, false]) {
    zone(azadi ? frames.azadi : frames.independence, 230, stand => {
      porch(stand, azadi);
      lounge(stand, azadi);
      if (azadi) {
        const b = stand(), p = stand(undefined, 'pave');
        p.floor('walk', 0, 53.8, 7.6, 23.2, 0.113, 3);
        for (const s of sides) p.floor('pavers', s*3.3, 53.8, 0.43, 23.2, 0.128, 2.6);
        b.bench(5.96, 52, Math.PI/2);
      } else {
        const b = stand(), p = stand(undefined, 'pave');
        p.floor('walk', 0, 32, 9, 15, 0.119, 3);
        // The two lobby approaches connect below the green against Parkway.
        p.road([-7, 30], [-45, 4], 4.8, 0.105, 'pavers');
        p.road([-45, 4], [-72, -3], 4.8, 0.102, 'pavers');
        for (let i = 0; i < 5; i++) {
          b.tree(-34-i*6, 17-i*3, 6+i%3, i%2 ? 'cedar' : 'plane', 0.065);
          b.lamp(-34-i*6, 7.2-i*3.2);
        }
      }
    });
  }
}
