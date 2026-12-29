import * as T from '../vendor/three.module.min.js';

// Keep the detailed player vehicles to one draw per finish, regardless of
// the number of small parts in the headlights, grilles and passenger cabin.
export class BodyBatch {
  parts = new Map();
  part(material) {
    if (!this.parts.has(material)) this.parts.set(material, { pos: [], normals: [], uv: [], idx: [] });
    return this.parts.get(material);
  }
  add(material, geometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const part = this.part(material);
    const start = part.pos.length / 3;
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    const { position, normal, uv } = geometry.attributes;
    const v = new T.Vector3(), q = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz));
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyQuaternion(q);
      part.pos.push(x + v.x, y + v.y, z + v.z);
      v.fromBufferAttribute(normal, i).applyQuaternion(q);
      part.normals.push(v.x, v.y, v.z);
      part.uv.push(uv?.getX(i) ?? 0, uv?.getY(i) ?? 0);
    }
    if (geometry.index) for (const i of geometry.index.array) part.idx.push(start + i);
    else for (let i = 0; i < position.count; i++) part.idx.push(start + i);
    return this;
  }
  box(material, x, y, z, width, height, depth, rx = 0, ry = 0, rz = 0) {
    return this.add(material, new T.BoxGeometry(width, height, depth), x, y, z, rx, ry, rz);
  }
  quad(material, a, b, c, d) {
    const part = this.part(material);
    const i = part.pos.length / 3;
    const v = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(d));
    const n = v.cross(new T.Vector3().fromArray(c).sub(new T.Vector3().fromArray(a))).normalize();
    part.pos.push(...a, ...b, ...c, ...d);
    for (let j = 0; j < 4; j++) part.normals.push(n.x, n.y, n.z);
    part.uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    part.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
    return this;
  }
  rod(material, a, b, radius, sides = 8) {
    const p = new T.Vector3().fromArray(a), q = new T.Vector3().fromArray(b);
    const mid = p.clone().lerp(q, 0.5);
    const g = new T.CylinderGeometry(radius, radius, p.distanceTo(q), sides);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(p).normalize()));
    return this.add(material, g, mid.x, mid.y, mid.z);
  }
  finish() {
    const result = new T.Group();
    for (const [material, { pos, normals, uv, idx }] of this.parts) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      const mesh = new T.Mesh(g, material);
      mesh.receiveShadow = true;
      result.add(mesh);
    }
    return result;
  }
}
