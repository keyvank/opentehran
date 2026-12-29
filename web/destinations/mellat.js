import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { palette, sector } from './mellat-kit.js';
import { cineplex, motion } from './mellat-cinema.js';
import { gate, cascade, fountain, sports } from './mellat-gardens.js';
import { lake } from './mellat-lake.js';
import { engine, plants, zoo } from './mellat-exhibits.js';
import { market, jam } from './mellat-market.js';

// Thread the smaller destinations together with groves along the surveyed
// walks. Retain the open meadow ahead of the Cineplex's concave facade.
function walks(q) {
  const b = q.site('lake');
  for (const [x,z,u,v,count,offset] of [
    [1073,-8618,1056,-8532,7,6], [1015,-8656,1035,-8693,3,7],
    [1048,-8787,1109,-8728,6,9], [1048,-8825,1136,-8890,7,7],
    [948,-8793,944,-8717,6,9], [973,-8781,1033,-8697,8,7],
    [942,-8850,1020,-8810,6,10], [1088,-8708,1152,-8750,5,7],
    [883,-8578,821,-8594,5,6], [817,-8594,754,-8578,5,7],
    [837,-8660,791,-8697,5,6], [937,-8553,939,-8517,3,7],
    [891,-8555,889,-8497,5,6], [872,-8479,805,-8474,6,7],
    [772,-8484,743,-8521,3,6], [677,-8631,750,-8581,6,7],
    [721,-8658,750,-8697,4,6], [693,-8699,719,-8720,3,7],
    [690,-8550,699,-8601,5,7], [1131,-8555,1120,-8493,5,7],
  ]) {
    const a = Math.atan2(v-z,u-x);
    for (let i=0;i<count;i++) {
      const t = (i+0.5)/count;
      const px = x+(u-x)*t, pz = z+(v-z)*t;
      for (const s of [-1,1]) {
        const r = s * (offset+2.8*Math.sin(i*3.65+x+s));
        b.tree(px-Math.sin(a)*r,pz+Math.cos(a)*r,11+3.1*Math.cos(z+i*2+s),
          ['cedar','plane','plane','cypress'][(i+x+(s>0?1:0))%4]);
      }
      if (i%4 === 1) b.lamp(px-Math.sin(a)*3.1,pz+Math.cos(a)*3.1);
      if (i%5 === 3) b.bench(px+Math.sin(a)*3.4,pz-Math.cos(a)*3.4,a);
    }
  }
  b.strip('walk',[1053,-8618],[1089,-8613],8.4);
  b.strip('walk',[933,-8698],[917,-8725],5.3);
  b.strip('walk',[878,-8700],[928,-8693],5.3);
  b.strip('walk',[837,-8660],[881,-8698],4.7);
  b.strip('walk',[761,-8490],[715,-8507],5.1);
  b.strip('walk',[645,-8634],[715,-8650],4.8);
  b.strip('walk',[955,-8653],[972,-8663],4.2);
  b.strip('walk',[783,-8703],[754,-8741],4.1);
  b.board(1064,-8629,'دریاچه و آبنما','LAKE   •   FOUNTAINS',-1.08);
  b.board(771,-8502,'پردیس سینمایی ملت','MELLAT  CINEPLEX',-1.08);
  b.board(907,-8691,'باغ پرندگان','AVIARY',-1.33);
  b.commit();
}

// Independent stream radii keep the distant shops, animal garden, movie
// screen and high-detail fountain out of one another's draw budgets.
export function build(game) {
  let materials;
  const frustum = new T.Frustum(), eye = new T.Matrix4(), clip = new T.Matrix4();
  function inView(zone) {
    const camera = game.camera;
    if (!camera?.isPerspectiveCamera) return true;
    const sphere = zone.sphere ??= new T.Sphere(new T.Vector3(
      zone.ax, height(zone.ax,zone.az)+zone.dy, zone.az), zone.radius);
    // Called before renderer.render: matrixWorld can still describe the
    // previous frame. Read the new pose without mutating the shared camera.
    eye.compose(camera.position,camera.quaternion,camera.scale).invert();
    return frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,eye))
      .intersectsSphere(sphere);
  }
  const zones = [
    [924,-8663,456,walks],
    [681,-8489,338,cineplex, 711.82,-8447.26,41,2.5,4.9],
    [618,-8650,243,motion],
    [871,-8781,314,lake, 874,-8780,205,4.5,74],
    [811,-8728,254,q => { engine(q); zoo(q); }],
    [966,-8677,265,cascade],
    [908,-8578,231,fountain],
    [1134,-8609,265,q => { gate(q); sports(q); }],
    [1065,-8516,237,plants],
    [1246,-8632,246,market],
    [1307,-8958,254,jam],
  ].map(([x,z,r,make,ax,az,range,dy,radius]) => ({ x,z,r,make,ax,az,range,dy,radius }));
  return (x,z,timeMs) => {
    let active = false;
    for (const zone of zones) {
      const d2 = (zone.x-x)**2 + (zone.z-z)**2;
      if (d2 > zone.r**2) {
        if (zone.node) zone.node.visible = false;
        continue;
      }
      if (!zone.node) {
        const group = new T.Group();
        group.name = 'Mellat · ' + zone.make.name;
        const q = sector(group, materials ??= palette());
        zone.animate = zone.make(q);
        q.finish();
        game.scene.add(group);
        zone.node = group;
      }
      zone.node.visible = true;
      if (zone.animate && (x-zone.ax)**2 + (z-zone.az)**2 < zone.range**2 && inView(zone)) {
        zone.animate(timeMs);
        active = true;
      }
    }
    return active;
  };
}
