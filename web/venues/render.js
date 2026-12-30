import * as T from '../vendor/three.module.min.js';

// Local metres per repeat, strength of the tangent normals. The colour in a
// model is the finish, not a tint on top of e.g. an already brown photograph.
const finishes = {
  brick: [1.4, 0.95], concrete: [2, 0.74], fabric: [0.271, 0.76],
  metal: [0.43, 0.23], plaster: [1, 0.58], stone: [1.5, 0.44],
  tile: [1.9 * Math.SQRT2, 0.7], wood: [1.83, 0.72],
  solid: [0.52, 0.16], glass: [1], glow: [1],
};
const { abs, sin, cos, min, max, hypot, ceil, PI } = Math;
const vec = (x, y, z) => new T.Vector3(x, y, z);
const X = vec(1, 0, 0), Y = vec(0, 1, 0);

// Indexed streams, one per finish irrespective of the number of colours.
class Part {
  position = [];
  normal = [];
  uv = [];
  color = [];
  index = [];
  vertex(p, n, u, v, color) {
    const i = this.position.length / 3;
    this.position.push(p.x, p.y, p.z);
    this.normal.push(n.x, n.y, n.z);
    this.uv.push(u, v);
    this.color.push(color.r, color.g, color.b);
    return i;
  }
  geometry() {
    const g = new T.BufferGeometry();
    for (const key of ['position', 'normal', 'uv', 'color'])
      g.setAttribute(key, new T.Float32BufferAttribute(this[key], key === 'uv' ? 2 : 3));
    g.setIndex(this.index);
    return g;
  }
}

// Project in the face plane, aligning courses on adjoining pieces. V follows
// the long edge on timber and brushed stock, including the narrow returns.
function face({ part, color, repeat, grain }, a, b, c, d, atlas) {
  const normal = c.clone().sub(a).cross(d.clone().sub(b)).normalize();
  if (!normal.lengthSq()) return;
  let u = abs(normal.y) > 0.999 ? X.clone().projectOnPlane(normal).normalize()
    : vec(normal.z, 0, -normal.x).normalize();
  let v = normal.clone().cross(u);
  if (grain) {
    const dx = c.clone().sub(a), dy = d.clone().sub(b);
    if (abs(dx.dot(u)) + abs(dy.dot(u)) > abs(dx.dot(v)) + abs(dy.dot(v))) [u, v] = [v.negate(), u];
  }
  const i = part.position.length / 3;
  for (const [k, p] of [a, b, c, d].entries())
    part.vertex(p, normal, atlas ? atlas[k][0] : p.dot(u) / repeat, atlas ? atlas[k][1] : p.dot(v) / repeat, color);
  if (!a.equals(b) && !b.equals(c)) part.index.push(i, i + 1, i + 2);
  if (!a.equals(d) && !d.equals(c)) part.index.push(i, i + 2, i + 3);
}

// Sweep a meridian in an orthonormal frame. Keep the seam split for UVs,
// smooth neighbouring profile slopes but preserve ledges, lips and caps.
function sweep({ part, color, repeat, grain }, o, axis, u, profile, n, ratio) {
  n = max(3, Math.round(n));
  const v = axis.clone().cross(u);
  const angles = [], slopes = [];
  let s = 0, t = 0;
  for (let i = 0; i <= n; i++) {
    const a = i === n ? 0 : i * 2 * PI / n;
    const r = u.clone().multiplyScalar(cos(a)).addScaledVector(v, ratio * sin(a));
    if (i) s += r.distanceTo(angles[i - 1].r);
    angles.push({ r, s, normal: u.clone().multiplyScalar(cos(a)).addScaledVector(v, sin(a) / ratio) });
  }
  for (let j = 1; j < profile.length; j++) {
    const [r, h] = profile[j - 1], [R, H] = profile[j];
    slopes.push(new T.Vector2(H - h, r - R).normalize());
  }
  const radius = max(...profile.map(p => p[0]));
  const across = grain && radius * s > 2 * abs(profile.at(-1)[1] - profile[0][1]);
  const ring = (j, slope, flat) => {
    const [r, h] = profile[j], start = part.position.length / 3;
    for (const a of angles) {
      const p = o.clone().addScaledVector(axis, h).addScaledVector(a.r, r);
      const normal = a.normal.clone().multiplyScalar(slope.x).addScaledVector(axis, slope.y).normalize();
      const arc = a.s * radius, length = t + o.dot(axis);
      part.vertex(p, normal, (flat ? p.dot(u) : across ? -length : arc) / repeat,
        (flat ? p.dot(v) : across ? arc : length) / repeat, color);
    }
    return start;
  };
  let shared;
  for (let j = 0; j < slopes.length; j++) {
    const [r, h] = profile[j], [R, H] = profile[j + 1];
    const slope = slopes[j], next = slopes[j + 1];
    if ((!r && !R) || !slope.lengthSq()) {
      shared = undefined;
      continue;
    }
    const flat = abs(slope.x) < 0.001;
    const smooth = next && !flat && abs(next.x) >= 0.001 && slope.dot(next) > 0.69;
    const lo = shared ?? ring(j, slope, flat);
    t += hypot(H - h, R - r);
    const hi = ring(j + 1, smooth ? slope.clone().add(next).normalize() : slope, flat);
    shared = smooth ? hi : undefined;
    for (let i = 0; i < n; i++) {
      if (r) part.index.push(lo + i, lo + i + 1, hi + i + 1);
      if (R) part.index.push(lo + i, hi + i + 1, hi + i);
    }
  }
}

class Builder {
  parts = new Map();
  keys = new Map();
  blocks = [];
  emitters = [];
  finish(key) {
    if (!this.keys.has(key)) {
      const [type, tint] = key.includes(':') ? key.split(':') : ['solid', key];
      if (!this.parts.has(type)) this.parts.set(type, new Part());
      this.keys.set(key, { type, color: new T.Color(tint), part: this.parts.get(type),
        repeat: finishes[type][0], grain: type === 'wood' || type === 'metal' });
    }
    return this.keys.get(key);
  }
  // Keep compact proxies for the local lighting bake, not the triangle soup.
  body(m, x, y, z, w, h, d, round = false) {
    if (m.type === 'glow') this.emitters.push({ x, y, z, w, h, d, color: m.color });
    else if (m.type !== 'glass') this.blocks.push({ x, y, z, w, h, d, round });
  }
  quad(key, A, B, C, D) {
    const m = this.finish(key), points = [A, B, C, D].map(p => vec(...p));
    face(m, ...points);
    const bounds = new T.Box3().setFromPoints(points);
    const c = bounds.getCenter(vec()), size = bounds.getSize(vec());
    if (m.type === 'glow' || min(size.x, size.y, size.z) < 0.01)
      this.body(m, c.x, c.y, c.z, size.x, size.y, size.z);
  }
  floor(key, x, z, w, d, y = 0) {
    const m = this.finish(key), a = x - w / 2, b = z - d / 2;
    face(m, vec(a, y, b + d), vec(a + w, y, b + d), vec(a + w, y, b), vec(a, y, b));
    this.body(m, x, y, z, w, 0, d);
  }
  box(key, x, y, z, w, h, d) {
    const m = this.finish(key), a = x - w / 2, b = z - d / 2;
    const p = [vec(a, y, b), vec(a, y, b + d), vec(a + w, y, b + d), vec(a + w, y, b)];
    const q = p.map(v => vec(v.x, y + h, v.z));
    face(m, ...q);
    face(m, p[3], p[2], p[1], p[0]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      face(m, p[i], p[j], q[j], q[i]);
    }
    this.body(m, x, y + h / 2, z, w, h, d);
  }
  rod(key, A, B, radius, end = radius, n = 7) {
    const m = this.finish(key), a = vec(...A), axis = vec(...B).sub(a);
    const h = axis.length();
    if (!h) return;
    axis.normalize();
    const u = (abs(axis.x) > 0.8 ? Y : X).clone().cross(axis).normalize();
    sweep(m, a, axis, u, [[0, 0], [radius, 0], [end, h], [0, h]], n, 1);
    const steps = max(1, ceil(h / (m.type === 'glow' ? 0.5 : 0.12)));
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps, r = 2 * (radius + (end - radius) * t);
      const p = a.clone().addScaledVector(axis, t * h), l = h / steps;
      this.body(m, p.x, p.y, p.z, max(r, l * abs(axis.x)), max(r, l * abs(axis.y)), max(r, l * abs(axis.z)));
    }
  }
  disc(key, x, z, y, a, b, h, n = 16) {
    this.lathe(key, x, z, y, [[0, 0], [a, 0], [a, h], [0, h]], n, b / a);
  }
  lathe(key, x, z, y, profile, n = 16, ratio = 1) {
    const m = this.finish(key);
    sweep(m, vec(x, y, z), Y, X, profile, n, ratio);
    const diameter = 2 * max(...profile.map(p => p[0]));
    const heights = profile.map(p => p[1]), lo = min(...heights), hi = max(...heights);
    this.body(m, x, y + (lo + hi) / 2, z, diameter, hi - lo, diameter * ratio, true);
  }
  ball(key, x, y, z, rx, ry = rx, rz = rx, n = 10) {
    const profile = [];
    for (let i = 0; i <= 6; i++) profile.push([i === 6 ? 0 : rx * sin(PI * i / 6), -ry * cos(PI * i / 6)]);
    this.lathe(key, x, z, y, profile, n, rz / rx);
  }
}

function volume(bytes, w, h, d, density = false) {
  const map = new T.Data3DTexture(bytes, w, h, d);
  if (density) {
    map.format = T.RGFormat;
    map.generateMipmaps = true;
  }
  map.magFilter = T.LinearFilter;
  map.minFilter = density ? T.LinearMipmapLinearFilter : T.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Draw into one small occupancy grid. Fractional coverage and mip filtering
// give soft contacts even on big, untessellated walls and countertops.
function densityGrid(blocks, origin, size, pitch) {
  const [w, h, d] = size.toArray().map(x => Math.round(x / pitch));
  const cells = new Uint8Array(w * h * d * 2);
  for (const b of blocks) {
    const x = (b.x - origin.x) / pitch, y = (b.y - origin.y) / pitch, z = (b.z - origin.z) / pitch;
    const a = max(0.35, b.w / (2 * pitch)), r = max(0.35, b.h / (2 * pitch)), c = max(0.35, b.d / (2 * pitch));
    for (let k = max(0, Math.floor(z - c)); k < min(d, z + c); k++) {
      const dz = abs(k + 0.5 - z), fz = min(1, c + 0.5 - dz);
      for (let j = max(0, Math.floor(y - r)); j < min(h, y + r); j++) {
        const fyz = fz * min(1, r + 0.5 - abs(j + 0.5 - y));
        for (let i = max(0, Math.floor(x - a)); i < min(w, x + a); i++) {
          const dx = abs(i + 0.5 - x);
          if (b.round && (dx / (a + 0.25)) ** 2 + (dz / (c + 0.25)) ** 2 > 1) continue;
          const index = ((k * h + j) * w + i) * 2;
          cells[index] = max(cells[index], 255 * fyz * min(1, a + 0.5 - dx));
        }
      }
    }
  }
  // Spread the obstruction of the upper hemisphere downwards. The penumbra
  // expands with separation: feet have tight contacts; table tops, soft ones.
  const rise = 2 * w, row = rise * h, decay = Math.exp(-pitch * 0.84);
  for (let j = h - 2; j >= 0; j--) for (let k = 1; k < d - 1; k++) {
    for (let i = 1; i < w - 1; i++) {
      const p = k * row + j * rise + i * 2, above = p + rise + 1;
      const spread = cells[above - 2] + cells[above + 2] + cells[above - row] + cells[above + row];
      cells[p + 1] = max(min(255, cells[p] * 1.65), decay * (cells[above] * 0.52 + spread * 0.12));
    }
  }
  return volume(cells, w, h, d, true);
}

// Lower-frequency light field. Splat radiant energy and its first directional
// moment, rather than adding Three lights or looping over bulbs in the shader.
// Opposing lights cancel direction, but retain their combined diffuse energy.
function lampGrid(emitters, origin, size) {
  // Keep the 2d-slice stack within the WebGL2 256-texel minimum even for
  // whole-mall elevations, using a coarser light grid on large exteriors.
  const pitch = max(.28,size.x/224,size.y/224,size.z/120,
    Math.cbrt(size.x*size.y*size.z/250000));
  const [w, h, d] = size.toArray().map(s => emitters.length ? ceil(s / pitch) : 1);
  const sx = size.x / w, sy = size.y / h, sz = size.z / d;
  const length = w * h * d * 4, field = new Float32Array(2 * length);
  const reach = 3.3;
  for (const b of emitters) {
    const area = b.w * b.h + b.h * b.d + b.w * b.d;
    const count = ceil(max(b.w, b.h, b.d, 0.01) / 0.6);
    const power = min(6, max(0.16, 5.4 * Math.sqrt(area))) / count;
    for (let t = 0; t < count; t++) {
      const along = (t + 0.5) / count - 0.5;
      const x = b.x - origin.x + (b.w >= max(b.d, b.h) ? along * b.w : 0);
      const y = b.y - origin.y + (b.h > b.w && b.h >= b.d ? along * b.h : 0);
      const z = b.z - origin.z + (b.d > max(b.w, b.h) ? along * b.d : 0);
      for (let k = max(0, Math.floor((z - reach) / sz)); k < min(d, (z + reach) / sz); k++) {
        const dz = z - (k + 0.5) * sz;
        for (let j = max(0, Math.floor((y - reach) / sy)); j < min(h, (y + reach) / sy); j++) {
          const dy = y - (j + 0.5) * sy;
          for (let i = max(0, Math.floor((x - reach) / sx)); i < min(w, (x + reach) / sx); i++) {
            const dx = x - (i + 0.5) * sx, r2 = dx * dx + dy * dy + dz * dz;
            if (r2 >= reach * reach) continue;
            const inv = 1 / Math.sqrt(0.04 + r2);
            const f = power * (0.65 + 0.35 * dy * inv) * (1 - r2 / (reach * reach)) ** 2 / (0.19 + r2);
            const p = ((k * h + j) * w + i) * 4;
            field[p] += f * b.color.r;
            field[p + 1] += f * b.color.g;
            field[p + 2] += f * b.color.b;
            field[p + 3] += f;
            field[length + p] += f * inv * dx;
            field[length + p + 1] += f * inv * dy;
            field[length + p + 2] += f * inv * dz;
          }
        }
      }
    }
  }
  const bytes = new Uint8Array(field.length);
  for (let i = 0; i < length; i += 4) {
    for (let c = i; c < i + 3; c++) {
      bytes[c] = 255 * Math.sqrt(min(1, field[c] / 6));
      bytes[length + c] = 128 + 127 * field[length + c] / (field[i + 3] + 0.0001);
    }
  }
  return volume(bytes, w, h, 2 * d);
}

function bake({ width, depth }, builder) {
  const size = vec(width + 1, 5.5, depth + 2.2);
  let origin;
  // Mall sections have their own camera frames and range from a single
  // display case to an entire elevation, with no fixed pavement datum.
  if (!width || !depth) {
    const bounds = new T.Box3(), p = new T.Vector3();
    for (const {position} of builder.parts.values())
      for (let i=0; i<position.length; i+=3) bounds.expandByPoint(p.fromArray(position,i));
    bounds.expandByScalar(.55).getSize(size);
    origin = bounds.min;
  }
  const pitch = max(0.055, size.x/240, size.y/240, size.z/240, Math.cbrt(size.x * size.y * size.z / 420000));
  origin ??= vec(-width / 2 - 0.5, -0.5 * pitch * Math.round(1 / pitch), -depth - 0.5);
  size.divideScalar(pitch).ceil().multiplyScalar(pitch);
  return {
    localMin: { value: origin }, localSize: { value: size }, voxel: { value: pitch },
    occupancy: { value: densityGrid(builder.blocks, origin, size, pitch) },
    lamps: { value: lampGrid(builder.emitters, origin, size) },
  };
}

const loader = new T.TextureLoader(), cache = new Map();
function texture(path, probe = false) {
  if (!cache.has(path)) {
    cache.set(path, loader.loadAsync(new URL(`../assets/${path}.webp`, import.meta.url).href).then(map => {
      if (probe) {
        map.colorSpace = T.SRGBColorSpace;
        map.mapping = T.EquirectangularReflectionMapping;
      } else {
        map.wrapS = map.wrapT = T.RepeatWrapping;
        map.anisotropy = 4;
      }
      return map;
    }).catch(error => {
      cache.delete(path);
      throw error;
    }));
  }
  return cache.get(path);
}

// Keep Three's normal mapping, shadowing, GGX and environment filtering.
// The volume is sampled in the artist's coordinate frame, so placement or
// rotation of the group never requires another bake.
const varyings = `
  varying vec3 vLocal, vLocalNormal;
`;
const declarations = `
  uniform highp sampler3D occupancy, lamps;
  uniform vec3 localMin, localSize;
  uniform mat3 normalMatrix;
  uniform float voxel, fixtureOutput;
  uniform vec2 finishDetail;
`;
const localLighting = `
  vec3 p = (vLocal - localMin) / localSize;
  vec3 localN = normalize(vLocalNormal) * faceDirection;
  vec3 stepN = localN * voxel / localSize;
  vec2 contact = textureLod(occupancy, p + 1.05 * stepN, 0.0).rg;
  float enclosure = textureLod(occupancy, p + 3.2 * stepN, 2.0).r;
  float shade = contact.g * saturate(0.38 + 0.62 * localN.y);
  float ao = max(0.16, (1.0 - 0.80 * contact.r) * (1.0 - 1.3 * enclosure) * (1.0 - 0.88 * shade));
  float room = smoothstep(-0.22, 3.3, -vLocal.z) * (1.0 - smoothstep(3.55, 4.85, vLocal.y));
  float skyLight = saturate(2.24 - 1.45 * fixtureOutput);
  reflectedLight.indirectDiffuse *= (0.76 - 0.46 * room) * (0.94 + 0.19 * localN.y);
  reflectedLight.indirectSpecular *= 1.0 - 0.42 * room;

  // Parallax for the broad entrance reflection. Increase the blur with
  // distance to the facade and suppress it on matte finishes.
  vec3 ray = reflect(-geometryViewDir, geometryNormal) * normalMatrix;
  float travel = -vLocal.z / max(0.06, ray.z);
  vec2 hit = vLocal.xy + ray.xy * travel;
  float edge = min(0.46 * localSize.x - 0.55 - abs(hit.x), 1.46 - abs(hit.y - 1.46));
  float blur = 0.12 + abs(travel) * pow2(material.roughness);
  float window = smoothstep(-blur, blur, edge) * smoothstep(0.0, 0.22, ray.z);
  vec3 fresnel = F_Schlick(material.specularColor, 1.0, saturate(dot(geometryViewDir, geometryNormal)));
  reflectedLight.indirectSpecular += window * fresnel * pow2(1.0 - material.roughness)
    * smoothstep(0.1, 0.8, -vLocal.z) * skyLight * vec3(1.24, 1.4, 1.56);

  // Broad, cool daylight through the street opening. Use the same BRDF
  // for highlights on the return walls and on satin or glazed surfaces.
  directLight.direction = normalize(normalMatrix * vec3(-0.42 * vLocal.x, 2.3 - vLocal.y, max(1.3, -vLocal.z)));
  directLight.color = vec3(0.91, 0.96, 1.) * (1.18 - 0.84 * room) * skyLight;
  directLight.visible = true;
  material.roughness = max(0.36, material.roughness);
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir,
    geometryClearcoatNormal, material, reflectedLight);

  // The two halves of the lamp volume are radiance and direction. Clamp to
  // their texel centres so the top of one never bleeds into the other.
  float border = 0.5 / float(textureSize(lamps, 0).z);
  vec3 q = vec3(p.xy, clamp(p.z * 0.5, border, 0.5 - border));
  vec3 lightRGB = texture(lamps, q).rgb;
  lightRGB = lightRGB * lightRGB * 9.0 * fixtureOutput;
  vec3 moment = (texture(lamps, q + vec3(0., 0., 0.5)).rgb - 128.0 / 255.0) * 2.0;
  float coherence = min(length(moment), 1.0);
  directLight.direction = normalize(normalMatrix * (moment + vec3(0., 0.0001, 0.)));
  directLight.color = lightRGB * coherence * (1.0 - 0.91 * shade);
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir,
    geometryClearcoatNormal, material, reflectedLight);

  vec3 bounce = vec3(1., 0.79, 0.60) * (0.027 + room * 0.11) * fixtureOutput;
  bounce += lightRGB * (0.13 - 0.10 * coherence);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * bounce * (1.0 - 0.48 * metalnessFactor);
  reflectedLight.indirectDiffuse *= ao;
  reflectedLight.indirectSpecular *= ao;
  reflectedLight.directDiffuse *= mix(0.26, 1.0, ao);
  reflectedLight.directSpecular *= mix(0.65, 1.0, ao);
`;

function lightSurface(material, type, field) {
  const output = { value: 1 };
  const detail = new T.Vector2(type === 'solid' ? 0.24 : 1, type === 'brick' ? 1 : 0);
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, field, { fixtureOutput: output, finishDetail: { value: detail } });
    shader.vertexShader = varyings + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vLocal = position;
      vLocalNormal = normal;
    `);
    shader.fragmentShader = varyings + declarations + shader.fragmentShader
      .replace('#include <map_fragment>', 'vec3 finish = texture2D(map, vMapUv).rgb;')
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.28, 0.24), finish.b * finishDetail.y);
        diffuseColor.rgb *= mix(1.0, finish.r * 1.6, finishDetail.x);
      `)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * finish.g;')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + localLighting);
  };
  return output;
}

async function surface(type, field) {
  const common = { side: T.DoubleSide, vertexColors: true };
  if (type === 'glow') {
    const m = new T.MeshBasicMaterial(common);
    m.onBeforeCompile = shader => {
      shader.vertexShader = 'varying float intensity;\n' + shader.vertexShader.replace('#include <project_vertex>', `
        #include <project_vertex>
        intensity = pow2(dot(normalize(normalMatrix * normal), normalize(mvPosition.xyz)));
      `);
      shader.fragmentShader = 'varying float intensity;\n' + shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        diffuseColor.rgb *= vec3(1.25, 1.09, 0.91) + intensity * 1.55;
      `);
    };
    return m;
  }
  const shiny = type === 'metal' || type === 'glass';
  const street = shiny && Promise.all(['day', 'sunset', 'night'].map(sky => texture(`sky/street-${sky}`, true)));
  let m, output;
  if (type === 'glass') {
    m = new T.MeshStandardMaterial({ ...common, transparent: true, opacity: 0.16, depthWrite: false,
      roughness: 0.06, forceSinglePass: true, envMapIntensity: 4.4 });
    // Thin panes: keep reflections at shallow angles but let the room show
    // through head-on. A single pass covers both sides and all panes.
    m.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float grazing = 1.0 - saturate(dot(geometryViewDir, geometryNormal));
        diffuseColor.a += 0.53 * pow(grazing, 4.0);
        outgoingLight = 0.18 * totalDiffuse + 4.1 * totalSpecular;
        #include <opaque_fragment>
      `);
    };
  } else {
    const name = type === 'solid' ? 'plaster' : type;
    const [map, normalMap] = await Promise.all([texture(`venues/${name}`), texture(`venues/${name}-n`)]);
    m = new T.MeshStandardMaterial({ ...common, map, roughnessMap: map, normalMap,
      roughness: type === 'solid' ? 0.72 : 1, metalness: shiny ? 0.72 : 0, envMapIntensity: shiny ? 1.6 : 1 });
    m.normalScale.setScalar(finishes[type][1]);
    output = lightSurface(m, type, field);
  }
  const probes = await street;
  if (shiny) m.envMap = probes[0];
  m.onBeforeRender = (_, scene) => {
    const sky = scene.userData.sky;
    if (shiny) m.envMap = probes[sky === 'night' ? 2 : sky === 'sunset' ? 1 : 0];
    if (output) output.value = sky === 'night' ? 1.52 : sky === 'sunset' ? 1.23 : 0.87;
  };
  return m;
}

// A single depth-tested pass for the faint veil around small, exposed bulbs.
// The volume above lights actual surfaces; these quads only soften the cores.
function halation(emitters) {
  const part = new Part();
  for (const { x, y, z, w, h, d, color } of emitters) {
    const radius = max(w, h, d);
    if (y < 1.2 || radius < 0.035 || radius > 0.54 || max(w, d) > 4 * min(w, d)) continue;
    const size = min(0.59, 2.45 * radius);
    const center = vec(x, y, z), i = part.position.length / 3;
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]])
      part.vertex(center, vec(0, 0, 1), u * size, v * size, color);
    part.index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  if (!part.index.length) return;
  const m = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true, transparent: true,
    depthWrite: false, forceSinglePass: true, blending: T.AdditiveBlending });
  m.onBeforeCompile = shader => {
    const varying = 'varying vec2 vHalo;\n';
    shader.vertexShader = varying + shader.vertexShader.replace('#include <project_vertex>', `
      vHalo = sign(uv);
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
      mvPosition.xy += uv;
      gl_Position = projectionMatrix * mvPosition;
    `);
    shader.fragmentShader = varying + shader.fragmentShader.replace('#include <opaque_fragment>', `
      diffuseColor.a *= 0.26 * exp(-6.5 * dot(vHalo, vHalo));
      #include <opaque_fragment>
    `);
  };
  return ['halation', part, m];
}

function lettering(c, text, rtl, x, y, w, h) {
  c.save();
  c.direction = rtl ? 'rtl' : 'ltr';
  c.textAlign = 'center';
  c.font = rtl ? '700 128px Vazir, Inter, sans-serif' : '700 128px Inter, Vazir, sans-serif';
  const m = c.measureText(text);
  const scale = min(w / max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
    h / max(1, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
  c.translate(x, y);
  c.scale(scale, scale);
  c.fillText(text, (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
    (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  c.restore();
}

// One alpha-tested sheet, including free-standing lettering. Depth-writing
// glyphs can sit on either side of glazing without transparent sort errors.
async function signSheet(signs) {
  await Promise.allSettled([document.fonts.load('700 32px Vazir', 'نام'), document.fonts.load('700 32px Inter')]);
  const part = new Part(), canvas = document.createElement('canvas'), gutter = 8;
  canvas.width = max(...signs.map(s => s.w)) + 2 * gutter;
  canvas.height = signs.reduce((total, s) => total + s.h + 2 * gutter, 0);
  const c = canvas.getContext('2d');
  let top = gutter;
  for (const { x, y, z, width, height, fa, en, background, ink, yaw, w, h } of signs) {
    c.save();
    c.translate(gutter, top);
    c.fillStyle = background;
    c.fillRect(-gutter, -gutter, w + 2 * gutter, h + 2 * gutter);
    c.fillStyle = ink;
    if (fa) lettering(c, fa, true, w / 2, h * (en ? 0.32 : 0.5), w * 0.92, h * (en ? 0.46 : 0.82));
    if (en) lettering(c, en, false, w / 2, h * (fa ? 0.77 : 0.5), w * 0.92, h * (fa ? 0.25 : 0.74));
    c.restore();
    const l = gutter / canvas.width, r = (w + gutter) / canvas.width;
    const hi = 1 - top / canvas.height, lo = hi - h / canvas.height;
    const p = (i, j) => vec(x + i * width * cos(yaw) / 2, y + j * height / 2, z - i * width * sin(yaw) / 2);
    face({ part, color: new T.Color() }, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), [[l, lo], [r, lo], [r, hi], [l, hi]]);
    top += h + 2 * gutter;
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const m = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.48, map, alphaTest: 0.33,
    alphaToCoverage: true, emissive: 0xffe6c8, emissiveMap: map, polygonOffset: true, polygonOffsetUnits: -2 });
  m.onBeforeRender = (_, scene) => {
    m.emissiveIntensity = scene.userData.sky === 'night' ? 0.64 : scene.userData.sky === 'sunset' ? 0.41 : 0.16;
  };
  m.addEventListener('dispose', () => map.dispose());
  return ['sign', part, m];
}

export async function renderVenue({ venue, draw }) {
  const group = new T.Group(), builder = new Builder(), signs = [];
  group.name = venue.name;
  if (!draw) return group;
  draw(builder, (x, y, z, width, height, fa, en, background, ink, yaw = 0) => {
    const density = min(1024 / width, 416 / height, max(360, 112 / height));
    signs.push({ x, y, z, width, height, fa, en, background, ink, yaw, w: ceil(width * density), h: ceil(height * density) });
  });
  const field = bake(venue, builder);
  const jobs = [...builder.parts].map(async ([type, part]) => [type, part, await surface(type, field)]);
  if (signs.length) jobs.push(signSheet(signs));
  const halo = halation(builder.emitters);
  if (halo) jobs.push(halo);
  let remaining = jobs.length;
  for (const [type, part, material] of await Promise.all(jobs)) {
    const mesh = new T.Mesh(part.geometry(), material);
    mesh.name = `venue-${type}`;
    mesh.castShadow = !material.transparent && type !== 'glow' && type !== 'sign';
    mesh.receiveShadow = !material.isMeshBasicMaterial;
    group.add(mesh);
    // Same unload convention as street tiles. Surface maps and street
    // probes stay shared; the sign sheet and the bake belong to this room.
    mesh.geometry.addEventListener('dispose', () => {
      material.dispose();
      if (--remaining === 0) {
        field.occupancy.value.dispose();
        field.lamps.value.dispose();
      }
    });
  }
  return group;
}
