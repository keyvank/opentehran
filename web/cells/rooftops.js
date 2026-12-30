import { ShapeUtils, Vector2 } from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { detailQuad, tiles } from './detail-atlas.js';

// Use the same diagonals as scenery.polygon. A triangle's incircle gives
// both a safe setback (even inside a re-entrant lot) and one roof plane.
function seat(points, style) {
  const ring = points.map(([x, z]) => new Vector2(x, z));
  let best, radius = 0.66;
  for (const [i, j, k] of ShapeUtils.triangulateShape(ring, [])) {
    const a = ring[i], b = ring[j], c = ring[k];
    const u = b.distanceTo(c), v = c.distanceTo(a), w = a.distanceTo(b);
    const area = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const perimeter = u + v + w;
    const r = Math.abs(area) / perimeter;
    if (!(r >= radius) || (r === radius && (style & 1))) continue;
    radius = r;
    best = { i, j, k, area, r, x: (u * a.x + v * b.x + w * c.x) / perimeter,
      z: (u * a.y + v * b.y + w * c.y) / perimeter };
  }
  return best;
}

function cover(batch, p, key, x, w, d, y) {
  batch.quad(key, p(x-w,d,y), p(x+w,d,y), p(x+w,-d,y), p(x-w,-d,y));
}

// Koler-e abi with folded lid and an occasional galvanised return duct.
function cooler(batch, p, x, base, size, duct) {
  const top = base + size * 2.26;
  for (const s of [-size, size]) {
    detailQuad(batch, tiles.cooler, p(x-s,s,base), p(x+s,s,base), p(x+s,s,top), p(x-s,s,top));
    detailQuad(batch, tiles.cooler, p(x+s,s,base), p(x+s,-s,base), p(x+s,-s,top), p(x+s,s,top));
  }
  cover(batch, p, 'laneCoping', x, size + 0.05, size + 0.05, top);
  if (!duct) return;
  const a = x + size, b = a + 0.79;
  for (const s of [-0.31, 0.31])
    batch.quad('metal', p(a,s,0), p(b,s,0), p(b,s,0.66), p(a,s,0.93));
  batch.quad('metal', p(b,0.31,0), p(b,-0.31,0), p(b,-0.31,0.66), p(b,0.31,0.66));
  batch.quad('laneCoping', p(a,0.31,0.93), p(b,0.31,0.66), p(b,-0.31,0.66), p(a,-0.31,0.93));
}

const drum = Array.from({ length: 8 }, (_, i) =>
  [Math.sin(i * Math.PI / 4), Math.cos(i * Math.PI / 4)]);

function tank(batch, p, style) {
  const r = 0.64 + ((style >> 8) & 3) * 0.056, h = 1.48 + ((style >> 11) & 3) * 0.13;
  const foot = drum.map(([x, z]) => p(x*r, z*r, 0));
  const rim = drum.map(([x, z]) => p(x*r, z*r, h));
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    detailQuad(batch, tiles.tank, foot[i], foot[j], rim[j], rim[i]);
  }
  const crown = p(0, 0, h + 0.12);
  for (let i = 0; i < 8; i += 2)
    batch.quad('laneCoping', crown, rim[i], rim[i+1], rim[(i+2) % 8]);
  cover(batch, p, 'metal', 0, 0.18, 0.18, h + 0.13);
}

function stairs(batch, p, space, style) {
  const w = Math.min(1.55 + ((style >> 6) & 3) * 0.16, (space - 0.16) * 0.79);
  const d = Math.min(1.22 + ((style >> 8) & 3) * 0.08, (space - 0.16) * 0.60);
  const top = 2.36 + ((style >> 10) & 3) * 0.15;
  const wall = style & 32 ? 'laneBrick' : 'laneCoping';
  for (const s of [-1, 1]) {
    const u = w*s, v = d*s;
    batch.quad(wall, p(-u,v,0), p(u,v,0), p(u,v,top), p(-u,v,top), w, top/2);
    batch.quad(wall, p(u,v,0), p(u,-v,0), p(u,-v,top), p(u,v,top), d, top/2);
  }
  cover(batch, p, style & 16 ? 'metal' : 'laneCoping', 0, w + 0.11, d + 0.1, top);
  const door = (u, y) => p(u, d + 0.035, y);
  detailQuad(batch, tiles.door, door(-1.04,0), door(0.06,0), door(0.06,2.1), door(-1.04,2.1));
  if (style & 4096) {
    const pane = (u, y) => p(w + 0.035, u, y);
    detailQuad(batch, tiles.glass, pane(0.6,1.35), pane(-0.6,1.35), pane(-0.6,2.04), pane(0.6,2.04));
  }
  if ((style & 0xe000) === 0) cooler(batch, p, -0.37, top, 0.5, false);
}

export function block(batch, points, h, seed, roofY) {
  if (h < 3 || points.length < 3) return;
  const hash = Math.imul(seed ^ (seed >>> 16), 0x85ebca6b);
  const style = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35) >>> 0;
  const pick = style >>> 24;
  const pad = seat(points, style);
  if (!pad) return;
  const { i, j, k, area, r, x, z } = pad;
  const a = points[i], b = points[j], c = points[k];
  const flat = roofY !== undefined;
  const ha = flat ? 0 : height(...a), db = flat ? 0 : height(...b) - ha, dc = flat ? 0 : height(...c) - ha;
  const gx = (db * (c[1] - a[1]) - dc * (b[1] - a[1])) / area;
  const gz = (dc * (b[0] - a[0]) - db * (c[0] - a[0])) / area;
  const level = roofY ?? h + ha + gx * (x - a[0]) + gz * (z - a[1]);
  const point = (u, v, y, follow) => [
    u, level + y - (flat ? 0 : height(u, v)) + (follow ? gx * (u - x) + gz * (v - z) : 0), v,
  ];

  // Privacy parapets on outer sides, never a triangulation diagonal. Taper
  // the ends towards the seat to inset even the coping on acute corners.
  let longest = 0, co = 1, si = 0;
  for (const [m, n] of [[i, j], [j, k], [k, i]]) {
    if ((m + 1) % points.length !== n && (n + 1) % points.length !== m) continue;
    const u = points[m], v = points[n], dx = v[0] - u[0], dz = v[1] - u[1];
    const len = Math.hypot(dx, dz);
    if (len > longest) {
      longest = len;
      co = dx / len;
      si = dz / len;
    }
    if (flat || len < 3.2 || len > 34 || (pick < 212 && (style & 0x30000))) continue;
    const edge = (q, inset, y) =>
      point(q[0] + (x - q[0]) * inset / r, q[1] + (z - q[1]) * inset / r, y, true);
    const top = 0.68 + ((style >> 19) & 3) * 0.1;
    batch.quad(style & 64 ? 'laneBrick' : 'laneCoping', edge(u,0.11,0), edge(v,0.11,0),
      edge(v,0.11,top), edge(u,0.11,top), len/2.3, top/2.3);
    batch.quad('laneCoping', edge(u,0.03,top), edge(v,0.03,top), edge(v,0.2,top), edge(u,0.2,top), len/3, 0.06);
  }

  let space = r - 0.24;
  // frontage() can add a cooler 1.65 m behind either street-facing edge
  // of a low infill shell. Reserve its depth without needing a kerb search.
  if (points.length === 4 && (seed & 1) && h <= 15) {
    for (const m of [0, 2]) {
      const u = points[m], v = points[m+1], dx = v[0] - u[0], dz = v[1] - u[1];
      const len = Math.hypot(dx, dz);
      if (len > 8) space = Math.min(space, Math.abs((x-u[0])*dz - (z-u[1])*dx) / len - 2.5);
    }
  }
  if (space < 0.86 || gx * gx + gz * gz > 0.04) return;
  // Cancel the upcoming per-vertex lift for level lids and lintels. Only
  // the feet should touch the roof plane, not the terrain underneath it.
  const p = (u, v, y) => point(x + u*co - v*si, z + u*si + v*co, y, y === 0);
  if (pick < 23) tank(batch, p, style);
  else if (pick < 135 && h >= 5 && space > 2.02) stairs(batch, p, space, style);
  else if (pick < 212) {
    const size = Math.min(0.51 + ((style >> 10) & 3) * 0.04, space * 0.7 - 0.05);
    if (space > 1.75 && h >= 7 && (style & 12) === 0) {
      cooler(batch, p, -0.78, 0, size, false);
      cooler(batch, p, 0.78, 0, size - 0.06, false);
    } else cooler(batch, p, 0, 0, size, space > 1.55 && (style & 12) === 4);
  } else if (space > 1.1 && (style & 2)) {
    detailQuad(batch, tiles.rack, p(-1.1,0,0), p(1.1,0,0), p(1.1,0,1.51), p(-1.1,0,1.51));
  }
}
