import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';

const grade = 0.066, width = 3.45, length = 5.2;
const pair = [-1, 1], steel = 0x88969e;

// Keep the existing continuous plaza and its baked shadows. Project only
// the court's depth into a thin band above that surface, retaining normal
// perspective, UVs and parallax. Clip to the ray's crossing of the lip:
// from the sides one sees the INSIDE of the opposing wall, never its back.
export function stairMaterial(map) {
  const m = new T.MeshBasicMaterial({ map, vertexColors: true, side: T.DoubleSide });
  m.onBeforeCompile = shader => {
    const varying = 'varying vec3 atLip;\n';
    shader.vertexShader = varying + shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vec3 eye = (cameraPosition - modelMatrix[3].xyz) * mat3(modelMatrix);
      float rise = max(0.2, eye.y - ${grade});
      float drop = ${grade} - position.y;
      atLip = vec3(position.xz * rise + eye.xz * drop, rise + drop);
      gl_Position.z += projectionMatrix[3].z * (0.055 + 0.976 * drop) / (rise - 0.055);
    `);
    shader.fragmentShader = varying + shader.fragmentShader.replace('#include <color_fragment>', `
      if (any(greaterThan(abs(atLip.xy), vec2(${width}, ${length}) * atLip.z))) discard;
      #include <color_fragment>
    `);
  };
  m.customProgramCacheKey = () => 'azadivisit-steps';
  return m;
}

function urn(b, x, y, z, k) {
  b.lathe(k, x, z, y, [[0.28, 0], [0.28, 0.08], [0.13, 0.18], [0.11, 0.39],
    [0.19, 0.43], [0.16, 0.5], [0.37, 0.64], [0.39, 0.72]], 20, 1, 0.09);
  b.disc(k, x, z, y + 0.72, 0.41, 0.41, 0.053, 16);
  b.disc(0x443222, x, z, y + 0.773, 0.35, 0.35, 0.013, 16);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4, r = i ? 0.17 : 0;
    b.ball([0x46602b, 0x678234, 0x758935][i % 3], x + r * Math.cos(a),
      y + 0.97 + (i ? 0.028 * Math.sin(i) : 0.16), z + r * Math.sin(a), 0.2, 0.32, 0.2, 6);
  }
}

// The museum is below grade. Stop at the chained overlook above the first
// riser; the player can walk around all four sides of the opening.
export function parapet(b) {
  for (const s of pair) {
    const x = s * 3.61;
    b.box('limestone', x, grade, 0, 0.32, 0.24, 10.4);
    b.box(0x8c867e, x, 0.306, 0, 0.34, 0.047, 10.4);
    for (let i = 0; i < 8; i++) {
      const z = i * 1.45 - 5.1;
      b.box(steel, x, 0.35, z, 0.045, 0.5, 0.045);
    }
    b.rod(steel, [x, 0.86, -5.34], [x, 0.86, 5.1], 0.041);
    b.box('limestone', s * 3.01, grade, 5.1, 0.83, 0.09, 0.84);
    urn(b, s * 3.01, 0.156, 5.1, 'limestone');
    b.disc(0x49443a, s * 2.55, 5.3, grade, 0.145, 0.145, 0.04, 12);
    b.rod(steel, [s * 2.55, 0.1, 5.3], [s * 2.55, 0.73, 5.3], 0.034);
    b.ball(0xc3a36a, s * 2.55, 0.74, 5.3, 0.054);
    b.floor('lampPool', s * 2.9, 6.05, 3.4, 3.4, 0.083);
  }
  const point = i => [i * 0.425, 0.4 + i * i * 0.008, 5.3];
  for (let i = -6; i < 6; i++) b.rod(0x794336, point(i), point(i + 1), 0.022);
  b.box('limestone', 0, grade, -5.36, 7.54, 0.24, 0.32);
  for (let i = -2; i < 3; i++) b.box(steel, 1.42 * i, 0.29, -5.36, 0.045, 0.56, 0.045);
  b.rod(steel, [-3.65, 0.86, -5.36], [3.65, 0.86, -5.36], 0.041);
}

export function steps(b) {
  const base = grade - 18 * 0.15;
  // Two flights, landing, warm nosings and inset step lights.
  let z = length;
  for (let i = 0; i < 18; i++) {
    const y = grade - 0.15 * (i + 1), d = i === 8 ? 1.36 : 0.29;
    b.wall(0x716356, [-width, z], [width, z], y, 0.15);
    b.floor(i < 9 ? 0xd2c6af : 0xb4a995, 0, z - d / 2, 6.9, d, y);
    b.floor(0x736658, 0, z - d + 0.085, 6.9, 0.056, y + 0.006);
    b.floor(0xf1dfc2, 0, z - d + 0.023, 6.9, 0.046, y + 0.006);
    for (let j = -2; j <= 2; j++) b.floor(0xa19788, 1.29 * j, z - (d - 0.115) / 2,
      0.016, d - 0.115, y + 0.006);
    for (const s of pair) {
      b.floor(0x928977, s * 3.31, z - d / 2, 0.28, d, y + 0.009);
      if (i % 3 === 2) b.floor(0xffda8c, s * 3.31, z - d / 2, 0.14, 0.21, y + 0.015);
    }
    z -= d;
  }
  b.floor(0x323535, 0, (z - length) / 2, 6.9, length + z, base);
  for (let i = -4; i <= 4; i++) for (let j = 0; j < 5; j++)
    b.floor((i + j) % 2 ? 0x5e5e58 : 0x666762, i * 0.766, z - (j + 0.5) * 0.76,
      0.75, 0.74, base + 0.01);
  for (const s of pair) {
    const a = width * s;
    b.wall(s < 0 ? 0xc8beaa : 0xa39a8b, [a, -length], [a, length], base, grade - base);
    for (let i = 0; i < 3; i++) {
      const x = a - s * 0.026, v = -4 + 1.64 * i, y = -1.61;
      const p = (t, h) => [x, y + h, v + t * s];
      b.print((s > 0 ? 3 : 0) + i, p(-0.68, 0), p(0.68, 0), p(0.68, 1.36), p(-0.68, 1.36));
    }
    urn(b, 2.53 * s, base + 0.02, -2.63, 0xcebb9b);
    const side = a - s * 0.12;
    beam(b, 0x918675, [side, -0.085, 3.6], [side, -0.59, 2.87], 0.14, 0.074);
    beam(b, 0x918675, [side, -0.59, 2.87], [side, -0.59, 1.51], 0.14, 0.074);
    beam(b, 0x918675, [side, -0.59, 1.51], [side, -1.94, -1.1], 0.14, 0.074);
  }
  // Dark granite reveals with the stepped, faceted Ancestors passage
  // beyond. The six architectural diagrams are on the return walls.
  b.wall(0x141d23, [-width, -length], [width, -length], base, grade - base);
  for (const s of pair) {
    b.box(0x333333, 2.39 * s, base, -5.07, 2.1, 2.14, 0.24);
    b.box(0x57524b, 2.4 * s, base + 0.02, -4.92, 1.97, 2.03, 0.08);
    b.box(0x9f907b, 1.3 * s, base, -4.86, 0.22, 1.8, 0.6);
    b.box(0xfdd293, 1.74 * s, -1.93, -4.84, 0.079, 0.65, 0.041);
    b.box(0x303c40, 0.83 * s, base, -4.76, 0.68, 1.92, 0.1);
    b.box(0x657879, 0.82 * s, base + 0.14, -4.69, 0.52, 1.69, 0.05);
    b.box(0xdec191, 0.61 * s, -1.93, -4.57, 0.04, 0.53, 0.15);
    const p = (x, y) => [x * s, y, -4.52];
    beam(b, 0xada08d, p(1.19, -0.94), p(0, -0.8), 0.21, 0.1);
  }
  b.box(0x373a38, 0, -0.77, -4.97, 6.9, grade + 0.77, 0.46);
  b.card('lintel', 0, -0.74, -4.7, 6.84, 0.77);
}
