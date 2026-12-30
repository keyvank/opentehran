import { X, Z } from './dinosaurs-plan.js';
import { frame, palette } from './dinosaurs-kit.js';
import { garden } from './dinosaurs-garden.js';

export function build(game) {
  let materials;
  const sections = [
    { north:false, x:-10, z:-3, radius:265, animate:184 },
    { north:true, x:100, z:-202, radius:224, animate:152 },
  ];
  return (x,z,timeMs) => {
    let active = false;
    for (const section of sections) {
      const d = Math.hypot(x-X-section.x,z-Z-section.z);
      if (d >= section.radius) {
        if (section.root) section.root.visible = false;
        continue;
      }
      if (!section.root) {
        section.root = frame(game.scene,X,0,Z);
        section.motors = garden(section.root,materials ??= palette(),section.north);
      }
      section.root.visible = true;
      if (d >= section.animate) continue;
      for (const move of section.motors) move(timeMs*0.001);
      active = true;
    }
    if (materials) {
      const sky = game.scene.userData.sky;
      // Warm spill from the exhibit lamps, without adding dynamic lights.
      materials.cast.emissive.setHex(sky==='night' ? 0x170e08 : sky==='sunset' ? 0x090401 : 0);
    }
    return active;
  };
}
