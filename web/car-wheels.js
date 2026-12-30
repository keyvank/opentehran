import * as T from './vendor/three.module.min.js';

// All lengths are in rolling radii, +X outboard. The drum and lip stations
// give the radius (fraction of the rim) and axial position of the casting.
// Windows: count, radial reach, angular width, flare, corner exponent, sweep.
const designs = {
  pride: {
    rim: 0.64, half: 0.3, pitch: 0.18,
    drum: [0.4, 0.267], lip: [0.916, 0.232], crown: 0.043,
    windows: [5, 0.74, 0.54, 0.13, 2.9, 0],
    face: [0xbfc3c7, 0.38, 0.34],
  },
  206: {
    rim: 0.693, half: 0.325, pitch: 0.185,
    drum: [0.376, 0.237], lip: [0.91, 0.258], crown: 0.066,
    windows: [6, 0.844, 0.665, 0.055, 2.5, Math.PI / 12],
    face: [0xd9dde2, 0.26, 0.59],
  },
  405: {
    rim: 0.627, half: 0.301, pitch: 0.176,
    drum: [0.488, 0.285], lip: [0.923, 0.252], crown: 0.015,
    windows: [10, 0.77, 0.595, 0.165, 2.7, 0],
    face: [0xcac9c6, 0.41, 0.28],
  },
  samand: {
    rim: 0.661, half: 0.313, pitch: 0.174,
    drum: [0.38, 0.23], lip: [0.895, 0.25], crown: 0.052,
    windows: [5, 0.875, 0.676, 0.076, 2.75, 0],
    face: [0xe3e4e6, 0.27, 0.64],
  },
  zamyad: {
    rim: 0.593, half: 0.293, pitch: 0.193,
    drum: [0.47, 0.237], lip: [0.875, 0.183], crown: -0.059,
    windows: [6, 0.546, 0.359, -0.057, 2.1, 0],
    face: [0x959699, 0.47, 0.46],
  },
};

const tau = 2 * Math.PI;
// sRGB, roughness, metalness, occlusion (especially inside the barrel).
const rubber = [0x2a2b2e, 0.73, 0, 0.82],
  tread = [0x323234, 0.84, 0, 0.7],
  bead = [0x101114, 0.75, 0, 0.3],
  recess = [0x211f20, 0.64, 0.3, 0.28],
  iron = [0x484645, 0.54, 0.72, 0.39],
  rotor = [0x626264, 0.46, 0.72, 0.47],
  graphite = [0x51555a, 0.36, 0.52, 0.69],
  alloy = [0x969da4, 0.32, 0.51],
  turned = [0xeff1f2, 0.22, 0.73];

// A single linear relief map. The top strip wraps across both shoulders,
// the second carries the raised mould marks; untextured parts sample white.
function relief() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const c = canvas.getContext('2d');
  const stripe = (color, y, h) => {
    c.fillStyle = color;
    c.fillRect(0, y, canvas.width, h);
  };
  stripe('#fff', 0, 512);
  stripe('#ddd', 0, 330);
  stripe('#a3a3a3', 330, 155);
  c.lineJoin = 'round';
  for (const sign of [-1, 1]) {
    c.save();
    c.translate(sign < 0 ? 32 : 0, 168);
    c.scale(1, sign);
    for (let i = -1; i <= 32; i++) {
      const x = 64 * i;
      c.beginPath();
      c.moveTo(x, 164);
      c.lineTo(x + 5, 112);
      c.lineTo(x + 19, 84);
      c.lineTo(x + 19, 69);
      c.moveTo(x + 4, 78);
      c.lineTo(x - 6, 47);
      c.lineTo(x - 30, 18);
      for (const [width, color] of [[13, '#989898'], [8, '#343434']]) {
        c.lineWidth = width;
        c.strokeStyle = color;
        c.stroke();
      }
      c.beginPath();
      c.moveTo(x + 30, 145);
      c.lineTo(x + 32, 121);
      c.lineTo(x + 41, 112);
      c.lineTo(x + 40, 96);
      c.moveTo(x + 39, 68);
      c.lineTo(x + 31, 45);
      c.lineTo(x + 9, 19);
      c.lineTo(x + 5, 5);
      c.lineWidth = 3;
      c.strokeStyle = '#686868';
      c.stroke();
    }
    c.restore();
  }
  for (const y of [92, 168, 244]) {
    stripe('#fff', y - 10, 20);
    stripe('#646464', y - 8, 16);
    stripe('#151515', y - 6, 12);
  }
  stripe('#999', 0, 12); // Smooth inboard sidewall after the shoulder.
  for (const y of [345, 449, 462]) {
    stripe('#717171', y, 5);
    stripe('#e5e5e5', y, 2);
  }
  c.fillStyle = '#929292';
  for (let x = 0; x < canvas.width; x += 8) c.fillRect(x, 352, 3, 93);
  c.textAlign = 'center';
  for (const [x, size, label] of [
    [265, 34, 'STEEL BELTED'],
    [615, 38, 'RADIAL'],
    [1024, 86, 'A L B O R Z'],
    [1433, 38, 'TUBELESS'],
    [1783, 34, 'MADE IN IRAN'],
  ]) {
    c.font = `italic bold ${size}px sans-serif`;
    c.fillStyle = '#585858';
    c.fillText(label, x + 2, 401 + size / 3);
    c.fillStyle = '#eee';
    c.fillText(label, x, 398 + size / 3);
  }
  const map = new T.CanvasTexture(canvas);
  map.wrapS = T.RepeatWrapping;
  map.flipY = false;
  map.anisotropy = 4;
  return map;
}

function wheelMaterial() {
  const map = relief();
  const m = new T.MeshStandardMaterial({ vertexColors: true, map, bumpMap: map, bumpScale: 0.81 });
  // Keep the game's environment, direct lighting, fog and shadows while
  // batching rubber, painted steel and machined faces in one opaque draw.
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = 'attribute vec3 surface; varying vec3 vSurface;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurface = surface;');
    shader.fragmentShader = 'varying vec3 vSurface;\n' +
      shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vSurface.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurface.y;')
        .replace('#include <aomap_fragment>', `
          float occlusion = vSurface.z * mix(0.25, 1.0, sampledDiffuseColor.r);
          reflectedLight.indirectDiffuse *= occlusion;
          reflectedLight.indirectSpecular *= occlusion;
        `);
  };
  return m;
}

class Lathe {
  positions = [];
  uv = [];
  colors = [];
  surface = [];
  indices = [];
  seams = [];
  color = new T.Color();

  vertex(r, x, a, finish, y = 0, z = 0, u = 0, v = 500) {
    const index = this.positions.length / 3;
    this.positions.push(x, y + r * Math.cos(a), z + r * Math.sin(a));
    this.uv.push(u, v / 512);
    this.color.setHex(finish[0]);
    this.colors.push(this.color.r, this.color.g, this.color.b);
    this.surface.push(finish[1] * 255, finish[2] * 255, (finish[3] ?? 1) * 255);
    return index;
  }

  join(p, q, closed = true) {
    for (let i = 0; i < p.length - (closed ? 0 : 1); i++) {
      const j = (i + 1) % p.length;
      if (q[i] !== q[j]) this.indices.push(p[i], q[i], q[j]);
      if (p[i] !== p[j]) this.indices.push(p[i], q[j], p[j]);
    }
  }

  // A section goes from hub to tyre on the visible face and back down
  // behind the wheel. Offset sections form the bolt seats and valve.
  turn(section, n, y, z, angle = 0) {
    let previous;
    for (const [r, x, finish, row] of section) {
      const wrap = row !== undefined;
      const ring = [];
      for (let i = 0; i < n + (wrap ? 1 : 0); i++) {
        if (!r && i) ring.push(ring[0]);
        else {
          const u = wrap ? 0.5 - 2 * i / n : 0;
          ring.push(this.vertex(r, x, angle + tau * i / n, finish, y, z, u, row));
        }
      }
      if (wrap) this.seams.push([ring[0], ring[n]]);
      if (previous) this.join(previous, ring, !wrap);
      previous = ring;
    }
  }

  geometry() {
    const g = new T.BufferGeometry();
    g.setIndex(this.indices);
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3));
    g.setAttribute('surface', new T.Uint8BufferAttribute(this.surface, 3, true));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2));
    g.computeVertexNormals();
    const normal = g.attributes.normal;
    for (const [a, b] of this.seams) {
      const v = new T.Vector3().fromBufferAttribute(normal, a);
      v.add(new T.Vector3().fromBufferAttribute(normal, b)).normalize();
      normal.setXYZ(a, v.x, v.y, v.z);
      normal.setXYZ(b, v.x, v.y, v.z);
    }
    return g;
  }
}

function tyre(b, { rim: r, half: w }) {
  b.turn([
    [r * 0.98, 0.8 * w, bead, 480],
    [r * 1.01, 0.86 * w, bead, 475],
    [r + 0.028, 0.935 * w, rubber, 465],
    [r + 0.04, 0.935 * w, rubber, 455],
    [0.796, w, rubber, 412],
    [0.88, 0.99 * w, rubber, 360],
    [0.914, 0.971 * w, rubber, 339],
    [0.944, 0.932 * w, rubber, 322],
    [0.971, 0.85 * w, rubber, 299],
    [0.988, 0.743 * w, tread, 279],
    [0.998, 0.536 * w, tread, 246],
    [1, 0.26 * w, tread, 206],
    [1, -0.26 * w, tread, 130],
    [0.998, -0.536 * w, tread, 90],
    [0.988, -0.743 * w, tread, 57],
    [0.971, -0.85 * w, rubber, 37],
    [0.944, -0.932 * w, rubber, 14],
    [0.859, -w, rubber, 8],
    [r, -0.85 * w, bead, 5],
  ], 64);
}

// One sector per opening. Stretch a rounded aperture onto the four sides
// of the sector, rolling the edge down into the barrel. Adjacent sectors
// share the spoke centreline, so normals run continuously across the face.
function web(b, { windows, rim, drum, lip, crown, face }, steps, fluted) {
  const [count, reach, width, flare, exponent, sweep] = windows;
  const seams = Array.from({ length: count }, () => []);
  const loop = [];
  for (let j = 0; j < steps; j++) loop.push([1, 2 * j / steps - 1]);
  for (let j = 0; j < 3 * steps; j++) {
    const [u, v] = loop[j];
    loop.push([-v, u]);
  }
  const bevel = [
    [0, -0.102, recess],
    [0, -0.026, graphite],
    [0.123, -0.009, alloy],
    [0.301, 0, face],
  ];
  if (fluted) bevel.push([0.77, 0, turned]);
  bevel.push([1, 0, face]);
  for (let i = 0; i < count; i++) {
    let previous;
    for (const [blend, depth, finish] of bevel) {
      const row = loop.map(([u, v]) => {
        const edge = blend === 1 && Math.abs(v) === 1;
        const spoke = seams[v > 0 ? (i + 1) % count : i];
        const key = Math.round((u + 1) * steps / 2);
        if (edge && spoke[key] !== undefined) return spoke[key];
        const scale = (Math.abs(u) ** exponent + Math.abs(v) ** exponent) ** (-1 / exponent);
        const r = (1 + u * (blend + (1 - blend) * reach * scale)) / 2;
        const angle = v * (blend + (1 - blend) * (width + flare * u * scale) * scale);
        const arc = 4 * r * (1 - r);
        const a = (i + 0.5 + angle / 2) * tau / count + sweep * (r + 0.52 * arc);
        const groove = edge && fluted && arc > 0;
        const x = drum[1] + r * (lip[1] - drum[1]) + (crown - (groove ? 0.016 : 0)) * arc;
        const radius = rim * (drum[0] + r * (lip[0] - drum[0]));
        const index = b.vertex(radius, x + depth, a, groove ? graphite : finish);
        if (edge) spoke[key] = index;
        return index;
      });
      if (previous) b.join(previous, row);
      previous = row;
    }
  }
}

function rimAndBrake(b, { rim: r, half: w, lip, face, windows }, n) {
  const x = lip[1];
  // Cast-iron bell and swept friction track. The return through the shadow
  // of the barrel closes the view behind the spokes, even at grazing angles.
  b.turn([
    [0, 0.055, recess],
    [0.39 * r, 0.055, recess],
    [0.46 * r, 0.023, recess],
    [0.51 * r, 0.019, iron],
    [0.544 * r, 0.02, rotor],
    [0.576 * r, 0.019, iron],
    [0.66 * r, 0.019, rotor],
    [0.699 * r, 0.018, iron],
    [0.72 * r, 0.019, rotor],
    [0.744 * r, 0.017, iron],
    [0.75 * r, 0.003, recess],
    [0.765 * r, -0.086, bead],
    [0.95 * r, -0.092, recess],
  ], 32);
  b.turn([
    [0.936 * r, -0.107, recess],
    [0.947 * r, 0.03, recess],
    [lip[0] * r, x, graphite],
  ], n);
  b.turn([
    [lip[0] * r, x, face],
    [0.935 * r, x + 0.01, alloy],
    [0.947 * r, x - 0.001, graphite],
    [0.96 * r, w * 0.867, alloy],
    [0.975 * r, w * 0.896, turned],
    [0.998 * r, w * 0.887, turned],
    [1.01 * r, w * 0.815, graphite],
  ], n);
  b.turn([[r * 1.01, -w * 0.84, bead], [r * 0.93, -w * 0.83, graphite], [0, -0.066, recess]], 32);
  // Rubber valve with a short cap tucked against one spoke.
  const a = windows[5] - tau / windows[0];
  const stem = r * lip[0];
  b.turn([
    [0, x + 0.053, graphite],
    [0.013, x + 0.053, rubber],
    [0.013, x + 0.03, bead],
    [0.02, x + 0.014, graphite],
    [0.023, x - 0.02, rubber],
  ], 8, stem * Math.cos(a), stem * Math.sin(a));
}

// Small, original silver inlays in the enamel. The pickup has an exposed
// spindle cap instead of a badge.
function badge(b, id, x) {
  const inlay = (points) => {
    const p = points.map(([u, v]) => b.vertex(0, x + 0.003, 0, turned, v / 100, -u / 100));
    for (let i = 2; i < p.length; i++) b.indices.push(p[0], p[i - 1], p[i]);
  };
  if (id === 'zamyad') {
    b.turn([[0, x + 0.012, iron], [0.049, x + 0.012, graphite], [0.06, x - 0.004, alloy]], 8);
  } else if (id === 'pride') {
    inlay([[0, 6], [-5, 1], [0, 3], [5, 1]]);
    inlay([[-5, 0], [-1, -5], [-1, 1]]);
    inlay([[1, 1], [1, -5], [5, 0]]);
  } else if (id === 'samand') {
    inlay([[0, -4], [6, 2], [0, -1], [-6, 2]]);
    inlay([[-4, 3], [0, 0], [4, 3]]);
  } else {
    for (const u of [-3, 0, 3]) {
      const h = u ? 3.2 : 5;
      inlay([[u - 2, -h], [u, -h], [u + 2, h], [u, h]]);
    }
  }
}

function centre(b, { rim, drum, face, pitch }, n, id) {
  const truck = id === 'zamyad';
  const r = drum[0] * rim, x = drum[1] - 0.017;
  const cap = truck ? 0.117 : 0.102;
  b.turn([
    [cap * 0.9, x, graphite],
    [cap * 1.07, x, face],
    [r - 0.024, x, face],
    [r - 0.012, x + 0.008, alloy],
    [r, drum[1], face],
  ], n);
  const enamel = id === 'pride' || truck ? graphite : [0x172b49, 0.23, 0.39];
  const tip = x + (truck ? 0.079 : 0.036);
  b.turn([
    [0, tip, enamel],
    [cap * 0.7, tip - 0.003, enamel],
    [cap * 0.78, tip - 0.004, turned],
    [cap * 0.88, tip - 0.012, turned],
    [cap * 0.94, x + 0.008, graphite],
    [cap, x - 0.006, recess],
  ], 32);
  badge(b, id, tip);
  const nuts = truck ? 6 : 4;
  for (let i = 0; i < nuts; i++) {
    const a = (i + 0.5) * tau / nuts;
    const y = pitch * Math.cos(a), z = pitch * Math.sin(a);
    b.turn([
      [0, x + 0.003, recess],
      [0.046, x + 0.004, recess],
      [0.051, x + 0.016, graphite],
      [0.063, x + 0.001, face],
    ], 12, y, z);
    const top = x + (truck ? 0.05 : 0.024);
    b.turn([
      [0, top, alloy],
      [0.028, top, turned],
      [0.035, top - 0.007, alloy],
      [0.035, x + 0.004, graphite],
    ], 6, y, z, a);
  }
}

function build(id) {
  const design = designs[id];
  const b = new Lathe();
  const count = design.windows[0];
  const steps = count === 10 ? 6 : 8;
  tyre(b, design);
  rimAndBrake(b, design, count * steps);
  web(b, design, steps, id === 'samand');
  centre(b, design, count * steps, id);
  return b.geometry();
}

const wheels = new Map();
let material;

export function playerWheel(id, spec, side) {
  id = String(id);
  if (!wheels.has(id)) wheels.set(id, build(id));
  material ??= wheelMaterial();
  const group = new T.Group();
  const wheel = new T.Mesh(wheels.get(id), material);
  wheel.scale.setScalar(spec.R);
  // Turn the casting around rather than mirroring the relief. The group's
  // local X axis still points the same way on either side while driving.
  if (side < 0) wheel.rotation.y = Math.PI;
  wheel.receiveShadow = true;
  group.add(wheel);
  return group;
}
