import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { bend, frames, halls, stands, wings } from './fairground-plan.js';
import { digits, sides } from './fairground-kit.js';
import { piano } from './fairground-hotels.js';

const shows = {
  rugs: ['فرش دستباف', 'HANDWOVEN CARPETS', '#91342e', 'ivory'],
  power: ['انرژی پاک', 'CLEAN ENERGY', '#1e6274', 'steel'],
  sea: ['خلیج فارس', 'PERSIAN GULF', '#1c507b', 'white'],
  flowers: ['گل و گیاه', 'FLOWERS', '#305c42', 'ivory'],
  clay: ['سفال و سرامیک', 'CERAMICS', '#954126', 'stoneRose'],
  cities: ['معماری ایران', 'ARCHITECTURE', '#2d414e', 'bronze'],
};

// Different section for each of the spanning roofs: northlights, a barrel
// vault, a sequence of sail peaks, the greenhouse, and a raised lantern.
function profile(w, show) {
  if (show === 'power') {
    const row = [[-w,9.5]];
    for (let i = 1; i <= 5; i++) {
      const x = w * (i*0.4-1);
      row.push([x-2, 13.4], [x,9.5]);
    }
    return row;
  }
  if (show === 'rugs') return Array.from({length: 17}, (_, i) =>
    [w*(i/8-1), 8.6+7.82*Math.sin(i*Math.PI/16)]);
  if (show === 'sea') return [[-w,9],[-24,14],[-14,9.4],[2,15],[14,9.4],[28,14],[w,9]];
  if (show === 'clay') return [[-w,9],[-10,9],[-9,12],[0,13],[9,12],[10,9],[w,9]];
  if (show === 'flowers') return [[-w,8],[-17,12],[0,8.6],[17,12],[w,8]];
  return [[-w,9.5],[-5,12], [0,14.4], [5,12], [w,9.5]];
}

function pavilion(stand, f, num) {
  const [, , , w, d, show] = f;
  const [fa, en, accent, face] = shows[show], b = stand(f, 'level');
  const roof = profile(w, show);
  const n = Math.ceil(d/6);
  for (let i = 1; i < roof.length; i++) {
    const [x, y] = roof[i-1], [u, h] = roof[i];
    const sky = show === 'flowers' || (show === 'power' ? i % 2 === 0 : i % 5 === 3);
    b.quad(sky ? 'clear' : face, [x,y,d+1.3], [u,h,d+1.3], [u,h,-d-1.3], [x,y,-d-1.3]);
    for (const s of sides) {
      const z = s*d;
      b.quad('glass', [x,6.65,z], [u,6.65,z], [u,h,z], [x,y,z]);
      beam(b, accent, [x,y,z+s*1.21], [u,h,z+s*1.21], 0.3, 0.48);
      beam(b, 'light', [x,y-0.31,z+s*1.21], [u,h-0.31,z+s*1.21], 0.13, 0.12);
      b.box('steel', x, 6.6, z, 0.17, y-6.57, 0.23);
    }
    for (let j = 0; j <= n; j++) {
      const z = d * (2*j/n-1);
      beam(b, 'slate', [x,y-0.14,z], [u,h-0.14,z], 0.22, 0.34);
      if (sky) beam(b, 'steel', [x,y-0.08,z+0.6], [u,h-0.08,z+0.6], 0.09, 0.1);
    }
    b.box('steel', x, y-0.06, 0, 0.18, 0.13, 2*d+2.6);
  }
  for (const s of sides) {
    // Double-ended entry, the centre remains a pedestrian passage.
    const z = d*s;
    b.slab(accent, 0, 5.94, z, w*2, 0.85, 0.66);
    for (const t of sides) {
      const a = (w+4.4)*0.5*t, span = w-4.4;
      b.box(face, a, 0, z, span, 6.1, 0.52);
      b.wall('glass', [4.6*t,z+s*0.28], [(w-0.8)*t,z+s*0.28], 0, 4.65);
      for (let j = 0; j < Math.floor(span/3); j++) {
        b.box('steel', t*(4.4+j*3), 0, z+s*0.31, 0.12, 4.72, 0.17);
      }
      b.box(accent, t*4.54, 0, z, 0.38, 6.2, 0.81);
      b.box('light', t*4.41, 0, z+s*0.43, 0.078, 5.35, 0.07);
    }
    b.slab(accent, 0, 5.44, z+1.42*s, 18, 0.53, 3.8);
    b.sign(0, 6.68, z+3.38*s, 14.5, 2.92, 'سالن ' + digits(num) + '  •  ' + fa,
      'HALL ' + num + '   /   ' + en, accent, s < 0 ? Math.PI : 0);
    b.wall(face, [s*w,-d], [s*w,d], -0.5, roof[0][1]+0.5);
    b.box(accent, s*w, 5.46, 0, 0.72, 0.62, 2*d);
    b.box('glass', s*w, 6.16, 0, 0.21, 1.63, 2*d);
    for (let j = 0; j <= n; j++)
      b.box('steel', s*w, 0, d*(2*j/n-1), 0.74, roof[0][1], 0.49);
  }
  const p = stand(f, 'pave');
  p.floor('porcelain', 0, 0, w*2, d*2, 0.133, 6);
  p.floor('pavers', 0, 0, 7.7, d*2+9.4, 0.152, 3.6);
  if (show === 'rugs') p.floor('kilim', 0, 0, 3.1, 2*d, 0.166, 4.8);
}

function sailboat(b, x, z, color) {
  b.lathe(color, x, z, 0.51, [[1.94,0], [3.3,0.84], [2.99,0.96], [0,0.96]], 12, 0.31);
  b.rod('bronze', [x,1.3,z], [x,5.93,z], 0.083, 0.036);
  for (const s of sides) {
    const h = s > 0 ? 5.66 : 4.6;
    b.quad(s > 0 ? 'ivory' : 'azure', [x,1.62,z], [x+2.98*s,1.8,z], [x+1.5*s,h*0.61,z+0.46], [x,h,z]);
  }
  for (let i = -2; i <= 2; i++)
    b.box('goldLight', x+i*0.62, 1.1, z+0.93, 0.25, 0.15, 0.08);
}

function exhibit(b, show, x, z, j, moving) {
  const [fa, en, accent] = shows[show];
  const sign = x < 0 ? 1 : -1;
  b.box('slate', x, 0.13, z, 8.5, 0.23, 6.34);
  b.box(accent, x, 0.36, z, 8.31, 0.09, 6.2);
  for (const s of sides) {
    b.box('steel', x-sign*4, 0.4, z+s*3, 0.16, 4.87, 0.16);
    b.box(accent, x-sign*1.6, 4.73, z+s*3, 4.86, 0.47, 0.21);
    b.box('light', x-sign*1.6, 4.68, z+s*3, 4.86, 0.066, 0.2);
    b.box('fluorescent', x, 0.38, z+3.13*s, 7.89, 0.06, 0.09);
  }
  b.box(accent, x-sign*4, 4.73, z, 0.18, 0.47, 6.1);
  const id = '0' + (j+1);
  b.sign(x+sign*4.24, 0.86, z, 3.26, 0.83, fa, en + '  ' + id.slice(-2), accent, -sign*Math.PI/2);
  if (show === 'rugs') {
    b.box('bronze', x, 4.42, z-1.99, 7.73, 0.14, 0.23);
    for (const s of sides) {
      const u = x+1.94*s;
      b.wall('kilim', [u-1.72,z-2], [u+1.72,z-2], 0.64, 3.83);
      b.box('earth', u+1.77, 0.42, z-2, 0.12, 4.17, 0.15);
      for (let k = 0; k < 2; k++) b.rod(k ? 'bronze' : 'cherry',
        [u-1.4,0.73,z+1+k*0.59], [u+1.4,0.73,z+1+k*0.59], 0.27, 0.27, 8);
    }
  } else if (show === 'sea') {
    sailboat(b, x, z, j%2 ? 'teal' : 'earth');
  } else if (show === 'flowers') {
    for (const s of sides) {
      b.flowerBed(x+s*2.15, z, 1.71, 2.57, ['rose','honey','plum'][j%3]);
      b.tree(x+s*2.31, z-1.1, j%2 ? 3.5 : 4.5, 'cypress', 0.43);
    }
  } else if (show === 'clay') {
    for (let k = -1; k <= 1; k++) {
      const u = x+2.43*k;
      b.disc('ivory', u, z, 0.45, 1, 1, 0.7, 12);
      b.lathe(['jade','brick','cobalt'][k+1], u, z, 1.15,
        [[0.38,0], [0.85,0.9], [0.8,1.4], [0.32,1.66], [0.41,2.1], [0.26,2.09], [0.29,1.74]], 12);
      b.lathe('faience', u, z, 2.08, [[0.86,0], [0.82,0.39]], 12);
    }
  } else if (show === 'power') {
    if (j % 2) {
      b.rod('white', [x,0.45,z], [x,4.59,z], 0.32, 0.14);
      b.box('slate', x, 4.42, z, 0.52, 0.52, 1.1);
      moving(halls[35], x, 4.68, z+0.63, m => {
        m.ball('orange', 0, 0, 0, 0.31, 0.31, 0.38, 8);
        for (let i = 0; i < 3; i++) {
          const c = Math.cos(i*tau/3), s = Math.sin(i*tau/3);
          const at = (u, v) => [u*c-v*s, u*s+v*c, 0];
          m.quad('white', at(0,0), at(0.94,-0.36), at(3.12,-0.06), at(3.11,0.16));
          m.quad('orange', at(2.85,-0.13), at(3.12,-0.06), at(3.11,0.16), at(2.85,0.15));
        }
      }, (m, t) => { m.rotation.z = t * 1.3 + j; });
    } else {
      for (let i = -2; i <= 2; i++) {
        const u = x+i*1.28;
        b.box('steel', u, 0.45, z, 0.13, 2.1, 0.27);
        b.quad('glass', [u-0.59,1.03,z+2], [u+0.59,1.03,z+2], [u+0.59,3.8,z-2], [u-0.59,3.8,z-2]);
      }
    }
  } else {
    b.box('stoneRose', x, 0.45, z, 6.18, 1.17, 3.38);
    for (let i = -2; i <= 2; i++)
      b.box('earth', x+1.24*i, 0.64, z+1.72, 0.92, 0.72, 0.051);
    b.lathe(j%2 ? 'teal' : 'faience', x, z, 1.6,
      [[1.61,0], [1.73,0.57], [1.66,1.11], [1.24,1.62], [0,2.57]], 16);
    for (const s of sides) b.lathe('ivory', x+s*2.91, z+1.23, 1.6,
      [[0.28,0],[0.2,2.3],[0.31,2.48],[0.19,2.61],[0,3.22]], 8);
  }
}

function showFloor(stand, moving, f) {
  const [, , , w, d, show] = f, b = stand(f), p = stand(f, 'pave');
  stands(f).forEach(([x, z], j) => exhibit(b, show, x, z, j, moving));
  for (let i = 0; i < 5; i++) {
    const z = d*(i-2)*0.37;
    b.box('slate', 0, 7.38, z, w*2, 0.2, 0.17);
    for (let k = -2; k <= 2; k++) {
      b.box('fluorescent', k*w*0.36, 7.21, z, w*0.3, 0.13, 0.31);
    }
    p.floor('lampPool', 0, z, w, 16, 0.19);
  }
}

function wing(b, [, , , w, d, num]) {
  const compact = num.includes('25');
  const h = compact ? 7.3 : 8.6, color = compact ? 'teal' : 'enamelBlue';
  b.box('ivory', 0, 0, 0, 2*w, h, 2*d);
  b.slab(color, 0, h, 0, w*2+0.86, 0.56, d*2+0.84);
  for (const s of sides) {
    const z = d*s;
    b.wall('glass', [-w,z+s*0.1], [w,z+s*0.1], 0, 5.33);
    for (let i = -w; i < w; i += 4.6) b.box('steel', i, 0, z, 0.26, h, 0.53);
    b.box(color, 0, 4.76, z, 12, 0.45, 1.9);
    b.box('light', 0, 4.66, z, 11.6, 0.08, 1.78);
    b.sign(0, 6.28, z+s*0.51, 10.1, 2.1, 'سالن ' + digits(num), 'HALL  ' + num,
      compact ? '#206363' : '#1a497e', s < 0 ? Math.PI : 0);
  }
  for (let i = -w+2; i < w; i += 6.1) b.box('steel', i, h+0.56, 0, 1.15, 0.33, d*1.85);
}

// The long Melal hall bends around the old Expo alignment. Radial portal
// frames, flags, and opposing illuminated vitrines follow the same stations.
function nations(stand) {
  const f = frames.nations;
  const b = stand(f, 'level'), a = stand(f), p = stand(f, 'pave');
  const at = (i, r, h) => {
    const t = bend[0] + i*(bend[1]-bend[0])/14;
    return [-r*Math.cos(t), h, -r*Math.sin(t)];
  };
  for (let i = 0; i < 14; i++) {
    for (const s of sides) {
      const r = 172+s*14.45;
      b.quad('clear', at(i,r,0), at(i+1,r,0), at(i+1,r,8.3), at(i,r,8.3));
      b.quad('teal', at(i,r,6.8), at(i+1,r,6.8), at(i+1,r,8.6), at(i,r,8.6));
      b.quad('ivory', at(i,r+s,8.3), at(i+1,r+s,8.3), at(i+1,172,11.8), at(i,172,11.8));
      for (const j of i ? [i+1] : [i,i+1]) {
        b.rod('ivory', at(j,r,0), at(j,r,8.5), 0.36, 0.51, 6);
        beam(b, 'bronze', at(j,r+s,8.4), at(j,172,11.91), 0.26, 0.35);
        beam(b, 'goldLight', at(j,r,8.1), at(j,172,11.5), 0.12, 0.16);
      }
      if (i%2 && i < 13) {
        const [x, , z] = at(i+0.5, 172+8.5*s, 0);
        a.disc('ivory', x, z, 0.13, 2.31, 2.31, 0.68, 12);
        a.lathe('bronze', x, z, 0.8, [[1.65,0], [0.5,0.32], [1,1.1]], 12);
        a.ball(s > 0 ? 'azure' : 'jade', x, 2.96, z, 1.33, 1.33, 1.33, 12);
        a.lathe('goldLight', x, z, 2.94, [[1.35,0],[1.35,0.095]], 12);
        a.flagpole(x+2*s, z-0.35, 5.74, 1.47);
      }
    }
    p.quad('porcelain', at(i,157.5,0.132), at(i,186.5,0.132),
      at(i+1,186.5,0.132), at(i+1,157.5,0.132), 7, 2);
    p.quad('pavers', at(i,168.7,0.157), at(i,175.3,0.157),
      at(i+1,175.3,0.157), at(i+1,168.7,0.157), 2, 2);
  }
  for (const i of [0,14]) {
    const [x,,z] = at(i,172,0), t = bend[i ? 1 : 0];
    const front = [f[0]+x, f[1]+z, t + (i ? Math.PI : 0)];
    const c = stand(front);
    for (const s of sides) {
      c.box('glass', 9.7*s, 0, 0, 9.5, 8.4, 0.42);
      c.box('ivory', 5*s, 0, 0, 0.36, 7.65, 0.65);
      c.flagpole(10*s, 3.56, 9.6, 2.45);
    }
    c.slab('teal', 0, 5.44, 1.51, 23, 0.77, 3.41);
    c.sign(0, 6.85, 3.33, 14, 2.82, 'سالن ملل  •  ۵', 'HALL OF NATIONS   /   5');
  }
}

function concert(stand) {
  const f = frames.milad, b = stand(f, 'level'), p = stand(f, 'pave');
  p.floor('kilim', 0, 0, 64, 44, 0.144, 9);
  p.floor('porcelain', 0, 16.5, 63.8, 11, 0.16, 4);
  b.slab('#663233', 0, 11.95, 0, 65.5, 0.87, 45.6);
  b.box('slate', 0, 0, -17.8, 64, 14.7, 8.4);
  b.box('cherry', 0, 0, -13.49, 42, 10.6, 0.32);
  for (let j = -18; j <= 18; j++) {
    const y = 8.6 + Math.cos(j*0.63);
    b.box(j%2 ? 'bronze' : 'steel', j*0.71, 1, -13.19, 0.41, y, 0.4);
    b.box('goldLight', j*0.71, 1+y, -13.19, 0.42, 0.19, 0.48);
  }
  for (const s of sides) {
    b.box('#512936', 31.56*s, -0.2, 0, 0.94, 12.35, 44);
    b.box('ivory', 17.73*s, 0, 11, 28, 12.3, 0.61);
    b.box('glass', 18.24*s, 0, 22, 27.5, 9.67, 0.39);
    for (let i = 0; i < 9; i++) {
      const x = s*(5.2+i*3.23);
      b.box('ivory', x, 0, 22.42, 0.64, 10.8, 0.7);
      b.box('goldLight', x, 0.08, 22.8, 0.091, 8.37, 0.11);
      beam(b, 'bronze', [x,9.4,22.58], [x-s*2.4,11.8,24.38], 0.31, 0.56);
    }
  }
  b.slab('ivory', 0, 9.43, 22.42, 64, 2.67, 1.66);
  b.slab('cherry', 0, 5.7, 23.33, 24.7, 0.69, 4.87);
  b.sign(0, 7.04, 25.82, 16.5, 3.12, 'سالن میلاد', 'MILAD CONCERT HALL', '#641d33');
}

function audience(stand) {
  const b = stand();
  b.box('earth', 0, 0, -11.52, 34, 0.65, 4.3);
  piano(b, 0, -11.34, 0.67);
  for (const s of sides) {
    b.box('earth', 20*s, 0, 16, 11.92, 1.4, 2.15);
    b.sign(20*s, 3.6, 11.5, 7.5, 1.86, 'گیشه بلیت', 'BOX OFFICE', '#5a2430');
    for (let j = 0; j < 5; j++) b.box('cherry', (14+j*1.55)*s, 0, -12.8,
      1.19, 11.6, 1.18);
    for (let j = 0; j < 9; j++) for (const x of [7.28,20.25]) {
      // Upholstered banks separated by three full-depth aisles.
      const z = -8.51+j*1.96, u = x*s;
      b.box('#79273b', u, 0.26, z, 10.14, 0.47, 0.88);
      b.box('#ab3743', u, 0.67, z+0.42, 10.14, 0.74, 0.2);
      for (let k = -5; k <= 5; k++) b.box('#421f2a', u+k, 0.69, z+0.08, 0.12, 0.24, 0.84);
      b.box('goldLight', u-s*5.13, 0.33, z, 0.075, 0.13, 0.2);
    }
  }
}

export function pavilions(zone) {
  for (const [num, f] of Object.entries(halls)) {
    zone(f, 325, stand => pavilion(stand, f, num));
    zone(f, 106, (stand, moving) => showFloor(stand, moving, f));
  }
  zone([-305,-9907,0], 468, stand => {
    for (const f of wings.slice(0,8)) wing(stand(f, 'level'), f);
  });
  zone([392,-9960,0], 420, stand => {
    for (const f of wings.slice(8)) wing(stand(f, 'level'), f);
  });
  zone([99,-10099,0], 375, nations);
  zone(frames.milad, 377, concert);
  zone(frames.milad, 112, audience);
}
