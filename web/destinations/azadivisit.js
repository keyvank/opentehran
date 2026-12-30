import * as T from '../vendor/three.module.min.js';
import { AZADI, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { cases, court, tablet, tripod } from './azadivisit-plan.js';
import { artwork, tiles } from './azadivisit-art.js';
import { stairMaterial, steps, parapet } from './azadivisit-court.js';
import { exhibit, fieldCamera } from './azadivisit-photo.js';
import { garden, key } from './azadivisit-garden.js';

// Keep the city's textured surfaces in Batch. The little brass, enamel,
// leather and timber parts can all share one vertex-colour draw per stop.
class Visit extends Plaza {
  constructor() { super({}); }

  print(id, a, b, c, d) {
    const [x, y, w, h] = tiles[id];
    this.quad('print', a, b, c, d);
    const l = (x + 4) / 1024, r = (x + w - 4) / 1024;
    const top = 1 - (y + 4) / 1024, bottom = 1 - (y + h - 4) / 1024;
    this.parts.print.uv.splice(-8, 8, l, bottom, r, bottom, r, top, l, top);
  }

  card(id, x, y, z, w, h) {
    const a = x - w / 2, b = x + w / 2;
    this.print(id, [a, y, z], [b, y, z], [b, y + h, z], [a, y + h, z]);
  }

  finish(parent, materials, below) {
    const buckets = {};
    for (const [k, p] of Object.entries(this.parts)) {
      if (k !== 'print' && !Number.isFinite(+k)) continue;
      const id = below ? 'stair' : k === 'print' ? 'label' : 'paint';
      const part = buckets[id] ??= { pos: [], idx: [], uv: [], rgb: [] };
      const start = part.pos.length / 3;
      const tint = new T.Color(k === 'print' ? 0xffffff : +k);
      for (const i of p.idx) part.idx.push(start + i);
      for (let i = 0; i < p.pos.length; i += 3) {
        part.pos.push(p.pos[i], p.pos[i + 1], p.pos[i + 2]);
        part.rgb.push(tint.r, tint.g, tint.b);
        if (k === 'print') part.uv.push(p.uv[i / 3 * 2], p.uv[i / 3 * 2 + 1]);
        else if (below) part.uv.push(0.875, 0.125);
      }
      delete this.parts[k];
    }
    for (const [id, p] of Object.entries(buckets)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(p.rgb, 3));
      if (p.uv.length) g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      g.setIndex(p.idx);
      g.computeVertexNormals();
      const m = mesh(parent, g, materials[id]);
      m.castShadow = m.receiveShadow = id === 'paint';
    }
    super.finish(parent);
  }
}

function palette() {
  const map = artwork();
  return {
    paint: new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
    label: new T.MeshBasicMaterial({ map }),
    stair: stairMaterial(map),
  };
}

export function build({ scene }) {
  let materials;
  const parts = [
    [court, 105, parapet], [court, 66, steps], [cases, 81, exhibit],
    [tripod, 70, fieldCamera], [tablet, 55, key], [tablet, 109, garden],
  ].map(([f, radius, make]) => ({ f, radius, make }));
  return (x, z) => {
    for (const entry of parts) {
      const { f, radius, make } = entry;
      const a = AZADI[0] + f.x, b = AZADI[1] + f.z;
      const near = (x - a) ** 2 + (z - b) ** 2 < radius ** 2;
      if (near && !entry.group) {
        const group = new T.Group(), batch = new Visit();
        materials ??= palette();
        make(batch, group);
        batch.finish(group, materials, make === steps);
        group.name = 'Azadi visit · ' + make.name;
        if (make === garden) {
          group.position.set(AZADI[0], 0, AZADI[1]);
          groundGroup(group, ...AZADI, []);
        } else {
          // Rigid cases and the stairwell sit on the locally level plaza.
          group.position.set(a, height(a, b), b);
          group.rotation.y = f.yaw;
        }
        scene.add(group);
        entry.group = group;
      }
      if (entry.group) entry.group.visible = near;
    }
    if (materials) {
      const sky = scene.userData.sky;
      materials.stair.color.setHex(sky === 'night' ? 0xb5bfdd : sky === 'sunset' ? 0xffdcb9 : 0xffffff);
      materials.label.color.setHex(sky === 'night' ? 0xffddaf : 0xffffff);
    }
    return false;
  };
}
