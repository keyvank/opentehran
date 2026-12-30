import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { pedestrians } from '../pedestrians.js';
import { bounds, quarters } from './ekbatan-plan.js';
import { Draw, palette } from './ekbatan-kit.js';
import { blocks } from './ekbatan-housing.js';
import { market, mall, mosque } from './ekbatan-retail.js';
import { grounds } from './ekbatan-sports.js';

const painters = { steps: blocks, duplex: blocks, market, mall, mosque, sport: grounds };

function footpaths() {
  const paths = [
    [-8356,-555,-8281,-555,0.14], [-8341,-552,-8290,-552,0.14],
    [-8258,-644,-8258,-567,0.14], [-8260,-561,-8241,-561,0.14],
    [-8278,-495,-8278,-543,0.14], [-8272,-505,-8272,-535,0.14],
    [-8294,-657,-8204,-657,0.15], [-8260,-660,-8230,-660,0.15],
  ];
  for (const q of quarters) {
    if (q.type === 'market') {
      for (const i of [-1,0,1]) {
        const x = q.x+1.16*i, t = q.d/2 - 2;
        paths.push([x,q.z-t,x,q.z+t,0.12]);
      }
    }
    for (const g of q.gardens) {
      if (g.style === 'play') continue;
      const z = g.z+g.d/2-2;
      paths.push([g.x-g.w/2+4,z,g.x+g.w/2-4,z,0.09]);
    }
  }
  return paths;
}

// Two interleaved sets of water columns, sharing one instanced draw.
function jets(parent, pool) {
  const count = 18, y = height(pool.x,pool.z) + 0.7;
  const spray = new T.InstancedMesh(new T.CylinderGeometry(0.026,0.062,1,6),
    new T.MeshBasicMaterial({ color: 0xbfeff4 }), count);
  const matrix = new T.Matrix4();
  spray.position.set(pool.x,y,pool.z);
  spray.boundingSphere = new T.Sphere(new T.Vector3(0,2,0),5);
  parent.add(spray);
  return time => {
    for (let i = 0; i < count; i++) {
      const a = i * 2 * Math.PI / count;
      const r = i%2 ? 3.13 : 1.76;
      const h = (i%2 ? 1.33 : 2.1) + 0.78*Math.sin(3*a+time*0.0026);
      matrix.makeScale(1,h,1).setPosition(r*Math.cos(a),h/2,r*Math.sin(a));
      spray.setMatrixAt(i,matrix);
    }
    spray.instanceMatrix.needsUpdate = true;
  };
}

export function build({ scene, software }) {
  const cells = quarters.map(q => ({ q }));
  const root = new T.Group();
  root.name = 'Ekbatan · شهرک اکباتان';
  const people = new T.Group();
  root.add(people);
  let kit, walkers, loadingPeople;
  // The regional loader keeps the updater for subsequent visits. Bound the
  // geometry cache even after crossing several districts on the same drive.
  function release(cell, name) {
    const group = cell[name];
    if (!group) return;
    root.remove(group);
    group.traverse(mesh => {
      mesh.geometry?.dispose();
      if (mesh.isInstancedMesh) {
        mesh.material.dispose(); // local spray, not a shared ground material
        mesh.dispose();
      }
    });
    cell[name] = null;
    if (name === 'walk') cell.animate = null;
  }
  function layer(cell, detail) {
    const {q} = cell;
    const layer = new T.Group(), b = new Draw(kit);
    layer.name = `${q.type} ${q.name} · ${detail ? 'walk' : 'shell'}`;
    painters[q.type](b,q,detail);
    b.finish(layer,!detail);
    if (q.type === 'mall' && detail) cell.animate = jets(layer,q.pool);
    root.add(layer);
    return layer;
  }
  return (x,z,time) => {
    const reach = software ? 360 : 460;
    if (x < bounds[0]-reach || z < bounds[1]-reach || x > bounds[2]+reach || z > bounds[3]+reach) {
      root.visible = false;
      if (kit && (x < bounds[0]-960 || z < bounds[1]-960 || x > bounds[2]+960 || z > bounds[3]+960)) {
        for (const cell of cells) {
          release(cell,'walk');
          release(cell,'shell');
        }
        kit.material.map.dispose();
        kit.material.emissiveMap.dispose();
        kit.material.dispose();
        kit = null;
      }
      return false;
    }
    let active = false, moving = false;
    for (const cell of cells) {
      const {q} = cell;
      const distance = Math.hypot(x-q.x,z-q.z) - q.radius;
      if (distance > 360 && cell.walk) release(cell,'walk');
      if (distance > reach + 310 && cell.shell) release(cell,'shell');
      if (cell.shell) cell.shell.visible = distance < reach;
      if (cell.walk) cell.walk.visible = false;
      if (distance >= reach) continue;
      if (!kit) {
        kit = palette();
        if (!root.parent) scene.add(root);
      }
      active = true;
      cell.shell ??= layer(cell,false);
      if (distance > (software ? 72 : 113)) continue;
      cell.walk ??= layer(cell,true);
      cell.walk.visible = true;
      if (cell.animate && Math.hypot(x-q.pool.x,z-q.pool.z) < 112) {
        cell.animate(time);
        moving = true;
      }
    }
    root.visible = active;
    if (active) {
      const sky = scene.userData.sky;
      kit.material.emissiveIntensity = sky === 'night' ? 1.16 : sky === 'sunset' ? 0.46 : 0.11;
      if (typeof window !== 'undefined' && !loadingPeople) {
        loadingPeople = pedestrians(people,[],footpaths(),[0,0]).then(update => {
          walkers = update;
        }).catch(() => { /* An unavailable pedestrian skin should not hide the district. */ });
      }
      if (walkers) {
        walkers(x,z,time);
        moving ||= people.children.some(m => m.visible && m.count > 0);
      }
    }
    return moving;
  };
}
