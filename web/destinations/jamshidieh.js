import * as T from '../vendor/three.module.min.js';
import { mats, polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { Garden, materials, random, stone, timber, on, at } from './jamshidieh-craft.js';
import { frame, crags } from './jamshidieh-layout.js';
import { thinker, goat, hands, birds, shahnameh } from './jamshidieh-art.js';
import { gateway, theatre, pavilion, restaurant, picnic } from './jamshidieh-pavilions.js';
import { lake, goldfish, waterSteps } from './jamshidieh-water.js';

// The mapped spine, cross walks, pond circuit and both hiking paths. Smaller
// strolls connect the named places to the OSM paths rather than changing them.
const spine=[[5961,-13829],[5927,-13841],[5900,-13855],[5874,-13944],[5859,-14011],
  [5845,-14048],[5838,-14063],[5843,-14072]];
const cross=[[6043,-14055],[6000,-14054],[5907,-14060],[5845,-14048]];
const upper=[[5645,-14229],[5638,-14232],[5615,-14242],[5599,-14249],[5560,-14270],
  [5527,-14284],[5524,-14293],[5517,-14307],[5515,-14316],[5484,-14337],[5468,-14353]];
const gorge=[[5580,-14044],[5557,-14058],[5528,-14082],[5511,-14087],[5488,-14107],
  [5471,-14138],[5459,-14162],[5447,-14181],[5429,-14189],[5414,-14215],
  [5372,-14256],[5334,-14279]];

function walk(b, path, width, level=0.084) {
  for (let i=1;i<path.length;i++) b.soil.road(path[i-1],path[i],width,level,'jamFlag');
}

function seat(b,x,z,angle) {
  const p=frame(x,z,angle), y=height(x,z)+0.62;
  for (const i of [-0.79,0.79]) {
    const point=p(i,-0.16);
    b.rod(0x4c4941,on(point,0.01),at(point,y+0.36),0.07,0.05,5);
  }
  for(const [v,h] of [[0.13,0],[-0.09,0],[-0.21,0.32]])
    beam(b,timber,at(p(-1.11,v),y+h),at(p(1.11,v),y+h),h ? 0.081 : 0.21,h ? 0.28 : 0.097);
}

// Deterministic pairs of plane trees along the avenue. Place lamps and
// benches in the gaps rather than down the centre of the trail.
function avenue(b,path,offset,seed,mountain=false) {
  const rand=random(seed);
  let k=0;
  for(let i=1;i<path.length;i++) {
    const [x,z]=path[i-1], dx=path[i][0]-x, dz=path[i][1]-z;
    const d=Math.hypot(dx,dz), angle=Math.atan2(dz,dx), p=frame(x,z,angle);
    for(let j=5.61;j<d-4;j+=mountain ? 11.7 : 8.53) {
      k++;
      for (const s of [-1,1]) {
        const [u,v]=p(j,s*(offset+0.5+rand()*1.41));
        if (u>6008 && v>-14044 || u<5892 && u>5871 && v>-13868 ||
          u>5890 && u<5902 && v<-14061 || u>5846 && u<5856 && v<-14034 ||
          u>5935 && v>-13849 || u<5858 && v<-14046 && v>-14083 ||
          u>5502 && u<5531 && v<-14273 || u<5397 && v<-14232 ||
          Math.hypot(u-5550,v+14073)<11 || Math.hypot(u-5587,v+14255)<10) continue;
        const kind=mountain ? (k%3?'cedar':'plane') : k%6===0?'cypress':'plane';
        b.soil.tree(u,v,(mountain?5.7:8.5)+rand()*5.6,kind);
        const [a,c]=p(j+2.95,s*offset);
        if ((k%2 ? 1 : -1)!==s) continue;
        if (k%3===0) seat(b,a,c,angle+(s>0?Math.PI:0));
        else if (!mountain || k%2===0) b.lamp(a,c);
        else b.rock(a,c,0.94,0.65,0.75,stone[k%6],height(a,c)-0.25,5);
      }
    }
  }
}

function woodland(b, patches) {
  const rand=random(1321);
  for (const [x,z,a,d,count] of patches) {
    for (let i=0;i<count;i++) {
      const t=2.4*i,r=Math.sqrt(i/count),u=x+r*a*Math.cos(t),v=z+r*d*Math.sin(t);
      const kind=['cedar','ash','cypress','plane','oak','hedge'][i%6];
      b.soil.tree(u,v,kind==='hedge'?1.9:6.71+rand()*7.6,kind);
    }
  }
}

function rocks(b, mountain) {
  const rand=random(564);
  for (const [x,z,w,d,h] of crags) {
    if ((x<5700)!==mountain) continue;
    const base=height(x,z)-0.69;
    b.rock(x,z,w,d,h+0.69,stone[Math.floor(rand()*6)],base,9);
    const n = Math.round(h*0.81);
    for(let i=0;i<n;i++) {
      const f=i/n,u=x+w*0.36*(rand()-0.5),v=z+d*0.19*Math.sin(i*12);
      b.rock(u,v,w*(1.12-f*0.31),d*(1.12-f*0.31),1.69+rand()*0.76,
        stone[Math.floor(rand()*6)],base+h*f,7);
    }
    for(let i=0;i<5;i++) {
      const t=i*1.35, u=x+w*Math.cos(t),v=z+d*Math.sin(t);
      b.rock(u,v,0.86,0.67,0.41+rand()*0.69,stone[i],height(u,v)-0.24,5);
    }
  }
}

function lookout(b) {
  const p=frame(5882,-14116,-0.15);
  b.soil.floor('jamFlag',5882,-14116,14,8,0.137,3);
  let prev;
  for(let i=0;i<=10;i++) {
    const point=p(i*1.4-7,4.7-0.108*(i-5)**2);
    if (i) {
      b.rail(prev,point);
      beam(b,stone[i%6],on(prev,0.07),on(point,0.07),0.39,0.47);
    }
    prev=point;
  }
  b.label('city',...p(3,3.54),Math.PI-0.15,2.65,height(...p(3,3.54))+1.23);
  b.lamp(...p(-5.71,-2.62));
  b.lamp(...p(5.71,-2.62));
  seat(b,...p(-4.83,0),-0.27);
}

function park(b) {
  const levels=lake(b);
  waterSteps(b);
  rocks(b,false);
  for(let i=0;i<4;i++) gateway(b,i);
  pavilion(b,true);
  pavilion(b,false);
  picnic(b);
  theatre(b);
  thinker(b);
  hands(b);
  goat(b);
  birds(b);
  lookout(b);
  walk(b,spine,6.21);
  walk(b,cross,4.91,0.094);
  walk(b,[[5874,-13944],[5942,-13971],[5969,-13968],[6011,-13953]],4.29,0.091);
  walk(b,[[5924,-13964],[5924,-13936],[5918,-13920],[5907,-13912],[5886,-13901]],3.26);
  b.soil.floor('jamFlag',5924,-13947,8,8,0.12,2.97);
  walk(b,[[5969,-13968],[6000,-14054]],4.29,0.087);
  walk(b,[[5800,-14001],[5806,-13997.5],[5859,-14011]],4.42);
  walk(b,[[5843,-14072],[5882,-14078],[5880,-14095],[5841,-14090],[5843,-14072]],3.69,0.111);
  walk(b,[[5838,-14063],[5835,-14071],[5824,-14072]],4.39,0.096);
  walk(b,[[5882,-14078],[5891,-14068],[5896,-14059]],3.33);
  walk(b,[[5907,-14060],[5915,-14089],[5913,-14139],[5914,-14146]],3.79);
  walk(b,[[5915,-14098],[5929,-14099],[5945,-14096],[5950,-14058]],3.65);
  walk(b,[[5878,-14094],[5889,-14106],[5884,-14116],[5902,-14121],[5913,-14126]],3.42);
  walk(b,[[5934,-13968],[5945,-13994],[5955,-14001],[5951,-14028],[5934,-14058]],3.69);
  walk(b,[[5945,-13994],[5922,-14021],[5907,-14060]],2.96,0.078);
  walk(b,[[5842,-14007],[5844,-14012],[5847,-14024],[5842,-14042],[5845,-14048]],3.69,0.119);
  walk(b,[[5815,-14000],[5815,-14034],[5815,-14048]],3.95,0.123);
  walk(b,[[5815,-14039],[5845,-14048]],3.51);
  for (const [x,z,w,d] of [[5841,-14017,14,12],[5946,-14001,20,11],[5929,-14090,29,21],
    [5896,-14064,13,9],[5923,-13968,11,8],[5839,-14021,9,7]]) b.soil.floor('jamFlag',x,z,w,d,0.106,3.3);
  avenue(b,spine.slice(1,6),4.15,28);
  avenue(b,cross.slice(1),4.03,34);
  avenue(b,[[5969,-13968],[6000,-14054]],3.69,12);
  woodland(b,[
    [5914,-13884,12,23,11],[5944,-13918,16,31,17],[5896,-13941,9,9,5],
    [5910,-13988,24,17,14],[5894,-14027,16,18,14],[5857,-13963,6,11,6],
    [5825,-14018,6,11,7],[5833,-14038,6,5,4],[5797,-14087,14,9,7],
    [5819,-14107,16,12,13],[5854,-14114,13,4,9],[5898,-14094,9,16,10],
    [5936,-14121,12,10,9],[5970,-14105,11,22,10],[5967,-14031,7,17,9],
    [5936,-14028,5,9,6],[5935,-14004,4,6,4],[6013,-14082,17,13,13],
  ]);
  for(const [x,z] of [[5844,-14029],[5862,-14016],[5818,-14005],[5953,-13997],
    [5941,-14007],[5921,-13974],[5892,-14068],[5900,-14067],[5824,-14045]]) {
    b.flowers(x,z,1.52,0.81);
    b.soil.tree(x+0.34,z-1.11,1.24,'hedge');
  }
  for(const [x,z,a] of [[5896,-13860,-0.31],[5870,-13947,-0.2],[6001,-14059,-1.52]])
    b.label('turn',x,z,a,2.61,height(x,z)+1.53);
  b.label('turnWest',5820,-14002,-0.33,2.97,height(5820,-14002)+1.49);
  return levels;
}

function extension(b) {
  // The upper terraces sit beyond the packet's green polygon.
  polygon(b.soil,'grass',[[5417,-14273],[5477,-14348],[5519,-14328],[5567,-14287],
    [5635,-14232],[5552,-14150],[5478,-14176]],0.022,5.4);
  walk(b,upper,3.21);
  walk(b,gorge,3.59);
  walk(b,[[5527,-14284],[5519,-14293],[5507,-14294],[5491,-14294]],3.83,0.115);
  walk(b,[[5557,-14058],[5552,-14065],[5544,-14069]],4.29);
  walk(b,[[5488,-14107],[5509,-14129],[5502,-14154],[5517,-14173],[5514,-14204],
    [5530,-14227],[5512,-14250],[5527,-14284]],2.96);
  walk(b,[[5429,-14189],[5442,-14226],[5483,-14248],[5493,-14273],[5491,-14294]],2.84);
  b.soil.floor('jamFlag',5550,-14068,15,12,0.112,3.4);
  avenue(b,upper.slice(0,6),3.37,29,true);
  avenue(b,gorge.slice(0,10),3.63,43,true);
  rocks(b,true);
  shahnameh(b);
  restaurant(b);
  b.label('pass',5364,-14266,0.73,2.85,height(5364,-14266)+1.51);
  b.label('trail',5587,-14259,-1.08,3.41,height(5587,-14259)+1.54);
  b.label('tent',5587,-14259,-1.08,3.41,height(5587,-14259)+2.42,false);
  b.label('turnWest',5570,-14047,-1.06,2.91,height(5570,-14047)+1.45);
  b.label('kolak',5515,-14251,-0.18,2.87,height(5515,-14251)+1.41);
  // Painted trail cairns and timber rest rails on the outer switchback.
  for (const [x,z] of [[5591,-14257],[5560,-14266],[5524,-14280],[5488,-14328],[5381,-14241]]) {
    for (let i=0;i<6;i++) {
      const w=0.76-i*0.089;
      b.rock(x,z,w,w*0.8,0.41,i===4 ? 0xe7a329 : stone[i],height(x,z)+i*0.26-0.1,6);
    }
  }
  b.rail([5580,-14255],[5597,-14246]);
  b.rail([5463,-14140],[5472,-14120]);
  woodland(b,[
    [5481,-14287,5,13,5],[5536,-14256,13,12,8],[5561,-14239,11,9,5],
    [5519,-14110,12,12,8],[5454,-14143,5,6,4],[5543,-14090,6,7,4],
    [5448,-14198,7,12,8],[5407,-14255,6,9,4],[5371,-14236,6,5,4],
    [5384,-14300,9,16,9],[5351,-14297,5,8,4],[5484,-14189,11,17,11],
  ]);
}

export function build(game) {
  const zones=[
    {x:5916,z:-13987,range:374,make:park},
    {x:5495,z:-14202,range:366,make:extension},
  ];
  return (x,z,timeMs) => {
    let animated=false;
    for (const zone of zones) {
      const near=Math.hypot(x-zone.x,z-zone.z)<zone.range;
      if (!near) {
        if (zone.root) zone.root.visible=false;
        continue;
      }
      if (!zone.root) {
        materials();
        const b=new Garden(), root=new T.Group();
        const levels=zone.make(b);
        b.finish(root);
        if (levels) zone.fish=goldfish(root,levels);
        root.name=levels ? 'Jamshidieh Stone Park' : 'Ferdowsi Stone Garden';
        game.scene.add(root);
        zone.root=root;
      }
      zone.root.visible=true;
      if (!zone.fish) continue;
      const sky=game.scene.userData.sky;
      mats.jamWater.emissiveIntensity=sky==='night'?1.26:sky==='sunset'?0.65:0.21;
      mats.jamWater.envMapIntensity=sky==='night'?0.32:0.87;
      mats.jamFalls.emissiveIntensity=sky==='night'?1.71:0.31;
      if (Math.hypot(x-5883,z+14021)>228) continue;
      mats.jamFalls.map.offset.y=timeMs*0.00087%1;
      mats.jamWater.map.offset.x=timeMs*0.000038%1;
      if (Math.hypot(x-5861,z+14084)<110) zone.fish(timeMs);
      animated=true;
    }
    return animated;
  };
}
