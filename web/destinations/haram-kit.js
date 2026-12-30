import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { X, Z, C, S } from './haram-plan.js';

export const cream = 0xfff0d7, bronze = 0x997040, ink = 0x233541, turquoise = 0x148d92;
export const sides = [-1,1];
const { cos,sin,PI } = Math;
const signs = {
  haram: ['حرم مطهر امام خمینی','Imam Khomeini Mausoleum'],
  east: ['صحن شرقی','East Courtyard'],
  west: ['صحن غربی','West Courtyard'],
  south: ['رواق جنوبی','South Portico'],
  north: ['رواق شمالی','North Portico'],
  museum: ['موزه امام خمینی','Imam Khomeini Museum'],
  bazaar: ['بازارچه حرم','Haram Bazaar'],
  three: ['ورودی ۳','Gate 3'],
  metro: ['مترو  •  خط ۱','Metro  ·  Line 1'],
  walk: ['حرم   •   درب ۳','Mausoleum  ·  Gate 3'],
  carpets: ['فرش و سجاده','Rugs & prayer mats'],
  beads: ['تسبیح و عطر','Prayer beads & perfume'],
  books: ['کتاب‌فروشی','Books'],
  water: ['آب آشامیدنی','Drinking water'],
  post: ['اداره پست حرم','Post office'],
  lost: ['اشیای گمشده','Lost property'],
};
const labels = Object.keys(signs);

function star(c,x,y,r,n,color) {
  c.beginPath();
  for (let i=0; i<n*2; i++) {
    const a=PI*i/n, d=r*(i%2 ? 0.6 : 1);
    c.lineTo(x+d*cos(a),y+d*sin(a));
  }
  c.closePath();
  c.fillStyle=color;
  c.fill();
}

function lettering() {
  const map = graphic(512,128*labels.length,c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const id of labels) {
      c.fillStyle = '#0c4357';
      c.fillRect(0,0,512,128);
      c.strokeStyle = '#edc371';
      c.lineWidth = 2;
      c.strokeRect(7,7,498,114);
      for (const x of [25,487]) star(c,x,64,12,8,'#ffc97d');
      c.direction = 'rtl';
      c.font = 'bold 49px Vazir, sans-serif';
      c.fillStyle = '#fff1cb';
      c.fillText(signs[id][0],256,42,420);
      c.direction = 'ltr';
      c.font = 'bold 27px Inter, sans-serif';
      c.fillStyle = '#fff9e6';
      c.fillText(signs[id][1],256,95,420);
      c.translate(0,128);
    }
  });
  return new T.MeshBasicMaterial({ map, side:T.DoubleSide });
}

// Shallow chiseled relief between the structural arches. The bands of the
// ogee continue up past the fanlight into the roundels on the spandrels.
function relief() {
  return graphic(256,512,c => {
    c.fillStyle='#e3d3bd';
    c.fillRect(0,0,256,512);
    c.strokeStyle='#ac978674';
    for (let i=0; i<16; i++) {
      c.strokeRect(0,i*32,256,32);
      c.strokeRect((i%2)*64,i*32,128,32);
    }
    function arch(y,w,start,fill,line,l) {
      c.beginPath();
      c.moveTo(128-w,y);
      c.lineTo(128-w,start+w*1.25);
      c.quadraticCurveTo(128-w,start+w*0.52,128,start);
      c.quadraticCurveTo(128+w,start+w*0.52,128+w,start+w*1.25);
      c.lineTo(128+w,y);
      if (fill) { c.fillStyle=fill; c.fill(); }
      c.strokeStyle=line; c.lineWidth=l; c.stroke();
    }
    for (const x of [0,256]) {
      star(c,x,30,31,8,'#9b7955');
      star(c,x,30,26,8,'#fcf3dc');
      star(c,x,30,20,8,'#52636d');
      star(c,x,30,14,8,'#dfae60');
    }
    for (const d of [0,23,46]) {
      arch(488,119-d,18+d*1.35,null,'#8e7262',8);
      arch(488,116-d,23+d*1.35,null,'#fff6df',5);
    }
    arch(488,58,113,'#956f44','#fff4d8',7);
    arch(488,53,119,'#203541','#553c2c',5);
    c.save(); c.clip();
    for (let j=0; j<13; j++) for (let i=0; i<4; i++) {
      const x=68+i*32+(j%2)*16, y=131+j*32;
      star(c,x,y,23,8,'#bb9661');
      star(c,x,y,19,8,'#26475b');
      star(c,x,y,8,8,'#ffdea2');
    }
    c.restore();
    for (const y of [236,278,382,480]) {
      c.fillStyle='#dac9aa'; c.fillRect(68,y,120,7);
      c.fillStyle='#87562f'; c.fillRect(68,y+6,120,4);
    }
    c.fillStyle='#675240'; c.fillRect(125,284,6,204);
    c.fillStyle='#ac9178'; c.fillRect(0,488,256,24);
  });
}

function knotwork(carpet) {
  return graphic(256,256,c => {
    const colors = carpet ? ['#882034','#c16b38','#f5c27e','#192942','#2c6973'] :
      ['#132f58','#206179','#edc586','#1da4ab','#ffeac3'];
    c.fillStyle = colors[0];
    c.fillRect(0,0,256,256);
    for (let i=0; i<=4; i++) for (let j=0; j<=4; j++) {
      const x=i*64, y=j*64;
      star(c,x,y,41,4,colors[2]);
      star(c,x,y,37,4,colors[1]);
      star(c,x,y,25,8,colors[2]);
      star(c,x,y,20,8,colors[3]);
      star(c,x,y,9,8,colors[4]);
      star(c,x+32,y+32,15,8,colors[2]);
      star(c,x+32,y+32,10,8,colors[3]);
    }
    if (carpet) {
      for (let i=0; i<5; i++) {
        const k=3+i*5;
        c.strokeStyle=colors[(i+2)%5]; c.lineWidth=4;
        c.strokeRect(k,k,256-k*2,256-k*2);
        star(c,128,128,110-i*16,8,colors[(i+2)%5]);
      }
    }
  });
}

function marble() {
  return graphic(512,512,c => {
    c.fillStyle='#bdafa0';
    c.fillRect(0,0,512,512);
    for (let i=0;i<8;i++) for (let j=0;j<8;j++) {
      c.fillStyle=['#ebddc8','#eee4d3','#e5d9cb','#eae1d5'][(i*3+j*j)%4];
      c.fillRect(64*i,64*j,63,63);
    }
    c.strokeStyle='#547070'; c.lineWidth=4; c.strokeRect(9,9,494,494);
    c.strokeStyle='#bf9860'; c.lineWidth=2; c.strokeRect(16,16,480,480);
    for (const x of [0,512]) for (const y of [0,512]) {
      star(c,x,y,74,8,'#355361');
      star(c,x,y,63,8,'#e1ba7a');
      star(c,x,y,51,8,'#27767a');
      star(c,x,y,33,8,'#f8eaca');
    }
  });
}

export function palette() {
  const leaf = graphic(256,256,c => {
    c.fillStyle='#bc8b42'; c.fillRect(0,0,256,256);
    for (let j=0;j<8;j++) for (let i=-1;i<6;i++) {
      const x=64*i+32*(j%2);
      c.fillStyle=['#ffd576','#ffcc66','#ffd370','#ffce68'][(j*3+i+4)%4];
      c.fillRect(x,j*32,63,31);
      c.fillStyle='#ffeda5'; c.fillRect(x,j*32,63,1);
    }
  });
  const gold = new T.MeshStandardMaterial({ map:leaf, roughness:0.31, metalness:0.61,
    side:T.DoubleSide, emissive:0xffae33, emissiveMap:leaf, emissiveIntensity:0.12 });
  const water = graphic(256,256,c => {
    c.fillStyle='#258498'; c.fillRect(0,0,256,256);
    for (let i=0;i<245;i++) {
      c.strokeStyle=i%2 ? '#adfff555' : '#1f4a7959';
      c.beginPath();
      c.ellipse(i*97.8%256,i*i*9.3%256,8+6*cos(i),3,sin(i)*0.32,0,4);
      c.stroke();
    }
  });
  return {
    gold, sign:lettering(), relief:lambert(0xffffff,relief()), carpet:lambert(0xffffff,knotwork(true)),
    marble:lambert(0xffffff,marble()), tile:lambert(0xffffff,knotwork(false)),
    paint:lambert(0xffffff,null,{vertexColors:true}),
    stone:lambert(0xffefd8,mats.curb?.map || mats.roof?.map),
    pool:new T.MeshStandardMaterial({map:water,roughness:0.21,metalness:0.26,
      emissive:0x08363d,side:T.DoubleSide}),
    edge:lambert(0xe5cfaa), strip:lambert(0x386069),
    grass:mats.grass, lampPool:mats.lampPool, shadow:mats.shadow, spray:mats.spray,
    light:mats.light, goldLight:mats.goldLight,
  };
}

const surface = new Set(['marble','strip','edge','grass','pool','shadow','lampPool']);
const colors = new Map();
const length = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);

// Rigid roofs, doors and metalwork sit on a common level per building.
// Paving and water instead pass through the exact 32 m terrain triangles.
export class Court extends Plaza {
  constructor() {
    super({});
    this.frame = [0,0,C,S];
  }
  xy(x,z) {
    const [a,b,c,s] = this.frame;
    return [a+c*x-s*z,b+s*x+c*z];
  }
  at(x,z,angle,fn,level) {
    const parent=this.frame, previous=this.level;
    const [u,v]=this.xy(x,z), [, , c,s]=parent;
    this.frame=[u,v,c*cos(angle)-s*sin(angle),s*cos(angle)+c*sin(angle)];
    if (level !== undefined) this.level=height(X+u,Z+v)+level;
    fn();
    this.level=previous;
    this.frame=parent;
  }
  point([x,y,z],flat=false) {
    const [a,b]=this.xy(x,z);
    return [a,y+(flat ? 0 : this.level ?? height(X+a,Z+b)),b];
  }
  quad(key,a,b,c,d,u,v,o) {
    const flat=surface.has(key), tint=typeof key==='number';
    if (key==='stone') { u ??= length(a,b)/4; v ??= length(a,d)/4; }
    super.quad(tint?'paint':key,this.point(a,flat),this.point(b,flat),
      this.point(c,flat),this.point(d,flat),u,v,o);
    if (tint) {
      if (!colors.has(key)) colors.set(key,new T.Color(key).toArray());
      const rgb=colors.get(key);
      (this.parts.paint.tint ??= []).push(...rgb,...rgb,...rgb,...rgb);
    }
  }
  wall(key,[x,z],[a,b],y,h,u,v) {
    this.quad(key,[x,y,z],[a,y,b],[a,y+h,b],[x,y+h,z],u,v);
  }
  sign(id,x,y,z,w) {
    const h=w/8, row=labels.indexOf(id);
    this.quad('sign',[x-w/2,y-h,z],[x+w/2,y-h,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
    const a=1-(row+0.99)/labels.length, b=1-(row+0.01)/labels.length;
    this.parts.sign.uv.splice(-8,8,0,a,1,a,1,b,0,b);
  }
  plant(x,z,h,species) {
    (this.trees ??= []).push([...this.xy(x,z),h,species,0.12]);
    this.floor('shadow',x,z,h,h,0.177);
  }
  // Indexed parallels keep the main gold shells smooth. UVs follow the
  // meridian so leaf courses continue over the shoulder and up the spire.
  gild(profile,n=32,repeat=8) {
    const p=this.parts.gold ??= {pos:[],idx:[],uv:[]};
    let v=0;
    profile.forEach(([r,y],j) => {
      if (j) v+=Math.hypot(r-profile[j-1][0],y-profile[j-1][1])/2.8;
      for (let i=0;i<=n;i++) {
        const a=tau*i/n, k=p.pos.length/3, l=k-n-1;
        p.pos.push(...this.point([r*cos(a),y,r*sin(a)]));
        p.uv.push(repeat*i/n,v);
        if (j && i) p.idx.push(l-1,k-1,l,l,k-1,k);
      }
    });
  }
  finish(scene,materials) {
    const group=new T.Group(), ground=new T.Group();
    group.position.set(X,0,Z);
    if (this.trees) group.userData.trees=this.trees;
    for (const [key,part] of Object.entries(this.parts)) {
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(part.pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(part.uv,2));
      if (part.tint) g.setAttribute('color',new T.Float32BufferAttribute(part.tint,3));
      g.setIndex(part.idx);
      const flat=surface.has(key);
      if (!flat) g.computeVertexNormals();
      const m=mesh(flat?ground:group,g,materials[key]);
      m.castShadow=key==='stone' || key==='paint' || key==='relief';
    }
    // groundGroup only sees the draped surfaces; the rest are already rigid.
    groundGroup(ground,X,Z,ground.children.map(m=>m.material));
    group.add(ground);
    scene.add(group);
    return group;
  }
}
