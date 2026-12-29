import { graphic, lambert, mats } from '../scenery.js';
import { sites, covers } from '../sites.js';
import { elevation } from '../terrain.js';
import { stations } from '../transit.js';
import { openGround } from '../cell-atlas.js';

const TILE = 384, STEP = 32, STRIDE = TILE / STEP + 1;
const BIN = 16, BINS = TILE / BIN;
const clamp = (x) => Math.min(1, Math.max(0, x));

function random(u, v) {
  let state = (Math.imul(u, 73856093) + Math.imul(v, 19349663) + 0x94d049bb) | 0;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

// Keep the modeled city, airfields and large bodies of water clear even in
// empty packets. A polygon is only in the packet containing its first point.
function reserved(x, z) {
  const near = (a, b, w, d) => Math.abs(x - a) < w + TILE / 2 && Math.abs(z - b) < d + TILE / 2;
  return (
    near(0, -900, 12200, 10400) ||
    near(2200, -11400, 6200, 1000) ||
    near(-18200, -300, 5900, 3300) || // Tehran–Karaj industrial belt
    near(-2280, 18400, 1600, 1700) || // Behesht-e Zahra
    near(200, 15050, 440, 400) ||
    near(-16900, -5100, 1350, 950) || // Chitgar
    near(-27500, -200, 820, 800) ||
    near(23000, -11180, 3780, 1250) || // Latian reservoir and its arms
    near(17800, -12900, 1600, 820) ||
    near(25300, -9410, 270, 530) ||
    near(-600, 11270, 260, 460) || // southern holding ponds
    near(-14650, 23450, 160, 150) ||
    near(22060, 16500, 80, 150) ||
    near(-15500, -4600, 580, 280) ||
    near(18400, -5240, 870, 350) || // Sepehr
    near(9400, 18600, 900, 690) || // Firuzabad
    sites.some((s) => covers(s, x, z, 310)) ||
    stations.some((s) => s.street && near(...s.door, 35, 35))
  );
}

// One cutout atlas for straw-coloured tussocks and low grey-green scrub.
function brushMap() {
  const rand = random(7, 23);
  return graphic(256, 128, (c) => {
    for (let shrub = 0; shrub < 2; shrub++) {
      const mid = 64 + 128 * shrub;
      const inks = shrub
        ? ['#49432b', '#606034', '#737642', '#93945a', '#b0aa6f']
        : ['#765635', '#a37942', '#b58e50', '#caa45d', '#ddc084'];
      for (let i = 0; i < 145; i++) {
        const side = rand() * 2 - 1;
        const x = mid + side * 56, y = 116 - (1 - 0.6 * side * side) * (25 + rand() * 85);
        c.strokeStyle = inks[Math.floor(rand() * 4)];
        c.lineWidth = 1 + rand() * 2;
        c.beginPath();
        c.moveTo(mid + side * 18, 123);
        c.quadraticCurveTo(mid + side * 34, y + 4, x, y);
        c.stroke();
        if (shrub) {
          for (let j = 0; j < 5; j++) {
            c.fillStyle = inks[Math.floor(rand() * 5)];
            c.beginPath();
            c.ellipse(x + rand() * 7 - 3, y + rand() * 15, 2, 5, side + rand() - 0.5, 0, 6.29);
            c.fill();
          }
        }
      }
    }
  });
}

// UV stores exposure and ground cover. Sample the shared CC0 ground texture
// in world metres at two scales so neither tint nor grain restarts at a seam.
function materials() {
  if (mats.steppe) return;
  mats.steppe = lambert(0xffffff, mats.grass.map);
  mats.steppe.onBeforeCompile = (shader, renderer) => {
    // Inherit the live expressway trench mask, installed after initial streaming.
    mats.ground.onBeforeCompile(shader, renderer);
    shader.vertexShader = 'varying vec3 strata;\n' + shader.vertexShader.replace(
      '#include <uv_vertex>',
      `#include <uv_vertex>
       strata = vec3(position.xz / 5.6, dot(position, vec3(.012, .145, .018)));`,
    );
    shader.fragmentShader = 'varying vec3 strata;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>',
      `float grain = texture2D(map, strata.xy).g * 8.;
       float mottling = texture2D(map, mat2(.082, .063, -.063, .082) * strata.xy).r * 6.3;
       float bed = abs(fract(strata.z + mottling * .34) * 2. - 1.);
       float cliff = smoothstep(.16, .86, vMapUv.x + (mottling - 1.) * .45);
       float cover = smoothstep(.1, .95, vMapUv.y + (mottling - 1.) * .65);
       vec3 earth = mix(vec3(.44, .298, .153), vec3(.153, .165, .065), cover);
       vec3 shale = mix(vec3(.154, .136, .127), vec3(.298, .236, .184), bed);
       diffuseColor.rgb = mix(earth, shale, cliff) * clamp(.7 * grain + .3 * mottling, .48, 1.55);`,
    );
  };
  mats.steppeBrush = lambert(0xffffff, brushMap(), { alphaTest: 0.42 });
}

// A small occupancy raster is enough for the scatter. Keep a shoulder for
// the whole cluster and for features running in from neighbouring packets.
function exclusions(batch, ox, oz, roads, lots) {
  const mask = new Uint8Array(BINS * BINS);
  function mark(x, z, a, b, pad) {
    const left = Math.max(0, Math.floor((Math.min(x, a) - pad - ox) / BIN));
    const right = Math.min(BINS, Math.ceil((Math.max(x, a) + pad - ox) / BIN));
    const top = Math.max(0, Math.floor((Math.min(z, b) - pad - oz) / BIN));
    const bottom = Math.min(BINS, Math.ceil((Math.max(z, b) + pad - oz) / BIN));
    if (left < right)
      for (let j = top; j < bottom; j++) mask.fill(1, j * BINS + left, j * BINS + right);
  }
  for (const [[x, z], [a, b], k] of roads) {
    const pad = k === 7 || k === 8 ? 24 : 15;
    mark(x, z, a, b, pad);
    // Segments are split at 120 m. Allow a bend on approach from another tile.
    const edge = Math.min(x - ox, z - oz, ox + TILE - x, oz + TILE - z);
    if (edge < 121) mark(x, z, 2 * x - a, 2 * z - b, pad + 32);
  }
  for (const lot of lots) {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const [x, z] of lot) {
      l = Math.min(l, x);
      t = Math.min(t, z);
      r = Math.max(r, x);
      b = Math.max(b, z);
    }
    mark(l, t, r, b, 11);
  }
  for (const part of [batch.parts.water, batch.parts.grass]) {
    if (!part) continue;
    const { pos, idx } = part;
    for (let i = 0; i < idx.length; i += 3) {
      const a = 3 * idx[i], b = 3 * idx[i + 1], c = 3 * idx[i + 2];
      mark(
        Math.min(pos[a], pos[b], pos[c]), Math.min(pos[a + 2], pos[b + 2], pos[c + 2]),
        Math.max(pos[a], pos[b], pos[c]), Math.max(pos[a + 2], pos[b + 2], pos[c + 2]), 9,
      );
    }
  }
  return mask;
}

// A broken lip of rock with a long axis along the contour. Keep these low
// enough to step across and bury the skirt in the same terrain triangle.
function ledge(part, x, z, angle, length, rand) {
  const start = part.pos.length / 3;
  const c = Math.cos(angle), s = Math.sin(angle), depth = length * (0.25 + 0.45 * rand());
  const h = Math.min(0.65, length * (0.14 + 0.23 * rand()));
  const point = (a, b, y) => {
    part.pos.push(x + a * c * length - b * s * depth, y, z + a * s * length + b * c * depth);
    part.uv.push(1, 0);
  };
  point(-1, 0, -0.07);
  point(-0.57, 0.83, -0.07);
  point(0.54, 1, -0.07);
  point(1, 0.1, -0.07);
  point(0.49, -0.8, -0.07);
  point(-0.71, -0.7, -0.07);
  point(-0.42, -0.2, h);
  point(0.44, -0.1, h * (0.45 + rand() * 0.5));
  for (const i of [0, 1, 6, 1, 2, 7, 7, 6, 1, 2, 3, 7, 3, 4, 7, 4, 5, 6, 6, 7, 4, 5, 0, 6])
    part.idx.push(start + i);
}

function tuft(batch, x, z, h, shrub, angle) {
  const r = h * (shrub ? 1.13 : 0.74);
  for (let i = 0; i < 2; i++) {
    const dx = Math.cos(angle) * r, dz = Math.sin(angle) * r;
    batch.quad('steppeBrush', [x - dx, -0.11, z - dz], [x + dx, -0.11, z + dz],
      [x + dx, h, z + dz], [x - dx, h, z - dz], 0.5, 1, shrub ? 0.5 : 0);
    angle += Math.PI / 2;
  }
}

export function landscape(batch, u, v, roads, lots) {
  const ox = u * TILE, oz = v * TILE;
  if (lots.length > 36 || roads.length > 75 || roads.some((r) => r[2] === 9) ||
      reserved(ox + TILE / 2, oz + TILE / 2)) return;
  materials();
  const part = (batch.parts.steppe = { pos: [], uv: [], idx: [] });
  const mask = exclusions(batch, ox, oz, roads, lots);
  // Match terrain.js's shared 32 m vertices and SW–NE diagonals exactly.
  // The skin sits below paths, roads, water and park polygons. No drape pass.
  for (let j = 0; j < STRIDE; j++) {
    for (let i = 0; i < STRIDE; i++) {
      const x = ox + i * STEP, z = oz + j * STEP;
      const h = elevation(x, z), w = elevation(x - STEP, z), e = elevation(x + STEP, z);
      const n = elevation(x, z - STEP), s = elevation(x, z + STEP);
      const slope = Math.hypot(e - w, s - n) / (2 * STEP);
      const crest = Math.max(-1, Math.min(1, (4 * h - w - e - n - s) / 9));
      const high = clamp((h - 1550) / 1250);
      const rock = clamp(1.6 * slope + 0.42 * high + 0.47 * crest - 0.09);
      // North-facing slopes and sheltered drainage lines retain more scrub.
      const cover = clamp(
        0.34 + 0.18 * Math.sin(x / 92 + z / 53) + 0.12 * Math.cos(z / 129 - x / 43) +
        0.31 * (s - n) / (2 * STEP) - 0.37 * crest - 0.38 * high,
      );
      part.pos.push(x, 0.007, z);
      part.uv.push(rock, cover);
      const k = j * STRIDE + i;
      if (i && j) part.idx.push(k - STRIDE - 1, k - 1, k - STRIDE, k - STRIDE, k - 1, k);
    }
  }

  const rand = random(u, v);
  const inset = roads.length || lots.length ? 40 : 20;
  for (let i = 0; i < 172; i++) {
    const a = rand() * TILE, b = rand() * TILE;
    if (Math.min(a, b, TILE - a, TILE - b) < inset) continue;
    if (mask[Math.floor(b / BIN) * BINS + Math.floor(a / BIN)]) continue;
    const x = ox + a, z = oz + b;
    if (Math.min(a, b, TILE - a, TILE - b) < 136 && !openGround(x, z)) continue;
    const k = 2 * (Math.round(b / STEP) * STRIDE + Math.round(a / STEP));
    const rock = part.uv[k], cover = part.uv[k + 1];
    if (rand() < 0.09 + 0.7 * rock) {
      const p = a % STEP, q = b % STEP;
      const room = Math.min(p, q, STEP - p, STEP - q, Math.abs(p + q - STEP) * 0.707);
      const length = Math.min(room * 0.8, (0.4 + rand() * 0.9) * (1 + 3.1 * rock));
      if (length < 0.32) continue;
      const angle = Math.atan2(elevation(x + 5, z) - elevation(x - 5, z),
        elevation(x, z - 5) - elevation(x, z + 5)) + rand() * 0.6 - 0.3;
      ledge(part, x, z, angle, length, rand);
    } else if (rand() < 0.37 + cover) {
      const shrub = rand() < 0.27 + cover;
      const h = (shrub ? 0.54 : 0.28) + rand() * 0.51;
      tuft(batch, x, z, h, shrub, rand() * Math.PI);
      const count = 1 + Math.floor(rand() * 3);
      for (let j = 0; j < count; j++)
        tuft(batch, x + rand() * 7 - 3.5, z + rand() * 7 - 3.5,
          h * (0.43 + rand() * 0.45), false, rand() * Math.PI);
    }
  }
}
