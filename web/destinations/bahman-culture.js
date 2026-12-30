import { arch, beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { canopy, fanlight, sides, wheel } from './bahman-kit.js';

const { cos, sin } = Math;

// A steel tie, zig-zag web and raised lantern under each workshop roof.
function shed(b, x, middle, sign) {
  const y = middle ? 11 : 9, peak = y + 5;
  for (const i of sides) {
    const u = x + i * 19;
    b.quad('panel', [u,y,26.6], [u,y,-26.6], [x,peak,-26.6], [x,peak,26.6], 15, 5);
    b.quad('bond', [u,y,26], [x,y,26], [x,peak,26], [x,peak,26], 8, 2);
    b.quad('bond', [u,y,-26], [x,y,-26], [x,peak,-26], [x,peak,-26], 8, 2);
    beam(b, 'slate', [u,y,26.6], [x,peak,26.6], 0.6, 0.46);
    beam(b, 'goldLight', [u,y-0.25,26.8], [x,peak-0.25,26.8], 0.1, 0.086);
    b.brick(x + 12.5*i, 0, 25.7, 13, y, 0.6);
    for (const offset of [7, 12.5, 18]) {
      b.brick(x + i*offset, 0, 26.21, 0.94, y + 0.12, 0.79);
      b.box('stoneRose', x + i*offset, 0, 26.22, 1.24, 1.12, 1);
      b.box('ivory', x + i*offset, y-0.3, 26.26, 1.19, 0.36, 1.02);
    }
    for (const offset of [9.75, 15.25]) {
      b.window(x+i*offset, 1.55, 26.13, 3.86, y - 4.4);
      fanlight(b, x+i*offset, y-2.85, 26.25, 1.93, 1.37);
    }
    b.window(x+i*10, 2, -25.45, 12, 4.6, 9);
    b.wall('pane', [x + i*2.7,-23], [x + i*2.7,23], peak-0.85, 1.8);
    for (let z = -23; z <= 23; z += 4.6) b.box('iron', x+i*2.7, peak-0.85, z, 0.14, 1.8, 0.17);
  }
  b.brick(x, 0, -25.8, 38, y, 0.4);
  b.brick(x, 5.2, 25.75, 12, y-5.2, 0.48);
  b.box('teal', x, peak+0.9, 0, 6, 0.32, 47);
  fanlight(b, x, 7.8, 26.09, 5.9, y-4.7);
  arch(b, 'faience', x, 5.15, 26.25, 6, 2.4, 0.45);
  canopy(b, x, 26.95, 14.3, 3.1, 4.48, 'pine');
  b.sign(x, 6.26, 26.6, middle ? 11.6 : 9.5, 2.34, sign);
  for (let z = -23; z <= 23; z += 9) {
    b.box('iron', x, y-0.6, z, 38, 0.21, 0.2);
    for (const i of sides) {
      beam(b, 'iron', [x,y+4.6,z], [x+i*19,y-0.39,z], 0.23, 0.28);
      for (let j = 0; j < 5; j++) {
        const p = k => [x + i * k * 1.9, k%2 ? y+4.6-k/2 : y-0.49, z];
        for (const k of [2*j,2*j+1]) b.rod('copper', p(k), p(k+1), 0.067, 0.067, 4);
      }
      b.pendant(x+i*8, y-0.55, z, 1.8);
    }
  }
}

function stack(b) {
  const x = 23, z = 29;
  b.brick(x, 0, z, 5, 4, 5);
  b.lathe('bond', x, z, 4, [[2.34,0],[2.12,2],[1.33,26],[1.65,26.5],[1.65,28]], 22);
  for (let i = 0; i < 10; i++) {
    const y = 6 + i * 2.56, r = 2.24 - i * 0.085;
    b.lathe('iron', x, z, y, [[r,0],[r,0.17]], 22);
  }
  for (const y of [30.5, 31.7]) b.lathe('goldLight', x, z, y, [[1.7,0],[1.7,0.11]], 22);
  b.ring('ink', x, z, 32, 1.66, 1.66, 0.4);
  for (const i of sides) b.rod('iron', [x+i*0.32,1,31.7], [x+i*0.32,31.5,30.85], 0.052);
  for (let j = 0; j < 64; j++) b.box('steel', x, 1+j*0.48, 31.7-j*0.0134, 0.69, 0.032, 0.034);
  for (const i of sides) {
    b.rod('copper', [19+i*0.26,0,29], [19+i*0.26,8,29], 0.19);
    b.rod('copper', [19+i*0.26,8,29], [22+i*0.26,8,29], 0.19);
  }
}

function science(b) {
  b.disc('slate', 38, -4, 0.14, 3.2, 3.2, 0.62);
  b.lathe('bronze', 38, -4, 0.76, [[2.8,0],[0.65,1.8],[0.4,3.8]]);
  b.ball('goldLight', 38, 5.2, -4, 1.25, 1.25, 1.25, 18);
  b.animate(38, 5.2, -4, m => {
    for (let i = 0; i < 3; i++) {
      const r = 2.6+i*1.41, a = i*tau/3;
      const p = t => [r*cos(t), 1.65*sin(t+a), r*sin(t)];
      for (let j = 0; j < 36; j++)
        m.rod('bronze', p(j*tau/36), p((j+1)*tau/36), 0.061, 0.061, 4);
      m.ball(['copper','azure','honey'][i], ...p(a), 0.42+i*0.18);
      m.rod('bronze', [0,0,0], p(a), 0.08);
    }
  }, (m,t) => { m.rotation.y = t*0.26; });
  for (let i = 0; i < 3; i++) b.ring(i%2 ? 'teal' : 'bronze', 38, -4, 0.185, 6+i, 6+i, 0.22);
  b.sign(38, 6, -25.48, 12, 2.7, 2, '#1e3556');
}

export function works(b) {
  b.floor('pavers', 0, 31, 114, 12, 0.124, 3.4);
  b.floor('porcelain', 0, 0, 114, 52.3, 0.16, 3);
  b.floor('porcelain', 0, 45, 10.5, 36, 0.171, 3);
  for (const i of sides) {
    b.floor('faience', i*4.85, 18, 0.41, 90, 0.195, 1.6);
    for (const x of [19,57]) {
      b.brick(x*i, 0, 0, 0.48, x === 19 ? 11 : 9, 52);
      for (let v = -21; v < 24; v += 7) {
        b.box('slate', i*x, 0, v, 0.68, 9.2, 0.49);
        b.wall('pane', [i*(x+0.26),v], [i*(x+0.26),v+5], 2.4, 4.3);
      }
    }
    b.tree(i*32, 33, 8.6, 'cypress', 0.15);
    b.tree(i*44, 33, 7.7, 'plane', 0.15);
  }
  shed(b, 0, true, 0);
  shed(b, -38, false, 1);
  shed(b, 38, false, 2);
  stack(b);
  b.window(0, 1.2, -25.43, 7, 5);
  b.sign(0, 7.9, -25.31, 12.6, 2.45, ['Arts since 1991', 'فرهنگ و هنر از ۱۳۷۰']);
  b.box('teal', -38, 0.15, -1, 24, 0.22, 39);
  b.floor('poolTile', -38, -1, 23.1, 38, 0.392, 3);
  for (let i = -3; i <= 3; i++) {
    const x = -38 + i * 3.24;
    b.floor('lapis', x, -1, 0.22, 36, 0.427);
    for (const k of sides) b.box('ivory', x, 0.34, -1 + k*19.1, 0.81, 0.52, 0.72);
    if (i !== 3) for (let j = 0; j < 38; j++)
      b.box(j%2 ? 'red' : 'white', x+1.62, 0.407, j-19.5, 0.11, 0.124, 0.93);
  }
  for (const z of [-14,12]) for (let j = 0; j < 38; j++) {
    const x = -55 + j * 0.91, y = 4 + 0.002*(j-19)**2;
    b.quad(j % 2 ? 'ivory' : 'azure', [x,y,z], [x+0.92,y,z], [x+0.46,y-0.62,z], [x+0.46,y-0.62,z]);
  }
  b.sign(-38, 5.6, -25.46, 9, 2, 1, '#174779');
  science(b);
}

export function stageSet(b, x, z, width, cinema) {
  const h = Math.min(7.5, width*0.42);
  b.box('timber', x, 0, z-1.6, width, 0.66, 3.2);
  b.box('ink', x, 0.66, z-2.65, width, h, 0.42);
  if (cinema) {
    b.wall('fluorescent', [x-width*0.39,z-2.4], [x+width*0.39,z-2.4], 1.33, h-1.36);
    // Original skyline with a dusk sun and layered Alborz silhouettes.
    for (let i = 0; i < 14; i++) {
      const u = x + width * (i-7) * 0.052;
      const v = u + width*0.052;
      const top = j => 1.4 + (0.32 + 0.22*Math.abs(sin(j*2.13))) * h;
      b.quad('mint', [u,1.34,z-2.35], [v,1.34,z-2.35], [v,top(i+1),z-2.35], [u,top(i),z-2.35]);
      b.wall('lapis', [u,z-2.28], [v,z-2.28], 1.34, h*(0.14+0.2*cos(i*4)**2));
    }
    b.ball('flame', x+width*0.19, h*0.84, z-2.34, h*0.105, h*0.105, 0.05);
  } else {
    for (let j = -8; j <= 8; j++)
      b.box(j%2 ? 'fig' : 'cloth', x+j*width/18, 0.7, z-2.1, width/18, h-0.1, 0.43);
    for (const i of sides) for (const v of [0.12,0.22,0.32])
      beam(b, 'goldLight', [x,1.31,z-1.5], [x+i*width*v,h*0.88,z-1.5], 0.086, 0.1);
  }
  for (const i of sides) for (let j = 0; j < 4; j++)
    b.box(j%2 ? 'cloth' : 'cherry', x+i*width*(0.39+j*0.027), 0.66, z-1.62+j%2*0.2, width*0.03, h, 0.49);
  b.box('goldLight', x, 0.56, z, width, 0.06, 0.07);
}

export function north(b) {
  b.room(9);
  b.brick(0, 0, 0, 0.45, 9, 28);
  stageSet(b, -10, -10.6, 15.5, true);
  b.window(10, 1.3, -13.46, 15.9, 5.1, 8);
  b.floor('pavers', 0, 28, 38, 28, 0.12, 3.2);
  b.brick(0, 0, 13.8, 12, 9, 0.4);
  b.sign(0, 3.1, 14.05, 7, 1.65, ['Bahman · 1370', 'فرهنگسرای بهمن']);
  for (const i of sides) {
    const x = i*11.5, movie = i < 0, dye = movie ? 'cloth' : 'pine';
    b.brick(i*18.4, 0, 13.8, 2.9, 9, 0.4);
    b.floor('porcelain', x, 25, 11, 22, 0.16, 3);
    for (const j of sides) {
      b.brick(x+j*5.5, 0, 25, 0.36, 8, 22);
      b.brick(x+j*3.8, 0, 35.8, 3.4, 8, 0.4);
      b.window(x+j*3.8, 0.76, 36.1, 2.4, 2.76, 2);
      for (let z = 16; z < 36; z += 4.5)
        b.wall('faience', [x+j*5.72,z], [x+j*5.72,z+1.7], 0.5, 6, 1, 4);
    }
    b.box('ivory', x, 7.9, 25, 11.5, 0.24, 22.33);
    b.floor('ivory', x, 25, 11.3, 22, 7.89);
    b.box(dye, x, 4.3, 35.8, 11, 3.6, 0.6);
    b.sign(x, 5.9, 36.25, 9.7, 2, movie ? 0 : 1, movie ? '#691a30' : '#134950');
    canopy(b, x, 36.55, 11.8, 3.3, 4, dye);
    for (const z of [16,21,26,31,35]) b.pendant(x, 7.9, z, 3.1);
  }
  b.animate(-11.5, 4.24, 38.24, m => {
    for (let j = -6; j <= 6; j++) m.box('fluorescent', j*0.84, -0.07, 0, 0.16, 0.14, 0.06);
  }, (m,t) => { m.position.x = Math.floor(t*4)%3 * 0.28 - 0.28; });
  for (let j = -4; j <= 4; j++) {
    const h = 0.78 + (j+5)%4 * 0.29;
    b.box(['teal','honey','brick','lapis'][(j+4)%4], 11.5+j*0.84, 8, 35.6, 0.8, h, 0.78);
    b.box('ivory', 11.5+j*0.84, 8+h-0.34, 36, 0.63, 0.09, 0.045);
  }
}

export function rotunda(b) {
  b.disc('pavers', 0, 0, 0, 22, 22, 0.16, 48);
  const p = (t, r, h) => [r*sin(t), h, r*cos(t)];
  for (let j = 0; j < 32; j++) {
    const a = tau*(j+0.5)/32, u = a + tau/32;
    b.rod('ivory', p(a,20.25,0), p(a,20.25,9.7), 0.32, 0.23);
    b.quad('pane', p(a,20,5), p(u,20,5), p(u,20,9), p(a,20,9));
    b.quad('faience', p(a,20.8,4.5), p(u,20.8,4.5), p(u,20.8,5.25), p(a,20.8,5.25), 3, 0.6);
    b.quad(j%2 ? 'pine' : 'teal', p(a,22,9), p(u,22,9), p(u,5,15), p(a,5,15));
    beam(b, 'bronze', p(a,22,9.16), p(a,5,15.17), 0.19);
    if (j % 2) b.pendant(15*sin(a), 10, 15*cos(a), 3.6);
  }
  b.disc('bronze', 0, 0, 14.82, 5.4, 5.4, 0.44);
  b.lathe('goldLight', 0, 0, 15.1, [[4.5,0],[3.3,2],[0.4,3.2],[0,4]]);
  canopy(b, 0, 20.7, 12, 4, 4.05);
  b.sign(0, 6.3, 20.81, 9, 2.15);
  stageSet(b, 0, -8.2, 22, false);
}

export function mosque(b) {
  b.room(8.7);
  b.floor('cloth', 0, 0, 16, 17, 0.17);
  for (let i = -4; i <= 4; i++) {
    b.floor('butter', 0, i*1.79, 16, 0.07, 0.19);
    for (let j = -5; j <= 5; j++) b.floor('fig', j*1.32, i*1.79+0.88, 1.16, 1.4, 0.18);
  }
  for (const i of sides) {
    b.brick(i*4.3, 0, 9.62, 3.1, 11.1, 0.24, 'faience');
    b.window(i*7.4, 1.1, 9.61, 2.2, 5.9, 3);
    b.lathe('faience', i*6.8, 6.9, 8.6, [[1,0],[0.7,5],[1.04,5.2],[1.04,5.7]], 14);
    b.lathe('bronze', i*6.8, 6.9, 14.3, [[1,0],[0.7,0.6],[0,2]], 14);
    b.disc('goldLight', i*6.8, 6.9, 13.7, 1.08, 1.08, 0.14, 14);
    b.pendant(i*3.6, 8.65, 1, 4);
  }
  b.lathe('teal', 0, -1, 8.73, [[5.4,0],[5.7,1.6],[5.2,3.5],[3.8,5],[0.35,7.23],[0,8.2]], 32, 1, 0.044);
  arch(b, 'bronze', 0, 3.66, 9.9, 2.48, 3.43, 0.24, 1.65);
  arch(b, 'faience', 0, 2.65, -8.97, 1.43, 2.4, 0.36, 1.62);
  b.brick(0, 7.2, 9.51, 11.7, 3.91, 0.46, 'faience');
  b.sign(0, 8.34, 9.92, 6.8, 1.65, 0, '#133b78');
}

export function hall(b) {
  const { id, a, b: d } = b.site;
  const drama = id === 'stage' || id === 'mehr';
  const key = { amini: 'teal', house: 'copper', motahari: 'lapis', stage: 'cloth', mehr: 'fig' }[id];
  const h = drama ? 10 : id === 'house' ? 8.3 : 7.6;
  b.room(h, id === 'motahari' ? 'porcelain' : 'bond');
  b.floor('pavers', 0, d+2, a*2, 4, 0.138, 3);
  for (const i of sides) {
    const x = (a/2+1.8)*i;
    b.window(x, 1.02, d+0.12, a-5.2, h-2.7, 6);
    for (let j = 0; j < 5; j++) {
      const u = x + (j-2)*(a-5.2)/5;
      b.box(j%2 ? key : 'ivory', u, 1, d+0.43, 0.19, h-2, 0.54);
    }
    b.box('ivory', i*(a-0.29), 0, d, 0.53, h+0.5, 0.6);
    b.box('goldLight', i*(a-0.29), 0.65, d+0.33, 0.07, h-0.55, 0.04);
    if (drama) {
      b.box(key, i*4.67, 0, d+0.35, 1, h+0.34, 0.86);
      for (let j = 0; j < 19; j++)
        b.box('goldLight', i*4.67, 0.8+j*0.48, d+0.81, 0.31, 0.14, 0.08);
    }
  }
  b.box(key, 0, h, 0, a*2+1, 0.52, d*2+1.1);
  b.box(key, 0, 4, d, 10.4, h-3.85, 0.64);
  canopy(b, 0, d+0.9, 11, 3.5, 3.6, key);
  b.sign(0, 5.24, d+0.42, 9.18, 2.12, 0, drama ? '#67243c' : '#134950');
  if (drama) {
    stageSet(b, 0, id === 'mehr' ? -3.8 : -4.1, id === 'mehr' ? 18 : 28, false);
    if (id === 'mehr') {
      for (let j = 0; j < 13; j++) {
        const t = Math.PI*j/12;
        beam(b, 'honey', [2*cos(t),7.3+2*sin(t),d+0.45], [5*cos(t),7.3+5*sin(t),d+0.45], 0.18);
      }
    } else {
      wheel(b, 'goldLight', 0, 8.34, d+0.44, 1.56, 0.14, 24, 6);
      b.sign(0, 9, -d+0.65, 9, 1.5, ['Shahriar', 'شهریار'], '#6d182d');
    }
  } else {
    b.sign(0, 3, -d+0.42, 5.38, 1.32, ['Reading room', 'سالن مطالعه']);
    if (id === 'house') b.window(0, 4.1, -d+0.48, 12, 3, 7);
    else for (const i of sides) for (let j = 0; j < 4; j++)
      beam(b, j ? 'ivory' : key, [0,h+0.48+j*0.18,d], [i*4.7,h+1.27+j*0.39,d], 2.7, 0.13);
  }
}
