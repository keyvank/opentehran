import { beam } from '../architecture.js';
import { sides, canopy, fanlight } from './bahman-kit.js';
import { stageSet } from './bahman-culture.js';

const dyes = ['teal', 'butter', 'cloth', 'lapis', 'rose', 'mint', 'copper', 'pine'];

// Each run opens into the passage, with brass rails at shoulder height.
function counter(b, x, z, length, face, label, type) {
  const p = u => x + face*u;
  b.box('timber', x, 0.13, z, 0.86, 0.54, length);
  b.box('butter', x, 0.67, z, 0.98, 0.067, length);
  b.box('ink', p(-0.41), 0.68, z, 0.11, 3.25, length);
  b.box('bronze', x, 2.98, z, 1, 0.3, length);
  b.box('goldLight', x, 2.91, z, 0.92, 0.05, length);
  b.sign(p(0.52), 3.74, z, Math.min(5,length-0.1), 0.98, label, '#322433', face*Math.PI/2);
  const n = Math.floor(length/0.57);
  for (let j = 0; j < n; j++) {
    const v = z + (j-(n-1)/2)*0.55, k = dyes[(j*3 + type) % dyes.length];
    if (type === 0) {
      // Knitwear with short sleeves and a contrasting neck.
      b.box(k, x, 1.14, v, 0.17, 1.22, 0.39);
      b.box(k, x, 1.98, v, 0.17, 0.38, 0.52);
      b.box('ivory', x, 2.32, v, 0.18, 0.06, 0.16);
      b.box('bronze', x, 2.37, v, 0.032, 0.55, 0.032);
    } else if (type === 1) {
      for (let i = 0; i < 3; i++) {
        const h = 0.82+i*0.68;
        b.box('ivory', x, h, v, 0.57, 0.045, 0.22);
        b.box(k, x, h+0.045, v, 0.55, 0.1, 0.22);
        b.box(k, p(-0.14), h+0.14, v, 0.22, 0.12, 0.21);
      }
    } else if (type === 2) {
      b.box(k, x, 0.83+(j%3)*0.1, v, 0.15, 1.9, 0.48);
      for (const y of [1.32,1.51,2.1]) b.box('butter', p(0.08), y, v, 0.025, 0.037, 0.48);
    } else if (j % 2) {
      b.box('bronze', x, 1.15, v, 0.12, 1.26, 0.99);
      b.box('ivory', p(0.07), 1.23, v, 0.045, 1.1, 0.85);
      b.box(k, p(0.1), 1.38, v, 0.024, 0.8, 0.6);
      b.ball('goldLight', p(0.12), 1.8, v, 0.028, 0.18, 0.18, 6);
    }
  }
  if (type === 1) for (let j = 0; j < 3; j++) b.box('steel', x, 0.76+j*0.68, z, 0.95, 0.06, length);
  for (const j of sides) b.box('bronze', p(0.51), 0.64, z+j*length/2, 0.058, 2.4, 0.09);
}

const shops = [
  ['Apparel', 'پوشاک'], ['Shoes', 'کفش'], ['Scarves', 'شال و روسری'], ['Frames', 'قاب‌سازی'],
];

export function passage(b) {
  const { id, a, b: d, gap } = b.site;
  const old = id === 'madaen', slim = id === 'hatami';
  const h = old ? 14 : slim ? 15.5 : 8, k = slim ? 'teal' : old ? 'bronze' : 'cloth';
  b.box('ivory', 0, 4.65, 0, 2*a, h-4.65, 2*d);
  b.floor('pavers', 0, d+1.6, 2*a, 3.2, 0.158, 3);
  b.floor('porcelain', 0, 0, 2*gap, 2*d, 0.15, 2.1);
  b.floor('slate', 0, 0, 2*gap, 2*d, 4.63);
  b.box(k, 0, h, 0, 2*a+0.37, 0.31, 2*d+0.33);
  b.box('ink', 0, 0, -d+0.18, 2*gap, 4.65, 0.36);
  b.sign(0, 2.62, -d+0.4, 3.3, 0.87, ['Exit behind you', 'خروج از ورودی'], '#176048');
  for (const i of sides) {
    const x = i*(a+gap)/2;
    b.brick(x, 0, 0, a-gap, 4.65, 2*d, old ? 'bond' : 'panel');
    b.window(x, 0.42, d+0.12, a-gap-0.43, 3.34);
    b.floor('bronze', i*(gap-0.64), 0, 0.12, 2*d, 0.169);
    const n = old ? 4 : slim ? 3 : 2;
    for (let j = 0; j < n; j++) {
      const length = 2*d/n, z = d - (j+0.5)*length;
      const type = slim ? (i>0 ? [1,2,0][j] : [0,2,1][j]) : old ? (j%2 ? 2 : 3) : (j ? 2 : 0);
      const name = slim && j===0 ? (i>0 ? ['Ladora','کفش لادورا'] : ['Pouria','پوشاک پوریا']) : shops[type];
      counter(b, i*(gap-0.47), z, length-0.39, -i, name, type);
    }
    b.box(k, i*(gap+0.18), 0, d+0.33, 0.33, h, 0.66);
    b.box('goldLight', i*(gap+0.18), 0.2, d+0.69, 0.09, h-0.2, 0.06);
    if (!slim) {
      for (let j = 0; j < 4; j++)
        b.box(old ? 'brick' : 'ivory', x+(j-1.5)*(a-gap)/4, 4.46, d+0.49, 0.31, h-4.41, 0.86);
      b.awning(x, 3.89, d+0.3, a-gap-0.4, 1.4, k);
    }
  }
  for (let y = 6.7; y < h-1; y += 3.6) {
    b.window(0, y, d+0.18, 2*a-0.42, Math.min(2.84,h-y-0.22), Math.floor(a));
    b.box('ivory', 0, y-0.56, d+0.6, 2*a+0.36, 0.21, 1.23);
  }
  if (old) fanlight(b, 0, 7, d+0.57, 4.5, 4.3);
  for (let z = -d+1.6; z < d; z += 3.5) {
    b.floor('pane', 0, z, 1.9, 3.23, 4.57);
    b.floor('fluorescent', 0, z, 0.22, 3.2, 4.51);
    b.box('bronze', 0, 4.33, z+1.64, 2*gap, 0.14, 0.11);
    b.floor('lampPool', 0, z, 5, 5, 0.21);
  }
  canopy(b, 0, d+0.8, 2*gap+2.6, 2.5, 3.91, k);
  b.box('ink', 0, 4.46, d+0.59, 2*gap+2.4, 1.8, 0.38);
  b.sign(0, 5.37, d+0.82, 2*gap+2.31, 1.7, 0, slim ? '#115a61' : old ? '#452a27' : '#681634');
}

// White folds and continuous reveals around a recessed glass retail street.
export function lotus(b) {
  b.floor('pavers', 0, 67, 63, 6.6, 0.15, 3.1);
  b.floor('porcelain', 0, 0, 22, 128, 0.16, 3.2);
  b.box('ink', 0, 0, -62, 22, 20, 4);
  b.box('pane', 0, 18, 0, 22.1, 1, 127.9);
  b.floor('pane', 0, 0, 22, 128, 17.93);
  b.box('pane', 0, 6.3, 63.5, 22, 17.7, 1);
  for (let z = -57; z < 64; z += 9) {
    b.box('ivory', 0, 17.46, z, 22, 0.48, 0.26);
    for (const i of sides) beam(b, 'ivory', [0,17.4,z], [11*i,13.2,z], 0.23, 0.24);
  }
  for (const i of sides) {
    b.box('slate', i*21, 0, 0, 20, 23, 128);
    b.box('pane', i*10.91, 4, 0, 0.27, 13.6, 126);
    b.box('ivory', i*21, 23, 0, 20.7, 0.84, 128.72);
    b.box('ivory', i*8.6, 0, 62, 5.2, 6.3, 4);
    b.box('pane', i*8.6, 0.24, 64.07, 4.7, 5.7, 0.21);
    b.box('goldLight', i*5.96, 0, 64.12, 0.13, 6.3, 0.16);
    b.floor('lapis', i*5.23, 0, 0.18, 128, 0.18);
    for (let j = 0; j < 4; j++) {
      const y = j*5.5;
      b.window(i*21, y+0.18, 64.17, 19.67, 5.13, 10);
      b.box('ivory', i*21, y+5, 64, 20.51, 0.61, 2.2);
      b.box('goldLight', i*21, y+4.9, 65.12, 20.5, 0.09, 0.054);
      b.box('pane', i*31.12, y+0.21, 0, 0.26, 5.31, 128);
      b.box('ivory', i*31.28, y+5, 0, 0.57, 0.63, 128);
      if (j < 3) {
        b.box('ivory', i*9.92, y+4.7, 0, 2.7, 0.52, 126);
        b.box('goldLight', i*8.55, y+4.71, 0, 0.13, 0.12, 126);
        b.box('clear', i*8.73, y+5.23, 0, 0.09, 1.23, 126);
      }
    }
    for (let j = -6; j <= 6; j++) {
      const z = j * 9.5;
      b.box('ivory', i*31.4, 0, z, 0.61, 22.8, 0.36);
      b.box('bronze', i*10.24, 0, z, 0.45, 17.4, 0.39);
      if (j >= -3) {
        const type = (j + 5 + i) % 4;
        counter(b, i*10.44, z+4, 6.1, -i, shops[type], type);
      }
    }
    for (let j = 0; j < 7; j++) {
      const x = i*(11.7 + 2.85*j);
      beam(b, 'ivory', [x,0.2,65.19], [x+i*1.03,11.3,66.1], 0.46, 0.39);
      beam(b, 'ivory', [x+i*1.03,11.3,66.1], [x,23.1,65.19], 0.46, 0.39);
    }
    // Paired petals meet at the base of the entrance lantern.
    for (let j = 0; j < 3; j++) {
      const tip = [(j*3.2+1.9)*i,21-j*3,65.7];
      const base = [0,10,65.7], mid = [tip[0]*0.5,15-j*1.6,66.9];
      for (const s of sides) {
        const p = [mid[0]+s*1.74,mid[1],65.9];
        b.quad(j%2 ? 'jade' : 'ivory', base,p,tip,mid);
        beam(b, 'goldLight', base,p,0.1);
        beam(b, 'goldLight', p,tip,0.1);
      }
    }
  }
  canopy(b, 0, 65.3, 25, 6.4, 5.8, 'teal');
  b.sign(0, 8.19, 64.19, 15, 3.55, 0, '#102c42');
  stageSet(b, 0, -56.8, 19, true);
  canopy(b, 0, -40, 21, 2, 5.3, 'cloth');
  b.box('fig', 0, 5.65, -40, 21, 4.4, 0.52);
  b.sign(0, 7.72, -39.68, 15, 3.25, 1, '#691a30');
  b.floor('cloth', 0, -49, 21.6, 20, 0.184);
  for (let j = -9; j <= 9; j++) b.box('goldLight', j*1.08, 5.48, -38.95, 0.28, 0.12, 0.16);
  for (let z = -30; z <= 55; z += 14) b.pendant(0, 17.88, z, 10);
}

export function stall(b, x, z, w, d) {
  b.box('timber', x, 0.16, z, w, 0.71, d);
  b.box('butter', x, 0.81, z, w+0.07, 0.09, d+0.07);
  const n = 7;
  for (let j = 0; j < n; j++) {
    const u = x+w*((j+0.5)/n-0.5);
    const k = ['orange','red','leaf','honey','plum','pine','rose'][(j+(x<0 ? 2 : 0)+(z<0 ? 1 : 0))%7];
    b.box(j%2 ? 'pine' : 'copper', u, 0.86, z, w/n-0.064, 0.31, d-0.12);
    for (let v = 0; v < 6; v++) {
      const a = u+(v%3-1)*0.46, t = z+(v<3 ? 0.31 : -0.31), r = k === 'pine' ? 0.3 : 0.22;
      b.lathe(k, a, t, 1.12, [[r,0],[r*0.94,0.13],[0.12,r],[0,r+0.045]], 6, 1.08);
    }
  }
}

export function market(b) {
  const { id, a, b: d } = b.site, first = id === 'bazaar';
  const k = first ? 'pine' : 'lapis';
  b.room(5.5);
  b.box('ivory', 0, 5.7, 0, 2*a, 0.62, 2*d);
  b.box(k, 0, 6.33, 0, 2*a+0.42, 0.3, 2*d+0.31);
  b.brick(0, 4.21, d, 12, 3.62, 0.54);
  b.sign(0, 5.81, d+0.33, 11.6, 2.55, 0, first ? '#114635' : '#173760');
  b.sign(0, 2.93, -d+0.36, 5.2, 1.4, ['Fresh daily', 'محصول روز']);
  for (const i of sides) {
    b.awning(i*(a+3)/2, 4.06, d, a-3, 2.24, k);
    for (let j = 0; j < 4; j++) {
      const x = i*(3+(a-3)*(j+0.5)/4);
      b.window(x, 0.81, d+0.13, 3.16, 2.29, 2);
      for (const z of [-3.3,3.3]) b.pendant(x,5.46,z,2.4);
    }
    for (const j of sides) b.sign(i*8.8, 2.93, j*3.4, 3.6, 0.9,
      i*j>0 ? ['Citrus','مرکبات'] : ['Fruit','میوه'], '#36462b', -i*Math.PI/2);
  }
}

function samovar(b, x, z, base) {
  b.lathe('bronze', x, z, base, [[0.3,0],[0.16,0.21],[0.34,0.31],[0.37,0.65],[0.2,0.78],[0.29,0.83],[0,0.86]], 12);
  b.ball('ivory', x, base+1, z, 0.23, 0.15, 0.23);
  b.rod('ivory', [x+0.08,base+0.97,z], [x+0.38,base+1.08,z], 0.08, 0.036);
  b.rod('bronze', [x,base+0.35,z+0.29], [x,base+0.32,z+0.58], 0.04);
}

export function grill(b) {
  const { id, a } = b.site;
  const row = id === 'grill', front = row ? 3.8 : id === 'food' ? 1.8 : 1.5;
  const n = row ? 5 : 1, w = a*2/n;
  b.brick(0, 0, front-4, a*2, row ? 8 : 5.1, 2);
  b.box('ivory', 0, 4.59, front-1.36, a*2, 0.54, 4.45);
  b.floor('ivory', 0, front-1.4, a*2, 4.2, 4.56);
  b.floor('pavers', 0, front+0.1, a*2, 4, 0.152, 2);
  for (let i = 0; i < n; i++) {
    const x = (i-(n-1)/2)*w;
    if (row) {
      b.box('bond', x, 4.63, front-3.6, w, 3.46, 5.23);
      b.window(x, 5.36, front-0.9, 4.28, 1.91);
    }
    b.box('slate', x, 0.05, front-0.45, w-0.25, 0.92, 0.95);
    b.box('steel', x, 0.97, front-0.44, w-0.12, 0.09, 1.02);
    b.box('iron', x, 1.04, front-0.42, 2.5, 0.15, 0.74);
    for (let j = -6; j <= 6; j++) {
      const u = x+j*0.17;
      b.box(j%2 ? 'flame' : 'goldLight', u, 1.19, front-0.48, 0.12, 0.03, 0.55);
      b.box('steel', u, 1.29, front-0.53, 0.038, 0.044, 1.05);
      b.box(j%3 ? 'copper' : 'red', u, 1.265, front-0.38, 0.126, 0.125, 0.58);
    }
    samovar(b, x+w*0.32, front-0.48, 1.08);
    b.pendant(x, 4.59, front-0.32, 1.61);
    for (const s of sides) b.box('teal', x+s*(w/2-0.12), 0, front-0.43, 0.21, 4.8, 0.31);
    b.awning(x, 3.43, front-0.28, w-0.13, 1.46, ['cloth','pine','lapis'][i%3]);
    b.sign(x, 4.26, front+0.96, w-0.25, 1.48,
      row ? [['Jigaraki','جگرکی'],['Charcoal grill','کباب زغالی'],['Javadiyeh','جگرسرای جوادیه'],
        ['Kebab','کباب'],['Tea','چای']][i] : 0, i%2 ? '#134037' : '#651f2b');
  }
}

export function restaurant(b) {
  const { id, a, b: d } = b.site, wood = id === 'wood';
  b.room(8);
  if (wood) {
    b.box('timber', 0, 0, -6.5, 2*a, 7.95, 24);
    b.sign(0, 3.13, 5.64, 5.5, 1.24, ['Rendezvous', 'راندوو']);
    for (let j = -5; j <= 5; j++) b.box('timber', j*1.96, 4.63, d+0.92, 0.29, 0.31, 3.71);
  }
  for (const i of sides) {
    const x = i*(a+b.site.door)/2;
    b.window(x, 0.89, d+0.1, a-b.site.door-1.3, 4.4);
    if (!wood) fanlight(b, x, 5.3, d+0.2, 6.35, 2.1);
    for (let j = -3; j <= 3; j++) {
      const u = x+j*(a-b.site.door-1.3)/7;
      beam(b, 'timber', [u-0.38,0.87,d+0.36], [u+0.38,5.56,d+0.36], 0.094, 0.15);
      beam(b, 'timber', [u+0.38,0.87,d+0.37], [u-0.38,5.56,d+0.37], 0.094, 0.15);
    }
    b.awning(x, 4.35, d+0.36, a-b.site.door-0.4, 1.6, wood ? 'timber' : 'cloth');
    b.pendant(i*3.4,7.99,d-3,4.36);
  }
  b.box(wood ? 'timber' : 'faience', 0, 4.55, d, 11, 4.11, 1.36);
  b.sign(0, 6.43, d+0.74, 10.36, 2.27, 0, wood ? '#492d24' : '#15345e');
  if (!wood) {
    for (const i of sides) b.window(i*8.3, 1, -d+0.42, 12, 4.8);
    b.sign(0, 3, -d+0.5, 4.33, 1, ['Welcome','خوش آمدید']);
  }
}

export function bookshop(b) {
  b.room(4.93);
  for (const i of sides) {
    b.window(3.57*i, 0.65, 3.44, 3.43, 2.76);
    b.pendant(i*2.7, 4.92, 0, 1.68);
    for (let j = -5; j <= 5; j++) {
      const x = 3.57*i+j*0.28;
      b.box(dyes[(j+6)%8], x, 0.69, 3.61, 0.243, 0.51+(j%3)*0.084, 0.13);
    }
  }
  canopy(b,0,3.7,5.1,1.65,2.96,'teal');
  b.box('teal', 0, 3.3, 3.41, 5.8, 1.8, 0.71);
  b.sign(0, 4.15, 3.81, 5.6, 1.36);
  b.sign(0, 2.34, -2.91, 4.21, 1, ['Books & stationery', 'کتاب و لوازم تحریر']);
}

export function rugs(b) {
  b.room(5.58);
  b.box('timber', 0, 3.98, 3.05, 20.64, 1.65, 0.54);
  b.sign(0,4.78,3.36,7.12,1.56,0,'#622232');
  for (const i of sides) {
    b.awning(6.91*i,3.9,3.18,6.46,1.14,'cloth');
    for (let j = 0; j < 5; j++) {
      const x = i*(6.09+j*0.46);
      b.disc(dyes[j],x,1.05,0.13,0.24,0.24,1.64+j*0.18,9);
      b.disc('butter',x,1.05,1.51,0.25,0.25,0.064,9);
    }
  }
  for (let j = -3; j <= 3; j++) {
    const x = j*2.73;
    b.wall('faience',[x-1.22,-2.62],[x+1.22,-2.62],0.51,3.78,1.6,2.2);
    b.wall(j%2 ? 'cloth' : 'pine',[x-1.02,-2.59],[x+1.02,-2.59],0.74,3.32);
    for (let k = 0; k < 4; k++) {
      const z = -2.54+k*0.025, r = 0.94-k*0.21;
      b.quad(['butter','copper','lapis','ivory'][k],
        [x-r,2.43,z],[x,2.43-1.52*r,z],[x+r,2.43,z],[x,2.43+1.52*r,z]);
    }
    b.pendant(x,5.58,-1,1.35);
  }
}
