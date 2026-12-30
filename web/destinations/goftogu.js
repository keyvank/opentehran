import * as T from '../vendor/three.module.min.js';
import { mats } from '../scenery.js';
import { Garden, palette } from './goftogu-garden.js';
import { paths, lamps, benches } from './goftogu-plan.js';
import { exhibition } from './goftogu-exhibition.js';
import { negarestan } from './goftogu-negarestan.js';
import { lakeWalk, sculptureWalk } from './goftogu-lake.js';
import { hillside, italian } from './goftogu-north.js';

// Separate the kilometre-long walk into short reaches. The guide and
// collision data stay live when a reach (including its grove) is invisible.
const reaches = [
  [-1630,-4578,-4398,italian],
  [-1625,-4398,-4264,hillside],
  [-1617,-4264,-4068,lakeWalk],
  [-1603,-4068,-3881,sculptureWalk],
  [-1615,-3881,-3712,negarestan],
  [-1704,-3712,-3585,exhibition],
];

function plant(scene,zone,low) {
  const { north,south,draw } = zone;
  const group = zone.group = new T.Group();
  group.name = 'Goft-o-gu · ' + draw.name;
  const b = new Garden(low);
  const here = z => z >= north && z < south;
  for (const walk of paths) {
    for (let j = 1; j < walk.length; j++) {
      const a = walk[j-1], p = walk[j];
      if (here((a[1]+p[1])/2)) b.walk([a,p]);
    }
  }
  for (const [x,z] of lamps) if (here(z)) b.light(x,z);
  for (const [x,z,a] of benches) if (here(z)) b.bench(x,z,a);
  draw(b);
  zone.animate = b.finish(group);
  scene.add(group);
}

export function build(game) {
  const low = !!game.software || (globalThis.innerWidth || 1200) < 800;
  const zones = reaches.map(([x,north,south,draw]) => ({ x,north,south,draw }));
  const scene = game.scene;
  let sky;
  return (x,z,timeMs) => {
    let active = false;
    for (const zone of zones) {
      const d = Math.hypot(Math.max(0,Math.abs(x-zone.x)-67),Math.max(0,zone.north-z,z-zone.south));
      const visible = d < (low ? 137 : 198);
      if (!visible) {
        if (zone.group) zone.group.visible = false;
        continue;
      }
      if (!zone.group) {
        palette();
        plant(scene,zone,low);
      }
      if (sky !== scene.userData.sky) {
        sky = scene.userData.sky;
        mats.goftGlass.emissiveIntensity = sky === 'night' ? 0.81 : sky === 'sunset' ? 0.35 : 0.06;
        mats.goftJet.color.setHex(sky === 'night' ? 0x71edff : sky === 'sunset' ? 0xffc7b5 : 0xd3f9ff);
        mats.goftJet.opacity = sky === 'night' ? 0.91 : 0.63;
      }
      zone.group.visible = true;
      if (zone.animate && d < (low ? 29 : 64)) {
        zone.animate(timeMs);
        active = true;
      }
    }
    return active;
  };
}
