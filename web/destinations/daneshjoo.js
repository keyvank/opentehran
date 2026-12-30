import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { boards, lamps, seats, trees } from './daneshjoo-plan.js';
import { Park, palette, light, brass, cream, ink, wood, turquoise, both } from './daneshjoo-kit.js';
import { stages, performers } from './daneshjoo-plays.js';
import { fountains } from './daneshjoo-water.js';
import { library } from './daneshjoo-library.js';

function paths(b) {
  // Follow the existing paths from the theatre to Razi and the south gate.
  // Slender granite bands are continuous across the changes in grade.
  polygon(b,'stones',[
    [491,-77],[499,-91],[504,-89],[508,-84],[513,-80],[520,-77],[527,-75.5],
    [534,-76],[542,-79],[563,-68],[564,-60],[541,-55],[531,-50],[517,-47.6],
    [506,-47.8],[495,-52],[490,-56],
  ],0.106,3);
  b.floor('stones',602,-88.6,12.58,61.6,0.117,3.54);
  b.floor('stones',613.3,-43.1,52.4,29.2,0.103,3.54);
  b.floor('stones',578,-42,21,28.6,0.109,3.54);
  const paths = [
    [[535,-58],[676,-56.1],4.7], [[570,-57],[569,-4],3.24],
    [[552,-28],[596,-30],3.3], [[568,-4],[600,-3],3.5],
    [[596,-30],[597,13],3.6], [[597,-3],[611,4],3.8],
    [[611,4],[630,-30],3.56], [[554,-4],[551,-28],3],
  ];
  paths.forEach(([a,t,w],i)=>b.road(a,t,w,0.118+0.002*i,'walk'));
  for (const s of both) {
    b.floor('walk',602+s*5.87,-88.6,0.33,61.6,0.125,3);
    b.floor('walk',602+s*1.14,-85.5,0.37,52,0.134,3);
    b.floor('walk',602+s*10.67,-43.5,0.36,26,0.125,3);
  }
  for (const r of [6.8,7.3,9.3,9.55])
    b.ring('walk',516.8,-67,0.121,r,r,r===7.3 ? 0.34 : 0.13,64);
  // Brass and turquoise rays echo the theatre's tile frieze. Keep this
  // decorative paving flush; it lies on the main arrival sight line.
  const star = (i,r) => [528 + r*Math.sin(i*Math.PI/12),0.139,-62 + r*Math.cos(i*Math.PI/12)];
  for (let i=0;i<24;i++) {
    const key = i%2 ? turquoise : brass;
    b.quad(key,star(i-0.5,0.78),star(i,0.52),star(i+0.5,0.78),star(i,i%2 ? 2.2 : 3.36));
    b.quad(key,star(i-0.5,3.54),star(i-0.5,3.43),star(i+0.5,3.43),star(i+0.5,3.54));
  }
  // Free-standing markers, outside the colonnade. The original visitor
  // arrives at (528,-45.75), looking up this open axis at the theatre.
  for (let i=-9;i<=9;i++) {
    const a = i*Math.PI/24, x = 528+26.2*Math.sin(a), z = -101+26.2*Math.cos(a);
    b.at(x,z,a,()=>{
      b.box(ink,0,0.012,0,0.74,0.112,0.259);
      b.wall('goldLight',[-0.318,0.132],[0.318,0.132],0.063,0.06);
      b.floor('lampPool',0,1.3,3.58,4.27,0.168);
      if (i%2===0) b.bulb(0xffbd63,0,0.138,0,0.041,true);
    });
  }
  for (const [i,board] of boards.entries()) b.at(...board,()=>{
    b.box(ink,0,0.038,0,1.64,0.22,0.55);
    b.box(brass,0,0.22,0,1.448,2.77,0.182);
    b.panel(i ? 'puppet' : 'bird',0,1.61,0.095,1.32,2.68);
    b.at(0,0,Math.PI,()=>b.panel(i ? 'bird' : 'puppet',0,1.61,0.095,1.32,2.68));
    b.box(ink,0,2.985,0,1.54,0.12,0.52);
    b.box('light',0,2.969,0.216,1.34,0.031,0.048);
    b.floor('lampPool',0,0.36,4,4,0.171);
  });
}

function garden(b) {
  b.at(596.2,-107,2.82,()=>{
    for (const s of both) for (const x of [0.792,0.929])
      b.box(cream,x*s,0.05,0,0.052,2.51,0.057);
    b.box(cream,0,0.727,0,1.568,1.786,0.093);
    b.panel('park',0,1.618,0.053,1.496,1.709);
    for (const h of [0.675,2.524]) b.box(cream,0,h,0,1.97,0.052,0.076);
    b.rod(cream,[0,2.555,0],[0,2.555,0.069],0.244,0.244,18);
    b.rod(turquoise,[0,2.555,0.069],[0,2.555,0.074],0.195,0.195,18);
    b.bead(brass,0,2.554,0.088,0.117,0.117,0.034);
  },true);
  b.at(639.9,-48.2,-1.57,()=>{
    b.box(ink,0,0.71,0,2.13,1.093,0.13);
    for (const s of both) b.box(brass,s*0.86,0,0,0.078,0.73,0.11);
    b.panel('rain',0,1.25,0.07,2.07,1.036);
  });
  for (const [i,[x,z,kind]] of trees.entries()) {
    const h = (kind ? 10.77 : 8.66) + 1.62*Math.sin(i*7.7);
    b.tree(x,z,h,kind,0.035);
  }
  for (const lamp of lamps) b.at(...lamp,()=>{
    b.lathe(cream,0,0,0.05,[[0.17,0],[0.17,0.39],[0.07,0.58],[0.054,3.89]],6);
    b.box(cream,0.583,3.844,0,1.198,0.072,0.064);
    beam(b,cream,[0,3.28,0],[0.63,3.88,0],0.057);
    b.box(ink,1.102,3.586,0,0.045,0.28,0.05);
    b.lathe(ink,1.102,0,3.529,[[0.315,0],[0.164,0.142],[0.039,0.177]],9);
    b.bulb(0xffe6b4,1.102,3.461,0,0.151,true);
    b.floor('lampPool',1.104,0,8.7,8.7,0.213);
  });
  for (const seat of seats) b.at(...seat,()=>{
    for (const s of both) {
      b.box(ink,0.74*s,0.014,0,0.087,0.5,0.432);
      b.box(ink,0.74*s,0.48,-0.206,0.082,0.54,0.067);
    }
    for (let i=0;i<4;i++) b.box(wood,0,0.51,i*0.137-0.21,2.06,0.064,0.119);
    for (const y of [0.72,0.905]) b.box(wood,0,y,-0.157,2.06,0.128,0.073);
    b.floor('shadow',0,0.12,2.86,1.36,0.163);
  });
}

export function build(game) {
  let root, materials, play, water, sky;
  const radius = game.software ? 224 : 327;
  return (x,z,timeMs) => {
    const distance = Math.hypot(x-577,z+49);
    const active = distance < radius;
    if (root) root.visible = active;
    if (!active) return false;
    if (!root) {
      root = new T.Group();
      root.name = 'Daneshjoo Park · بوستان دانشجو';
      game.scene.add(root);
      materials = palette();
      const b = new Park();
      paths(b);
      garden(b);
      stages(b);
      library(b);
      water = fountains(b,root,materials,game.software);
      b.finish(root,materials);
      play = performers(root,materials);
      play(x,z,0);
      water(0);
    }
    const mode = game.scene.userData.sky || 'day';
    if (mode !== sky) light(materials,sky=mode);
    const moving = distance < (game.software ? 134 : 182);
    if (moving) {
      play(x,z,timeMs*0.001);
      water(timeMs*0.001);
    }
    return moving;
  };
}
