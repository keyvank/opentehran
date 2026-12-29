import * as T from './vendor/three.module.min.js';
import { mesh, lambert, Batch, AZADI, graphic } from './scenery.js';
import { makeFountain } from './fountain.js';
import { groundGroup } from './terrain.js';
import { miladTower } from './milad.js';

const ROOT = '/assets/azadi/';
const loader = new T.TextureLoader();
const TAU = Math.PI * 2;

async function loadTexture(key) {
  const map = await loader.loadAsync(ROOT + key + '.webp');
  if (key !== 'shadow' && key !== 'normal') map.colorSpace = T.SRGBColorSpace;
  if (key !== 'shadow' && key !== 'cedar') map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 6;
  return [key, map];
}

// Each material group is one indexed draw. Baked lighting is interpolated
// in linear space; it includes occlusion inside the recessed diamond vault.
function tower(parent, maps, data) {
  const view = new DataView(data);
  let at = 0;
  for (const key of ['stone', 'strips', 'mosaic', 'faience', 'glass']) {
    const n = view.getUint32(at, true);
    at += 4;
    const pos = new Float32Array(n * 3),
      uv = new Float32Array(n * 2),
      light = new Float32Array(n * 3);
    const idx = new Uint16Array(n * 1.5);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++, at += 2) pos[3 * i + j] = view.getInt16(at, true) / 700;
      for (let j = 0; j < 2; j++, at += 2) uv[2 * i + j] = view.getInt16(at, true) / 680;
      if (i % 4 === 0) idx.set([i, i + 1, i + 2, i, i + 2, i + 3], i * 1.5);
    }
    for (let i = 0; i < n * 3; i++) light[i] = (view.getUint8(at++) / 145) ** 2;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.BufferAttribute(uv, 2));
    g.setAttribute('color', new T.BufferAttribute(light, 3));
    g.setIndex(new T.BufferAttribute(idx, 1));
    const mat = new T.MeshBasicMaterial({
      map: maps[key] || null,
      vertexColors: true,
      color: key === 'glass' ? 0x0d2937 : 0xffffff,
      side: T.DoubleSide,
    });
    const m = mesh(parent, g, mat, 0, 0.071);
    m.userData.illumination = [
      mat.color.clone(),
      new T.Color(key === 'glass' ? 0xffc258 : key === 'stone' ? 0x93bdff : 0x55ffe9),
    ];
    m.receiveShadow = false;
    m.layers.enable(1);
  }
}

// Real path network, with the ground light field shared across every lawn
// and paving joint. The texture's red channel encodes ambient visibility.
function ground(parent, maps, lawns, mats) {
  const stone = new T.MeshStandardMaterial({
    map: maps.paving,
    normalMap: maps.normal,
    normalScale: new T.Vector2(0.36, 0.36),
    roughness: 0.72,
    color: 0xdfdfdf,
    envMapIntensity: 0.35,
  });
  const grass = lambert(0xbafb96, mats.grass.map);
  grass.color.multiplyScalar(2.8);
  for (const [mat, lawn] of [
    [stone, false],
    [grass, true],
  ]) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.lightField = { value: maps.shadow };
      shader.uniforms.grain = { value: maps.strips };
      shader.vertexShader =
        'varying vec2 site;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n site=position.xz;',
        );
      shader.fragmentShader =
        'varying vec2 site; uniform sampler2D lightField, grain;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        vec2 visible=texture2D(lightField,site*vec2(1.,-1.)/128.+.5).rg;
        vec3 shade=mix(vec3(.29,.385,.56),vec3(1.),visible.g);
        float stain=texture2D(grain,site/vec2(19.,33.)).g;
        diffuseColor.rgb*=shade*visible.r*(.79+.31*stain);
        ${
          lawn
            ? `float patchiness=texture2D(map,site*.046).g;
               float irrigation=texture2D(map,site*.019+vec2(.13,.61)).g;
               float blades=texture2D(map,site*.87).g;
               diffuseColor.rgb*=vec3(.74,1.02,.85)*(.54+patchiness*2.85+1.23*blades);
               diffuseColor.rgb*=mix(vec3(1.34,.9,.72),vec3(.82,1.,.86),smoothstep(.05,.24,irrigation));`
            : `
          float band=abs(abs(site.y+site.x*.021)-.8);
          if (band<.32 && abs(site.x)<147.) diffuseColor.rgb*=vec3(.18,.22,.26);`
        }
      `,
        );
    };
    mat.customProgramCacheKey = () => (lawn ? 'lawn' : 'plaza');
  }
  function surface(polys, y, mat, repeat) {
    const points = [],
      indices = [],
      uv = [];
    for (const poly of polys) {
      const start = points.length / 3;
      const ring = poly.map((p) => new T.Vector2(...p));
      for (const [a, b, c] of T.ShapeUtils.triangulateShape(ring, []))
        indices.push(start + a, start + c, start + b);
      for (const p of ring) {
        points.push(p.x, y, p.y);
        uv.push((p.x - 0.021 * p.y) / repeat, (p.y + 0.021 * p.x) / repeat);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setIndex(indices);
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    mesh(parent, geo, mat);
  }
  const outline = Array.from({ length: 140 }, (_, i) => {
    const t = (i / 140) * TAU;
    return [-46 + 193 * Math.cos(t), 1 + 98 * Math.sin(t)];
  });
  surface([outline], 0.066, stone, 3.8);
  surface(lawns, 0.109, grass, 3.2);
  const batch = new Batch();
  for (const poly of lawns) {
    let a = poly.at(-1);
    for (const b of poly) {
      batch.wall('edging', a, b, 0.066, 0.048, Math.hypot(a[0] - b[0], a[1] - b[1]), 0.12);
      a = b;
    }
  }
  batch.finish(parent);
}

function flagTexture() {
  return graphic(512, 288, (c, w, h) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#009851';
    c.fillRect(0, 0, w, h / 3);
    c.fillStyle = '#ed233a';
    c.fillRect(0, (h * 2) / 3, w, h / 3);
    c.font = '70px serif';
    c.textAlign = 'center';
    c.fillText('☫', w / 2, 168);
    c.fillStyle = 'white';
    c.font = 'bold 11px Vazir';
    for (let j = 0; j <= 11; j++) {
      c.fillText('الله اکبر', j * 46 + 23, 93);
      c.fillText('الله اکبر', j * 46 + 23, 202);
    }
  });
}

function landscaping(parent, maps, mats) {
  const b = new Batch();
  mats.flag = lambert(0xffffff, flagTexture());
  mats.granite = lambert(0x777879, maps.paving);
  mats.limestone = lambert(0xfaf5eb, maps.stone);
  const bench = (x, z, turn = false) => {
    const block = (k, a, y, w, h, d) =>
      b.box(k, x + (turn ? 0 : a), y, z + (turn ? a : 0), turn ? d : w, h, turn ? w : d);
    block('limestone', 0, 0.409, 2.1, 0.132, 0.57);
    for (const s of [-1, 1]) block('limestone', s * 0.83, 0.066, 0.22, 0.35, 0.48);
    b.floor('shadow', x, z, turn ? 1.1 : 2.9, turn ? 2.9 : 1.1, 0.092);
  };
  for (const s of [-1, 1]) {
    for (const x of [-215, -189, -156, -121, -89, -72, 53, 76, 101, 119])
      bench(x, 0.3 - 0.022 * x + s * 9.3);
    for (const z of [-38, 38, -56, 56, -72, 72]) bench(s * 3, z, true);
    // Broad raised lips either side of the west pool.
    b.box('limestone', -45, 0.295, s * 15.3 + 1, 36, 0.132, 0.78);
    b.box('granite', -45, 0.067, s * 15.3 + 1, 36, 0.228, 0.81);
  }
  // Leaving the main sightlines open is characteristic of this square.
  const cedars = [
    [-81, -20, 8],
    [-104, 27, 6],
    [-46, -31, 5.7],
    [53, 20, 7],
    [92, -38, 8.5],
    [22, 57, 6.8],
    [-62, 63, 8.5],
  ];
  for (const [x, z, h] of cedars) b.tree(x, z, h, 'cedar', 0.099);
  // Keep the outer planting below the sight line from the ring road,
  // with breaks for the radial approaches and the flag standards.
  for (let i = 0; i < 164; i++) {
    const a = (TAU * i) / 164;
    if (Math.abs(Math.cos(a)) < 0.095 || Math.abs(Math.sin(a)) < 0.16 || i % 9 === 0) continue;
    const x = -46 + Math.cos(a) * 184,
      z = 1 + Math.sin(a) * 94;
    b.tree(x, z, 0.92 + 0.23 * Math.cos(i * 13.4), 'hedge', 0.085);
  }
  for (const [x, z] of [
    [85, 14],
    [85, -17],
    [110, 15],
    [110, -19],
    [-86, 19],
    [-88, -16],
    [-51, 21],
    [-50, -20],
  ]) {
    for (let i = 0; i < 4; i++) b.tree(x + i * 1.07, z, 1.57 + 0.07 * Math.sin(i), 'hedge', 0.093);
  }
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * TAU;
    if (Math.abs(Math.cos(a)) < 0.08 || Math.abs(Math.sin(a)) < 0.1) continue;
    const x = -46 + Math.cos(a) * (242 + 7 * Math.sin(i * 3)),
      z = 4 + Math.sin(a) * (133 + 6 * Math.cos(i));
    b.tree(x, z, 10 + Math.sin(i * 9.7) * 3.2, i % 5 === 1 ? 'cypress' : 'plane');
  }
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * TAU;
    const x = -46 + Math.cos(a) * 190,
      z = 1 + Math.sin(a) * 96;
    b.box('metal', x, 0.05, z, 0.12, 12, 0.12);
    b.box('metal', x, 0.05, z, 0.33, 1.5, 0.33);
    if (i % 2 === 0) {
      for (let k = 0; k < 5; k++) {
        b.box('metal', x + (k - 2) * 0.49, 12, z, 0.48, 0.29, 0.43);
        b.box('light', x + (k - 2) * 0.49, 11.96, z, 0.42, 0.09, 0.38);
      }
    } else {
      // Small folds, with a consistent wind direction around the ring.
      for (let k = 0; k < 12; k++) {
        const corner = (u, h) => [
          x + 3.8 * u,
          9.52 + 2.25 * h - 0.58 * u + 0.08 * Math.sin(u * 11),
          z + 0.34 * Math.sin(10 * u + 0.4 * h),
        ];
        b.quad(
          'flag',
          corner(k / 12, 0),
          corner((k + 1) / 12, 0),
          corner((k + 1) / 12, 1),
          corner(k / 12, 1),
          1 / 12,
          1,
          k / 12,
        );
      }
    }
  }
  const surroundings = new T.Group();
  b.finish(surroundings);
  groundGroup(surroundings, ...AZADI, []);
  parent.add(surroundings);
  for (const child of surroundings.children) {
    if (child.material === mats.flag) child.layers.enable(1);
  }
}

export async function landmarks(scene, { mats }, software) {
  const needle = miladTower(scene);
  const plaza = new T.Group();
  scene.add(plaza);
  plaza.position.set(AZADI[0], 0, AZADI[1]);
  const [buf, lawns, textures] = await Promise.all([
    fetch(ROOT + 'tower.bin').then((r) => r.arrayBuffer()),
    fetch(ROOT + 'lawns.json').then((r) => r.json()),
    Promise.all(['stone', 'strips', 'mosaic', 'faience', 'shadow', 'paving', 'normal'].map(loadTexture)),
  ]);
  const maps = Object.fromEntries(textures);
  mats.rippleNormal = maps.normal;
  mats.edging = lambert(0x918778, maps.stone);
  tower(plaza, maps, buf);
  ground(plaza, maps, lawns, mats);
  landscaping(plaza, maps, mats);
  const fountain = makeFountain(plaza, maps, software);
  let lit;
  return (x, z, renderer, camera, time, rise) => {
    const night = scene.userData.sky === 'night';
    if (lit !== night) {
      lit = night;
      for (const m of plaza.children)
        if (m.userData.illumination) m.material.color.copy(m.userData.illumination[+night]);
    }
    plaza.visible = Math.hypot(x - AZADI[0], z - AZADI[1]) < 670;
    needle(x, z, camera, time, rise);
    if (plaza.visible) fountain(scene, renderer, camera, time);
  };
}
