import { Grounds } from './niavaran-kit.js';
import { palette } from './niavaran-craft.js';
import { ahmadShahi, sahebqaraniyeh } from './niavaran-palaces.js';
import { galleries } from './niavaran-galleries.js';
import { gardens, spray } from './niavaran-garden.js';

export function build(game) {
  let group, finishes, animate, sky;
  return (x, z, time) => {
    if ((x - 6562) ** 2 + (z + 12335) ** 2 > 375 ** 2) {
      if (group) group.visible = false;
      return false;
    }
    if (!group) {
      const yard = new Grounds();
      finishes = palette();
      gardens(yard);
      ahmadShahi(yard);
      sahebqaraniyeh(yard);
      galleries(yard);
      group = yard.finish(finishes);
      animate = spray(group);
      game.scene.add(group);
    }
    group.visible = true;
    if (game.scene.userData.sky !== sky) {
      sky = game.scene.userData.sky;
      const warm = sky === 'night' ? 1 : sky === 'sunset' ? 0.32 : 0;
      finishes.pane.emissiveIntensity = warm * 0.44;
      finishes.buffs.emissive.setHex(0xffbb67).multiplyScalar(warm * 0.18);
      finishes.folio.emissiveIntensity = 0.18 + warm * 0.39;
    }
    return animate(x, z, time);
  };
}
