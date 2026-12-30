import { Yard } from './darabad-kit.js';
import { museum } from './darabad-museum.js';
import { science, south } from './darabad-garden.js';
import { market, pitch, pocket, village, riverfront } from './darabad-village.js';
import { forest, climb, ridge, traverse, fork, spring, falls, summit } from './darabad-trail.js';

// Each patch can stream independently. In particular a visit to the summit
// shouldn't allocate the museum, nor a visit to the villa the whole mountain.
const patches = [
  [7874, -12787, 293, museum],
  [7861, -12820, 265, science],
  [7902, -12674, 289, south],
  [7695, -12873, 240, market],
  [8004, -13014, 242, pitch],
  [7859, -12491, 196, pocket],
  [8334, -13255, 360, village],
  [8751, -12500, 328, riverfront],
  [7734, -13934, 262, forest],
  [8302, -13930, 428, climb],
  [8398, -14276, 329, ridge],
  [8288, -14556, 410, traverse],
  [8149, -14833, 438, fork],
  [8004, -14986, 225, yard => falls(yard, 8004, -14986, 0.66, 8, 3,
    'آبشار کبوترخان', 'KABOOTAR KHAN FALLS')],
  [8438, -14995, 220, yard => spring(yard, 8438, -14995, 0.65, false)],
  [8493, -15180, 241, yard => falls(yard, 8493, -15180, 0.65, 12, 2,
    'آبشار تنگه خشکه', 'TANGEH KHOSHKEH FALLS')],
  [7844, -15750, 233, yard => falls(yard, 7844, -15750, 1.17, 10.1, 5,
    'آبشار چال مگس', 'CHAL MAGAS FALLS')],
  [7702, -16078, 198, yard => spring(yard, 7702, -16078, -1.03, true)],
  [8854, -17913, 291, summit],
];

export function build(game) {
  const areas = patches.map(([x, z, radius, draw]) => ({ x, z, radius, draw }));
  return (x, z, time) => {
    let active = false;
    for (const a of areas) {
      if ((x - a.x) ** 2 + (z - a.z) ** 2 > a.radius ** 2) {
        if (a.group) a.group.visible = false;
        continue;
      }
      if (!a.group) {
        const yard = new Yard();
        a.animate = a.draw(yard);
        a.group = yard.finish();
        game.scene.add(a.group);
      }
      a.group.visible = true;
      if (a.animate?.(x, z, time)) active = true;
    }
    return active;
  };
}
