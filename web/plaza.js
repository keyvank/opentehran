import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats } from './scenery.js';
import { beam } from './architecture.js';
import { flag } from './ashrafi.js';

export const tau = 2 * Math.PI;
const { cos, sin } = Math;

export function plazaMaterials() {
  mats.poolTile = lambert(0xffffff, graphic(256, 256, c => {
    c.fillStyle = '#339fb5';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
      c.fillStyle = `rgba(9,65,112,${0.17 + 0.13 * cos(i * 42 + j * 7)})`;
      c.fillRect(i * 16, j * 16, 15, 15);
    }
    for (let i = 0; i < 41; i++) {
      c.strokeStyle = '#b5fff644';
      c.beginPath();
      c.ellipse((i * 87) % 256, (i * 111) % 256, 13, 4, sin(i), 0, tau);
      c.stroke();
    }
  }), { emissive: 0x073640 });
  mats.spray = new T.MeshBasicMaterial({ color: 0xc3f6ff, transparent: true,
    opacity: 0.67, depthWrite: false, side: T.DoubleSide });
  mats.patina = lambert(0x58473a, mats.curb.map);
  mats.cast = lambert(0x766047, mats.curb.map);
  mats.carved = lambert(0xfff8ea, mats.curb.map);
  mats.rose = lambert(0xe34861);
  mats.honey = lambert(0xf7b936);
}

// Coordinates stay in the local garden frame until the batch is finished.
export class Plaza extends Batch {
  constructor(q) {
    super();
    this.q = q;
    q.solids = [];
  }
  solid(x, z, a, b = a) {
    this.q.solids.push([x, z, a, b]);
  }
  ring(key, x, z, y, a, b, width, n = 48, start = 0, span = tau) {
    const p = (t, r) => [x + (a - r) * cos(t), y, z + (b - r) * sin(t)];
    for (let i = 0; i < n; i++) {
      const t = start + i * span / n, u = t + span / n;
      this.quad(key, p(t, 0), p(u, 0), p(u, width), p(t, width), 0.64, width);
    }
  }
  // A revolved profile, with elliptical plan and optional fluting.
  lathe(key, x, z, y, profile, n = 20, ratio = 1, flute = 0) {
    const p = (i, [r, h]) => {
      const t = i * tau / n, a = r * (i % 2 ? 1 - flute : 1);
      return [x + a * cos(t), y + h, z + ratio * a * sin(t)];
    };
    for (let i = 0; i < n; i++) for (let j = 1; j < profile.length; j++) {
      const a = profile[j - 1], b = profile[j];
      this.quad(key, p(i, a), p(i + 1, a), p(i + 1, b), p(i, b),
        Math.max(0.18, a[0] * tau / n / 1.8), Math.max(0.2, (b[1] - a[1]) / 2));
    }
  }
  disc(key, x, z, y, a, b, h, n = 36) {
    this.lathe(key, x, z, y, [[a, 0], [a, h]], n, b / a);
    const p = t => [x + a * cos(t), y + h, z + b * sin(t)];
    for (let i = 0; i < n; i++) {
      const pts = [p(tau * i / n), p(tau * (i + 1) / n), [x, y + h, z]];
      const part = this.parts[key];
      for (const [u, v, w] of pts) {
        part.idx.push(part.pos.length / 3);
        part.pos.push(u, v, w);
        part.uv.push(u / 3, w / 3);
      }
    }
  }
  ball(key, x, y, z, r, h = r, d = r, n = 10) {
    const profile = [];
    for (let i = 0; i <= 6; i++)
      profile.push([r * sin(Math.PI * i / 6), -h * cos(Math.PI * i / 6)]);
    this.lathe(key, x, z, y, profile, n, d / r);
  }
  // Sweep a taper between two points, including vertical and inclined limbs.
  rod(key, a, b, radius, end = radius, n = 7) {
    const v = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)).normalize();
    const u = new T.Vector3(Math.abs(v.x) > 0.8 ? 0 : 1, Math.abs(v.x) > 0.8 ? 1 : 0, 0)
      .cross(v).normalize();
    const w = v.clone().cross(u);
    const p = (o, r, i) => {
      const t = i * tau / n;
      return o.map((c, j) => c + r * (u.getComponent(j) * cos(t) + w.getComponent(j) * sin(t)));
    };
    for (let i = 0; i < n; i++)
      this.quad(key, p(a, radius, i), p(a, radius, i + 1), p(b, end, i + 1), p(b, end, i));
  }
  pool(x, z, a, b = a, jets = 8, high = 1.9) {
    this.solid(x, z, a, b);
    this.disc('porcelain', x, z, 0.17, a, b, 0.37, 48);
    this.disc('poolTile', x, z, 0.54, a - 0.3, b - 0.3, 0.016, 48);
    this.ring('ivory', x, z, 0.57, a, b, 0.26);
    this.ring('teal', x, z, 0.562, a - 0.34, b - 0.34, 0.11);
    for (let i = 0; i < jets; i++) {
      const t = tau * i / jets;
      const point = f => [x + a * (0.76 - f * 0.62) * cos(t),
        0.57 + 4 * high * f * (1 - f), z + b * (0.76 - f * 0.62) * sin(t)];
      const [u, y, v] = point(0);
      this.ball('whiteLamp', u, y, v, 0.084, 0.044);
      for (let k = 0; k < 8; k++)
        this.rod('spray', point(k / 8), point((k + 1) / 8), 0.033, 0.04, 4);
    }
  }
  flagpole(x, z, h, size = 1.65) {
    this.disc('carved', x, z, 0.15, 0.31, 0.31, 0.43, 12);
    this.rod('steel', [x, 0.5, z], [x, h, z], 0.079, 0.044);
    flag(this, (u, y) => [x + u, h - 0.11 + y, z + 0.16 * sin(4 * u)], size, size * 0.61);
    this.ball('bronze', x, h, z, 0.092);
  }
  lamp(x, z, h = 3.8) {
    this.lathe('iron', x, z, 0.14, [[0.21, 0], [0.18, 0.38], [0.08, 0.54],
      [0.05, h - 0.31], [0.22, h - 0.17]], 8);
    this.ball('light', x, h + 0.15, z, 0.22, 0.31);
    this.lathe('iron', x, z, h + 0.36, [[0.31, 0], [0.09, 0.15], [0, 0.3]], 8);
    this.floor('lampPool', x, z, 9.2, 9.2, 0.222);
  }
  bench(x, z, angle) {
    const p = (u, v, h) => [x + u * cos(angle) - v * sin(angle), h, z + v * cos(angle) + u * sin(angle)];
    for (const u of [-0.75, 0.75]) {
      this.rod('iron', p(u, 0, 0.18), p(u, 0, 0.64), 0.067);
      this.rod('iron', p(u, -0.21, 0.6), p(u, -0.3, 1.08), 0.043);
    }
    for (let j = 0; j < 4; j++)
      beam(this, 'earth', p(-1, j * 0.14 - 0.21, 0.65), p(1, j * 0.14 - 0.21, 0.65), 0.12, 0.052);
    for (const h of [0.89, 1.04]) beam(this, 'earth', p(-1, -0.27, h), p(1, -0.27, h), 0.07, 0.12);
  }
  flowerBed(x, z, a, b, key) {
    this.disc('leaf', x, z, 0.19, a, b, 0.24, 16);
    const n = Math.min(115, Math.ceil(a * b * 18));
    for (let j = 0; j < n; j++) {
      const t = j * 2.4, r = Math.sqrt(j / n);
      const u = x + a * r * cos(t), v = z + b * r * sin(t);
      const y = 0.49 + 0.07 * sin(j * 6.01);
      for (const k of [-1, 1])
        this.quad(j % 7 ? key : 'white', [u - 0.124, y + 0.12, v - k * 0.118],
          [u - 0.039, y - 0.09, v - k * 0.038], [u + 0.039, y - 0.09, v + k * 0.038],
          [u + 0.124, y + 0.12, v + k * 0.118]);
    }
  }
}
