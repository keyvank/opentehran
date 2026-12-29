// Build with draco3dgltf 1.5.7 and meshoptimizer 1.3.0. Input: three.js examples/models/gltf/ferrari.glb
// Retain the exterior, joints and wheels, not the detailed cabin.
const fs = require('node:fs');
const src = fs.readFileSync(process.argv[2]);
const len = src.readUInt32LE(12),
  gltf = JSON.parse(src.subarray(20, 20 + len));
const bin = src.subarray(28 + len);
require('draco3dgltf')
  .createDecoderModule({})
  .then(async (d) => {
    const { MeshoptSimplifier: opt } = await import('meshoptimizer');
    await opt.ready;
    const decoder = new d.Decoder();
    const blocks = [];
    for (const n of gltf.nodes) {
      if (n.mesh == null || /^(interior|leather|carpet|steering|wipers|trim)/.test(n.name)) {
        delete n.mesh;
        continue;
      }
      const p = gltf.meshes[n.mesh].primitives[0];
      const spec = p.extensions.KHR_draco_mesh_compression;
      const b = gltf.bufferViews[spec.bufferView],
        data = bin.subarray(b.byteOffset, b.byteOffset + b.byteLength);
      const m = new d.Mesh(),
        db = new d.DecoderBuffer();
      db.Init(new Int8Array(data), data.length);
      if (!decoder.DecodeBufferToMesh(db, m).ok()) throw Error('draco');
      let pos = m.num_points(),
        size = pos * 3;
      const attributes = [];
      for (const k of ['POSITION', 'NORMAL']) {
        const a = decoder.GetAttributeByUniqueId(m, spec.attributes[k]),
          v = new d.DracoFloat32Array();
        decoder.GetAttributeFloatForAllPoints(m, a, v);
        const array = new Int16Array(size + (size % 2));
        for (let i = 0; i < size; i++)
          array[i] = Math.round(v.GetValue(i) * (k === 'NORMAL' ? 32767 : 8000));
        attributes.push(array);
        d.destroy(v);
      }
      const face = new d.DracoInt32Array(),
        idx = new Uint32Array(m.num_faces() * 3);
      for (let i = 0; i < m.num_faces(); i++) {
        decoder.GetFaceFromMesh(m, i, face);
        for (let j = 0; j < 3; j++) idx[3 * i + j] = face.GetValue(j);
      }
      const ratio = n.name === 'body' ? 0.46 : 0.16;
      const positions = Float32Array.from(attributes[0].subarray(0, size));
      const [reduced] = opt.simplify(
        idx,
        positions,
        3,
        Math.max(48, Math.floor(m.num_faces() * ratio) * 3),
        0.01,
        n.name === 'body' ? [] : ['Permissive'],
      );
      const [remap, vertices] = opt.compactMesh(reduced);
      n.mesh = [vertices, reduced.length / 3];
      for (const attr of attributes) {
        const out = new Int16Array(vertices * 3 + (vertices % 2));
        for (let i = 0; i < remap.length; i++)
          if (remap[i] < vertices) {
            out.set(attr.subarray(i * 3, i * 3 + 3), remap[i] * 3);
          }
        blocks.push(Buffer.from(out.buffer));
      }
      blocks.push(Buffer.from(Uint32Array.from(reduced).buffer));
      d.destroy(m);
      d.destroy(db);
      d.destroy(face);
    }
    const header = Buffer.from(JSON.stringify(gltf.nodes));
    const length = Buffer.alloc(4);
    length.writeUInt32LE(header.length);
    fs.writeFileSync(
      'web/assets/car.bin',
      Buffer.concat([length, header, Buffer.alloc((4 - (header.length % 4)) % 4), ...blocks]),
    );
  });
