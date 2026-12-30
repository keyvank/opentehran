import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { blocks, layout, world } from './tehranpars-plan.js';

const { cos, sin, PI } = Math;
const west = PI / 2, east = -west, sides = [-1, 1];
const ink = 0x20323b, dark = 0x202129, cream = 0xf3e6ce, stone = 0xcbbca3, zinc = 0x96a6a7,
  wood = 0x894928, brass = 0xcf9452, teal = 0x116060, ruby = 0x942838, brick = 0xbb6346;
const lamps = { warm: 0xffc362, white: 0xfff6df, ice: 0x7be3ed, pink: 0xff576e };

// Lettering, painted shop windows and cinema programmes share one atlas
// across all six sites. Each sign includes a generous gutter for mipmaps.
const legends = {
  narsis: ['مرکز خرید نارسیس', 'N A R S I S', '#192c40'],
  cinema: ['پردیس سینمایی نارسیس', 'NARSIS   •   CINEMA', '#792237'],
  tickets: ['گیشه', 'TICKETS', '#75243b'],
  lounge: ['روف لانژ', 'ROOF   LOUNGE', '#3d3341'],
  khabazi: ['خبازی  •  ۲۰۶', 'KHABAZI   /   206', '#124e85'],
  izadi: ['گالری ساعت ایزدی', 'IZADI   WATCHES', '#552b24'],
  moon: ['پینک مون', 'PINK   MOON', '#943e64'],
  sivan: ['مرکز خرید سیوان', 'S I V A N    C E N T E R', '#06485b'],
  east: ['اپل استور شرق تهران', 'EAST TEHRAN   •   MOBILE', '#243543'],
  yazdan: ['یزدان دوست  •  ۱۸۰', 'YAZDANDOOST   /   180', '#124e85'],
  sepid: ['مرکز خرید سپید', 'S E P I D', '#133b66'],
  gandom: ['طلا و جواهر گندم', 'GANDOM   JEWELLERY', '#653d25'],
  baloot: ['کافه بلوط', 'C A F É    B A L O O T', '#214838'],
  qaneh: ['برادران شهید قانع', 'QANEH   STREET', '#124e85'],
  hoopa: ['کتاب‌فروشی هوپا', 'HOOPA   BOOKSHOP', '#196c75'],
  cafilo: ['آبمیوه بستنی کافیلو', 'CAFILO   ICE CREAM', '#b13e36'],
  books: ['کتاب و بازی', 'BOOKS  &  GAMES', '#27516d'],
  eshragh: ['بازار میوه و تره‌بار اشراق', 'ESHRAGH   MARKET', '#165338'],
  fruit: ['میوه فصل', 'IN   SEASON', '#c14b25'],
  herbs: ['سبزی تازه', 'FRESH   GREENS', '#427532'],
  citrus: ['مرکبات', 'CITRUS', '#b45d16'],
  keyhani: ['کیهانی', 'KEYHANI', '#124e85'],
  yas: ['مرکز خرید یاس شرق', 'YAS-E   SHARGH', '#174e51'],
  bamdad: ['رستوران بامداد', 'BAMDAD   GRILL', '#7c241e'],
  zohdi: ['منصور زهدی', 'MANSOUR   ZOHDI', '#124e85'],
  scarves: ['شال و روسری', 'SCARVES', '#893e54'],
  leather: ['چرم', 'LEATHER', '#713725'],
  gold: ['طلا و جواهر', 'FINE   GOLD', '#263a44'],
  shoes: ['کیف و کفش', 'BAGS  &  SHOES', '#9c4022'],
  music: ['موسیقی', 'MUSIC', '#513958'],
  optics: ['عینک', 'OPTICS', '#146078'],
  watches: ['ساعت', 'WATCHES', '#73432f'],
  home: ['خانه و آشپزخانه', 'HOMEWARE', '#366052'],
  clothes: ['پوشاک', 'CLOTHING', '#343550'],
  textile: ['پارچه‌سرا', 'TEXTILES', '#126c73'],
  sweets: ['شیرینی', 'SWEETS', '#934432'],
};

function atlas() {
  const cells = {}, size = 1536;
  const map = graphic(size, size, c => {
    function tile(key, x, y, w, h, draw) {
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw();
      c.restore();
      cells[key] = [(x+3)/size, 1-(y+h-3)/size, (x+w-3)/size, 1-(y+3)/size];
    }
    function rect(fill, x, y, w, h) {
      c.fillStyle = fill;
      c.fillRect(x, y, w, h);
    }
    function text(fa, en, x, y, width) {
      c.fillStyle = '#fff6db';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 42px Vazir, sans-serif';
      c.fillText(fa, x, y, width);
      c.direction = 'ltr';
      c.font = 'bold 24px Inter, sans-serif';
      c.fillText(en, x, y + 44, width);
    }
    for (const [i, [key, [fa, en, bg]]] of Object.entries(legends).entries()) {
      tile(key, i % 4 * 384, Math.floor(i / 4) * 112, 384, 112, () => {
        rect(bg, 0, 0, 384, 112);
        for (const u of [11, 370]) {
          rect('#eab668', u, 22, 3, 68);
          rect('#ffe5a9', u-2, 52, 7, 7);
        }
        text(fa, en, 192, 34, 330);
      });
    }
    // Two original posters: a night bus winding up the Alborz, and a
    // bird's-eye view of a courtyard of cascading coloured kites.
    for (let i = 0; i < 2; i++) tile('poster'+i, i*300, 1032, 300, 500, () => {
      rect(i ? '#842636' : '#172d50', 0, 0, 300, 500);
      c.fillStyle = '#ffd168';
      c.beginPath(); c.arc(197, 130, 77, 0, tau); c.fill();
      for (let j = 0; j < 5; j++) {
        c.fillStyle = ['#ea964d', '#db503e', '#73344c', '#224650', '#0a2439'][j];
        c.beginPath(); c.moveTo(-2, 499);
        for (let k = 0; k < 10; k++) c.lineTo(k*36, 166 + j*38 + 49*sin(j*4+k*0.9));
        c.lineTo(302, 500); c.fill();
      }
      if (i) {
        for (let j = 0; j < 8; j++) {
          c.save(); c.translate(142+86*sin(j*0.8), 47 + j*40); c.rotate(j*0.44);
          for (const s of sides) {
            c.fillStyle = s < 0 ? '#fff7b2' : '#35c1b6';
            c.beginPath(); c.moveTo(0,-29); c.lineTo(21*s,0); c.lineTo(0,45); c.fill();
          }
          c.restore();
        }
      } else {
        rect('#ffb242', 63, 292, 172, 55);
        for (let k = 0; k < 7; k++) rect('#115266', 70+k*23, 297, 18, 24);
        for (const x of [90, 207]) {
          c.fillStyle = '#121c28'; c.beginPath(); c.arc(x,347,15,0,tau); c.fill();
        }
      }
      text(i ? 'بادبادک' : 'آخرین اتوبوس', i ? 'K I T E S' : 'LAST BUS', 150, 402, 255);
    });
    const swatches = ['#617885','#df8d39','#7c2531','#ffe1af','#4b9680','#624575','#de6442'];
    for (let i = 0; i < 4; i++) tile('goods'+i, 604 + i*233, 1032, 232, 500, () => {
      rect('#212329', 0, 0, 232, 500);
      for (let j = 0; j < 5; j++) {
        const y = 469 - 87*j;
        rect('#9b613a', 0, y, 232, 9);
        rect('#fce9a8', 0, y+1, 232, 2);
        const step = [14, 37, 52, 66][i];
        for (let x = 14; x < 207; x += step) {
          const color = swatches[(j+x*3)%7], h = 47+(j*17+x)%28;
          if (i === 3) {
            c.fillStyle = '#c4966e';
            c.beginPath(); c.ellipse(x+32, y-34, 27, 35, 0, 0, tau); c.fill();
            rect(color, x, y-42, 63, 42);
            rect('#fad696', x+26, y-32, 10, 8);
          } else {
            rect(color, x, y-h, step-3, h);
            rect('#f8dfaf', x+2, y-h+6, step-7, i === 1 ? 17 : 5);
            rect('#1a222755', x, y-10, step-3, 8);
          }
        }
      }
      rect('#fff6d8', 15, 15, 202, 7);
      c.fillStyle = '#cceaf42e';
      c.beginPath(); c.moveTo(110, 0); c.lineTo(232, 0); c.lineTo(0, 427); c.lineTo(0, 224); c.fill();
    });
  });
  return { map, cells };
}

function materials() {
  const { map, cells } = atlas();
  const panes = graphic(256, 256, c => {
    const g = c.createLinearGradient(24, 0, 121, 256);
    for (const [i, shade] of ['#264454','#96b7bf','#638597','#384f64','#192936'].entries())
      g.addColorStop(i / 4, shade);
    c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 23; j++) {
      c.fillStyle = '#24304159';
      c.fillRect(j*12, 144+35*sin(j*7), 12, 155);
    }
    for (const x of [0, 64, 128, 192, 252]) {
      c.fillStyle = '#18262d'; c.fillRect(x, 0, 4, 256);
      c.fillStyle = '#c6e4dd'; c.fillRect(x, 0, 1, 256);
    }
    for (const y of [0, 55, 250]) {
      c.fillStyle = '#202935'; c.fillRect(0, y, 256, 6);
    }
  });
  return {
    cells,
    paint: lambert(0xffffff, null, { vertexColors: true }),
    panes: lambert(0xffffff, panes, { emissive: 0x07121b }),
    leds: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    labels: new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
  };
}

// Static colours and all lights each cost one draw. Keep the upper storeys
// level, sample the DEM at fixtures, and split the pavement on terrain edges.
class Arcade extends Plaza {
  constructor(q, kit) {
    super({});
    this.site = q;
    this.kit = kit;
    this.base = height(q.x, q.z);
    this.paving = new Batch();
    this.colour = new T.Color();
  }
  facing(x, z, angle, draw) {
    const saved = this.frame;
    this.frame = { x, z, c: cos(angle), s: sin(angle) };
    draw();
    this.frame = saved;
  }
  point(p) {
    if (!this.frame) return p;
    const { x, z, c, s } = this.frame;
    return [x+c*p[0]-s*p[2], p[1], z+s*p[0]+c*p[2]];
  }
  y(x, z) {
    const [u,,v] = this.point([x, 0, z]);
    return height(...world(this.site, u, v)) - this.base;
  }
  quad(key, a, b, c, d, ...uv) {
    const color = typeof key === 'number' ? key : lamps[key];
    const layer = color === undefined ? key : lamps[key] ? 'leds' : 'paint';
    super.quad(layer, this.point(a), this.point(b), this.point(c), this.point(d), ...uv);
    if (color !== undefined) {
      const tint = this.parts[layer].tint ??= [];
      this.colour.setHex(color);
      for (let i = 0; i < 4; i++) tint.push(this.colour.r, this.colour.g, this.colour.b);
    }
  }
  pad(key, x, z, w, d, y = 0.145, repeat = 0) {
    const p = (u, v) => this.point([x+u*w/2, y, z+v*d/2]);
    this.paving.quad(key, p(-1,1), p(1,1), p(1,-1), p(-1,-1), repeat ? w/repeat : 1, repeat ? d/repeat : 1);
  }
  sign(name, x, y, z, w, h) {
    this.wall('labels', [x-w/2,z], [x+w/2,z], y, h);
    const [l,b,r,t] = this.kit.cells[name];
    this.parts.labels.uv.splice(-8, 8, l,b, r,b, r,t, l,t);
  }
  slab(color, x, y, z, w, h, d) {
    this.box(color, x, y, z, w, h, d);
    this.floor(color, x, z, w, d, y);
  }
  mount(group) {
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(group, g, this.kit[key] ?? mats[key]);
      m.castShadow = key === 'paint';
    }
  }
}

function walls(b, top, color = stone) {
  for (const [i, [l, t, r, f]] of layout(b.site).walls.entries()) {
    const h = Array.isArray(top) ? top[i] : top;
    b.box(color, (l+r)/2, -3, (f+t)/2, r-l, h+3, f-t);
  }
}

function fascia(b, key, x, y, z, w, h, frame = brass) {
  b.slab(frame, x, y-0.09, z, w+0.22, h+0.18, 0.22);
  b.sign(key, x, y, z+0.116, w, h);
  b.floor('warm', x, z, w-0.1, 0.13, y-0.098);
}

// A row is in the plane z=0. Each display has recessed merchandise,
// a dark glass door, pull handle and a warm strip behind the transom.
function row(b, span, signs, start = 0) {
  const pitch = span/signs.length;
  for (const [i, key] of signs.entries()) {
    const x = (i+0.5-signs.length/2)*pitch, w = pitch-0.18, y = b.y(x,0);
    b.box(ink, x, y-0.28, 0.045, w, 3.92, 0.09);
    for (let j = 0; j < 3; j++) {
      b.sign('goods'+((i+start)%4), x+(j-1.6)*w*0.226, y+0.28, 0.11, w*0.22, 2.26);
    }
    const door = x+w*0.35;
    b.wall('panes', [door-0.136*w,0.12], [door+0.136*w,0.12], y+0.04, 2.52);
    b.box(brass, door-w*0.08, y+0.87, 0.165, 0.055, 0.73, 0.065);
    b.box('warm', x-0.14*w, y+2.58, 0.12, w*0.67, 0.055, 0.064);
    b.sign(key, x, y+2.73, 0.116, Math.min(4.5,w-0.06), 0.86);
    b.box(cream, x-w/2-0.068, y-0.2, 0.08, 0.13, 3.99, 0.18);
  }
}

function windows(b, x, bottom, z, w, floors, step, bays, trim) {
  const pitch = w/bays;
  b.wall('panes', [x-w/2,z], [x+w/2,z], bottom, step*floors, bays, floors);
  for (let i = 0; i <= bays; i++)
    b.box(trim, x-w/2+i*pitch, bottom, z+0.08, 0.17, step*floors, 0.26);
  for (let i = 0; i <= floors; i++) {
    const y = bottom + i*step;
    b.slab(trim, x, y-0.18, z+0.12, w+0.24, 0.31, 0.44);
    if (i) b.box('warm', x, y-0.16, z+0.351, w, 0.046, 0.035);
  }
}

function lamp(b, x, z, top, length) {
  b.box(ink,x,top-length,z,0.039,length,0.04);
  b.lathe(brass,x,z,top-length,[[0.36,0],[0.12,0.19],[0.07,0.3]],8);
  b.lathe('warm',x,z,top-length,[[0,-0.27],[0.22,-0.15],[0.2,0],[0.04,0.06]],8);
  b.pad('lampPool',x,z,7,7,0.19);
}

function awning(b, x, y, z, w, d, color) {
  const n = Math.round(w/0.49)*2+1;
  for (let i = 0; i < n; i++) {
    const a = x + w*(i/n-0.5), f = a+w/n, cloth = i%2 ? cream : color;
    b.quad(cloth,[a,y,z+d],[f,y,z+d],[f,y+0.55,z],[a,y+0.55,z]);
    b.wall(cloth,[a,z+d],[f,z+d],y-0.17,0.17);
  }
}

// Two entries join under the cinema. The brass hoops on the west curtain
// wall project farther towards the boulevard as they climb.
function narsis(b, near) {
  if (!near) {
    walls(b, [6.9,6.9,6.9,14,12,15.2,17.4,13.7], ink);
    b.slab(dark, 3, 6.9, 1.25, 34, 15, 33.5);
    b.slab(zinc, 3, 21.9, 1.25, 34.8, 0.39, 34.3);
    b.box(ink, 3, 22.25, 3.5, 23, 3.6, 18);
    b.facing(-14, 1.5, west, () => {
      windows(b, -0.3, 7, 0.06, 32.5, 4, 3.65, 6, ink);
      for (let j = 0; j < 5; j++) {
        const p = i => [i*2, 6.68+3.68*j+0.28*cos(i/3), 0.46+(1.6+0.23*j)*cos(i*0.19)];
        for (let i = -8; i < 8; i++) {
          beam(b, brass, p(i), p(i+1), 0.48, 0.54);
          const lip = u => { const [x,y,z] = p(u); return [x,y-0.18,z+0.26]; };
          beam(b, 'warm', lip(i), lip(i+1), 0.06, 0.065);
        }
      }
      for (let i = -7; i <= 7; i++) {
        const f = cos(i*0.19);
        b.rod(cream,[2*i,6.6,0.46+1.6*f],[2*i,21.8,0.46+2.52*f],0.084,0.15,5);
      }
      fascia(b,'narsis',0,4.14,0.2,10.6,2.4);
      fascia(b,'lounge',1.8,23,-5.27,8.5,1.94);
    });
    b.facing(3,-15.5,PI,() => {
      windows(b,0,7.1,0.035,33.5,4,3.54,6,brass);
      fascia(b,'cinema',3,4.85,0,10.1,2.16,ruby);
      fascia(b,'khabazi',13.5,4.75,0.08,4.3,1.08,ink);
    });
    b.facing(-23,26.5,west,() => windows(b,0,2.7,0.1,16.3,3,3.6,3,brass));
    b.facing(-18,13,west,() => windows(b,0,0.3,0.05,9.5,2,3,2,zinc));
    // Narrow parcels running uphill on the south side of Khabazi.
    for (const [x,w,h] of [[31,22,15.2],[52.5,21,17.4],[74.5,23,13.7]]) {
      const base = b.y(x,-14.5) + 4.25;
      b.facing(x,-14.5,PI,() => {
        const n = h > 15 ? 3 : 2;
        windows(b,0,base,0.04,w-0.55,n,(h-0.32-base)/n,4,x===31 ? cream : zinc);
        b.slab(cream,0,base-0.5,1.37,w,0.22,2.78);
      });
    }
    return;
  }
  const shops = [
    ['shoes','scarves','moon','textile'], ['optics','watches','home','music'],
    ['leather','clothes','sweets','optics'],
  ];
  for (const [i, x] of [31,52.5,74.5].entries()) {
    b.facing(x,-14.5,PI,() => {
      row(b, [21.8,20.8,22.8][i], shops[i],i);
      for (let k = -1; k < 2; k++) {
        b.box('white', k*7, b.y(0,0)+3.71, 2.45, 4, 0.07, 0.11);
        b.pad('lampPool',k*7,2.1,8,7,0.184);
      }
    });
  }
  b.facing(-9.5,-15.5,PI,() => row(b,8.8,['izadi','gold']));
  b.facing(12.5,-15.5,PI,() => row(b,14.7,['moon','leather','optics'],1));
  b.facing(-14,-10.25,west,() => row(b,10.3,['shoes','clothes'],2));
  b.facing(-23,26.5,west,() => row(b,16.8,['textile','scarves','sweets']));
  b.facing(-9.5,-5,0,() => row(b,8.8,['watches','music'],2));
  b.facing(5,-3.75,west,() => row(b,22.8,['clothes','shoes','moon','home']));
  for (const x of [-12,-8,-4,0,4]) {
    b.slab(wood, x, 6.41, 1.5, 0.49, 0.47, 12.9);
    b.box('warm', x, 6.34, 1.5, 0.11, 0.075, 12.6);
  }
  for (const s of sides) {
    b.slab(brass,0,5.86,-10.4+s*2.7,10,0.3,0.68);
    lamp(b,0,-10.4+s*2.7,5.86,1.35);
  }
  b.facing(-0.5,8,PI,() => {
    b.wall(ruby, [-5.4,0.017], [16.8,0.017], -2, 8.7);
    for (const s of sides) {
      for (let j = 0; j < 2; j++) {
        const x = s*(3.61+j*1.52);
        b.box(brass,x,0.06,0.073,1.45,2.64,0.11);
        b.sign('poster'+(s===1 ? j : 1-j),x,0.15,0.136,1.29,2.44);
      }
      b.box('pink',s*2.86,-0.5,0.21,0.081,3.69,0.09);
      b.box(brass,s*2.72,-0.65,0.21,0.15,3.78,0.19);
    }
    fascia(b,'cinema',0,3.32,0.35,10.7,2.47);
    b.slab(dark,0,2.91,1.16,11.8,0.26,2.4);
    for (let j = -17; j <= 17; j++)
      b.box(j%2 ? 'warm' : 'white',j*0.33,2.93,2.39,0.16,0.19,0.15);
    b.sign('tickets',0,1.68,0.1,3.25,0.91);
    for (let j = 0; j < 4; j++) {
      const x = 7.5+j*2.57;
      b.sign('poster'+(j%2),x,-0.24,0.036,2.05,3.45);
      b.box('warm',x,3.29,0.07,1.6,0.09,0.12);
    }
  });
  b.pad('lampPool',-0.5,5,14,10,0.197);
}

// The two wings of Sivan leave a second mouth on the 180th Street side.
// The centre of each floor bows out over the gallery entrance.
function sivan(b, near) {
  if (!near) {
    walls(b, 5.85, ink);
    b.slab(cream,0,5.85,-0.21,38,15.85,27.18);
    b.slab(teal,0,21.7,0,38.85,0.64,27.9);
    b.box(ink,0,22.34,-3,25,2.2,12);
    for (const s of sides) {
      windows(b,s*13.4,6.28,13.43,10.79,4,3.74,2,cream);
      b.facing(s*19,0.2,s*east,() => windows(b,0,6.2,0.05,25.9,4,3.75,5,teal));
      for (let j = 0; j < 4; j++)
        b.box(cream,s*(9+j*2.4),5.87,14.1,0.43,16.3,0.89);
    }
    const p = (i,j) => [8*sin(i*PI/16),5.83+3.99*j,13.49+(2.2+0.42*j)*cos(i*PI/16)];
    for (let i = -8; i < 8; i++) {
      b.quad('panes',p(i,0),p(i+1,0),p(i+1,4),p(i,4),0.5,4);
      b.rod(zinc,p(i,0),p(i,4),0.096,0.14,5);
      for (let j = 0; j <= 4; j++)
        beam(b,j===0 || j===4 ? 'ice' : teal,p(i,j),p(i+1,j),0.44,0.21);
    }
    b.slab(ink,0,5.67,14.5,16.2,0.18,2.4);
    fascia(b,'sivan',0,3.83,13.94,9.53,1.81,zinc);
    b.facing(19,-5.8,east,() => fascia(b,'yazdan',0,4.47,0.1,5.1,1.22));
    return;
  }
  b.facing(-12,13.4,0,() => row(b,13.7,['home','textile','optics']));
  b.facing(13,13.4,0,() => row(b,15.8,['east','shoes','clothes'],1));
  b.facing(5,5.8,west,() => row(b,15,['east','music','optics'],2));
  b.facing(-5,1.7,east,() => row(b,23,['watches','gold','scarves','leather']));
  b.facing(5.5,-10,0,() => row(b,20.8,['sweets','books','music','home'],2));
  for (let i = -2; i < 4; i++) {
    const z = i*3.88;
    for (const s of sides) {
      b.rod(teal, [s*4.97,3.9,z], [s*3.55,5.14,z], 0.22,0.12,6);
      beam(b,zinc,[s*3.55,5.14,z],[0,5.74,z],0.21,0.16);
      beam(b,'ice',[s*3.57,5.038,z],[0,5.638,z],0.076);
    }
    b.pad('lampPool',0,z,9,7,0.188);
  }
  b.rod(brass,[0,4.42,5.8],[0,5.9,5.8],0.043);
  b.ring(brass,0,5.8,4.69,1.25,1.25,0.093,20);
}

// Sepid's white fluted front opens into a long barrel-lit passage. A
// separate bay of the street colonnade is cut away for Café Baloot.
function sepid(b, near) {
  if (!near) {
    walls(b, 5.2, stone);
    for (const s of sides) {
      b.slab(cream,16.5*s,5.2,-3.5,23,9.3,55);
      windows(b,16.5*s,5.41,24.04,22.5,2,4.1,5,cream);
      b.facing(28*s,-3.5,east*s,() => windows(b,0,5.41,0.039,54.2,2,4.1,9,cream));
      for (let j = 0; j < 5; j++) {
        const x = (7.5+j*4.5)*s;
        b.slab(cream,x,13.41,24.52,4.1,0.94,1.11);
        for (const k of sides)
          b.rod(cream,[x+k*1.72,5.39,24.67],[x+k*1.36,13.51,24.67],0.17,0.35,6);
      }
    }
    b.box(cream,0,5.2,-29,10,9.25,4);
    const arc = (i,z) => [5*sin(i*PI/16), 6.45+3.1*cos(i*PI/16), z];
    for (let i = -8; i < 8; i++) {
      b.quad('panes',arc(i,24),arc(i+1,24),arc(i+1,-27),arc(i,-27),0.25,9);
      b.rod(brass,arc(i,24),arc(i,-27),0.064,0.064,5);
      for (let j = 0; j <= 6; j++)
        b.rod(j===0 ? 'warm' : cream,arc(i,24-j*8.5),arc(i+1,24-j*8.5),0.123,0.123,5);
    }
    b.slab(cream,0,4.63,24.05,56.9,0.52,2.1);
    fascia(b,'sepid',0,4.42,25.24,10.45,2.39);
    fascia(b,'qaneh',-24,3.54,24.37,4.23,1.02,ink);
    fascia(b,'baloot',12.46,3.06,24.09,7.14,1.45,wood);
    return;
  }
  const signs = ['leather','gold','watches','optics','gandom','scarves','textile','gold'];
  b.facing(-16.5,24,0,() => row(b,22.75,['shoes','home','scarves','clothes']));
  b.facing(24,24,0,() => row(b,7.8,['leather']));
  b.facing(-5,-1.5,east,() => row(b,50.7,signs,1));
  b.facing(5,-7,west,() => row(b,39.7,signs.slice(1),3));
  b.facing(0,-27,0,() => row(b,9.8,['gold','gandom']));
  for (let j = 0; j < 6; j++) {
    const z = 19.75-8.5*j;
    lamp(b,0,z,9.46,3.3);
    for (const s of sides) {
      b.slab(ink,s*4.45,4.04,z,1.14,0.22,8.48);
      b.box('warm',s*3.94,3.98,z,0.074,0.062,8.42);
    }
  }
  b.wall('bond',[5,13.03],[20,13.03],0,5,6,3);
  b.facing(20,18.5,west,() => row(b,10.8,['sweets','music']));
  fascia(b,'baloot',12.22,2.69,13.3,5.93,1.38,wood);
  for (let i = 0; i < 10; i++) b.slab(wood,5.73+i*1.51,4.82,18.5,0.23,0.38,11);
  for (const x of [7.6,12.25,16.9]) lamp(b,x,18,4.88,1.68);
}

function hoopa(b, near) {
  if (!near) {
    walls(b,4.19,wood);
    b.slab(brick,-0.25,4.19,-1.2,19.5,7.72,15.9);
    b.wall('bond',[-10,6.76],[9.5,6.76],4.22,7.66,8,4);
    windows(b,-0.25,4.81,6.79,18.9,2,3.12,4,ink);
    for (let i = -8; i <= 8; i++) {
      const top = 10.96+0.9*cos(i*0.68);
      b.box(i%2 === 0 ? brick : brass,i*1.08-0.25,4.33,7.05,0.26,top-4.33,0.69);
    }
    b.slab(cream,-0.25,11.91,-0.8,20.23,0.38,16.82);
    fascia(b,'hoopa',-3.42,2.24,3.44,5.85,1.33,wood);
    fascia(b,'cafilo',6.03,2.16,3.46,5.15,1.31,ruby);
    return;
  }
  b.facing(-9,-1.9,east,() => {
    for (let i = -4; i <= 4; i++) b.sign('goods0',i*1.15,-0.09,0.051,1.12,2.97);
  });
  for (let i = 0; i < 9; i++) b.sign('goods0',-8.25+1.23*i,0.03,-7.26,1.19,2.91);
  fascia(b,'books',-3.45,2.66,-7.09,5.04,1.23);
  // A pair of folded leaves makes the suspended open-book canopy.
  for (const s of sides) {
    const p = (i,z) => [-3.35+s*i*0.95, 3.64+0.36*sin(i*0.63), z];
    for (let i = 0; i < 6; i++) {
      b.quad(cream,p(i,5.9),p(i+1,5.9),p(i+1,3.78),p(i,3.78));
      beam(b,teal,p(i,5.9),p(i+1,5.9),0.13,0.105);
    }
    lamp(b,-3.4+s*2.7,-2.8,4.19,1.23);
  }
  awning(b,6,3.54,3.7,6.5,2.89,ruby);
  b.wall('faience',[3.31,-7.27],[8.69,-7.27],0,4.1,3,2);
  b.wall('faience',[8.68,-7.27],[8.68,3.5],-0.5,4.7,6,2);
  b.lathe(brass,6,-5.9,0.41,[[0,0],[0.59,1.37],[0.61,1.49]],12);
  for (const [j,key] of [0xe76f74,0xa0cc62,cream].entries())
    b.ball(key,5.7+(j%2)*0.63,2.12+0.49*(j>>1),-5.86,0.48);
  for (const x of [4.1,7.8]) lamp(b,x,0.55,4.19,1.66);
}

// Perforated brick chevrons float in front of recessed dark glazing.
function yas(b, near) {
  if (!near) {
    walls(b,5.45,brick);
    b.slab(ink,0,5.45,-3,25.4,11.1,39);
    for (const s of sides) {
      b.facing(12.7*s,-3,east*s,() => {
        windows(b,0,5.61,0.036,38.2,3,3.48,7,brick);
        for (let j = -6; j <= 6; j++) {
          b.box(brick,2.83*j,5.45,0.57,0.47,11.77,0.75);
          b.box('warm',2.83*j,5.59,0.962,0.092,2.83,0.054);
        }
      });
      for (let j = 0; j < 4; j++) {
        const x = s*(3.25+j*2.38);
        for (let k = 0; k < 4; k++) {
          const y = 6.38+k*2.43;
          for (const r of sides) for (const v of sides)
            b.rod(k%2 ? brick : brass,[x,y+r*1.27,17.1],[x+v*1.04,y,17.4],0.19,0.22,4);
        }
      }
      b.slab(brick,s*7.35,16.44,-3,10.7,0.67,39.54);
    }
    b.wall('panes',[-12.68,16.53],[12.68,16.53],5.46,10.89,6,3);
    b.slab(teal,0,6.11,17.62,26.21,0.39,3.31);
    fascia(b,'yas',0,3.84,17.6,9.32,2.18);
    fascia(b,'zohdi',-9.83,4.95,17.03,4.12,1.04,ink);
    b.facing(-12.74,-15.58,west,() => fascia(b,'bamdad',0,4.16,0,6.78,1.54));
    return;
  }
  for (const s of sides) {
    b.facing(s*8.6,16.5,0,() => row(b,8.12,s<0 ? ['gold','scarves'] : ['shoes','optics']));
    b.facing(4.5*s,2.65,s*west,() =>
      row(b,27.5,s<0 ? ['optics','clothes','shoes','scarves','music'] : ['leather','sweets','textile','gold','home']));
    b.facing(12.7*s,2.65,s*east,() => row(b,27.5,['home','textile','scarves','watches','clothes'],2));
  }
  for (let i = 0; i < 6; i++) {
    const z = -9.75+i*4.8;
    b.quad(i%2 ? teal : brick,[-4.5,4.27,z-1.6],[4.5,4.96,z-1.6],[4.5,4.96,z+1.6],[-4.5,4.27,z+1.6]);
    lamp(b,0,z,4.64,1.06);
    for (const s of sides) {
      const p = t => [s*(4.4-t*3.35),3.64+0.45*t,z];
      b.rod(brass,p(0),p(1),0.04);
      for (let j = 0; j <= 4; j++) {
        const [x,y] = p(j/4);
        b.lathe(j%2 ? 'warm' : 'ice',x,z,y-0.21,[[0,0],[0.118,0.083],[0.08,0.18],[0,0.21]],5);
      }
    }
  }
  b.wall('bond',[-12.69,-19.46],[0,-19.46],-0.47,5.88,6,3);
  fascia(b,'bamdad',-8,3.03,-19.18,7.36,1.76,wood);
  b.facing(6.3,-19.5,0,() => row(b,12.3,['sweets','music'],1));
  for (const x of [-11,-8,-5]) lamp(b,x,-17.35,5.45,1.78);
}

// Saw-tooth market roof: northlights, three trussed spans and laced
// gables. The stalls are islands; both flanks of every counter are open.
function eshragh(b, near) {
  if (!near) {
    walls(b,4.52,teal);
    for (let i = 0; i < 3; i++) {
      const z = -9.9+i*6.37;
      b.quad(i===1 ? zinc : teal,[-16.65,4.45,z],[16.65,4.45,z],[16.65,6.33,z+6.37],[-16.65,6.33,z+6.37]);
      b.wall('panes',[-16.6,z+6.37],[16.6,z+6.37],4.45,1.88,8);
      b.box(cream,0,6.29,z+6.37,33.6,0.19,0.19);
      for (const x of [-16.52,-7.8,0,7.8,16.52]) {
        b.rod(cream,[x,4.47,z],[x,6.35,z+6.37],0.112);
        b.box(cream,x,4.39,z+6.37,0.18,1.92,0.18);
        b.box(teal,x,4.39,z+3.18,0.21,0.18,6.38);
        for (let j = 1; j < 5; j++)
          b.rod(zinc,[x,4.5,z+j*1.26],[x,4.49+(j+1)*0.367,z+(j+1)*1.26],0.079,0.079,5);
      }
    }
    b.facing(-16.94,0,west,() => fascia(b,'eshragh',0,3.68,0.15,9.58,2.19,teal));
    fascia(b,'eshragh',-11.7,3.68,9.53,7.23,1.54,teal);
    fascia(b,'keyhani',-11.7,5.46,9.47,3.72,0.84);
    for (const [type,x,z,w] of layout(b.site).fixtures)
      if (type==='pier') b.box(teal,x,-1,z,w,5.57,w);
    return;
  }
  b.wall('faience',[-15.72,-8.47],[15.9,-8.47],-1,4.05,16,2);
  for (const [i,x] of [-11.7,-3.9,3.9,11.7].entries()) {
    awning(b,x,3.32,8.5,7.8,2.49,i%2 ? teal : brick);
    for (const s of sides) {
      const z = s*3.6;
      b.slab(cream,x,3.74,z,7.8,0.18,0.48);
      b.box('white',x,3.65,z,6.45,0.087,0.16);
      b.facing(x,z,s<0 ? 0 : PI,() => fascia(b,['fruit','herbs','citrus'][(i+1+s)%3],0,2.68,0,3.17,0.82,teal));
      b.pad('lampPool',x,z,8,9,0.184);
    }
  }
}

const covers = [ruby,teal,brass,cream,brick,0x3784a3,0x9c6391];
function displays(b,x,z,w,d,y,books) {
  b.box(wood,x,y-0.18,z,w,1.05,d);
  b.box(cream,x,y+0.87,z,w+0.06,0.084,d+0.06);
  if (books) {
    for (let j = 0; j < 5; j++) for (const s of sides) {
      const u = x+s*0.35, v = z+(j-2)*0.82;
      for (let i = 0; i < 3+(j%3); i++) {
        const h = y+0.96+i*0.087;
        b.box(cream,u,h,v,0.47,0.068,0.59);
        b.box(covers[(j+s+1)%7],u,h+0.068,v,0.496,0.019,0.61);
      }
    }
    return;
  }
  // Necklace forms under a single glazed hood, each set at a different
  // height. The minuscule stones share the same emissive draw as the signs.
  for (const s of sides) {
    b.wall('clear',[x+s*w/2,z-d/2],[x+s*w/2,z+d/2],y+0.95,0.72);
    b.wall('clear',[x-w/2,z+s*d/2],[x+w/2,z+s*d/2],y+0.95,0.72);
    b.box('warm',x+s*w/2,y+1.65,z,0.032,0.04,d);
  }
  b.floor('clear',x,z,w,d,y+1.67);
  const n = Math.floor(d);
  for (let i = 0; i < n; i++) {
    const v = z+d*((i+0.5)/n-0.5), h = y+1.06+(i%2)*0.13;
    b.lathe(ink,x,v,h,[[0.18,-0.25],[0.12,0],[0.31,0.24],[0.13,0.36],[0,0.36]],8);
    b.lathe('warm',x,v,h,[[0.266,0.17],[0.28,0.195]],10);
    b.box('ice',x,h+0.16,v+0.28,0.081,0.071,0.046);
  }
}

function fruit(b,x,z,w,d,y) {
  b.box(teal,x,y-0.21,z,w,0.94,d);
  const colors = [0xad2939,0xf38b25,0x92be4d,0xf3cb47,0x573265,0x4f893a];
  for (let j = 0; j < 6; j++) {
    const u = x+(j-2.5)*w/6;
    const key = colors[(j+Math.floor(Math.abs(x))+Math.sign(z)+1)%6];
    b.box(wood,u,y+0.73,z,w/6-0.042,0.29,d);
    b.box(key,u,y+1.02,z,w/6-0.1,0.06,d-0.1);
    for (const s of sides) {
      b.box(brass,u,y+0.89,z+s*d/2,w/6-0.045,0.09,0.045);
      b.box(cream,u,y+0.89,z+s*(d/2+0.02),0.23,0.098,0.04);
    }
    for (let i = 0; i < 4; i++) for (let k = -1; k <= 1; k++) {
      const t = z+(i-1.5)*0.315, h = y+1.09+0.06*cos(i+j+k);
      b.lathe(key,u+k*0.232,t,h,[[0.119,-0.09],[0.137,0.025],[0,0.138]],5);
    }
  }
}

function table(b,x,z,y) {
  b.lathe(ink,x,z,y,[[0.41,0.14],[0.07,0.2],[0.057,0.86]],8);
  b.lathe(wood,x,z,y,[[0.63,0.86],[0.63,0.94],[0,0.94]],14);
  for (const s of sides) {
    const u = x+s*0.96;
    b.box(teal,u,y+0.51,z,0.47,0.094,0.52);
    b.box(teal,u+s*0.227,y+0.6,z,0.074,0.56,0.52);
    for (const r of sides) for (const k of sides)
      b.box(ink,u+r*0.195,y-0.02,z+k*0.21,0.046,0.54,0.046);
    b.lathe(cream,x+s*0.35,z,y,[[0.064,0.94],[0.1,1.11],[0.085,1.11],[0.081,1.07]],8);
  }
}

function counter(b,type,x,z,w,d,y) {
  const ticket = type==='tickets';
  b.box(ticket ? ruby : wood,x,y-0.34,z,w,1.49,d);
  b.box(cream,x,y+1.15,z,w+0.09,0.094,d+0.11);
  b.box('warm',x,y+1.07,z+d/2,w-0.05,0.055,0.064);
  for (let j = 1; j < w/0.32; j++)
    b.box(brass,x-w/2+j*0.32,y+0.13,z+d/2,0.061,0.88,0.06);
  if (ticket) {
    for (const s of sides) {
      const u = x+1.13*s;
      b.box(ink,u,y+1.24,z,0.64,0.43,0.14);
      b.box('ice',u,y+1.33,z-0.079,0.54,0.26,0.028);
      b.box(brass,u*0.63,y+1.24,z-0.39,0.046,1.98,0.058);
    }
    b.wall('clear',[x-w/2,z-0.38],[x+w/2,z-0.38],y+1.52,1.78);
  } else if (type==='scoops') {
    for (let j = -4; j <= 4; j++) {
      const u = x+j*0.55;
      b.box(zinc,u,y+1.246,z,0.518,0.07,1);
      b.ball([cream,0xe68c9e,0xacc970,0x874934,0xfbc352][(j+4)%5],u,y+1.32,z,0.222,0.12,0.41,7);
    }
    b.quad('clear',[x-w/2,y+1.24,z+0.63],[x+w/2,y+1.24,z+0.63],
      [x+w/2,y+1.65,z+0.37],[x-w/2,y+1.65,z+0.37]);
    b.box('white',x,y+1.65,z+0.37,w,0.046,0.05);
  } else if (type==='grill') {
    b.box(ink,x,y+1.246,z,4.71,0.24,1.19);
    b.box('pink',x,y+1.49,z,4.5,0.044,0.9);
    for (let j = -8; j <= 8; j++) {
      const u = x+j*0.25;
      b.box(zinc,u,y+1.54,z+0.13,0.046,0.04,1.43);
      b.box(j%3 ? wood : brick,u,y+1.57,z,0.16,0.14,0.86);
    }
  } else {
    b.box(teal,x-1.55,y+1.24,z,1.5,0.69,0.74);
    b.box(zinc,x-1.55,y+1.74,z+0.39,1.5,0.18,0.2);
    for (let j = 0; j < 8; j++) {
      const u = x+0.41+j*0.42;
      b.lathe(j%2 ? cream : brass,u,z,y,[[0.113,1.24],[0.165,1.68],[0,1.68]],9);
      b.box(teal,u,y+1.36,z+0.149,0.16,0.16,0.042);
    }
  }
}

function furnish(b) {
  const q = b.site;
  const { walks, fixtures } = layout(q);
  for (const [i,[l,t,r,f]] of walks.entries())
    b.pad('porcelain',(l+r)/2,(f+t)/2,r-l,f-t,0.124+0.003*i,2.86);
  for (const [type,x,z,w,d] of fixtures) {
    const y = b.y(x,z);
    if (type === 'pier') {
      if (q.id === 'sepid') b.box(cream,x,-1,z,w,5.67,d);
    } else if (type === 'glass' || type === 'books') displays(b,x,z,w,d,y,type==='books');
    else if (type === 'fruit') fruit(b,x,z,w,d,y);
    else if (type === 'table') table(b,x,z,y);
    else counter(b,type,x,z,w,d,y);
    b.pad('shadow',x,z,1.44*w+0.6,1.44*d+0.6,0.166);
  }
}

// Only the suspended ornaments move. Their pivots live in local space, so
// a visitor crossing a street tile cannot reset their phase or altitude.
function ornament(q, kit, group) {
  const b = new Arcade(q,kit), pivot = new T.Group();
  if (q.id === 'sivan') {
    pivot.position.set(0,3.65,5.8);
    for (let i = 0; i < 8; i++) {
      const p = j => [0.83*cos(j*PI/4),0.2,0.83*sin(j*PI/4)];
      const a = p(i), c = p(i+1), top = [0,0.88,0], tip = [0,-0.82,0];
      b.quad(i%2 ? teal : 'ice',a,c,top,top);
      b.quad(i%2 ? 'white' : zinc,c,a,tip,tip);
      b.rod(brass,a,tip,0.034,0.018,5);
    }
  } else if (q.id === 'hoopa') {
    pivot.position.set(-3.42,3.02,-0.5);
    b.rod(ink,[0,0,0],[0,1.24,0],0.017);
    for (let i = 0; i < 5; i++) {
      const x = 1.65*cos(i*tau/5), z = 1.65*sin(i*tau/5);
      b.rod(brass,[0,0,0],[x,0.14,z],0.023);
      b.rod(ink,[x,0.14,z],[x,-0.44,z],0.014);
      for (const s of sides) {
        b.quad(covers[i],[x,-0.44,z+0.37],[x+s*0.51,-0.1,z-0.19],
          [x+s*0.14,-0.41,z-0.21],[x,-0.48,z-0.42]);
      }
    }
  } else return;
  b.mount(pivot);
  group.add(pivot);
  return pivot;
}

const builders = { narsis, sivan, hoopa, sepid, eshragh, yas };
function model(q, kit, near) {
  const root = new T.Group(), local = new T.Group(), b = new Arcade(q,kit);
  root.name = `Tehranpars / ${q.id} / ${near ? 'shops' : 'shell'}`;
  root.position.set(q.x,0,q.z);
  local.rotation.y = -q.angle;
  local.position.y = b.base;
  builders[q.id](b,near);
  if (near) {
    furnish(b);
    b.paving.finish(root);
    for (const m of root.children) m.geometry.rotateY(-q.angle);
    groundGroup(root,q.x,q.z,[mats.porcelain,mats.shadow,mats.lampPool]);
  }
  b.mount(local);
  root.add(local);
  if (near) root.userData.pivot = ornament(q,kit,local);
  return root;
}

export function build({ scene }) {
  const live = new Map();
  let kit;
  return (x,z,timeMs) => {
    let active = false;
    for (const q of blocks) {
      const distance = Math.hypot(x-q.x,z-q.z);
      if (distance > q.radius+370 && !live.has(q)) continue;
      const layers = live.get(q) ?? [];
      for (let i = 0; i < 2; i++) {
        const range = q.radius + (i ? 96 : 370);
        let group = layers[i];
        if (distance > range) {
          if (!group) continue;
          group.visible = false;
          if (distance > range+100) {
            scene.remove(group);
            group.traverse(m => m.geometry?.dispose());
            layers[i] = null;
          }
          continue;
        }
        if (!group) {
          kit ??= materials();
          group = layers[i] = model(q,kit,i===1);
          scene.add(group);
        }
        group.visible = true;
        if (group.userData.pivot && distance < 45) {
          group.userData.pivot.rotation.y = timeMs * (q.id === 'sivan' ? 0.00052 : 0.00028);
          active = true;
        }
      }
      if (layers[0]) live.set(q,layers);
      else live.delete(q);
    }
    if (kit) {
      const sky = scene.userData.sky;
      kit.leds.color.setScalar(sky === 'night' ? 1.58 : sky === 'sunset' ? 1.22 : 0.88);
      kit.panes.emissiveIntensity = sky === 'night' ? 1.35 : 0.42;
    }
    return active;
  };
}
