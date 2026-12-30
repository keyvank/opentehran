import * as T from '../vendor/three.module.min.js';

// One linear mask for the whole city. At street scale a texel is 5.5 cm;
// the second, rotated sample resolves about 1 cm of aggregate.
function weatherMap() {
  const size = 512, edge = size - 1, data = new Uint8Array(size * size * 4);
  const pixel = (x, y) => 4 * ((y & edge) * size + (x & edge));
  let seed = 0x5448524e;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // R: overlapping islands of oxidised binder and dust. Wrap the lattice
  // and all the brushwork below, so even a saw cut can cross the tile edge.
  function field(step) {
    const n = size / step, mask = n - 1;
    const grid = Float32Array.from({ length: n * n }, random);
    return (x, y) => {
      const u = x / step, v = y / step, i = u | 0, j = v | 0;
      const a = j * n, b = ((j + 1) & mask) * n, k = (i + 1) & mask;
      const s = u - i, t = v - j;
      return (grid[a + i] * (1 - s) + grid[a + k] * s) * (1 - t) +
        (grid[b + i] * (1 - s) + grid[b + k] * s) * t;
    };
  }
  const bloom = field(128), scuff = field(32), fines = field(8);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const p = pixel(x, y);
    data[p] = 116 * bloom(x, y) + 72 * scuff(x, y) + 47 * fines(x, y) + 20 * random();
    const grit = random();
    data[p + 1] = 255 * grit * grit; // G: scattered pale mineral chips
  }

  // B: short utility reinstatements of different ages. Keep a ragged bead
  // of dark bitumen along the saw cut rather than a clean rectangular decal.
  for (let i = 0; i < 18; i++) {
    const x = Math.floor(random() * size), y = Math.floor(random() * size);
    const a = (i % 2) * Math.PI / 2 + (random() - 0.5) * 0.29;
    const c = Math.cos(a), s = Math.sin(a);
    const l = 10 + 23 * random(), w = 4 + 8 * random(), r = Math.ceil(l + w + 2);
    const fresh = 85 + 160 * random();
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) {
      const p = pixel(x + u, y + v);
      const d = Math.max(Math.abs(u * c + v * s) - l, Math.abs(v * c - u * s) - w)
        + (data[p + 1] - 85) / 180;
      if (d < 0) data[p + 2] = fresh;
      if (Math.abs(d) < 1) data[p + 3] = (1 - Math.abs(d)) * (110 + random() * 110);
    }
  }

  // A: thin, tapering pours of crack sealant, with occasional short forks.
  function seal(x, y, heading, length, strength) {
    let a = heading;
    for (let j = 0; j < length; j++) {
      if (j % 6 === 0) a = heading + (random() - 0.5) * 1.4;
      if (j === 28 && length > 48)
        seal(x, y, a + 0.9, 12 + random() * 20, strength * 0.68);
      const fade = strength * Math.min(1, j / 9, (length - j) / 12);
      const left = Math.floor(x), top = Math.floor(y);
      for (let v = top; v <= top + 1; v++) for (let u = left; u <= left + 1; u++) {
        const p = pixel(u, v) + 3;
        const coverage = 1 - (u - x) ** 2 - (v - y) ** 2;
        data[p] = Math.max(data[p], fade * coverage);
      }
      x += Math.cos(a) + random() * 0.5 - 0.25;
      y += Math.sin(a) + random() * 0.5 - 0.25;
    }
  }
  for (let i = 0; i < 19; i++)
    seal(random() * size, random() * size, random() * 6.28, 29 + random() * 83, 145 + random() * 110);

  const tex = new T.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function finish(shader, map, tint) {
  shader.uniforms.pavementWear = { value: map };
  shader.vertexShader = 'varying vec4 vPavementUV;\n' + shader.vertexShader.replace(
    '#include <uv_vertex>', `#include <uv_vertex>
    vec2 pavingXZ = (modelMatrix * vec4(position, 1.)).xz;
    vPavementUV.xy = mat2(.035, .004, -.004, .035) * pavingXZ;
    vPavementUV.zw = mat2(.148, -.107, .107, .148) * pavingXZ;`);
  shader.fragmentShader = 'varying vec4 vPavementUV; uniform sampler2D pavementWear;\n' +
    shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    vec4 pavement = texture2D(pavementWear, vPavementUV.xy);
    ${tint}`);
}

// Keep separate hooks: expressways.cuttings keys each program by the source
// of the previous hook. Chain the existing photographic cracks and leave the
// begin_vertex / clipping_planes_fragment anchors available to the trench mask.
export function pavementMaterials(mats) {
  const map = weatherMap();
  const { street, lanePaving } = mats;
  const asphalt = street.onBeforeCompile;
  street.onBeforeCompile = (shader, renderer) => {
    asphalt.call(street, shader, renderer);
    finish(shader, map, `
      vec2 chips = texture2D(pavementWear, vPavementUV.zw).rg;
      float dust = clamp(1.65 * pavement.r + .85 * chips.r - .75, 0., 1.);
      vec3 exposed = mix(vec3(.68, .77, .87), vec3(1.36, 1.23, 1.06), dust);
      vec3 binder = mix(exposed, vec3(.49, .56, .64), pavement.b * (.7 + .3 * chips.r));
      float aggregate = 1. + .31 * (chips.g - .333);
      diffuseColor.rgb *= binder * aggregate * (1. - .57 * pavement.a);
    `);
  };
  street.needsUpdate = true;

  const paving = lanePaving.onBeforeCompile;
  lanePaving.onBeforeCompile = (shader, renderer) => {
    paving.call(lanePaving, shader, renderer);
    finish(shader, map, `
      float chalk = smoothstep(.15, .85, pavement.r + .15 * (pavement.g - .333));
      diffuseColor.rgb *= mix(vec3(.75, .83, .91), vec3(1.43, 1.52, 1.61), chalk);
    `);
  };
  lanePaving.needsUpdate = true;
}
