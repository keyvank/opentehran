import { Museum, palette, lighting } from './iranmuseum-kit.js';
import { buildings, garden } from './iranmuseum-grounds.js';
import { islamic } from './iranmuseum-islamic.js';
import { bastan } from './iranmuseum-bastan.js';

export function build({ scene }) {
  let materials, sky, campus, east, west, uv, start, frame;
  return (x, z, timeMs = 0) => {
    if (Math.hypot(x - 1370, z - 1443) > 410) {
      if (campus) campus.visible = false;
      return false;
    }
    if (!campus) {
      materials = palette();
      const b = new Museum();
      buildings(b);
      garden(b);
      campus = b.finish(scene, materials, 'garden and facades');
    }
    campus.visible = true;
    const light = scene.userData.sky || 'day';
    if (sky !== light) {
      sky = light;
      lighting(materials, light);
    }
    const inEast = Math.hypot(x - 1397.5, z - 1435.5) < 77;
    const inWest = Math.hypot(x - 1326, z - 1434) < 78;
    if (inEast && !east) {
      const b = new Museum(true);
      islamic(b);
      east = b.finish(campus, materials, 'Islamic archaeology and art');
    }
    if (inWest && !west) {
      const b = new Museum(true);
      start = bastan(b);
      west = b.finish(campus, materials, 'ancient galleries');
      uv = west.getObjectByName('print').geometry.attributes.uv;
    }
    if (east) east.visible = inEast;
    if (west) west.visible = inWest;
    if (!inWest || x < 1330 || x > 1341 || z < 1452 || z > 1474) return false;
    const next = Math.floor(timeMs / 235) % 5;
    if (frame !== next) {
      frame = next;
      for (let j = 0; j < 8; j++) {
        const i = (frame + (j < 4 ? 0 : 1)) % 5;
        uv.setX(start + j, (256 * i + (j % 4 === 1 || j % 4 === 2 ? 254 : 2)) / 2048);
      }
      uv.needsUpdate = true;
    }
    return true;
  };
}
