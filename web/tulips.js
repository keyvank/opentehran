import * as T from './vendor/three.module.min.js';

// Two resolutions of the same plant. All instances in a plot share the
// geometry and materials, including the curled leaves and inner petals.
function plant(detail) {
  const pos = [],
    color = [],
    idx = [];
  function sheet(cols, rows, surface) {
    const first = pos.length / 3;
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= cols; j++) {
        const [x, y, z, r, g, b] = surface(j / cols, i / rows);
        pos.push(x, y, z);
        color.push(r, g, b);
        if (i && j) {
          const k = first + i * (cols + 1) + j;
          idx.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
        }
      }
  }
  const tau = Math.PI * 2;
  const bend = (t) => 0.043 * t * t;
  // Keep the base darker where the leaves overlap and touch the soil.
  sheet(detail ? 6 : 3, detail ? 4 : 1, (s, t) => {
    const a = s * tau;
    return [
      bend(t) + 0.005 * Math.cos(a),
      t * 0.407,
      0.005 * Math.sin(a),
      0.032 + 0.13 * t,
      0.084 + 0.224 * t,
      0.012 + 0.036 * t,
    ];
  });
  for (let k = 0; k < (detail ? 5 : 3); k++) {
    const a = k * 2.39,
      c = Math.cos(a),
      s = Math.sin(a);
    sheet(detail ? 4 : 2, detail ? 7 : 2, (u, t) => {
      const f = 2 * u - 1;
      const w = f * 0.033 * Math.pow(Math.sin(Math.PI * (0.17 + 0.83 * t)), 0.73);
      const r = (0.18 - k * 0.024) * t ** 1.63 + Math.abs(w) * 0.44;
      const y = 0.023 * k + t * (0.23 + 0.037 * k) + 0.06 * Math.sin(t * Math.PI) - t * t * 0.04;
      const light = (0.22 + 0.85 * t) * (1 + 0.18 * f) * (f === 0 ? 1.18 : 1);
      return [
        c * r - s * w + bend(t * 0.78),
        y,
        s * r + c * w,
        0.072 * light,
        0.236 * light,
        0.045 * light,
      ];
    });
  }
  const petals = detail ? 6 : 5;
  for (let k = 0; k < petals; k++) {
    const outer = detail && k >= 3;
    const a = (k * tau) / (detail ? 3 : 5) + (outer ? 1.04 : 0);
    sheet(detail ? 6 : 2, detail ? 6 : 2, (u, t) => {
      const f = 2 * u - 1;
      const angle = a + f * (detail ? 1.24 : 0.79) * (0.96 - 0.14 * t) + 0.06 * Math.sin(5 * t);
      const radius =
        0.007 +
        (0.039 + (outer ? 0.007 : 0)) * Math.sin(2.42 * t) ** 0.66 +
        0.009 * t * t +
        0.004 * Math.cos(f * 3) * t;
      const y = 0.399 + t * (0.104 + (outer ? -0.009 : 0) + 0.004 * Math.sin(4 * k) - 0.018 * f * f);
      const light = (0.47 + 0.64 * t) * (0.93 + 0.07 * Math.cos(f * 5.1)) * (outer ? 1.05 : 0.92);
      // Negative red denotes a petal. The vertex shader tints just the
      // flower using instanceColor; foliage keeps its botanical palette.
      return [
        bend(1) + 0.012 * t + radius * Math.cos(angle),
        y,
        radius * Math.sin(angle),
        -light,
        0.006 + 0.048 * t ** 5,
        0.004 + 0.027 * t ** 8,
      ];
    });
  }
  if (detail)
    for (let k = 0; k < 5; k++) {
      const a = (k * tau) / 5;
      sheet(3, 2, (u, t) => {
        const r = t > 0.5 ? 0.004 : 0.001;
        return [
          0.05 + 0.012 * Math.sin(a) + r * Math.sin(u * tau),
          0.409 + t * 0.069,
          0.012 * Math.cos(a) + r * Math.cos(u * tau),
          0.37,
          0.17,
          0.012,
        ];
      });
    }
  const g = new T.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(color, 3));
  g.computeVertexNormals();
  return g;
}

function petalMaterial() {
  const material = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <color_vertex>',
      `
      vColor=color;
      if (color.r<0.) {
        vColor=instanceColor*(-color.r)+vec3(color.b,color.g,color.b);
      }
    `,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      outgoingLight+=diffuseColor.rgb*.14;
      #include <opaque_fragment>`,
    );
  };
  return material;
}

// For irregular beds, supply the grade of each stem rather than tilting
// the whole row. Keep the low-detail mesh for these long campus borders.
export function hillsideTulips(parent, points) {
  const flowers = new T.InstancedMesh(plant(false), petalMaterial(), points.length);
  const pose = new T.Object3D();
  const reds = [0xcf1d24, 0xee3532, 0xcc191d, 0xf2ba27, 0xfdf4c8];
  const ink = new T.Color();
  for (const [i, [x, y, z]] of points.entries()) {
    pose.position.set(x, y, z);
    pose.rotation.set(Math.sin(i) * 0.12, x * z, Math.cos(i * 6.1) * 0.16);
    pose.scale.setScalar(0.88 + Math.sin(i * 37.45) * 0.19);
    pose.updateMatrix();
    flowers.setMatrixAt(i, pose.matrix);
    flowers.setColorAt(i, ink.setHex(reds[i % reds.length]));
  }
  flowers.castShadow = flowers.receiveShadow = true;
  flowers.computeBoundingSphere();
  parent.add(flowers);
}

export function tulipBeds(parent, batch) {
  const material = petalMaterial();
  const high = plant(true),
    low = plant(false),
    matrix = new T.Object3D();
  const palette = [
    0xd70c0e, 0xff2610, 0xd50418, 0xed0923, 0xf73a11, 0xfbb516, 0xffd938, 0xfef1ce, 0xe83255,
  ].map((c) => new T.Color(c));
  let state = 71;
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const plots = [];
  function bed(x, z, len) {
    batch.box('edging', x + len / 2, 0.067, z, len, 0.125, 0.86);
    batch.floor('bed', x + len / 2, z, len - 0.07, 0.77, 0.194, 1.3);
    batch.floor('shadow', x + len / 2, z, len + 2, 1.63, 0.153);
    const chunks = Math.ceil(len / 3.6);
    for (let j = 0; j < chunks; j++) {
      const span = len / chunks,
        mid = x + (j + 0.5) * span,
        count = Math.floor(span / 0.136);
      const flowers = new T.InstancedMesh(low, material, 5 * count);
      flowers.position.set(mid, 0.194, z);
      for (let i = 0; i < count; i++)
        for (let row = 0; row < 5; row++) {
          const u = (i + 0.52 + rand() * 0.36 - 0.18) / count;
          const n = i * 5 + row;
          const spike = (rand() - 0.5) * 0.12;
          const size = 0.75 + spike + 0.26 * rand();
          matrix.position.set((u - 0.5) * span, 0, (row - 2) * 0.145 + (rand() - 0.5) * 0.07);
          matrix.rotation.set((rand() - 0.5) * 0.23, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
          matrix.scale.set(size * (0.88 + 0.38 * rand()), size + 0.04 * Math.sin(mid + u * span), size);
          matrix.updateMatrix();
          flowers.setMatrixAt(n, matrix.matrix);
          const shade = row === 0 && rand() > 0.42 ? 5 + Math.floor(rand() * 3) : Math.floor(rand() * 5);
          flowers.setColorAt(n, palette[shade].clone().multiplyScalar(0.68 + rand() * 0.53));
        }
      flowers.receiveShadow = flowers.castShadow = true;
      flowers.computeBoundingSphere();
      parent.add(flowers);
      plots.push(flowers);
    }
  }
  for (const side of [-1, 1]) {
    bed(-73, 1 + side * 15.34, 9.75);
    bed(-61, 1 + side * 16.35, 30);
    bed(36, side * 7.9, 13);
    bed(55, side * 8.15, 18);
  }
  return (x, z) => {
    for (const plot of plots) {
      const d = Math.hypot(x - plot.position.x, z - plot.position.z);
      plot.visible = d < 105;
      plot.geometry = d < 6.2 ? high : low;
    }
  };
}
