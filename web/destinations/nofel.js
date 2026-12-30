import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { course, fixtures, walks } from './nofel-plan.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];
const labels = {
  street: ['خیابان نوفل لوشاتو', 'Neauphle-le-Château St.'],
  valiasr: ['خیابان ولیعصر', 'Valiasr St.'],
  neda: ['کوچه ندا', 'Neda Alley'],
  taavon: ['بن‌بست تعاون', 'Ta’avon Dead End'],
  vartan: ['وارطان آراکلیان', 'Vartan Arakelian St.'],
  ziba: ['کوچه زیبا', 'Ziba Alley'],
  razi: ['خیابان رازی', 'Razi St.'],
  sheikh: ['محمد شیخ‌الاسلامی', 'Mohammad Sheikholeslami St.'],
  corbin: ['خیابان هانری کربن', 'Henri Corbin St.'],
  khark: ['خیابان خارک', 'Khark St.'],
  rome: ['کوچه رم', 'Rome Alley'],
  vaezi: ['واعظی', 'Vaezi St.'],
  lolagar: ['کوچه لولاگر', 'Lolagar Alley'],
  hafez: ['خیابان حافظ', 'Hafez St.'],
  pedram: ['کوچه پدرام', 'Pedram Alley'],
  shahrokh: ['کیخسرو شاهرخ', 'Keykhosrow Shahrokh St.'],
  mirza: ['خیابان میرزا کوچک خان', 'Mirza Kuchak Khan St.'],
  masoud: ['مسعود سعد', 'Masoud Saad St.'],
  gohar: ['گوهرشاد', 'Goharshad St.'],
  bobby: ['خیابان بابی ساندز', 'Bobby Sands St.'],
  pars: ['خیابان پارس', 'Pars St.'],
  pirnia: ['پیرنیا', 'Pirnia St.'],
  ferdowsi: ['خیابان فردوسی', 'Ferdowsi St.'],
  press: ['روزنامه و مجله', 'NEWSPAPERS   •   MAGAZINES'],
};

// A single sheet for the two faces of every blade, glazing, printed matter
// and the three location-specific plans. The maps are drawn from the walk.
const uv = {};
function artwork() {
  return graphic(1536, 1536, (c, width, height) => {
    function tile(id, x, y, w, h, draw) {
      uv[id] = [(x+2)/width, 1-(y+h-2)/height, (x+w-2)/width, 1-(y+2)/height];
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw(w, h);
      c.restore();
    }
    const fill = (colour, ...box) => { c.fillStyle = colour; c.fillRect(...box); };
    const circle = (colour, x, y, r) => {
      c.fillStyle = colour; c.beginPath(); c.arc(x, y, r, 0, tau); c.fill();
    };
    const text = (value, x, y, w, size, ink, fa = false) => {
      c.fillStyle = ink;
      c.direction = fa ? 'rtl' : 'ltr';
      c.font = `bold ${size}px ${fa ? 'Vazir' : 'Inter'}, sans-serif`;
      c.fillText(value, x, y, w);
    };
    const white = '#fff8df', navy = '#193444', rose = '#b83c2e', teal = '#158487';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    Object.entries(labels).forEach(([key, [fa, en]], i) => {
      tile(key, i%4*384, (i>>2)*96, 384, 96, (w, h) => {
        fill(key === 'press' ? '#164d48' : '#124887', 0, 0, w, h);
        c.strokeStyle = '#e2eff8'; c.lineWidth = 2.4;
        c.strokeRect(7, 7, w-14, h-14);
        for (const x of [16, w-16]) {
          circle('#153457', x, 49, 4);
          circle('#b9c9d0', x-1, 48, 3);
        }
        text(fa, 192, 34, 327, 42, '#ffffff', true);
        text(en, 192, 71, 330, 23, '#f7fbff');
      });
    });

    // Cream paper, folded columns and original cut-paper cover illustrations.
    const inks = [rose, navy, teal, '#814940', '#305182', '#cb8f3d'];
    const titles = ['اطلاعات', 'همشهری', 'شرق', 'کتاب هفته', 'معماری', 'هنر'];
    for (let i = 0; i < 6; i++) tile('paper'+i, 128*i, 576, 128, 192, (w, h) => {
      const ink = inks[i];
      fill(i%2 ? '#f2ebd8' : '#e3d6c6', 0, 0, w, h);
      fill(ink, 7, 8, 114, 35);
      text(titles[i], 64, 24, 97, 30, white, true);
      fill(navy, 8, 50, 112, 3);
      fill(i%2 ? '#94c8cd' : '#cfab78', 8, 59, 112, 66);
      circle(white, 84-i*5, 76, 11);
      for (let j = 0; j < 14; j++) {
        const y = 93 + 16 * sin(j*0.68+i);
        fill(j%3 ? ink : navy, 8+8*j, y, 8, 125-y);
        fill(white, 10+8*j, y+5, 2, 4);
      }
      for (let col = 0; col < 4; col++) for (let j = 0; j < 11; j++)
        fill('#56534f', 8+col*29, 131+j*5, 23+2*cos(j*col), 2);
    });

    for (let i = 0; i < 3; i++) tile('glass'+i, i*256, 768, 256, 384, (w, h) => {
      const wood = i === 1 ? '#273f44' : '#553229';
      const g = c.createLinearGradient(0, 0, 34, 370);
      [navy, '#aac6c1', '#578188', '#294957', navy].forEach((col, j) => g.addColorStop(j/4, col));
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let j = 0; j < 13; j++) {
        const x = j*21, y = 273 + 40*cos(j+i*2);
        fill('#13263466', x, y, 22, 380-y);
        if (j%3) circle('#2c463d55', x, y, 37);
      }
      // Lace curtains with a curved edge behind painted steel or teak sashes.
      for (const s of sides) for (let j = 0; j < 97; j++) {
        const w = 36 + 16*cos(j/19+i) + 2*cos(j*2.7);
        fill(j%4 ? '#fceeca85' : '#ecdab4be', s < 0 ? 0 : 256-w, j*4, w, 4);
      }
      for (const x of [0, 123, 245]) {
        fill(wood, x, 0, 12, h); fill('#e5b97c', x+1, 0, 1, h);
      }
      for (const y of [0, 88, 371]) {
        fill(wood, 0, y, w, 14); fill('#bd9671', 0, y+11, w, 2);
      }
      for (const x of [68,188]) fill(wood, x, 5, 5, 91);
      if (i !== 1) for (const y of [186,278]) fill(wood, 0, y, 256, 5);
      if (i === 2) for (let j = 0; j < 4; j++) {
        const x = 39+j*60;
        circle(inks[j], x, 48, 24);
        circle('#ffce72', x, 48, 13);
        circle(teal, x, 48, 7);
      }
    });
    tile('door', 768, 576, 256, 576, () => {
      fill('#392623', 0, 0, 256, 576);
      for (const x of [6, 131]) {
        fill('#804733', x, 8, 118, 560);
        for (let i = 0; i < 30; i++) fill('#2d15132e', x+i*4, 10, 2, 553);
        for (const [y, h] of [[22,88],[125,239],[377,172]]) {
          for (const [j, ink] of ['#bf8153','#402823','#9e5e3a','#633727'].entries())
            fill(ink, x+11+4*j, y+4*j, 96-8*j, h-8*j);
        }
        const grip = x < 128 ? 102 : 151;
        circle('#39281b', grip, 305, 11); circle('#c79953', grip, 302, 8);
        fill('#ba8743', grip-3, 304, 6, 31);
      }
    });
    tile('frieze', 1024, 576, 512, 96, (w, h) => {
      fill('#173c61', 0, 0, w, h);
      for (let j = 0; j < 6; j++) {
        c.save(); c.translate(42+j*85.4, 48);
        for (let k = 0; k < 8; k++) {
          c.rotate(PI/4);
          c.fillStyle = k%2 ? '#1fa5a1' : '#ebc779';
          c.beginPath(); c.ellipse(0, 22, 6, 15, 0, 0, tau); c.fill();
          circle(white, 0, 18, 3);
        }
        circle(rose, 0, 0, 6); c.restore();
      }
      for (const y of [5,88]) fill('#f4d197', 0, y, 512, 3);
    });
    // Pictorial frieze above the maps: the four lights of the cathedral,
    // the two fronts at Lolagar and the avenue of planes.
    tile('skyline', 1024, 672, 512, 480, (w, h) => {
      fill('#a6d6d1', 0, 0, w, h);
      circle('#fff3bc', 362, 108, 63);
      for (let j = 0; j < 128; j++) {
        const y = 83 + 80*Math.abs(cos(j/24)) + 15*sin(j/6);
        fill('#f5e6ca', j*4, y, 5, 300);
        fill('#558593', j*4, y+26+15*cos(j/5), 5, 300);
      }
      fill('#c47750', 0, 256, 512, 225);
      for (const x of [36,101,411,476]) {
        for (const y of [291,390]) {
          fill(navy, x-17, y, 34, 56);
          fill(white, x-23, y+57, 46, 8);
        }
        fill(navy, x-31, 246, 62, 16);
      }
      fill(white, 145, 215, 222, 265);
      for (const x of [168,204,308,344]) {
        circle(navy, x, 278, 12); fill(navy, x-12, 278, 24, 157);
      }
      fill(rose, 229, 193, 54, 300);
      fill(white, 253, 213, 6, 92); fill(white, 238, 241, 36, 6);
      for (const x of [135,371]) {
        fill(navy, x-5, 281, 10, 196);
        for (let i = 0; i < 7; i++) circle(i%2 ? '#296a60' : '#38796b',
          x+27*cos(i*2), 235+38*sin(i*2), 36);
      }
    });
    for (const [i, here] of [759,1029,1394].entries()) tile('map'+here, 512*i, 1152, 512, 384, () => {
      fill('#f6e8cb', 0, 0, 512, 384);
      fill(navy, 4, 4, 504, 82);
      text('خیابان نوفل لوشاتو', 256, 31, 450, 41, white, true);
      text('NEAUPHLE-LE-CHÂTEAU    •    1.37 km', 256, 67, 453, 21, white);
      const project = x => 32+(x-400)*448/1371;
      for (const [x] of course) fill('#d7c8ac', project(x)-2, 103, 4, 181);
      c.strokeStyle = teal; c.lineWidth = 7; c.beginPath();
      for (const [x, z] of course) c.lineTo(project(x), 143+(z-256)*1.13);
      c.stroke();
      for (const [x, z, key, y] of [[400,340,'valiasr',269], [636,326,'razi',178],
        [1019,303,'lolagar',231], [1100,298,'hafez',135], [1538,271,'bobby',202],
        [1771,256,'ferdowsi',110]]) {
        const a = project(x);
        circle(navy, a, 143+(z-256)*1.13, 6);
        text(labels[key][0], Math.max(50, Math.min(458, a)), y, 94, 20, navy, true);
      }
      const x = project(here), y = 143+(1771-here)*0.069;
      circle(rose, x, y, 15); circle(white, x, y, 7);
      text('شما اینجا هستید', 257, 314, 400, 29, rose, true);
      text('VALIASR    ‹    YOU ARE HERE    ›    FERDOWSI', 256, 355, 475, 19, navy);
    });
  });
}

// 3.2 m repeat: staggered washed-aggregate flags with a narrow diamond
// border. The same drawing is cropped at the back edge of pinched walks.
function paving() {
  return graphic(512, 512, c => {
    c.fillStyle = '#82766d'; c.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) {
      const x = i*64+(j%2)*32, y = j*64;
      c.fillStyle = '#eddfc9'; c.fillRect(x, y, 62, 62);
      c.fillStyle = ['#d6cabb','#c7b9aa','#c3b8a9','#d3c4b8'][(i*9+j*j+12)%4];
      c.fillRect(x+2, y+2, 60, 60);
    }
    for (let i = 0; i < 16; i++) {
      c.fillStyle = '#756256'; c.fillRect(i*32, 478, 32, 34);
      c.fillStyle = '#aa735d'; c.fillRect(i*32+1, 480, 30, 30);
      c.save(); c.translate(i*32+16, 495); c.rotate(PI/4);
      c.fillStyle = i%2 ? '#efddbe' : '#594e48'; c.fillRect(-8, -8, 16, 16);
      c.restore();
    }
    for (let i = 0; i < 5900; i++) {
      c.fillStyle = i%3 ? '#51484336' : '#fffbdd99';
      c.fillRect((i*37.31)%512, (i*i*0.17)%512, 0.8+i%2, 1.4);
    }
  });
}

function finishes() {
  const sheet = artwork();
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    face: lambert(0xffffff, sheet, { emissiveMap: sheet, emissive: 0xffffff, emissiveIntensity: 0.115 }),
    stone: lambert(0xffffff, paving()),
    bond: lambert(0xffffff, graphic(256, 256, c => {
      c.fillStyle = '#b0a7a4'; c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) {
        const a = 32*x+16*(y%2), b = y*16;
        c.fillStyle = ['#f5f2e7','#f2e9df','#e2dacf','#fff7f0'][(x*17+y*y+8)%4];
        c.fillRect(a, b, 31, 15);
        c.fillStyle = '#60382533'; c.fillRect(a, b+14, 31, 1);
      }
    }), { vertexColors: true }),
    shade: mats.shadow, glow: mats.lampPool, light: mats.light, tactile: mats.tactile,
  };
}

const palette = {
  iron: 0x243339, enamel: 0x164945, patina: 0x276961, brass: 0xc49956, bronze: 0x805939,
  pewter: 0x747c7a, steel: 0xb7b9ae, wood: 0x9a5832, walnut: 0x502f27, black: 0x252229,
  cream: 0xf3e7d2, travertine: 0xd4bea5, grey: 0x8c8279, granite: 0x686563, water: 0x334645,
  white: 0xe9e9d8, green: 0x09815f, red: 0xa53b29, ochre: 0xe7bd87, sand: 0xffe6c1,
  clay: 0xd39970, russet: 0x9e573d, yellow: 0xf0b821, blue: 0x16467b, jade: 0x3e817e,
  foliage: 0x557043, rose: 0xd35548, earth: 0x4d402d,
};
const tints = Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, new T.Color(v)]));

// World XY(Z) on surfaces, frontage-local u/y/v at fixtures. Divide the
// materials by finish, not object. Level the door heads and upper courses
// over sloping ground while leaving kerbs and sills on the sampled terrain.
class Street extends Plaza {
  constructor() { super({}); }
  quad(key, ...p) {
    const q = this.frame;
    if (q) for (let i = 0; i < 4; i++) {
      const [u, y, v] = p[i], x = q.x+q.c*u-q.s*v, z = q.z+q.s*u+q.c*v;
      const lift = this.level == null || y < 0.3 ? 0 :
        Math.min(1, (y-0.3)/1.8) * (this.level - height(x,z));
      p[i] = [x, y+lift, z];
    }
    const brick = key.startsWith('bond:');
    const tint = tints[brick ? key.slice(5) : key];
    if (!tint) return super.quad(key, ...p);
    const layer = brick ? 'bond' : 'paint';
    super.quad(layer, ...p);
    const a = this.parts[layer].tint ??= [];
    for (let i = 0; i < 4; i++) a.push(tint.r, tint.g, tint.b);
  }
  stamp(id, a, b, c, d) {
    this.quad('face', a, b, c, d);
    const [l, low, r, top] = uv[id];
    this.parts.face.uv.splice(-8, 8, l, low, r, low, r, top, l, top);
  }
  print(id, u, y, v, w, h) {
    this.stamp(id, [u-w/2,y,v], [u+w/2,y,v], [u+w/2,y+h,v], [u-w/2,y+h,v]);
  }
  finish(parent, set) {
    if (this.trees) parent.userData.trees = this.trees;
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx); g.computeVertexNormals();
      const m = mesh(parent, g, set[key]);
      m.castShadow = key === 'paint' || key === 'bond';
    }
    groundGroup(parent, 0, 0, [set.stone, set.tactile, set.shade, set.glow]);
  }
}

function pavement(b, q) {
  const { left, right, side, outer, length, slope } = q;
  const pt = (x, v, y) => [x, y, q.z+(x-q.x)*slope+side*v*length];
  const strip = (key, a, d, v, w, y, rep = 0) => {
    b.quad(key, pt(a,v,y), pt(d,v,y), pt(d,w,y), pt(a,w,y),
      rep ? (d-a)*length/rep : 1, rep ? (w-v)/rep : 1, rep ? a/rep : 0);
  };
  const face = (key, a, d, v, low, top) =>
    b.quad(key, pt(a,v,low), pt(d,v,low), pt(d,v,top), pt(a,v,top));
  const width = right-left, tight = outer < 6.05, rim = tight ? 4.77 : 5.23;
  strip('stone', left, right, rim, outer, 0.168, 3.2);
  // The gutter is inset between two separate lips; existing driveway slabs
  // in the eastern packets sit below the sill. Break for the flush landings.
  const start = left + (q.start ? Math.min(1.7, width*0.24) : 0);
  const end = right - (q.end ? Math.min(1.7, width*0.24) : 0);
  const count = Math.ceil((end-start)/1.22);
  for (let i = 0; i < count; i++) {
    const a = start+(end-start)*i/count, d = start+(end-start)*(i+1)/count;
    const key = i%2 ? 'white' : 'green';
    strip(key, a, d, 4.52, 4.77, 0.194);
    face(key, a, d, 4.52, 0.02, 0.194);
    face('granite', a, d, 4.77, 0.135, 0.194);
    if (!tight) {
      strip('water', a, d, 4.77, 5.14, 0.149);
      strip('grey', a, d, 5.14, rim, 0.174);
      face('granite', a, d, 5.14, 0.132, 0.174);
    }
  }
  if (!tight) for (let x = start+4.7; x < end-1.6; x+=12.8) {
    for (let j = -6; j <= 6; j++) {
      const a = x+j*0.096;
      strip('pewter', a-0.032, a+0.032, 4.755, 5.18, 0.181);
    }
    for (const v of [4.78,5.08]) strip('iron',x-0.65,x+0.65,v,v+0.06,0.184);
  }
  const line = Math.min(6.56, outer-0.26);
  if (outer > 6.35) strip('tactile', start, end, line-0.16, line+0.16, 0.176, 0.32);
  for (const [a,d] of [[left,start], [end,right]]) if (a < d) {
    strip('stone', a, d, 4.52, rim, 0.168, 3.2);
    face('grey', a, d, 4.52, 0.02, 0.168);
    if (outer > 6.35) {
      const x = (a+d)/2;
      strip('yellow', x-0.24,x+0.24, line-0.26,line+0.26,0.175);
      for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) {
        const u = x+j*0.09, v = line+k*0.093;
        strip('ochre', u-0.023,u+0.023, v-0.023,v+0.023,0.181);
      }
    }
  }
}

// Two-sided, orthogonal Tehran blue name blades with silver rims and a
// separate collar between them. The long name is read along the pavement.
function sign(b, q) {
  b.rod('iron', [0,0.15,0], [0,3.98,0], 0.064, 0.048, 6);
  b.box('pewter', 0,0.15,0, 0.22,0.21,0.22);
  for (const y of [0.45,2.38,3.17,4]) b.box('steel', 0,y,0, 0.146,0.077,0.146);
  b.box('steel', 0,3.29,0, 3.04,0.725,0.079);
  b.box('steel', 0,2.48,0, 0.085,0.648,2.54);
  for (const s of sides) {
    b.print('street', 0,3.313,s*0.043, 3*s,0.681);
    const p = (u, y) => [s*0.046,y,-s*u];
    b.stamp(q.detail, p(-1.25,2.5),p(1.25,2.5),p(1.25,3.11),p(-1.25,3.11));
  }
}

function streetLight(b) {
  // A cast-iron swan neck and a suspended six-sided milk-glass lantern.
  b.lathe('iron', 0,0,0, [[0.172,0.14],[0.173,0.36],[0.115,0.48],
    [0.093,1.08],[0.068,1.19],[0.052,4.59]], 6);
  for (const y of [0.38,1.1,3.73,4.51]) b.box('brass', 0,y,0, 0.17,0.058,0.17);
  const arc = i => [0,4.53+0.43*sin(i*PI/6),0.49-0.49*cos(i*PI/6)];
  for (let i = 0; i < 6; i++) b.rod('iron', arc(i),arc(i+1), 0.045,0.045,4);
  b.rod('iron', [0,3.73,0], [0,4.95,0.47], 0.026,0.026,4);
  b.lathe('enamel', 0,0.98,4.24, [[0.33,0],[0.28,0.086],[0.094,0.19],[0.053,0.33]], 6);
  b.lathe('light', 0,0.98,3.8, [[0.102,0],[0.252,0.46]], 6);
  for (let i = 0; i < 6; i++) {
    const c = cos(i*PI/3), s = sin(i*PI/3);
    b.quad('iron', [c*0.11,3.8,0.98+s*0.11], [c*0.26,4.25,0.98+s*0.26],
      [c*0.26-s*0.027,4.25,0.98+s*0.26+c*0.027], [c*0.11-s*0.027,3.8,0.98+s*0.11+c*0.027]);
  }
  b.lathe('brass', 0,0.98,3.64, [[0.022,0],[0.129,0.15],[0.129,0.19]], 6);
  b.floor('glow', 0,0.93, 8.3,7.8,0.209);
}

function rail(b) {
  for (const y of [0.39,1.08]) beam(b,'enamel',[-2.55,y,0],[2.55,y,0],0.057);
  for (const x of [-2.51,0,2.51]) {
    b.box('enamel', x,0.16,0, 0.079,1.035,0.086);
    b.box('brass', x,1.14,0, 0.093,0.049,0.098);
  }
  // Four open lozenges. Leave the pavement visible through the ironwork.
  for (let i = 0; i < 4; i++) {
    const x = -1.89+1.26*i;
    for (const s of sides) for (const h of sides) {
      const u = x+0.62*s, y = 0.735+0.345*h;
      b.quad('patina', [x,y,0],[u,0.735,0],[u,0.735+0.05*h,0],[x+0.078*s,y,0]);
    }
    b.box('brass', x,0.69,0, 0.105,0.093,0.042);
    b.quad('iron', [x-0.013,0.4,0],[x+0.013,0.4,0],[x+0.013,1.08,0],[x-0.013,1.08,0]);
  }
}

function seat(b) {
  for (const s of sides) {
    const x = s*0.77;
    b.box('iron', x,0.17,0, 0.084,0.46,0.47);
    b.rod('enamel', [x,0.55,0.22],[x,0.85,0.18], 0.029,0.029,5);
    beam(b,'enamel',[x,0.85,0.18],[x,0.85,-0.23],0.061);
    b.rod('iron',[x,0.57,-0.18],[x,1.19,-0.28],0.035,0.035,5);
  }
  for (let i = 0; i < 4; i++) b.box('wood', 0,0.594,i*0.134-0.18, 2,0.055,0.116);
  for (let i = 0; i < 3; i++) b.box(i === 1 ? 'bronze' : 'wood', 0,0.791+i*0.131,
    -0.216-i*0.025, 2,0.109,0.064);
  b.floor('shade',0,0,2.65,1.48,0.179);
}

function basket(b) {
  b.lathe('enamel',0,0,0.168, [[0.18,0],[0.18,0.13],[0.24,0.22],[0.257,0.83]], 9);
  b.lathe('brass',0,0,0.168, [[0.258,0.785],[0.258,0.84],[0.217,0.84]], 9);
  for (let i = 0; i < 9; i++) {
    const x = 0.24*cos(tau*i/9), z = 0.24*sin(tau*i/9);
    b.box('patina',x,0.41,z,0.045,0.52,0.045);
  }
  b.lathe('black',0,0,0.95, [[0.22,0],[0.22,0.02],[0.002,0.02]], 9);
}

function tree(b, q) {
  // The shared grove selects the canopy LOD; only the pit and shade are here.
  (b.trees ??= []).push([q.x,q.z,q.detail,'plane',0.17]);
  b.floor('earth',0,0,1.22,0.78,0.179);
  for (const s of sides) {
    b.box('granite',s*0.64,0.17,0, 0.085,0.061,0.87);
    b.box('grey',0,0.17,s*0.407, 1.21,0.06,0.052);
    for (let i = 0; i < 4; i++) b.floor('iron',s*(0.288+i*0.085),0,0.039,0.797,0.193);
  }
  b.floor('shade',0,0,q.detail*0.77,q.detail*0.77,0.202);
}

function atlas(b, q) {
  for (const x of [-1.17,1.17]) {
    b.box('iron',x,0.15,0,0.092,2.38,0.12);
    b.box('brass',x,0.17,0,0.15,0.18,0.17);
  }
  b.box('enamel',0,0.77,0,2.51,1.83,0.21);
  b.box('brass',0,2.56,0,2.62,0.064,0.31);
  for (const s of sides) {
    b.print('skyline',-0.724*s,0.89,0.112*s,0.873*s,1.54);
    b.print('map'+q.x,0.45*s,0.89,0.112*s,1.42*s,1.54);
  }
  b.box('light',0,2.49,0.127,2.26,0.033,0.047);
  b.floor('glow',0,0.67,3.8,2.69,0.19);
}

function postbox(b) {
  b.box('iron',0,0.14,0,0.13,0.78,0.13);
  b.box('iron',0,0.15,0,0.36,0.15,0.36);
  b.box('yellow',0,0.77,0,0.58,0.84,0.52);
  b.box('blue',0,0.94,0.26,0.49,0.24,0.018);
  b.box('cream',0,1.01,0.271,0.215,0.114,0.009);
  for (const s of sides) beam(b,'blue',[s*0.108,1.123,0.277],[0,1.051,0.277],0.012,0.014);
  b.box('black',0,1.34,0.26,0.432,0.056,0.018);
  b.box('brass',0,1.405,0.294,0.483,0.025,0.105);
  b.box('yellow',0,1.61,0,0.624,0.056,0.57);
}

function newsstand(b) {
  b.box('patina',0,0.07,-0.36,3.83,2.51,1.63);
  b.box('walnut',0,0.17,0.76,3.87,0.94,0.78);
  b.box('enamel',0,0.23,1.152,3.49,0.79,0.041);
  for (let i = 0; i < 15; i++)
    b.box('patina',i*0.23-1.6,0.28,1.178,0.106,0.7,0.042);
  b.box('wood',0,1.08,0.74,4,0.082,0.994);
  b.box('iron',0,1.16,0.46,3.58,1.38,0.073);
  for (const s of sides) {
    for (const z of [-1.12,1.08]) b.box('enamel',1.878*s,0.16,z,0.114,2.54,0.125);
    for (let i = 0; i < 4; i++) {
      const z = i*0.349-0.88, x = s*1.925;
      b.box('brass',x,0.34,z,0.056,2.06,0.083);
      for (let j = 0; j < 3; j++) {
        const p = (t,y) => [s*1.961,y+0.459+0.59*j,z-s*t];
        b.stamp('paper'+(j+2*i)%6, p(-0.15,0),p(0.15,0),p(0.15,0.47),p(-0.15,0.47));
      }
    }
    b.rod('brass',[1.84*s,2.13,1.06],[1.84*s,2.64,1.63],0.024,0.024,5);
  }
  for (let j = 0; j < 2; j++) {
    const y = 1.194+j*0.62, z = 0.81-0.13*j;
    b.box('wood',0,y,z-0.1,3.59,0.031,0.32);
    for (let i = 0; i < 9; i++) {
      const x = (i-4)*0.39;
      const p = (u,h) => [x+u,y+0.032+h,z-0.19*h];
      b.stamp('paper'+(i+2*j)%6, p(-0.18,0),p(0.18,0),p(0.18,0.526),p(-0.18,0.526));
    }
    b.box('brass',0,y+0.074,z+0.018,3.62,0.034,0.034);
  }
  for (let i = 0; i < 7; i++) {
    const x = i*0.488-1.47, h = 1.216+(i%3)*0.029;
    b.box('travertine',x,1.16,1.036,0.42,h-1.16,0.36);
    b.stamp('paper'+i%6,[x-0.21,h+0.004,1.217],[x+0.21,h+0.004,1.217],
      [x+0.21,h+0.004,0.857],[x-0.21,h+0.004,0.857]);
  }
  b.box('enamel',0,2.54,0.06,4.23,0.18,2.86);
  b.box('brass',0,2.71,0.06,4.31,0.074,2.93);
  b.box('patina',0,2.78,0.06,4.17,0.116,2.82);
  b.box('light',0,2.499,1.107,3.17,0.068,0.08);
  b.box('enamel',0,2.876,1.087,2.95,0.79,0.149);
  b.print('press',0,2.92,1.168,2.865,0.7);
  for (let i = 0; i < 18; i++) {
    const u = -2.07+i*0.23, key = i%2 ? 'cream' : 'enamel';
    b.quad(key,[u,2.43,1.74],[u+0.23,2.43,1.74],[u+0.23,2.72,1.42],[u,2.72,1.42]);
    b.wall(key,[u,1.74],[u+0.23,1.74],2.323,0.107);
  }
  b.floor('shade',0,0.18,5.6,4.1,0.187);
  b.floor('glow',0,1.4,6.1,4.1,0.196);
}

function gardenWall(b, q) {
  const { w, d, detail } = q;
  const pale = detail === 'sand', old = detail === 'russet';
  const top = old ? 3.19 : pale ? 3.52 : detail === 'ochre' ? 3.05 : 3.75;
  const count = Math.ceil(w / (pale ? 5.85 : 4.68));
  const v = d/2, half = w/2, step = w/count;
  const ledge = pale ? 'cream' : old ? 'grey' : 'travertine';
  for (let j = 0; j < count; j++) {
    const l = j*step-half, r = l+step, u = (l+r)/2;
    // Two skins and a raised stone base. Cut the long faces into bays to
    // follow the gradient without losing the horizontal mortar courses.
    for (const s of sides) b.wall('bond:'+detail,[l,s*(v-0.086)],[r,s*(v-0.086)],
      0.45,top-0.45,step/2.09,(top-0.45)/1.44);
    b.box('granite',u,-0.08,0,step,0.69,d-0.095);
    b.box(ledge,u,0.61,0,step,0.126,d-0.026);
    b.box(ledge,u,top-0.09,0,step,0.158,d);
    b.box(old ? 'iron' : 'bronze',u,top+0.062,0,step,0.074,d+0.038);
    if (pale) {
      b.box('travertine',u,top-0.59,v-0.087,step,0.11,0.076);
      for (let i = 0; i < 8; i++) {
        const x = l+(i+0.5)*step/8;
        b.box('cream',x,top-0.256,v-0.04,0.274,0.17,0.096);
      }
    } else if (!old) {
      b.wall('bond:russet',[l,v-0.067],[r,v-0.067],top-0.409,0.202,step/1.12,0.1);
    }
  }
  for (let j = 0; j <= count; j++) {
    const x = j === 0 ? -half+0.168 : j === count ? half-0.168 : j*step-half;
    b.box(ledge,x,0.08,0,0.337,top+0.05,d);
    b.wall('bond:'+detail,[x-0.138,v+0.007],[x+0.138,v+0.007],0.73,top-0.72,0.14,2.18);
    b.box(ledge,x,top+0.12,0,0.49,0.117,d+0.102);
  }
}

function opening(b, x, y, z, width, h, glass, curved) {
  const r = width/2;
  b.print(glass,x,y,z,width,h);
  for (const s of sides) {
    b.box('walnut',x+s*(r+0.044),y-0.04,z-0.04,0.091,h+0.055,0.158);
    b.box('travertine',x+s*(r+0.134),y-0.04,z-0.069,0.09,h+0.14,0.199);
  }
  b.box('cream',x,y-0.094,z-0.029,width+0.54,0.111,0.291);
  if (!curved) {
    b.box('walnut',x,y+h,z-0.027,width+0.25,0.106,0.167);
    b.box('travertine',x,y+h+0.09,z,width+0.54,0.11,0.282);
    return;
  }
  // Shallow elliptical fanlight, spoke glazing and individual voussoirs.
  const p = (i, off, depth) => [x+(r+off)*cos(i*PI/12),
    y+h+(0.43+off)*sin(i*PI/12),z+depth];
  for (let i = 0; i < 12; i++) {
    b.quad(i%3 ? 'travertine' : 'cream',p(i,0,0.049),p(i,0.175,0.049),
      p(i+1,0.175,0.049),p(i+1,0,0.049));
    if (i%2 === 0) {
      b.quad(i%4 ? 'jade' : 'blue',[x,y+h,z],p(i,0,0),p(i+1,0,0),p(i+2,0,0));
      beam(b,'brass',[x,y+h,z+0.013],p(i+1,0,0.013),0.032,0.028);
    }
  }
  b.box('walnut',x,y+h-0.04,z,width+0.094,0.076,0.113);
}

function balcony(b, x, y, w, round) {
  const z = 0.98;
  b.box('travertine',x,y,0.43,w,0.13,1.06);
  b.floor('grey',x,0.43,w,1.06,y-0.007);
  const depth = u => round ? 0.73+0.51*cos(u*PI/w) : z;
  const bars = Math.ceil(w/0.145);
  for (let j = 0; j <= bars; j++) {
    const u = (j/bars-0.5)*w, v = depth(u);
    b.wall('iron',[x+u-0.014,v],[x+u+0.014,v],y+0.13,0.848);
    if (j === bars) continue;
    const r = u+w/bars;
    for (const h of [0.2,0.81,0.96]) b.wall(h === 0.81 ? 'brass' : 'iron',
      [x+u,v],[x+r,depth(r)],y+h,h === 0.81 ? 0.024 : 0.064);
    if (round) {
      b.quad('travertine',[x+u,y+0.13,v],[x+r,y+0.13,depth(r)],
        [x+r,y+0.13,0.48],[x+u,y+0.13,0.48]);
      b.wall('cream',[x+u,v],[x+r,depth(r)],y,0.13);
    }
  }
  for (const s of sides) {
    const a = x+s*w/2;
    beam(b,'iron',[a,y+0.987,0],[a,y+0.987,depth(w/2)],0.053);
    b.rod('iron',[x+s*w*0.365,y-0.594,0],[x+s*w*0.365,y,0.79],0.055,0.049,5);
    b.box('russet',x+s*w*0.36,y+0.13,0.61,0.65,0.17,0.32);
    b.box('foliage',x+s*w*0.36,y+0.3,0.61,0.76,0.18,0.37);
    for (let j = -2; j <= 2; j++)
      b.box(j%2 ? 'cream' : 'rose',x+s*w*0.36+j*0.13,y+0.446,0.7,0.085,0.093,0.094);
  }
}

// Narrow street-facing linings over existing packets. The two houses turn
// into the mouth of Lolagar: their opposite windows share the same rhythm.
function frontage(b, q) {
  const { w, d, detail } = q;
  const twin = detail === 'twins' || detail === 'return', modern = detail === 'moderne';
  const timber = detail === 'timber', brick = detail === 'brick', side = detail === 'return';
  const h = modern ? (q.x < 500 ? 19 : 10) : brick ? 12 : twin && q.x < 1020 ? 11 : 9;
  const n = modern ? 5 : timber ? 9 : brick ? 7 : 3;
  const levels = modern && h > 10 ? 5 : brick ? 3 : 2;
  const span = (w-0.78)/n, step = (h-0.27)/levels, v = d/2;
  const colour = modern ? 'sand' : timber ? 'clay' : twin ? 'ochre' : 'russet';
  b.box('travertine',0,-0.24,-0.09,w,h+0.36,d-0.14);
  b.wall('bond:'+colour,[-w/2,v-0.107],[w/2,v-0.107],0.24,h-0.22,w/2.08,h/1.49);
  b.box('granite',0,-0.14,-0.04,w,0.68,d-0.046);
  b.box('cream',0,0.53,-0.025,w,0.117,d-0.013);
  for (let j = 1; j <= levels; j++) {
    const y = step*j;
    b.box('travertine',0,y,0,w,0.128,d+0.168);
    b.box('cream',0,y+0.117,0,w,0.105,d+0.285);
  }
  for (let j = 0; j < n; j++) {
    const x = (j-(n-1)/2)*span, central = j === (n-1)/2;
    const door = central || timber && (j === 1 || j === n-2);
    const wide = Math.min(2.81,span*0.635), top = Math.min(2.75,step-1.11);
    if (door) {
      opening(b,x,0.232,v-0.031,1.895,top,'door',!modern);
      b.box('brass',x,0.176,v-0.072,2.243,0.074,0.21);
      for (const s of sides) {
        b.box('iron',x+1.276*s,2.12,v-0.032,0.155,0.497,0.19);
        b.box('light',x+1.276*s,2.194,v+0.044,0.099,0.348,0.058);
      }
    } else {
      opening(b,x,0.78,v-0.024,wide,top-0.49,'glass'+(j%3),!modern);
      for (let i = -3; i <= 3; i++)
        b.wall('iron',[x+wide*i/7-0.013,v+0.082],[x+wide*i/7+0.013,v+0.082],0.78,1.22);
      b.box('iron',x,1.93,v+0.07,wide+0.131,0.048,0.039);
    }
    for (let f = 1; f < levels; f++) {
      const y = f*step;
      const terrace = (central && !side) || (!modern && !twin && j%4 === 1);
      const sill = terrace ? 0.29 : 0.786;
      opening(b,x,y+sill,v-0.018,wide,Math.min(3.21,step-1.05)-sill,
        modern ? 'glass1' : twin || timber ? 'glass2' : 'glass0',!modern);
      if (terrace) balcony(b,x,y+0.109,span*0.956,twin || modern);
      if (timber) for (const s of sides) {
        const u = x+s*(wide/2+0.442);
        b.box('walnut',u,y+0.73,0.127,0.424,2.42,0.119);
        for (let k = 0; k < 13; k++) b.wall('wood',[u-0.189,0.197],
          [u+0.189,0.197],y+0.8+k*0.169,0.111);
      }
    }
    if (modern) {
      for (let k = 0; k < 3; k++) b.box('cream',x,h-0.88+k*0.21,v,span-0.16,0.116,0.178);
      if (central) {
        b.box('travertine',x,h,0,span+0.12,0.86,0.58);
        b.print('frieze',x,h+0.106,0.301,span-0.19,0.56);
      }
    } else {
      b.print('frieze',x,step-0.429,v+0.038,Math.min(span-0.32,2.51),0.322);
      for (let k = -3; k <= 3; k++) b.box('cream',x+k*span/7,h-0.49,v,0.205,0.225,0.256);
    }
  }
  for (const s of sides) {
    b.box('travertine',s*(w/2-0.18),0.1,0,0.36,h,d);
    if (modern) for (let k = 0; k < 3; k++) {
      const x = s*(span*0.497+0.139*(k-1));
      b.box(k === 1 ? 'jade' : 'cream',x,0.65,v,0.104,h-0.18,0.204);
    }
  }
  b.box('cream',0,h,0,w+0.16,0.226,d+0.271);
}

const builders = {
  sign, rail, light: streetLight, bench: seat, bin: basket, plane: tree,
  wall: gardenWall, front: frontage, press: newsstand, post: postbox, atlas,
};

function section(game, from, to, set) {
  const group = new T.Group(), b = new Street();
  group.name = 'Nofel Loshato · '+from;
  for (const q of walks) if (q.left >= from && q.left < to) pavement(b,q);
  for (const q of fixtures) {
    if (q.x < from || q.x >= to) continue;
    b.frame = q;
    b.level = q.type === 'front' || q.type === 'press' || q.type === 'sign' || q.type === 'atlas' ?
      height(q.x,q.z) : null;
    builders[q.type](b,q);
  }
  b.finish(group,set);
  game.scene.add(group);
  return group;
}

// Stream six stretches independently. Split at actual pavement joints, not
// at the tile boundaries. The grove and city lamp pools own their sky cycle.
export function build(game) {
  const cuts = [400,636,870,1100,1300,1538,1771];
  const spans = cuts.slice(1).map((right,i) =>
    ({ left: cuts[i], right, centerZ: 364-0.061*(cuts[i]+right)/2 }));
  const radius = game.software || globalThis.innerWidth < 710 ? 130 : 190;
  let set, sky;
  return (x,z,timeMs) => {
    for (const s of spans) {
      const near = Math.abs(z-s.centerZ) < radius+22 && x > s.left-radius && x < s.right+radius;
      if (near && !s.group) s.group = section(game,s.left,s.right,set ??= finishes());
      if (s.group) s.group.visible = near;
    }
    if (set && sky !== game.scene.userData.sky) {
      sky = game.scene.userData.sky;
      set.face.emissiveIntensity = sky === 'night' ? 0.54 : sky === 'sunset' ? 0.27 : 0.115;
    }
    return false;
  };
}
