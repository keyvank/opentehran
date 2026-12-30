import * as T from '../vendor/three.module.min.js';
import { graphic, lambert } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { height } from '../terrain.js';

// One print run for all the signs, jackets and story pages on the terrace.
const labels = {
  cranes: ['پرواز درناهای کاغذی', 'FLIGHT OF THE PAPER CRANES'],
  books: ['ایوان کتاب‌خوانی سروستان', 'SARVESTAN  •  READING TERRACE'],
  wind: ['شهر بادی؛ باغ علم کودک', 'WIND CITY  •  CHILDREN’S SCIENCE'],
  orca: ['نهنگ قاتل؛ باغ علم نوجوان', 'ORCA  •  TEEN SCIENCE GARDEN'],
  wave: ['موج آونگ‌ها', 'PENDULUM WAVE'],
  turn: ['روی رد پا بایست تا ورق بخورد', 'STEP HERE TO TURN THE PAGE'],
  power: ['با قدم‌هایت شهر را روشن کن', 'STEP ON THE PADS TO LIGHT THE CITY'],
  scan: ['روی رد پا بایست تا نهنگ را ببینی', 'STAND ON THE PRINTS TO REVEAL THE ORCA'],
  reset: ['روی رد پا بایست تا با هم رها شوند', 'STEP HERE TO RELEASE ALL 13'],
  birds: ['منطق‌الطیر؛ عطار', 'THE CONFERENCE OF THE BIRDS'],
  story: ['از عباس‌آباد تا دریا', 'FROM ABBASABAD TO THE SEA'],
  garden: ['باغ کتاب تهران', 'TEHRAN BOOK GARDEN'],
};
const tales = [
  ['درنا','Crane','#156976','درنا کتابی باز کرد.','A crane opened a book.'],
  ['باد','Wind','#ce5835','باد لای ورق‌ها پیچید.','Wind curled the pages.'],
  ['البرز','Alborz','#3a689a','کوه از کاغذ رویید.','Paper mountains grew.'],
  ['ماه','Moon','#403567','ماه از قله بالا رفت.','Moon climbed the peak.'],
  ['سرو','Cypress','#157d61','سرو به ماه سلام کرد.','Cypress greeted Moon.'],
  ['دریا','Sea','#175079','دریا او را صدا زد.','The sea called to her.'],
  ['خورشید','Sun','#a53955','خورشید بیدار شد.','The sun woke up.'],
  ['بازگشت','Return','#613a64','درنا به باغ برگشت.','She flew home again.'],
];
const rects = {};
function print(c) {
  const cream = '#fff0cc', gold = '#ffcb58', blue = '#132f42';
  function text(fa, en, x, y, w, size, ink, accent) {
    c.direction = 'rtl';
    c.fillStyle = ink;
    c.font = `bold ${size}px Vazir, sans-serif`;
    c.fillText(fa, x, y, w);
    c.direction = 'ltr';
    c.fillStyle = accent;
    c.font = `bold ${Math.round(size * 0.62)}px Inter, sans-serif`;
    c.fillText(en, x, y + size * 1.15, w);
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath(); c.arc(x, y, r, 0, tau); c.fill();
  }
  function poly(color, ...points) {
    c.fillStyle = color;
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.closePath(); c.fill();
  }
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  Object.entries(labels).forEach(([id, [fa, en]], i) => {
    const x = i % 4 * 512, y = Math.floor(i / 4) * 128;
    rects[id] = [x, y, 512, 128];
    const control = i >= 5 && i <= 8;
    c.fillStyle = control ? gold : ['#a73647','#11605e','#03677b',blue,'#59366e'][i % 5];
    c.fillRect(x, y, 512, 128);
    c.strokeStyle = control ? blue : gold;
    c.lineWidth = 2;
    c.strokeRect(x+8, y+8, 496, 112);
    text(fa, en, x+256, y+43, 470, 43, control ? blue : cream, control ? blue : gold);
  });
  tales.forEach(([fa, en, bg, line, subtitle], i) => {
    rects['jacket'+i] = [i*256, 384, 256, 320];
    rects['leaf'+i] = [i*256, 704, 256, 320];
    c.save();
    c.translate(i * 256, 384);
    c.fillStyle = bg;
    c.fillRect(0, 0, 256, 320);
    c.strokeStyle = gold;
    c.strokeRect(12, 12, 232, 296);
    text(fa, en, 128, 52, 200, 39, cream, gold);
    for (let j = 0; j < 20; j++) dot(27+j*10.4, 183+55*Math.sin(j*16), 1.7, cream);
    dot(128, 198, 71, gold);
    if (i === 0 || i === 7) {
      poly(cream,[37,181],[86,184],[129,252],[176,207],[222,198],[143,215],[83,168]);
      poly('#ea7444',[107,197],[121,116],[146,230]);
      poly('#fff',[105,203],[115,143],[129,252]);
    } else if (i === 1 || i === 5) {
      for (let j = 0; j < 4; j++) {
        const y = 172 + j*25;
        poly(j % 2 ? cream : '#32b2b1', ...Array.from({ length: 19 }, (_, k) =>
          [29+k*11, y+10*Math.sin(k*0.78+j)]), [227,273],[29,273]);
      }
    } else if (i === 2) {
      poly(blue,[19,258],[84,174],[114,221],[152,134],[236,258]);
      poly(cream,[126,192],[152,134],[195,198],[150,173],[148,195],[138,181]);
    } else if (i === 4) {
      for (const x of [83,173,128]) {
        const apex = x === 128 ? 111 : 157;
        poly(blue,[x,apex],[x+26,240],[x,276],[x-27,240]);
        poly('#28bba2',[x,apex],[x,276],[x-27,240]);
      }
    } else {
      if (i === 3) dot(156, 179, 61, bg);
      for (let k=0; k<7; k++) poly(k%2 ? cream : blue,
        [24+k*26,274],[57+k*26,208+(k*37)%57],[76+k*26,274]);
    }
    c.translate(0,320);
    c.fillStyle = cream; c.fillRect(0,0,256,320);
    c.strokeStyle = bg; c.strokeRect(10,10,236,300);
    for (let k=0; k<=8; k++) {
      dot(40+22*k,44, k === 4 ? 9 : 3, bg);
      dot(40+22*k,249, k === 4 ? 9 : 3, gold);
    }
    text(line, subtitle, 128, 139, 211, 28, blue, bg);
    c.fillText(String(i+1),128,283);
    c.restore();
  });
}

export function palette() {
  return {
    paint: lambert(0xffffff, null, { vertexColors:true }),
    glow: new T.MeshBasicMaterial({ vertexColors:true, side:T.DoubleSide }),
    print: new T.MeshBasicMaterial({ map:graphic(2048,1024,print) }),
  };
}
const inks = {
  ink:0x102336, navy:0x153851, peacock:0x0c6778, blue:0x1b72af, aqua:0x26c0c6,
  jade:0x128174, mint:0x88e5d6, grass:0x639e4d, lime:0xbed451, pine:0x235f41,
  plum:0x763758, red:0xbf3141, coral:0xf55652, orange:0xf88c36, sun:0xffca39,
  lilac:0xce80c0, violet:0x634fa7, cream:0xfff0cc, page:0xfffbec, bone:0xf0cd91,
  sand:0xd9b991, wood:0x975434, oak:0xcf8448, gold:0xd79735, iron:0x344452,
  tin:0xaebeca, grey:0x6a8293, dark:0x08111f, ice:0x9feafa, white:0xfdfdfc,
  led:0xffe399, cyan:0x69f6ff, pearl:0xfff8ec,
};
const colors = Object.fromEntries(Object.entries(inks).map(([k,v])=>[k,new T.Color(v)]));
export const both = [-1,1];

export class Exhibit extends Plaza {
  constructor(stop) {
    super({});
    this.stop = stop;
  }
  grade(u,v) {
    const {x,z,front} = this.stop;
    return height(x+front*u,z+front*v) - height(x,z);
  }
  tri(key,a,b,c) {
    const part=this.parts[key] ??= { pos:[],idx:[],uv:[] };
    const i=part.pos.length/3;
    part.pos.push(...a,...b,...c);
    part.idx.push(i,i+1,i+2);
    part.uv.push(0,0,1,0,0,1);
  }
  art(id, a,b,c,d) {
    const [x,y,w,h] = rects[id];
    this.quad('print',a,b,c,d);
    const l=(x+3)/2048, r=(x+w-3)/2048, t=1-(y+3)/1024, v=1-(y+h-3)/1024;
    this.parts.print.uv.splice(-8,8, l,v,r,v,r,t,l,t);
  }
  plate(id,x,y,z,w,h) {
    this.box('ink',x,y-h/2-0.04,z-0.06,w+0.08,h+0.08,0.11);
    const a=x-w/2, b=x+w/2;
    this.art(id,[a,y-h/2,z],[b,y-h/2,z],[b,y+h/2,z],[a,y+h/2,z]);
  }
  pad(x,z,key) {
    const y = this.grade(x,z)+0.183;
    this.disc('ink',x,z,y-0.15,1.18,1.18,0.15,32);
    this.ring('led',x,z,y+0.007,1.11,1.11,0.049,32);
    this.ring(key,x,z,y+0.008,1.01,1.01,0.21,32);
    for (const s of both) {
      const u=x+s*0.278,v=z+s*0.12;
      this.disc('pearl',u,v-0.18,y,0.157,0.27,0.012,10);
      this.disc('pearl',u,v+0.19,y,0.124,0.122,0.012,10);
    }
    return (u,v) => (u-x)**2 + (v-z)**2 <= 1.18**2;
  }
  // Merge jacket colours, bones, foliage, metalwork etc. by lighting model.
  group(materials, shadow = false) {
    const g = new T.Group(), batches = {};
    for (const [k,p] of Object.entries(this.parts)) {
      const ink = colors[k];
      const type = k === 'print' ? k : ['led','cyan','pearl'].includes(k) ? 'glow' : 'paint';
      const dst = batches[type] ??= { pos:[],idx:[],color:[] };
      const start = dst.pos.length / 3;
      for (const v of p.pos) dst.pos.push(v);
      for (const i of p.idx) dst.idx.push(start+i);
      if (type === 'print') dst.uv = p.uv;
      else for (let i=0; i<p.pos.length; i+=3) dst.color.push(ink.r,ink.g,ink.b);
    }
    for (const [type,p] of Object.entries(batches)) {
      const geo = new T.BufferGeometry();
      geo.setIndex(p.idx);
      geo.setAttribute('position',new T.Float32BufferAttribute(p.pos,3));
      if (p.uv) geo.setAttribute('uv',new T.Float32BufferAttribute(p.uv,2));
      else geo.setAttribute('color',new T.Float32BufferAttribute(p.color,3));
      geo.computeVertexNormals();
      const m = new T.Mesh(geo, materials[type]);
      m.castShadow = shadow && type === 'paint';
      m.receiveShadow = type === 'paint';
      g.add(m);
    }
    return g;
  }
}
