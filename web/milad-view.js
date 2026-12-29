import * as T from './vendor/three.module.min.js';
import { height } from './terrain.js';
import { mats, mesh } from './scenery.js';
import { milad } from './milad-plan.js';

// Extend the view beyond the nine detailed street cells only while aloft.
// The terrain, satellite image, road ribbons and instanced blocks all use
// the same metre grid as the player on the observation deck.
function backdrop(parent, texture) {
  const land = new T.PlaneGeometry(12160, 12160, 190, 190);
  land.rotateX(-Math.PI / 2);
  const p = land.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - 2240, z = p.getZ(i) - 4960;
    p.setXYZ(i, x, height(x, z) - 1.8, z);
  }
  land.computeVertexNormals();
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return mesh(parent, land, new T.MeshLambertMaterial({ map: texture, color: 0xd5d9de }));
}

function skyline(parent, data) {
  const n = data.byteLength / 8;
  const box = new T.BoxGeometry(1, 1, 1);
  const wall = mats.wall0.clone();
  wall.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vec2 count=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
      count.x=mix(count.x,length(instanceMatrix[2].xyz),abs(normal.x));
      count=max(vec2(.25),floor(count/3.2)*.25);
      vMapUv=uv*count;
      vEmissiveMapUv=vMapUv;
    `);
  };
  const roof = new T.MeshLambertMaterial({ color: 0xb9ac9f });
  const blocks = new T.InstancedMesh(box, [wall, wall, roof, roof, wall, wall], n);
  const matrix = new T.Matrix4(), tint = new T.Color();
  for (let i = 0; i < n; i++) {
    const p = i * 8, x = data.getInt16(p, true), z = data.getInt16(p + 2, true);
    const w = data.getUint8(p + 4), d = data.getUint8(p + 5), h = data.getUint8(p + 6);
    matrix.makeScale(w, h + 6, d);
    matrix.setPosition(x, height(x, z) + h / 2 - 3, z);
    blocks.setMatrixAt(i, matrix);
    tint.setHex([0xfff9f4, 0xcbb8a4, 0xdbcac6, 0xd8dce2][data.getUint8(p + 7)]);
    blocks.setColorAt(i, tint);
  }
  parent.add(blocks);
  return wall;
}

function roads(parent, network) {
  const positions = [], lights = [];
  for (const r of network.values()) {
    if (!r.major || r.tunnel) continue;
    const line = r.line, w = r.lanes * 1.74 + 1;
    for (let i = 0; i + 5 < line.length; i += 3) {
      const x = line[i] / 10, z = line[i + 1] / 10;
      const d = Math.hypot(x - milad[0], z - milad[1]);
      if (d < 515 || d > 5700) continue;
      const a = line[i + 3] / 10, b = line[i + 4] / 10;
      const l = Math.hypot(a - x, b - z) || 1;
      const u = w * (z - b) / l, v = w * (a - x) / l;
      const y = height(x, z) + Math.max(0, line[i + 2] / 100) + 1;
      const h = height(a, b) + Math.max(0, line[i + 5] / 100) + 1;
      positions.push(x + u, y, z + v, a + u, h, b + v, a - u, h, b - v,
        x + u, y, z + v, a - u, h, b - v, x - u, y, z - v);
      if (i % 9 === 0) lights.push(x - u, y + 6.5, z - v);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  const road = mesh(parent, g, new T.MeshBasicMaterial({ color: 0x746e6b, side: T.DoubleSide }));
  const l = new T.BufferGeometry();
  l.setAttribute('position', new T.Float32BufferAttribute(lights, 3));
  const lamps = new T.Points(l, new T.PointsMaterial({ size: 2.7, color: 0xffc079 }));
  parent.add(lamps);
  return sky => {
    road.material.color.setHex(sky === 'night' ? 0x222234 : sky === 'day' ? 0x746e6b : 0x674f45);
    lamps.visible = sky !== 'day';
  };
}

export function miladPanorama(game) {
  const group = new T.Group();
  group.visible = false;
  game.scene.add(group);
  let wall, loading, updateRoads;
  async function load() {
    const [texture, response] = await Promise.all([
      new T.TextureLoader().loadAsync('/assets/milad-ground.webp'),
      fetch('/assets/milad-view.bin'),
    ]);
    if (!response.ok) throw Error('Missing Milad skyline');
    const data = await response.arrayBuffer();
    backdrop(group, texture);
    wall = skyline(group, new DataView(data));
    updateRoads = roads(group, game.expressways.roads);
    game.dirty = true;
  }
  return (rise, preload) => {
    if (preload && !loading) loading = load().catch(e => console.warn(e));
    const scale = Math.min(1, Math.max(0, rise / 85));
    group.visible = scale > 0;
    // At altitude the 3 km street terrain would cover the satellite texture.
    // Only switch once the larger draped mesh is ready to replace it.
    mats.ground.visible = !wall || rise < 8;
    const far = 2000 + 5000 * scale;
    if (game.camera.far !== far) {
      game.camera.far = far;
      game.camera.updateProjectionMatrix();
    }
    game.mountains.scale.setScalar(1 + 3.1 * scale);
    if (!group.visible) return;
    game.mountains.position.y = height(...milad) + 291 * scale;
    game.scene.fog.density = 0.0042 * (1 - scale) + 0.000315 * scale;
    if (wall) wall.emissiveIntensity = mats.wall0.emissiveIntensity;
    updateRoads?.(game.scene.userData.sky);
  };
}
