import * as T from '../vendor/three.module.min.js';
import { polygon } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { Plaza } from '../plaza.js';
import { beds, benches, lamps, stops } from './bookgarden-plan.js';
import { Exhibit, palette, both } from './bookgarden-print.js';
import { books, cranes } from './bookgarden-reading.js';
import { wave, wind } from './bookgarden-science.js';
import { orca } from './bookgarden-orca.js';

function garden(root,m) {
  const floor = new Plaza({});
  polygon(floor,'walk',[[2869,-5748],[2948,-5748],[2948,-5708],[2900,-5708],
    [2900,-5721],[2889,-5723],[2869,-5724]],0.073,3.8);
  floor.floor('pavers',2908.5,-5729.11,79,4.6,0.081,3.43);
  floor.floor('porcelain',2918,-5728,5.3,40,0.088,2.4);
  floor.floor('porcelain',2902,-5740.3,18.3,12.7,0.085,2.2);
  floor.floor('honey',2902,-5740.3,15.2,8.48,0.092);
  floor.floor('porcelain',2934,-5739,16.9,10.4,0.085,2.2);
  for (const [x,z,r] of [[2879,-5739,6.4],[2910,-5716,6.94],[2934,-5718,7.88]]) {
    floor.ring('pavers',x,z,0.089,r,r,r-0.8,56);
    for (const d of [0.2,0.5]) floor.ring('honey',x,z,0.096,r-d,r-d,0.074,56);
  }
  for (const z of [-5731.25,-5726.97]) floor.floor('honey',2908.5,z,79,0.103,0.095);
  for (const x of [2915.5,2920.5]) floor.floor('teal',x,-5728,0.107,40,0.102);
  for (const {x,z} of Object.values(stops)) {
    floor.floor('shadow',x,z,14,9,0.113);
    floor.floor('lampPool',x,z,14,11,0.12);
  }
  // Furniture is seated at its own elevation. Two of the planter rings
  // enclose existing mapped trees, so they don't get a second trunk.
  const b = new Exhibit();
  for (const [i,[x,z]] of beds.entries()) {
    const h=height(x,z);
    floor.floor('shadow',x,z,3.9,3.9,0.114);
    b.disc('peacock',x,z,h-0.12,1.08,1.08,0.655,16);
    b.ring('cream',x,z,h+0.545,1.125,1.125,0.18,16);
    b.disc('pine',x,z,h+0.537,0.94,0.94,0.07,16);
    for (let j=0;j<36;j++) {
      const t=2.4*j, r=0.37+0.54*j/36;
      const u=x+r*Math.cos(t),v=z+r*Math.sin(t);
      const y=h+0.833+0.108*Math.sin(8*j+i);
      for (const s of both) {
        b.quad('grass',[u,h+0.58,v],[u+0.1*s,y,v-0.067],[u+0.24*s,y+0.07,v],[u,y-0.099,v+0.06]);
        b.quad(j%7 ? 'coral':'sun',[u-0.087,y+0.111,v-0.085*s],[u-0.038,y,v-0.03*s],
          [u+0.038,y,v+0.03*s],[u+0.087,y+0.111,v+0.085*s]);
      }
    }
    if (i!==2 && i!==4) floor.tree(x,z,5.5+i%3,'cypress',0.59);
  }
  for (const [x,z] of benches) {
    const h=height(x,z);
    floor.floor('shadow',x,z,3.24,2,0.112);
    for (const s of both) b.box('navy',x+s*0.768,h-0.07,z,0.187,0.642,0.544);
    for (let i=0;i<4;i++) b.box('oak',x,h+0.57,z+(i-1.5)*0.154,2.09,0.09,0.129);
  }
  for (const [x,z] of lamps) {
    const h=height(x,z);
    floor.floor('lampPool',x,z,8,7,0.123);
    b.disc('iron',x,z,h-0.1,0.189,0.189,0.73,9);
    b.rod('ink',[x,h+0.42,z],[x,h+3.69,z],0.081,0.052);
    for (const s of both) {
      b.quad('led',[x,h+3.67,z+0.24],[x+0.57*s,h+3.92,z+0.24],
        [x+0.57*s,h+3.92,z-0.24],[x,h+3.67,z-0.24]);
      b.rod('gold',[x,h+3.08,z],[x+0.54*s,h+3.91,z],0.023);
    }
  }
  const ground = new T.Group();
  floor.finish(ground);
  groundGroup(ground,0,0,ground.children.map(child=>child.material));
  root.add(ground,b.group(m,true));
}

export function build(game) {
  const buildStop={cranes, books, wind, orca, wave};
  const units=Object.entries(stops).map(([id,stop])=>({id,stop}));
  const frustum=new T.Frustum(), eye=new T.Matrix4(), clip=new T.Matrix4();
  let gardenRoot,m;
  return (x,z,timeMs) => {
    if ((x-2908)**2+(z+5728)**2 > 224**2) {
      if (gardenRoot) gardenRoot.visible=false;
      return false;
    }
    if (!gardenRoot) {
      m=palette();
      gardenRoot=new T.Group();
      gardenRoot.name='Book Garden · South forecourt';
      garden(gardenRoot,m);
      game.scene.add(gardenRoot);
    }
    gardenRoot.visible=true;
    const sky=game.scene.userData.sky;
    m.paint.color.setScalar(sky==='night' ? 2.45 : sky==='sunset' ? 1.39 : 1);
    m.print.color.setScalar(sky==='night' ? 0.79 : 1);
    const camera=game.camera;
    if (camera?.isPerspectiveCamera) {
      eye.compose(camera.position,camera.quaternion,camera.scale).invert();
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,eye));
    }
    let active=false;
    for (const unit of units) {
      const {id,stop}=unit;
      const u=(x-stop.x)*stop.front, v=(z-stop.z)*stop.front, d2=u*u+v*v;
      if (d2>180**2) {
        if (unit.root) unit.root.visible=false;
        continue;
      }
      const fresh=!unit.root;
      if (fresh) {
        const b=new Exhibit(stop), root=unit.root=new T.Group();
        root.name='Book Garden · '+id;
        root.position.set(stop.x,height(stop.x,stop.z),stop.z);
        if (stop.front<0) root.rotation.y=Math.PI;
        unit.animate=buildStop[id](b,root,m);
        root.add(b.group(m,true));
        gardenRoot.add(root);
        unit.sphere=new T.Sphere(root.position.clone(),11.5);
        unit.sphere.center.y+=3;
      }
      unit.root.visible=true;
      const near=d2<65**2 && (!camera?.isPerspectiveCamera || frustum.intersectsSphere(unit.sphere));
      if ((fresh || near) && unit.animate(timeMs/1000,u,v) && near) active=true;
    }
    return active;
  };
}
