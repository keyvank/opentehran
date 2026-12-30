import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { datum } from './index.js';
import { renderVenue } from './render.js';

function foundation(root, part, y) {
  const { width, depth, entry } = part.q;
  const base = y - Math.min(...part.corners.map(([a,b]) => height(a,b))) + .1;
  const material = new T.MeshStandardMaterial({ color:0x938a7e, roughness:.85, side:T.DoubleSide });
  const plinth = new T.Mesh(new T.BoxGeometry(width-.012, base, depth-.012), material);
  plinth.position.set(0,-base/2-.012,-depth/2);
  plinth.receiveShadow = true;
  root.add(plinth);
  // Fit the threshold to the existing lane without changing the grade of
  // the carriageway or tilting the room to follow the hillside.
  const x = Math.max(.69-width/2,Math.min(width/2-.69,entry));
  const vertices = [];
  for (const u of [x-.69,x+.69]) {
    const [a,b] = part.world([u,1.2]);
    vertices.push(u,-.006,.002, u,height(a,b)+.16-y,1.2, u,-base,1.2, u,-base,.002);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setIndex([0,1,5,0,5,4,0,3,2,0,2,1,4,5,6,4,6,7,1,2,6,1,6,5]);
  g.computeVertexNormals();
  const ramp = new T.Mesh(g,material);
  ramp.receiveShadow = true;
  root.add(ramp);
}

export function stream(game, parts) {
  const loaded = new Map(), pending = new Map();
  async function add(part) {
    const {x,z,angle,id} = part.q;
    const module = await import(`./${id}.js`);
    const root = await renderVenue(module);
    const y = datum(part,height);
    foundation(root,part,y);
    root.rotation.y = -angle;
    root.position.set(x,y,z);
    root.name = module.venue.name;
    root.visible = false;
    loaded.set(part,root);
    game.scene.add(root);
    game.dirty = true;
  }
  function load(part) {
    if (loaded.has(part)) return;
    if (!pending.has(part)) pending.set(part,add(part).finally(() => pending.delete(part)));
    return pending.get(part);
  }
  const tick = (x,z,time) => {
    for (const [part,root] of loaded) {
      const distance = Math.hypot(part.q.x-x,part.q.z-z);
      if (distance > 850 && !game.loading) {
        root.removeFromParent();
        root.traverse(m => m.geometry?.dispose());
        root.children.at(-1)?.material.dispose(); // plinth and ramp share a material
        loaded.delete(part);
        continue;
      }
      root.visible = distance < 172;
      if (root.visible) root.userData.tick?.(time,game.scene.userData.sky === 'night');
    }
    return false;
  };
  tick.prepare = async ([x,z]) => {
    // prepare runs on jumps and 384 m cell crossings. Include every view
    // that can enter the draw distance anywhere inside the target cell.
    const cx = Math.floor(x/384)*384+192, cz = Math.floor(z/384)*384+192;
    const near = parts.filter(({q}) => Math.max(Math.abs(q.x-cx),Math.abs(q.z-cz)) < 380);
    await Promise.all(near.map(load));
  };
  return tick;
}
