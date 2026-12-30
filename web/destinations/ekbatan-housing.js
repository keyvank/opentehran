import { point, rect, blocked, along } from './ekbatan-plan.js';
import {
  digit, cream, white, concrete, dark, iron, saffron, teal, glow,
  form, entrance, vent, cooler, mural, lamp, bench, lightStrip,
} from './ekbatan-kit.js';
import { height } from '../terrain.js';

const story = 3.08;
const sides = [-1, 1];
const accents = [teal, 0x933f2d, 0x416282, 0x748348, 0xac6f39];
const bases = [0xe3d7c1, 0xe7d9bb, 0xe2d2b7, 0xe1dbce, 0xd7d1c9];
const wrap = n => Math.abs(Math.round(n)) % 5;

function datum(f) {
  let high = -Infinity, low = Infinity;
  for (const s of sides) for (let i = 0; i <= 6; i++) {
    const h = height(...point(f, (i / 6 - 0.5) * f.w, s * f.d / 2));
    high = Math.max(high, h);
    low = Math.min(low, h);
  }
  return [high + 3.85, low - 0.26];
}

// Twelve-storey core, nine-storey shoulder, five-storey outer terrace.
// The end walls also carry the horizontal reveal, wrapping round the corner.
function tiers(f) {
  if (f.style !== 'step') return [[0, f.w, 11]];
  return [[-f.w * 0.29, f.w * 0.42, 11], [f.w * 0.075, f.w * 0.31, 8],
    [f.w * 0.365, f.w * 0.27, 4]];
}

function ribbon(b, u, y, v, w, floors, side, color, seed) {
  const bays = Math.max(1, Math.round(w / 3.75)), bay = w / bays;
  for (let i = 0; i < bays; i += 6) {
    const n = Math.min(bays - i, 6), x = u - w / 2 + bay * (i + n / 2);
    for (let j = 0; j < floors; j += 4) {
      const m = Math.min(floors - j, 4);
      const k = Math.abs(seed + 7*i + j);
      b.wall(color, x, y + j * story, v, n * bay, m * story,
        [(k % 3) * 128, (k % (5 - m)) * 128, 128 * n, 128 * m], side);
    }
  }
}

function housing(b, f, detail) {
  const [base, foot] = datum(f), d = f.d / 2;
  b.use(f);
  const seed = Math.round(f.x + 3 * f.z);
  const accent = accents[wrap(seed)], skin = bases[wrap(seed * 3)];
  const duplex = f.style === 'duplex';
  const link = f.style === 'link';
  if (!detail) {
    b.floor(0x736e67, 0, base, 0, f.w, f.d, form);
    if (!link) b.box(0x80776e, 0, foot, 0, f.w, base - foot - 0.025, f.d - 5.2, form);
    if (!link) {
      // Cast-in-place lift core, a full-storey mechanical headhouse and vents.
      const x = duplex ? 0 : -0.3 * f.w;
      const roof = base + 11 * story;
      b.box(concrete, x, roof, 0, 7.8, 3.3, 10.1, form);
      b.box(0xb3a38b, x, roof+3.3, 0, 7.96, 0.25, 10.3);
      for (const s of sides) {
        b.wall(iron, x, roof + 0.4, s * 5.09, 4.7, 1.85, vent);
        b.box(0xc8bcac, x, base, s * (d - 0.48), 3.15, roof - base + 0.82, 2.45, form);
        b.wall(0x6a7377, x, base + 0.22, s * (d+0.76), 1.12, roof - base, vent);
      }
    }
  }
  for (const [x, w, floors] of tiers(f)) {
    const y = base + floors * story;
    if (!detail) {
      b.floor(0xa19788, x, y, 0, w, f.d, form);
      for (const s of sides) {
        ribbon(b, x, base, s*d, w, floors, s, skin, seed + s);
        // In the step profile the lower part of each return is interior.
        const lower = f.style !== 'step' || floors === 4 ? 0 : floors === 11 ? 8 : 4;
        if (s === 1 || floors === 11) {
          const end = x + s * (w / 2 - 0.004);
          const bottom = base + (s === 1 ? lower : 0) * story;
          const rise = y - bottom;
          b.quad(skin, [end,bottom,s*d], [end,bottom,-s*d], [end,y,-s*d], [end,y,s*d], form);
          for (let i = 0; i < Math.round(rise / story); i++) {
            const v = bottom + i * story + 1.11, z = (duplex ? 0.65 : 0.78) * d;
            b.quad(0xb7b9b6, [end+s*0.03,v,s*z], [end+s*0.03,v,-s*z],
              [end+s*0.03,v+1.36,-s*z], [end+s*0.03,v+1.36,s*z], [0,19,512,62]);
          }
        }
        b.box(cream, x, y, s * (d - 0.06), w, 0.71, 0.38, form);
        b.box(concrete, x + s * (w/2-0.1), y, 0, 0.21, 0.71, f.d-0.46, form);
      }
      if (!link && w > 14) {
        for (const s of sides) b.box(0xabaaa4, x + s * 4.5, y, -3.1, 1.5, 1.42, 1.67, cooler);
      }
      continue;
    }
    if (link) continue;
    // Narrow projecting drip ledges with a dark underside. Voids behind a
    // deeper breast wall form the loggias. Selective, not uniform, occupation.
    for (const s of sides) {
      for (let k = 0; k < floors; k++) {
        const v = base + k * story, z = s * (d + 0.26);
        b.wall(concrete, x, v+0.86, z, w, 0.17, form);
        b.floor(0x6a6057, x, v+0.86, s*(d+0.12), w, 0.28);
        b.floor(cream, x, v+1.03, s*(d+0.12), w, 0.28);
        if (duplex && k % 2 || k > 7 && k % 2) continue;
        const u = x + w * (s === 1 ? -0.18 : 0.18);
        const span = Math.min(7.5, w * 0.44);
        b.wall(skin, u, v, s*(d+1.12), span, 1.02, form);
        b.floor(0x675746, u, v, s*(d+0.56), span, 1.13);
        b.floor(concrete, u, v+1, s*(d+0.98), span, 0.31);
        for (const r of sides) {
          const t = u + r * span/2;
          b.quad(concrete, [t,v,s*d], [t,v,z+s*0.86], [t,v+1.02,z+s*0.86], [t,v+1.02,s*d], form);
        }
        const pick = wrap(seed + k * 7 + s + x);
        if (pick === 1) {
          b.box(0x985434, u, v+1, s*(d+1), 2.05, 0.3, 0.38);
          b.box(0x55722a, u, v+1.28, s*(d+1), 1.87, 0.33, 0.37);
        } else if (pick === 2) {
          b.box(cream, u, v+1.02, s*(d+0.87), 0.99, 0.73, 0.47, cooler);
        } else if (pick === 3) {
          b.quad(accent, [u-1.6,v+2.21,z+s*0.99], [u+1.6,v+2.21,z+s*0.99],
            [u+1.6,v+2.74,z-s*0.25], [u-1.6,v+2.74,z-s*0.25]);
        }
      }
      if (floors < 11) for (let i = -1; i <= 1; i++)
        b.box(iron, x + i*w*0.37, y+0.7, s*d, 0.074, 0.56, 0.074);
      if (floors < 11) b.box(iron, x, y+1.17, s*d, w, 0.07, 0.07);
    }
  }
}

function entrances(b, q, f) {
  const [top] = datum(f), d = f.d / 2 - 2.6;
  const name = q.name, phase = f.style === 'step' ? 1 : 2;
  b.use(f);
  b.pad('walk', 0, 0, f.w, f.d+2, 0.088, 4);
  if (!f.entrance) {
    b.pad('shadow', 0, 0, f.w, f.d + 3, 0.15);
    for (const u of [-f.w/4, f.w/4]) {
      lightStrip(b, u, top-0.15, 0, 2.64);
      b.pad('lampPool', u, 0, 9, 9, 0.174);
    }
    return;
  }
  const count = Math.max(1, Math.round(f.w/23));
  for (const s of sides) {
    b.pad('shadow', 0, s*(d+0.2), f.w*1.14, 11, 0.16);
    for (let i = 0; i < count; i++) {
      const x = f.w * ((i+0.5)/count-0.5);
      const y = b.y(x, s*d);
      const col = accents[(f.entrance+i) % 5];
      b.wall(white, x, y + 0.05, s*(d+0.04), 3.36, 2.32, entrance, s);
      b.box(col, x, y+2.36, s*(d+0.29), 4.02, 0.86, 0.64);
      b.sign(x, y+2.38, s*(d+0.62), 3.84, 0.8, `بلوک ${digit(name)} • فاز ${digit(phase)}`,
        `EKBATAN   /   ${name}`, phase === 1 ? '#215663' : '#8c4838', s);
      b.box(concrete, x, top-0.36, s*(d+1.58), 5.33, 0.32, 3.3, form, true);
      lightStrip(b, x, top-0.46, s*(d+1.24), 1.69);
      b.pad('lampPool', x, s*(d+1.12), 8, 8, 0.179);
      for (const dx of [-1.76, 1.76]) b.box(cream, x+dx, y-0.15, s*(d+0.08), 0.19, 2.56, 0.18);
      // Letter boxes, intercom and handle.
      b.wall(0xb7b4a1, x+2.8, y+0.85, s*(d+0.08), 1.62, 0.94, vent);
      b.box(iron, x-2.03, y+1.1, s*(d+0.06), 0.28, 0.48, 0.17);
      b.box(white, x-2.03, y+1.36, s*(d+0.16), 0.19, 0.09, 0.05, glow);
      if (f.w/count > 17)
        b.wall(white, x-5.7, y+0.5, s*(d+0.07), 5.21, 2.22, i%2 ? vent : mural, s);
    }
  }
}

export function blocks(b, q, detail) {
  for (const f of q.wings) {
    housing(b, f, detail);
    if (detail) entrances(b, q, f);
  }
  for (const f of q.piers) {
    b.use(f);
    const y = b.y();
    if (!detail) {
      // Follow each local plinth height at both ends of a sloping court.
      b.box(concrete, 0, y-0.1, 0, f.w, 6.7, f.d, form);
    } else {
      b.box(0x746e64, 0, y-0.1, 0, f.w+0.07, 0.81, f.d+0.08);
      b.box(accents[wrap(q.x)], 0, y+0.68, 0, f.w+0.08, 0.16, f.d+0.09);
    }
  }
  for (const g of q.gardens) landscape(b, g, detail);
  if (detail && q.type === 'duplex') promenade(b,q);
}

// The mapped k=1 footway between the two rows of duplexes is the link
// between gardens. Break the planted verges short of the service roads.
const paths = {
  1: [[-8594,-1735,-8586,-1672]],
  3: [[-8585,-1653,-8582,-1553],[-8582,-1553,-8577,-1495]],
  5: [[-8575,-1473,-8568,-1389],[-8568,-1389,-8561,-1307]],
  7: [[-8561,-1307,-8560,-1218],[-8560,-1218,-8559,-1142]],
  9: [[-8559,-1142,-8576,-1086],[-8576,-1086,-8579,-1005]],
  11: [[-8567,-870,-8569,-772],[-8569,-772,-8568,-698],[-8568,-698,-8552,-676]],
  13: [[-8552,-676,-8544,-574],[-8544,-574,-8535,-472]],
};
function promenade(b,q) {
  for (const path of paths[q.name] || []) {
    const f = along(...path,4.2);
    b.use(f);
    b.pad('walk',0,0,f.w,4.2,0.081,3.8);
    for (const s of sides) {
      b.pad('grass',0,s*4.4,f.w,4.6,0.058,4.7);
      for (let i=0; i<f.w/11; i++) {
        const x = 5+i*11-f.w/2;
        if (x > f.w/2-2 || blocked(...point(f,x,4.3*s))) continue;
        if (i%3===0 && s<0) lamp(b,x,2.38*s);
        else if (i%4===0) bench(b,x,2.79*s,-s);
        else b.tree(x,s*4.3,5.15+wrap(i+q.name*s),i%2 ? 'plane' : 'cypress');
      }
    }
    // Double-faced trail markers, readable from the path or cross garden.
    const x=-f.w/2+6, z=2.51, y=b.y(x,z);
    b.box(dark,x,y,z,0.125,2.91,0.125);
    b.box(teal,x,y+2.35,z,3.1,0.93,0.12);
    for (const s of sides) b.sign(x,y+2.42,z+s*0.072,2.98,0.78,'اکباتان • فاز دو','EKBATAN   /   PHASE 2','#285d49',s);
  }
}

function landscape(b, g, detail) {
  const { w, d, style } = g;
  b.use(rect(g.x, g.z, w, d));
  const play = style === 'play';
  if (!detail) {
    // Four staggered groves keep the cruciform axes clear.
    for (const sx of sides) for (const sz of sides) {
      const a = w/2-5, t = d/2-5;
      const n = Math.min(8, Math.max(2, Math.ceil(a*t / 148)));
      for (let i = 0; i < n; i++) {
        const x = sx * (4 + a * ((i*0.618+0.53)%1));
        const z = sz * (4 + t * ((i*0.283+0.62)%1));
        if (play && Math.abs(z) < 10 && Math.abs(x) < 15) continue;
        b.tree(x, z, 5 + wrap(g.x + x*z) * 1.05, i % 3 ? 'plane' : 'cypress');
      }
    }
    return;
  }
  b.pad('grass', 0, 0, w, d, 0.062, 7.1);
  b.pad('walk', 0, 0, w + 2.3, 4.3, 0.089, 3.7);
  b.pad('walk', 0, 0, 4.3, d + 2.4, 0.096, 3.7);
  b.pad('walk', 0, 0, 12, 16, 0.1, 2.9);
  for (const s of sides) {
    const a = w/2 - 2, t = d/2 - 2;
    b.pad('walk', s*a, 0, 2, d, 0.084, 2.5);
    b.pad('walk', 0, s*t, w, 2, 0.079, 2.5);
    lamp(b, s*(a-2), 2.9*s);
    lamp(b, -3*s, (t-2)*s);
    if (play) {
      bench(b, s*6, -s*9, s);
    } else {
      bench(b, s*4.8, -s*3.35, s);
      for (let i = 0; i < 9; i++) {
        const x = s*(6.9+i*0.66), z = s*3.4, y = b.y(x,z);
        b.box(0x657940, x, y+0.12, z, 0.68, 0.3, 0.7);
        b.box(i % 3 ? 0xc84442 : saffron, x, y+0.42, z+0.14*Math.sin(i), 0.45, 0.12, 0.41);
      }
      if (w > 46) b.tree(0.33*w*s, -2.86*s, 9.83, 'cypress');
    }
  }
  if (g.pool) {
    // Keep individual basins level, even on an inclined terrace.
    for (let j = -1; j <= 1; j++) {
      const z = j * 3.66, y = b.y(0,z);
      b.box(cream, 0, y-0.4, z, 4, 0.97, 3.66, form);
      b.floor(teal, 0, y+0.59, z, 3.59, 3.32);
      b.floor(0x3eafba, 0, y+0.6, z, 3.33, 3.08);
      b.box(cream, 0, y+0.6, z, 0.61, 0.31, 0.61);
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        const p = k => [k*1.25*Math.cos(a), y+0.91+2.7*k*(1-k)-k*0.31, z+k*1.25*Math.sin(a)];
        for (let k = 0; k < 5; k++) b.beam(0xbfe9ea, p(k/5), p((k+1)/5), 0.04);
      }
    }
  }
  if (play) court(b);
}

function court(b) {
  // Closely spaced vertices follow the slope of each court, including the
  // three-point markings and centre line.
  function stripe(x, z, a, t, w) {
    const p = (u, v) => [u,b.y(u,v)+0.163,v];
    const angle = Math.atan2(t-z, a-x);
    const s = w*Math.sin(angle)/2, c = w*Math.cos(angle)/2;
    b.quad(white, p(x+s,z-c), p(a+s,t-c), p(a-s,t+c), p(x-s,z+c));
  }
  for (let x = -12; x < 12; x += 2) for (let z = -7; z < 7; z += 2) {
    const p = (u, v) => [u,b.y(u,v)+0.132,v];
    b.quad(Math.abs(x+1) >= 8 && Math.abs(z+1) < 3 ? 0xb86146 : 0x45827d,
      p(x,z+2), p(x+2,z+2), p(x+2,z), p(x,z));
  }
  for (let i = 0; i < 24; i++) {
    const p = j => [1.73*Math.cos(j*Math.PI/12), 1.73*Math.sin(j*Math.PI/12)];
    stripe(...p(i), ...p(i+1), 0.082);
  }
  for (const s of sides) {
    for (let i = -12; i < 12; i += 2) stripe(i,s*6.92,i+2,s*6.92,0.12);
    for (let i = -7; i < 7; i += 2)
      for (const x of s === 1 ? [0,11.91] : [-11.91]) stripe(x,i,x,i+2,0.12);
    const y = b.y(s*12,0);
    b.box(dark,s*12,y,0,0.2,3.54,0.2);
    b.box(cream,s*11.77,y+2.85,0,0.12,1.12,1.83);
    for (let j = 0; j < 10; j++) {
      const p = k => [s*(11.46+0.23*Math.cos(k*0.628)), y+3.09, 0.23*Math.sin(k*0.628)];
      b.beam(0xea5526, p(j), p(j+1), 0.04);
    }
  }
}
