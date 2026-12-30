import { X, Z, C, S } from './haram-plan.js';
import { Court, palette } from './haram-kit.js';
import { gateThree, precinct, shrine } from './haram-shrine.js';
import { buildings, grounds, promenade } from './haram-court.js';

export function build({ scene }) {
  let paint, campus, approach;
  function make(draw) {
    const b=new Court();
    for (const f of draw) f(b);
    return b.finish(scene,paint);
  }
  return (x,z,time=0) => {
    const u=(x-X)*C+(z-Z)*S, v=(z-Z)*C-(x-X)*S;
    const central=Math.hypot(Math.max(0,Math.abs(u)-315),v)<550;
    const station=Math.hypot(Math.max(0,Math.abs(u-555)-149),v)<391;
    if (central || station) paint ??= palette();
    if (central) campus ??= make([shrine,precinct,buildings,grounds]);
    if (station) approach ??= make([gateThree,promenade]);
    if (campus) campus.visible=central;
    if (approach) approach.visible=station;
    if (!central && !station) return false;
    const sky=scene.userData.sky;
    paint.gold.emissiveIntensity=sky==='night'?0.92:sky==='sunset'?0.36:0.11;
    const moving=Math.hypot(u+180,v+6)<92 ||
      Math.hypot(Math.max(0,Math.abs(u-557)-90),v+8)<76;
    if (moving) paint.pool.map.offset.set(0.019*Math.sin(time*0.0012),time*0.000018%1);
    return moving;
  };
}
