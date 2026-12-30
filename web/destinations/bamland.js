import * as T from '../vendor/three.module.min.js';
import { pedestrians } from '../pedestrians.js';
import { Court, palette } from './bamland-kit.js';
import { north, sculpture } from './bamland-courts.js';
import { restaurants } from './bamland-dining.js';
import { gate, windows, kiosk, kubaba, cheraghan, statue } from './bamland-plan.js';

function visitors() {
  const at = (p, x, z) => [p.x + x * p.c + z * p.s, p.z + z * p.c - x * p.s];
  const stand = (p, x, z, yaw) => [...at(p, x, z), 0, 0, 0.19, p.yaw + yaw];
  return [
    [...at(gate, 3.8, -15), ...at(gate, 3.8, 13), 0.19],
    [...at(gate, -4.1, 9), ...at(gate, -4.1, -14), 0.19],
    stand(windows, 5.2, 2.67, 3.1),
    stand(kiosk, 0.91, -0.07, -0.32),
    stand(kubaba, -1.32, -3.86, 0.35),
    stand(cheraghan, 1.66, -3.89, -0.25),
    stand(cheraghan, -2.54, -3.89, -0.09),
    stand(statue, -5.44, 2.69, 2.06),
  ];
}

export function build(game) {
  const courts = [
    { x: -16154, z: -4995, draw: north },
    { x: -16147, z: -4826, draw(b, d) { restaurants(b, d); sculpture(b, d); } },
  ];
  let paints, sky, people, walk;
  return (x, z, time) => {
    let visible = false, near = false, dinner = false;
    for (const court of courts) {
      const distance = Math.hypot(x - court.x, z - court.z);
      if (distance < 365 && !court.shell) {
        paints ??= palette();
        const b = new Court(), d = new Court();
        court.draw(b, d);
        // Only the architectural silhouettes enter the lake reflection pass.
        court.shell = b.finish(game.scene, paints, true);
        court.details = d.finish(game.scene, paints, false);
      }
      if (!court.shell) continue;
      court.shell.visible = distance < 365;
      court.details.visible = distance < 146;
      if (court.shell.visible) visible = true;
      if (court.details.visible) near = true;
      if (court === courts[1] && distance < 48) dinner = true;
    }
    if (near && !people && typeof window !== 'undefined') {
      people = new T.Group();
      game.scene.add(people);
      pedestrians(people, [], visitors(), [0, 0]).then(update => {
        walk = update;
        game.dirty = true;
      }).catch(() => { /* Keep the courts open if a pedestrian skin is unavailable. */ });
    }
    if (people) people.visible = near;
    if (!visible) return false;
    if (sky !== game.scene.userData.sky) {
      sky = game.scene.userData.sky;
      const night = sky === 'night', dusk = sky === 'sunset';
      paints.halo.visible = paints.candle.visible = night || dusk;
      paints.halo.opacity = night ? 0.79 : 0.37;
      paints.light.color.setHex(night ? 0xffce81 : 0xffedcd);
      paints.paint.color.setRGB(...(night ? [2.28, 1.53, 1.05] : dusk ? [1.32, 1.19, 1.09] : [1, 1, 1]));
      paints.paint.emissive.setHex(night ? 0x30160b : dusk ? 0x1e0e05 : 0);
      paints.bronze.emissive.setHex(night ? 0x551d08 : dusk ? 0x290f03 : 0);
    }
    const moving = !!(near && walk?.(x, z, time));
    if (!dinner || !paints.candle.visible) return moving;
    paints.candle.opacity = 0.63 + 0.09 * Math.sin(time * 0.0061) + 0.055 * Math.sin(time * 0.019);
    return true;
  };
}
