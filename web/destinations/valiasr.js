import { at, length } from '../valiasr/route.js';
import { curbs } from '../valiasr/curbs.js';
import { stops } from '../valiasr/stops.js';
import { details } from '../valiasr/details.js';
import { Stretch, palette } from '../valiasr/kit.js';
import { avenue } from '../valiasr/avenue.js';

// Stream half a section at a time; even a complete drive only retains a
// handful of sign sheets and curb batches in graphics memory.
export function build(game) {
  const span = 250, patches = Array.from({ length: Math.ceil(length / span) }, (_, i) => {
    const a = i * span, b = Math.min(a + span, length);
    const [x, z] = at((a + b) / 2);
    return { x, z, radius: (b - a) / 2 + 60, curbs: [], scenes: [] };
  });
  const patch = m => patches[Math.floor(m / span)];
  for (const curb of curbs) patch(curb[0]).curbs.push(curb);
  stops.forEach(({ m }, i) => patch(m).scenes.push(i));

  let materials;
  function populate(p) {
    const b = new Stretch(p.x, p.z);
    for (const curb of p.curbs) avenue(b, curb);
    for (const i of p.scenes) b.draw(stops[i].frame, batch => details[i].draw(batch));
    p.group = b.finish(materials ??= palette());
    p.group.name = 'Valiasr · ولیعصر';
    game.scene.add(p.group);
  }
  function release(p) {
    game.scene.remove(p.group);
    for (const mesh of p.group.children) {
      mesh.geometry.dispose();
      if (mesh.name === 'Valiasr · letters') {
        mesh.material.map.dispose();
        mesh.material.dispose();
      }
    }
    p.group = null;
  }
  const range = game.software ? 140 : 235;
  return (x, z, timeMs) => {
    let running = false;
    for (const p of patches) {
      const d = Math.hypot(x - p.x, z - p.z) - p.radius;
      if (d > range) {
        if (p.group) {
          if (d > range + 350) release(p);
          else p.group.visible = false;
        }
        continue;
      }
      if (!p.group) populate(p);
      p.group.visible = true;
      if (d < 80 && p.group.children.some(m => m.material === materials.water && m.visible))
        running = true;
    }
    if (running) materials.water.map.offset.x = timeMs * 0.00028 % 1;
    return running;
  };
}
