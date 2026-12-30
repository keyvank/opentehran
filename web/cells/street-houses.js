import { districtPhoto, graphic, inDistrict, lambert, mats, polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { nearTajrish } from '../tajrish-plan.js';
import { roofTone } from '../roof-tones.js';
import { shopLabel, streetFace } from './frontages.js';
import { detailQuad, drawDetails, tiles } from './detail-atlas.js';
import { roofPlant } from './detail-roofs.js';
import { shopFront, upperFront } from './detail-fronts.js';
import { districtStyle } from './district-style.js';
import { block as balconies } from './balconies.js';
import { block as rooftop } from './rooftops.js';

// Tehran courtyard doors, from the sheet-metal and ironwork patterns in
// the Zanjani and Gheytarieh street references. Four pairs share one atlas.
function gates(c) {
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(i * 256, 0);
    c.fillStyle = ['#435954', '#ae9f83', '#533d34', '#4a5964'][i];
    c.fillRect(0, 0, 256, 256);
    const line = (x, y, w, h) => {
      c.fillStyle = '#fff6db57';
      c.fillRect(x + 2, y + 2, w, h);
      c.fillStyle = '#191e20bb';
      c.fillRect(x, y, w, h);
    };
    for (const x of [3, 125, 247]) line(x, 0, 6, 256);
    for (const y of [2, 45, 202, 248]) line(0, y, 256, 6);
    for (let x = 14; x < 246; x += 10) line(x, 7, 3, 37);
    for (const x of [67, 189]) {
      for (let j = -4; j <= 4; j++) {
        line(x + j * 11, 211, 2, 31);
        if (i % 2) line(x + j * 12, 51, 2, 151);
      }
      if (i !== 3) {
        c.save();
        c.translate(x, 125);
        c.scale(1, 1.65);
        c.rotate(Math.PI / 4);
        c.strokeStyle = i === 1 ? '#554634' : '#cbb283';
        c.lineWidth = 3;
        c.strokeRect(-25, -25, 50, 50);
        c.strokeRect(-16, -16, 32, 32);
        c.restore();
      }
    }
    // Narrow pedestrian wicket, letter slot, hinges and handle.
    if (i % 2) {
      for (const x of [141, 226]) line(x, 58, 4, 185);
      line(141, 58, 88, 4);
      line(141, 240, 88, 4);
      line(162, 181, 47, 7);
      for (const y of [76, 195]) line(227, y, 7, 21);
    }
    line(149, 144, 6, 26);
    c.fillStyle = '#d1b87c';
    c.fillRect(151, 147, 16, 4);
    if (i === 0) {
      // Coloured glass lights above the car door.
      for (let x = 25; x < 248; x += 41) {
        c.save();
        c.translate(x, 26);
        c.rotate(Math.PI / 4);
        c.fillStyle = '#275f79';
        c.fillRect(-10, -10, 20, 20);
        c.strokeStyle = '#c9bb8f';
        c.lineWidth = 2;
        c.strokeRect(-10, -10, 20, 20);
        c.rotate(Math.PI / 4);
        c.strokeRect(-8, -8, 16, 16);
        c.restore();
      }
    } else if (i === 3) {
      c.fillStyle = '#eee9d9';
      c.fillRect(29, 95, 74, 62);
      c.fillStyle = '#184880';
      c.strokeStyle = '#bc3d34';
      c.lineWidth = 5;
      c.beginPath();
      c.arc(66, 116, 15, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(55, 105);
      c.lineTo(77, 127);
      c.stroke();
      c.fillStyle = '#282d33';
      c.direction = 'rtl';
      c.textAlign = 'center';
      c.font = '700 15px Vazir';
      c.fillText('پارک ممنوع', 66, 150, 68);
    }
    c.restore();
  }
}

// Make a repeatable four-bay sheet from the Enghelab photograph. The
// original includes a streetlight, tree and shop lettering which otherwise
// recur all the way up a tower. Keep the recessed balcony in column zero.
function officeBays(image) {
  return graphic(672, 480, c => {
    for (let j = 0; j < 3; j++) {
      const y = j * 160;
      c.drawImage(image, 0, y, 194, 160, 0, y, 168, 160);
      for (let i = 1; i < 4; i++) {
        const x = i * 168;
        const air = j === 0 && i === 2;
        c.drawImage(image, air ? 366 : 198, air || (i + j) % 2 ? 0 : 155, 168, 160, x, y, 168, 160);
        if (air) continue;
        if (j === i - 1) {
          // Aluminium roller blind partly drawn into the reveal.
          for (let n = 0; n < i + 2; n++) {
            c.fillStyle = '#666156';
            c.fillRect(x + 30, y + 54 + n * 6, 108, 6);
            c.fillStyle = '#ccc6b8';
            c.fillRect(x + 30, y + 54 + n * 6, 108, 4);
          }
        } else if (i !== 2) {
          for (const u of [34, 111]) for (let n = 0; n < 6; n++) {
            c.fillStyle = n % 2 ? '#ede4c966' : '#b1a58d66';
            c.fillRect(x + u + n * 4, y + 74, 4, 54);
          }
        }
      }
    }
  });
}

export async function streetMaterials(wall) {
  const [office, balcony, stalls, shutter, paving, plaster, street] = await Promise.all(
    ['office', 'balcony', 'displays', 'painted_metal_shutter', 'herringbone_pavement_03',
      'grey_plaster', 'asphalt_02'].map(districtPhoto),
  );
  const brick = graphic(512, 512, c => {
    c.fillStyle = '#968870';
    c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 32; y++) for (let x = -1; x < 10; x++) {
      const v = Math.floor(207 + 18 * Math.sin(64.9 * x + 17.6 * y + x * y * 1.87));
      c.fillStyle = `rgb(${v},${v - 18},${v - 51})`;
      c.fillRect(51.2 * (x + (y % 2) * 0.5), 16 * y, 49.8, 14.5);
    }
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.38;
    c.drawImage(plaster.image, 0, 0, 512, 512);
  });
  mats.laneBrick = lambert(0xfff0de, brick);
  const stone = graphic(512, 512, c => {
    c.drawImage(plaster.image, 0, 0, 512, 512);
    for (let j = 0; j < 7; j++) {
      const y = j * 512 / 7;
      c.fillStyle = '#fff5dd24';
      c.fillRect(0, y, 512, 2);
      c.fillStyle = '#332b2338';
      c.fillRect(0, y + 1, 512, 2);
      for (let x = (j * 83) % 256; x < 512; x += 256) c.fillRect(x, y, 2, 512 / 7);
    }
  });
  mats.laneStone = lambert(0xffffff, stone, { vertexColors: true });
  mats.laneRoof = lambert(0xffffff, wall, { vertexColors: true });
  mats.laneCoping = lambert(0xdacdb9, wall);
  mats.laneGate = lambert(0xffffff, graphic(1024, 256, gates));
  mats.laneShutter = lambert(0xb9b5ad, shutter);
  mats.laneShop = lambert(0xffffff, stalls, { emissive: 0x766454, emissiveMap: stalls });
  mats.laneDetail = lambert(0xffffff, graphic(1024, 1024, drawDetails), { alphaTest: 0.39 });
  mats.laneIron = lambert(0x344339);
  mats.lanePaving = lambert(0xfff3e8, paving);
  mats.lanePaving.color.multiplyScalar(3.2);
  // Lay the crack map in world space so it does not restart at every way
  // or repeat in lockstep across adjacent lanes.
  mats.street.color.setHex(0xbab6b0);
  mats.street.onBeforeCompile = shader => {
    shader.uniforms.repairs = { value: street };
    shader.vertexShader = 'varying vec2 roadUV;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', `#include <begin_vertex>
      roadUV = mat2(.062,.035,-.035,.062) * position.xz;`);
    shader.fragmentShader = 'uniform sampler2D repairs; varying vec2 roadUV;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>', `#include <map_fragment>
      float wear = texture2D(repairs, roadUV).g;
      diffuseColor.rgb *= clamp(.52 + 6.1 * wear, .55, 1.39);`);
  };
  // Faded white/green stone, unpainted precast on the smaller lanes.
  for (const [key, painted] of [['laneKerb', false], ['avenueKerb', true]]) {
    mats[key] = lambert(0xffffff, graphic(512, 96, c => {
      c.fillStyle = '#524e45';
      c.fillRect(0, 0, 512, 96);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = painted ? (i % 2 ? '#f5f2e7' : '#24775a') : '#c9c4b8';
        c.fillRect(i * 128 + 1, 0, 125, 96);
      }
      c.globalCompositeOperation = 'multiply';
      c.globalAlpha = 0.65;
      c.drawImage(plaster.image, 0, 0, 512, 96);
    }));
  }
  mats.joob = lambert(0x453f34, street);
  mats.wire = lambert(0x252326);
  for (const [id, map, cols, rows] of [['laneFlats', balcony, 2, 2], ['laneOffices', officeBays(office.image), 4, 3]]) {
    const lights = graphic(512, 512, c => {
      c.fillStyle = 'black';
      c.fillRect(0, 0, 512, 512);
      const w = 512 / cols, h = 512 / rows;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        if (cols === 4 && (!i || (!j && i === 2))) continue;
        if ((i + j * 2) % 3 === 1) continue;
        c.fillStyle = (i + j) % 2 ? '#f5ae68' : '#ffda9d';
        const start = cols === 2 ? 0.55 : 0.47;
        for (const s of [0.2, 0.52])
          c.fillRect(w * (i + s), h * (j + start), w * 0.27, h * ((cols === 2 ? 0.88 : 0.8) - start));
      }
    });
    mats[id] = lambert(0xffffff, map, { vertexColors: true, emissive: 0xffffff,
      emissiveMap: lights, emissiveIntensity: 0 });
  }
}

// Reuse a material across the whole packet. Only the vertex tint changes.
function paint(batch, key, color) {
  const part = batch.parts[key];
  const attr = (part.tint ??= []);
  while (attr.length < part.pos.length) attr.push(...color);
}
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
export function roof(batch, points, y, tone = roofTone(...points[0])) {
  polygon(batch, 'laneRoof', points, y, 4);
  if (batch.parts.laneRoof) paint(batch, 'laneRoof', tone.map(v => clamp((v - 52) / 180, 0.34, 1.12)));
}

// Heights are above the local grade. Level the roof and courses across each
// lot instead of bending the roof to follow Tehran's uphill streets.
export function house(batch, points, h, seed, street, signs) {
  const tone = roofTone(...points[0]);
  const [r, g, b] = tone;
  const light = (r + 2 * g + b) / 4;
  const warm = r - b;
  const palette = districtStyle(...points[0], h, seed);
  const brick = warm > 54 || (warm > 32 && light < 190) || (palette.style === 1 && light < 221);
  const finish = light > 223 || warm < 23 ? 'laneFlats' : 'laneOffices';
  const tint = tone.map((v, i) => clamp((1.02 + (light - 216) / 210 +
    (v - light - [19, 3, -23][i]) / 125) * palette.tint[i], 0.52, 1.32));
  const style = Math.imul(seed, 0x9e3779b1) >>> 16;
  const atlas = (style & 3) === 0 ? 'wall' + [0,2,1,3][palette.style] : null;
  const front = streetFace(points, true, street);
  const text = front && shopLabel(points);
  const shop = front && (!!text || (front.gap < 9 && front.length > 6 && style % 4 === 0));
  const levels = Math.max(1, Math.round(h / 3.2));
  let low = Infinity, high = -Infinity, cx = 0, cz = 0;
  for (const [x, z] of points) {
    const y = height(x, z);
    low = Math.min(low, y);
    high = Math.max(high, y);
    cx += x / points.length;
    cz += z / points.length;
  }
  const grade = front ? height((front.a[0] + front.b[0]) / 2, (front.a[1] + front.b[1]) / 2) : height(cx, cz);
  const top = Math.max(grade + h, high + 2.5);
  // Give shop fascias some extra headroom without raising the roof or
  // compressing the windows in short two-storey buildings.
  const typical = (top - grade) / levels;
  const floor = Math.min(3.65, typical + (shop && levels > 1 ? Math.min(0.35, typical - 2.5) : 0));
  const course = levels === 1 ? top : grade + floor;
  const parapet = 0.25 + (style % 5) * 0.053;
  for (let i = 0; i < points.length; i++) {
    const a = points[i], end = points[(i + 1) % points.length];
    const len = Math.hypot(end[0] - a[0], end[1] - a[1]);
    if (!len) continue;
    const facing = front && ((a === front.a && end === front.b) || (a === front.b && end === front.a));
    const windows = levels > 1 && len >= 3.4 && (facing || len > 14 || (style + i) % 3 !== 0);
    const base = low - 0.45;
    const wall = brick || (!windows && !facing && style % 4 === 1) ? 'laneBrick' : 'laneStone';
    const wallHeight = (windows ? course : top) - base;
    const scale = wall === 'laneBrick' ? 2.21 : 2.8;
    batch.wall(wall, a, end, base, wallHeight, len / scale, wallHeight / scale);
    if (wall === 'laneStone') paint(batch, wall, tint);
    if (windows) {
      const cladding = atlas || finish;
      const cols = cladding === 'laneFlats' ? 2 : 4;
      const bays = Math.max(1, Math.round(len / 3.45)), rows = atlas ? 4 : cols === 2 ? 2 : 3;
      batch.wall(cladding, facing ? front.a : a, facing ? front.b : end, course, top - course,
        bays / cols, (levels - 1) / rows);
      // Shift by whole bays so adjacent lots do not all start with a
      // balcony. Match the furnished bay below to the recess in the map.
      const first = facing && (style & 4) ? -((style >> 8) % bays) : (style >> 4) + i;
      const u = (first % cols) / cols, v = ((style >> 6) % rows) / rows - (cols === 2 ? 0.11 : 0);
      const uv = batch.parts[cladding].uv;
      for (let n = uv.length - 8; n < uv.length; n += 2) {
        uv[n] += u;
        uv[n + 1] += v;
      }
      paint(batch, cladding, tint);
    }
    batch.wall('laneCoping', a, end, top, parapet, len / 3, parapet / 3);
  }
  roof(batch, points, top, tone);
  if (h > 4) {
    if (style & 8) rooftop(batch, points, h, seed, top);
    else roofPlant(batch, points, cx, cz, top, style);
  }
  if (!front) return;
  const { a, length: w, nx, nz, gap } = front;
  const p = (u, y, d) => [a[0] + nz * u + nx * d, grade + y, a[1] - nx * u + nz * d];
  const panel = (key, left, right, y, head, d, u = 1, v = 1, shift = 0) =>
    batch.quad(key, p(left, y, d), p(right, y, d), p(right, head, d), p(left, head, d), u, v, shift);
  const slab = (key, l, r, y, d) =>
    batch.quad(key, p(l, y, d), p(r, y, d), p(r, y, 0), p(l, y, 0));
  const art = (tile, l, r, y, h, d) =>
    detailQuad(batch, tile, p(l, y, d), p(r, y, d), p(r, h, d), p(l, h, d));
  const ground = (u, d = 0) => height(a[0] + nz * u + nx * d, a[1] - nx * u + nz * d) - grade;
  // The atlas's hand-modelled centre and the Azadi / Tajrish shop rows
  // already have projecting fronts. A gap of 25 is an unknown kerb.
  const ordinary = gap < 25 && (Math.abs(a[0]) > 1020 || Math.abs(a[1]) > 815) &&
    !inDistrict(...a) && !nearTajrish(...a);
  const projects = (l, r, y, d) => ordinary && gap > d + 0.38 &&
    y >= 2.2 + Math.max(ground(l), ground(r), ground(l, d), ground(r, d), ground((l + r) / 2, d));
  const frame = { batch, p, panel, art, slab, ground, projects };
  const head = Math.min(2.74, floor - 0.19);
  const ll = style % 2 ? 0.38 : w - 3.91;
  panel('laneCoping', 0, w, low - grade - 0.25, 0.46, 0.038, w / 3, 0.23);
  panel('metal', 0, w, floor - 0.17, floor - 0.06, 0.09);
  if (shop) shopFront(frame, w, floor, style, text, signs);
  else {
    const base = Math.min(head - 2, ground(ll), ground(ll + 3.53));
    panel('metal', ll - 0.1, ll + 3.63, base - 0.07, head, 0.066);
    panel('laneGate', ll, ll + 3.53, base + 0.08, head - 0.1, 0.09, 0.248, 1, ((style >> 4) & 3) * 0.25 + 0.001);
    const out = projects(ll - 0.22, ll + 3.75, head - 0.08, 0.39) ? 0.39 : 0.14;
    slab('laneCoping', ll - 0.22, ll + 3.75, head + 0.051, out);
    panel('laneCoping', ll - 0.22, ll + 3.75, head - 0.08, head + 0.065, out);
    const jamb = style % 2 ? ll + 3.92 : ll - 0.39;
    const bell = Math.min(head - 0.86, ground(jamb) + 1.29);
    art(tiles.bell, jamb - 0.105, jamb + 0.105, bell, bell + 0.38, 0.084);
    art(tiles.plate[(style >> 8) & 7], jamb - 0.21, jamb + 0.21, bell + 0.58, bell + 0.8, 0.086);
    if (w >= 6.95) {
      const u = style % 2 ? w - 2.28 : 0.53;
      const y = Math.min(head - 1.26, ground(u + 0.81) + 0.5);
      if (style & 128) art(tiles.glass, u, u + 1.61, y, y + 1.19, 0.07);
      else panel('laneShutter', u, u + 1.61, y, y + 1.19, 0.07, 1, 0.65);
      art(tiles.rail[(style >> 11) & 1], u - 0.055, u + 1.665, y - 0.05, y + 1.25, 0.125);
    }
  }
  const meter = ground(0.19);
  panel('metal', 0.11, 0.18, meter, Math.min(meter + 10, top - grade), 0.18);
  art(tiles.meter, 0.015, 0.362, meter + 1.12, meter + 1.63, 0.21);
  // Long party walls often have more than one driveway or basement light.
  if (w > 14) {
    const u = shop ? 0.48 : w * 0.44;
    const span = shop ? 1.96 : 2.91;
    const y = Math.min(head - 2, ground(u + span / 2));
    if (style & 256) {
      const x = u + (span - 1.13) / 2;
      art(tiles.door, x, x + 1.13, y, Math.min(head, y + 2.43), 0.082);
    } else {
      panel('laneIron', u - 0.08, u + span + 0.08, y, head, 0.057);
      panel('laneShutter', u, u + span, y + 0.13, head - 0.08, 0.082);
      slab('laneCoping', u - 0.12, u + span + 0.12, head, 0.14);
    }
  }
  if (ordinary && levels > 1) {
    if (atlas && levels > 2) balconies(batch, points, top - grade, seed, { front, p, floor, levels });
    else upperFront(frame, w, floor, (top - course) / (levels - 1), levels, style);
  }
}
