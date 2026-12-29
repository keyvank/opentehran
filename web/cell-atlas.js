// Rows are keyed by work cell, but sign meshes belong to the independently
// streamed 384 m street packet that contains their post.
import * as T from './vendor/three.module.min.js';
import { TOTAL, cellAt, centerOf, reviewed, ringOf } from './grid.js';
import { cultureBoard } from './cells/culture.js';

let atlas, loading;
const signs = new Map();
export function loadAtlas() {
  return (loading ??= fetch('/assets/cell-atlas.json')
    .then((r) => r.json())
    .then((rows) => {
      if (rows.length !== TOTAL) throw Error('Invalid cell atlas');
      atlas = rows;
      for (let k = 0; k < rows.length; k++) {
        const row = rows[k];
        if (row.length === 6 || ((reviewed.has(k) || ringOf(k) === 4) && ringOf(k) !== 3)) continue;
        const key = `${Math.floor(row[6] / 384)},${Math.floor(row[7] / 384)}`;
        if (!signs.has(key)) signs.set(key, []);
        signs.get(key).push(k);
      }
    })
    .catch((error) => {
      // The base map and the authored viewpoints can run without this layer.
      console.warn('Street atlas unavailable', error);
    }));
}

export function cellView(k) {
  const override = reviewed.get(k)?.view;
  if (override) return override;
  const [cx, cz] = centerOf(k);
  const row = atlas?.[k];
  if (!row) return [cx, cz, 0, 0.085];
  const x = cx + row[0] / 10, z = cz + row[1] / 10;
  const heading = row.length > 6 ? Math.atan2(row[6] - x, z - row[7]) : row[2] / 1000;
  return [x, z, heading, row.length > 6 ? 0.07 : 0];
}

export function cellDescription(k) {
  const row = atlas?.[k];
  if (!row) return '';
  if (row[3] < 0) return 'No clear walking route in this cell';
  return row[8] || row[9] || '';
}

// The atlas includes features crossing into a cell from other street packets.
// Check it at tile margins, where the local terrain mask is incomplete.
export function openGround(x, z) {
  const row = atlas?.[cellAt(x, z)];
  return row && row[3] === 0 && !row[4] && !row[5];
}

// These are illustrative wayfinding signs for nearby mapped destinations.
// The pointer gives a straight-line bearing, not a turn-by-turn instruction.
function plate(row, heading) {
  const [, , , , , , x, z, en, fa, u, v, kind] = row;
  const street = kind === 'street';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const c = canvas.getContext('2d');
  c.fillStyle = street ? '#114480' : '#085340';
  c.fillRect(0, 0, 512, 192);
  c.strokeStyle = c.fillStyle = '#fffaf0';
  c.lineWidth = 5;
  c.beginPath();
  c.roundRect(8, 8, 496, 176, 12);
  c.stroke();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const center = street ? 256 : 303, width = street ? 462 : 370;
  if (!street) {
    c.save();
    c.translate(62, 70);
    c.rotate(Math.atan2(u - x, z - v) - heading);
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(0, 38);
    c.lineTo(0, -32);
    c.moveTo(-26, -8);
    c.lineTo(0, -36);
    c.lineTo(26, -8);
    c.stroke();
    c.restore();
    c.font = '700 29px Inter';
    c.fillText(`${Math.round(Math.hypot(u - x, v - z))} m`, 62, 146, 86);
  }
  if (fa) {
    c.font = '700 65px Vazir';
    c.direction = 'rtl';
    c.fillText(fa, center, en ? 63 : 92, width);
  }
  if (en) {
    c.font = '700 43px Inter';
    c.direction = 'ltr';
    c.fillText(en, center, fa ? 139 : 96, width);
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshLambertMaterial({ map });
}

export function addSigns(key, group, batch, clear, metal, roads, lots) {
  const posts = [];
  for (const k of signs.get(key) || []) {
    const row = atlas[k], x = row[6], z = row[7];
    if (!clear(x, z)) continue;
    const [cx, cz] = centerOf(k);
    const heading = Math.atan2(x - cx - row[0] / 10, cz + row[1] / 10 - z);
    const frame = new T.Mesh(new T.BoxGeometry(2.94, 1.12, 0.08), metal);
    frame.position.set(x, 2.95, z);
    frame.rotation.y = -heading;
    const face = new T.Mesh(new T.PlaneGeometry(2.88, 1.08), plate(row, heading));
    face.position.set(x - Math.sin(heading) * 0.05, 2.95, z + Math.cos(heading) * 0.05);
    face.rotation.y = -heading;
    face.geometry.addEventListener('dispose', () => {
      face.material.map.dispose();
      face.material.dispose();
    });
    group.add(frame, face);
    if (ringOf(k) === 3) posts.push(cultureBoard(k, group, batch, frame, roads, lots));
    else {
      batch.box('metal', x, -0.1, z, 0.103, 2.9, 0.103);
      batch.box('yellow', x, 0.63, z, 0.113, 0.18, 0.113);
      batch.box('metal', x, 0, z, 0.22, 0.35, 0.22);
      posts.push({ x, z });
    }
  }
  return posts;
}
