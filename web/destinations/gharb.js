import * as T from '../vendor/three.module.min.js';
import { beam, arch } from '../architecture.js';
import { polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { noor, golestan, jame, prayer, platin, pairs, fadak, koodak } from './gharb-plan.js';
import { both, palette, Yard } from './gharb-kit.js';
import { miladNoor, golestanMall, platinCenter } from './gharb-markets.js';
import { fadakPark, koodakPark } from './gharb-gardens.js';

const { cos,sin,PI } = Math;

// The mosque's roof is a square sail vault, not a rotational dome. Each
// edge cuts through the curved surface and exposes a glazed arch. Repeat
// with a shallower rise underneath for the secondary barrel roofs.
function vault(b,span,y,h,bow) {
  const point=(u,v)=>[u*span,y+h*Math.sqrt(Math.max(0,1-(u*u+v*v)/2)),v*span];
  for(let i=0;i<16;i++) for(let j=0;j<16;j++) {
    const u=i/8-1,v=j/8-1;
    b.quad('cream',point(u,v),point(u+0.125,v),point(u+0.125,v+0.125),point(u,v+0.125));
  }
  for(let j=0;j<4;j++) b.at(0,0,j*PI/2,()=>{
    for(let i=0;i<16;i++) {
      const a=point(i/8-1,1), v=point((i+1)/8-1,1);
      b.quad('smoke',[a[0],y-0.12,span],[v[0],y-0.12,span],v,a);
      beam(b,'cream',a,v,bow,0.68);
      beam(b,'light',[a[0],a[1]-0.45,span+0.09],[v[0],v[1]-0.45,span+0.09],0.07);
      b.box('bronze',a[0],y-0.06,span+0.07,0.085,a[1]-y+0.08,0.16);
    }
  });
}
function minaret(b,x,z) {
  b.lathe('cream',x,z,0,[[1.65,7],[1.6,10],[0.83,11.4],[0.71,23.5],
    [1.32,24.4],[1.32,24.8],[0.8,25],[0.8,26.8],[1.05,27.1],[0.27,28.4]],16);
  for(const y of [12,22.9,25.1]) b.lathe('faience',x,z,y,[[0.87,0],[0.85,0.66]],16);
  for(const y of [11.53,23.78,26.69]) b.disc('light',x,z,y,1,1,0.15,16);
  for(let i=0;i<12;i++) {
    const a=PI*i/6;
    b.box('gold',x+1.28*cos(a),24.7,z+1.28*sin(a),0.07,1.1,0.07);
  }
  b.disc('gold',x,z,25.78,1.39,1.39,0.13,16);
  b.rod('gold',[x,28,z],[x,30.2,z],0.11,0.035);
  b.ball('gold',x,28.99,z,0.28);
}
function mosque(b,g) {
  polygon(b,'cream',prayer,8.35,1);
  for (let i=0;i<prayer.length;i++) {
    const p=prayer[i],q=prayer[(i+1)%prayer.length];
    const w=Math.hypot(q[0]-p[0],q[1]-p[1]);
    b.wall('cladding',p,q,-2.4,10.75,w/3,3);
    b.trim('sand',p,q,8.36,0.43,0.26);
    b.trim('gold',p,q,6.53,0.33,0.18);
    b.front(q,p,()=>{
      b.wall('faience',[-w/2,0.045],[w/2,0.045],6.68,0.9,w/2.1,0.5);
      for(let x=2-w/2;x<w/2-1.42;x+=3.8) {
        b.box('smoke',x,1.45,0.08,2.4,3.98,0.11);
        for(const s of [-1,0,1]) b.box('gold',x+s*0.62,1.43,0.19,0.063,4.04,0.14);
        b.box('sand',x,1.15,0.21,2.91,0.43,0.52);
      }
    });
  }
  b.at(-3,1,0,()=>{
    vault(b,14.4,8.42,4.4,0.91);
    b.box('sand',0,10.21,0,20.31,2.43,20.31);
    vault(b,10.27,12.64,10.2,0.76);
  });
  minaret(b,-15.8,-9.6);
  minaret(b,9.8,-9.6);
  b.at(-3,17.4,0,()=>{
    b.box('sand',0,-2,0.91,13.2,10.57,3.12);
    b.wall('faience',[-6.3,2.5],[6.3,2.5],-1,9.33,4,3);
    b.box('smoke',0,-2,2.54,6.83,7.44,0.14);
    arch(b,'cream',0,3.36,2.68,3.1,2.93,0.45,1.56);
    for(const s of both) {
      b.box('earth',s*1.03,-1,2.79,1.99,4.41,0.21);
      b.box('gold',s*1.03,0,2.92,1.73,3.22,0.084);
      b.box('mahogany',s*1.03,0.09,2.98,1.57,3.01,0.12);
      b.box('light',s*0.26,0.87,3.06,0.09,0.83,0.1);
      b.post(4.87*s,2.68,-1.7,9.92,0.43);
    }
    b.sign('jame',0,7.31,3.22,9.54,1.87);
    b.box('cream',0,8.54,0.96,14.13,0.42,4.72);
    b.floor('light',0,2.84,12.6,0.11,8.51);
  });
  g.floor('lanePaving',-4,25.6,44,19,0.144,3);
  g.floor('porcelain',-3,26.2,9.8,17.7,0.163,3);
  for(const [x,z] of [[-18,27],[12,25]]) {
    g.disc('sand',x,z,0,3.05,3.05,0.35,24);
    g.flowerBed(x,z,2.9,2.9,'rose');
    g.tree(x,z,7.5,'cypress',0.32);
  }
  for(const s of both) {
    g.lantern(-3+7.6*s,30);
    g.bench(-3+10*s,25,-s*PI/2);
    g.floor('lampPool',-3+s*3.2,21,10,9,0.23);
  }
}

// The paired concrete towers run down the planted strip west of Hormozan.
// The elevations stay plumb even where the lawn drops >4 m along a slab.
function slab(b,w,d,f,main) {
  const h=f*3.09+1.32, count=Math.round(w/3.89);
  b.box('sand',0,-3,0,w-0.16,h+3,d-1);
  for(const s of both) {
    const side=s*w/2;
    b.wall('cladding',[side,-d/2],[side,d/2],-3,h+3,d/4,h/5);
    b.box('cream',side,-3,0,0.21,h+3,d);
    const z=s*d/2;
    b.wall('dusk',[-w/2,z],[w/2,z],-3,7.4);
    b.wall('flats',[-s*w/2,z],[s*w/2,z],4.4,h-4.4,count/4,(f-1)/4);
    // Gridded precast beams and deep returns. Recess every third bay.
    for(let i=0;i<=count;i++) {
      const x=w*(i/count-0.5);
      b.box('cream',x,-3,z+s*0.12,i%3?0.192:0.32,h+3.26,i%3?0.53:0.82);
    }
    for(let i=0;i<f;i++) {
      const y=4.25+i*3.09;
      b.box('cream',0,y,z+s*0.18,w+0.23,0.31,0.61);
      if(s>0 && main) {
        b.wall('iron',[-w/2,z+0.49],[w/2,z+0.49],y+1.19,0.068);
        b.wall('bronze',[-w/2,z+0.49],[w/2,z+0.49],y+0.6,0.14);
        const x=w*((i*7%count+0.5)/count-0.5);
        b.box('mahogany',x,y+0.4,z+0.4,1.71,0.42,0.38);
        b.box('leaf',x,y+0.82,z+0.4,1.68,0.26,0.36);
      }
    }
  }
  b.box('cream',0,h+0.25,0,w+0.47,0.64,d+0.81);
  b.box('grey',0,h+0.89,0,w-1.15,0.12,d-1.14);
  if(!main) return;
  for(const s of both) {
    const u=s*(w>50?17.4:7.7);
    if(f>13) b.box('sand',u,-2.6,-d/2-2.32,3.83,h+4.1,4.96);
    b.box('cream',u,h+0.98,-d/2+2,4.56,2.83,4.6);
    for(let j=0;j<4;j++) b.box('iron',u,h+1.45+j*0.32,-d/2+4.38,3.21,0.16,0.21);
  }
  if(w>50) b.box('cream',0,-3,-d/2-2.23,5.52,h+6.6,5.13);
}
function residence(pair) {
  return (b,g)=>{
    for(const [name,x,z,a,w,d,f] of pair) {
      const u=x-pair[0][1], v=z-pair[0][2];
      b.at(u,v,a,()=>{
        slab(b,w,d,f,true);
        if(f===13) {
          b.at(w/2+5,0,0,()=>slab(b,10,d,7,false));
          b.at(w/2+15,0,0,()=>slab(b,10,d,10,false));
        }
        b.box('smoke',0,-1.62,d/2+0.59,7.63,5.4,1.63);
        for(const s of both) {
          b.box('gold',s*1.5,-1,d/2+1.47,0.1,4.32,0.12);
          b.box('light',s*0.24,0.78,d/2+1.47,0.06,0.88,0.13);
        }
        b.box('sand',0,3.74,d/2+1,9.69,0.37,3.38);
        b.floor('light',0,d/2+2.35,8.8,0.14,3.727);
        b.sign(name,0,4.37,d/2+2.77,6.56,1.51);
      },height(x,z)-height(pair[0][1],pair[0][2]));
      g.at(u,v,a,()=>{
        g.floor('pavers',0,d/2+2.68,9.62,5.63,0.142,3);
        for(const s of both) {
          g.lantern(5.5*s,d/2+2.2);
          g.flowerBed(10*s,d/2+2.25,2.85,1.44,name==='hafez'?'honey':'rose');
        }
      });
    }
  };
}
const sites = [
  [noor,miladNoor,82], [jame,mosque,53], [platin,platinCenter,94], [golestan,golestanMall,98],
  ...pairs.map(pair=>[[pair[0][1],pair[0][2],0],residence(pair),101]),
  [fadak,fadakPark,146], [koodak,koodakPark,125],
];

export function build(game) {
  const active = new Map(), {scene}=game;
  let colors, sky;
  return (x,z,timeMs)=>{
    let animated=false;
    for(const [site,draw,extent] of sites) {
      const distance=Math.hypot(x-site[0],z-site[1]);
      let model=active.get(site);
      if(distance>extent+345) {
        if(model) {
          model.group.visible=false;
          if(distance>extent+645) {
            scene.remove(model.group);
            model.group.traverse(obj=>obj.geometry?.dispose());
            active.delete(site);
          }
        }
        continue;
      }
      if(!model) {
        colors??=palette();
        const group=new T.Group(), rigid=new Yard(), ground=new Yard();
        const update=draw(rigid,ground);
        const top=rigid.assemble(group,colors,site,false,height(...site));
        ground.assemble(group,colors,site,true);
        scene.add(group);
        model={group,top,update};
        active.set(site,model);
      }
      model.group.visible=true;
      if(model.update && distance<105) {
        model.update(model.top,timeMs);
        animated=true;
      }
    }
    if(colors && sky!==scene.userData.sky) {
      sky=scene.userData.sky;
      const night=sky==='night', sunset=sky==='sunset';
      colors.flats.emissiveIntensity=night?1.27:sunset?0.34:0;
      colors.shine.color.setScalar(night?1.83:sunset?1.27:0.93);
      colors.glass.envMapIntensity=night?0.58:sunset?0.97:1.13;
    }
    return animated;
  };
}
