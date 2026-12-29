import * as T from './vendor/three.module.min.js';
import { height } from './terrain.js';
import { treeModel } from './grove-model.js';

const loader = new T.TextureLoader();

// Use two crossed, low-frequency samples of the existing grain for the
// olive and cream islands where the outer bark of a chenar has peeled.
// Model-space coordinates keep plates continuous across forks and UV seams.
function planeBark(wood) {
  const bark = wood.clone();
  bark.normalScale.set(0.39, 0.39);
  bark.onBeforeCompile = (shader) => {
    shader.vertexShader = 'varying vec4 vPlate;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vPlate.xyz = position;
       vPlate.xz += fract(instanceMatrix[3].xz * .071) * 7.;
       vPlate.w = smoothstep(.05, 2.1, position.y) *
                  (1. - smoothstep(1.1, 3.6, length(position.xz)));`,
    );
    shader.fragmentShader = 'varying vec4 vPlate;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
       vec2 p = vPlate.xz + vPlate.y * vec2(.64, -.71);
       vec2 q = vPlate.zx + vPlate.y * vec2(.87, .48);
       float plate = textureLod(map, p * .41, 4.6).g * .59
                   + textureLod(map, q * .74, 3.9).g * .41
                   + .046 * (diffuseColor.g - .1);
       vec3 under = mix(vec3(.077, .081, .058), vec3(.201, .199, .141),
                        smoothstep(.085, .094, plate));
       under = mix(under, vec3(.40, .362, .267), smoothstep(.115, .121, plate));
       diffuseColor.rgb = mix(diffuseColor.rgb, .4 * diffuseColor.rgb + under, vPlate.w);`,
    );
  };
  return bark;
}

// Thin leaves transmit some light from behind. Use the actual, shadowed
// incident light so the crown darkens along with the street at dusk.
const thinLeaf = T.ShaderChunk.lights_lambert_pars_fragment.replace(
  'float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',
  `float facing = dot(geometryNormal, directLight.direction);
   float dotNL = .16 + max(.84 * facing, -.44 * facing);`,
);
function foliage(map, colour, clock) {
  const leaves = new T.MeshLambertMaterial({
    map,
    side: T.DoubleSide,
    alphaTest: 0.32,
    vertexColors: true,
    color: new T.Color(...colour),
  });
  leaves.onBeforeCompile = (shader) => {
    shader.uniforms.wind = clock;
    // A front travels along the avenue. Project into each rotated instance
    // so neighbours bend the same way. Flutter only the free ends.
    shader.vertexShader = 'uniform float wind;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vec2 breeze = vec2(.88, .47);
       float gust = sin(wind * .87 - dot(instanceMatrix[3].xz, breeze) * .14);
       vec2 along = vec2(dot(instanceMatrix[0].xz, breeze),
                         dot(instanceMatrix[2].xz, breeze)) / instanceMatrix[1].y;
       float flutter = sin(wind * 2.7 + dot(position, vec3(.94, 1.24, 1.76)) + gust);
       transformed.xz += uv.y * ((.033 + .004 * position.y) * gust * along
                       + .021 * flutter * vec2(-along.y, along.x));
       transformed.y += .017 * uv.y * uv.y * flutter;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_lambert_pars_fragment>', thinLeaf);
  };
  return leaves;
}

// Colour multipliers are linear, applied to the already green spray maps.
const profiles = {
  oak: [2, [0.92, 1, 0.77]],
  ash: [3, [0.97, 1.04, 0.86]],
  cypress: [4, [0.34, 0.65, 1.08]],
  cedar: [4, [0.38, 0.79, 1.94]],
  hedge: [2, [0.69, 0.92, 0.78]],
};
function noise(x, z) {
  const n = Math.sin(12.9898 * x + 78.233 * z) * 43758.5453;
  return n - Math.floor(n);
}
const nearest = (a, b) => a.d2 - b.d2;

export async function grove(scene, software) {
  const textures = await Promise.all(
    ['bark-color', 'bark-normal', 'oak-spray', 'ash-spray', 'pine-spray'].map((key) =>
      loader.loadAsync('/assets/azadi/' + key + '.webp'),
    ),
  );
  for (const [i, t] of textures.entries()) {
    if (i !== 1) t.colorSpace = T.SRGBColorSpace;
    if (i < 2) t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 4;
  }
  const clock = { value: 0 };
  const wood = new T.MeshStandardMaterial({
    map: textures[0],
    normalMap: textures[1],
    roughness: 1,
    normalScale: new T.Vector2(0.64, 0.64),
    vertexColors: true,
  });
  const mottled = planeBark(wood),
    layers = new Map();
  for (const [id, [map, tint]] of Object.entries(profiles)) {
    const leaves = foliage(textures[map], tint, clock),
      plane = id === 'oak' || id === 'ash';
    function batch(near) {
      const limit = near ? 128 : 768;
      const meshes = [];
      for (const [n, geo] of treeModel(id, near).entries()) {
        if (!geo) continue;
        const material = n ? leaves : plane && near ? mottled : wood;
        const m = new T.InstancedMesh(geo, material, limit);
        m.frustumCulled = false;
        m.count = 0;
        m.receiveShadow = true;
        m.castShadow = near;
        m.name = id + (n ? ' foliage' : ' limbs');
        m.layers.enable(1);
        m.instanceMatrix.setUsage(T.DynamicDrawUsage);
        scene.add(m);
        meshes.push(m);
      }
      return { meshes, items: [], limit, plane, near, leaves };
    }
    layers.set(id, { near: batch(true), far: batch(false) });
  }

  const temp = new T.Object3D(),
    origin = new T.Vector3(),
    bark = new T.Color(),
    leaf = new T.Color(),
    pool = [];
  function fill({ meshes, items, limit, plane, near, leaves }) {
    const count = Math.min(items.length, limit);
    for (let i = 0; i < count; i++) {
      const { x, z, h, base } = items[i],
        habit = noise(x + 19, z),
        age = noise(z, x + 7),
        size = h * 0.095;
      temp.position.set(x, base + height(x, z), z);
      temp.rotation.set(
        plane ? (habit - 0.5) * 0.076 : 0,
        (x + z) * 7.89 + 5.3 * age,
        plane ? (age - 0.5) * 0.061 : 0,
      );
      temp.scale.set(size * (0.82 + 0.28 * habit), size, size * (0.79 + 0.29 * age));
      temp.updateMatrix();

      // Late-summer greens with a few ochre crowns. Vary exposure across a
      // whole block as well as tree by tree. Evergreens keep cooler tips.
      const light = 0.89 + 0.31 * noise(x, z - 11);
      if (plane) {
        const dry = 0.5 + 0.25 * Math.sin(x * 0.037) + 0.25 * Math.sin(z * 0.052 + x * 0.019),
          gold = (0.68 * age + 0.32 * dry) ** 4;
        leaf.setRGB(0.77 + 0.22 * dry + 1.79 * gold, 1.03 - 0.22 * gold, 1 - 0.55 * gold);
      } else {
        leaf.setRGB(0.78 + 0.32 * age, 0.94 + 0.1 * age, 1.21 - 0.47 * age);
      }
      leaf.multiplyScalar(light);
      const grain = (0.92 + habit * 0.2) * (plane && !near ? 1.41 : 1);
      bark.setRGB(grain, grain * 0.98, grain * 0.95);
      for (const m of meshes) {
        m.setMatrixAt(i, temp.matrix);
        m.setColorAt(i, m.material === leaves ? leaf : bark);
      }
    }
    for (const m of meshes) {
      m.count = count;
      m.visible = count > 0;
      if (!count) continue;
      for (const attr of [m.instanceMatrix, m.instanceColor]) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, count * attr.itemSize);
        attr.needsUpdate = true;
      }
    }
  }

  const radius2 = (software ? 244 : 418) ** 2,
    near2 = (software ? 32 : 59) ** 2;
  let lastX = Infinity,
    lastZ = Infinity;
  return (x, z, time, force) => {
    clock.value = time * 0.001;
    if (!force && Math.hypot(x - lastX, z - lastZ) < 3.5) return;
    lastX = x;
    lastZ = z;
    let used = 0;
    for (const { near, far } of layers.values()) near.items.length = far.items.length = 0;
    scene.traverseVisible((group) => {
      if (!group.userData.trees) return;
      group.getWorldPosition(origin);
      for (const [u, v, h, key, base = 0] of group.userData.trees) {
        const a = u + origin.x,
          b = v + origin.z,
          d2 = (x - a) ** 2 + (z - b) ** 2;
        if (d2 > radius2 || !(h > 0)) continue;
        // 'plane' uses the broad oak spray or the finer ash spray. Keep this
        // choice tied to the planting site through LOD and streaming changes.
        const layer = layers.get(key === 'pine' ? 'cedar' : key) ??
          layers.get(noise(a, b) < 0.37 ? 'ash' : 'oak');
        const item = (pool[used++] ??= {});
        item.x = a;
        item.z = b;
        item.h = h;
        item.base = base;
        item.d2 = d2;
        const close = d2 < (key === 'hedge' ? 13 ** 2 : near2);
        (close ? layer.near : layer.far).items.push(item);
      }
    });
    for (const { near, far } of layers.values()) {
      // A dense new park must not displace a tree beside the viewer just
      // because its group streamed first. Sort only on budget overflow.
      if (near.items.length > near.limit) {
        near.items.sort(nearest);
        for (let i = near.limit; i < near.items.length; i++) far.items.push(near.items[i]);
      }
      if (far.items.length > far.limit) far.items.sort(nearest);
      fill(near);
      fill(far);
    }
  };
}
