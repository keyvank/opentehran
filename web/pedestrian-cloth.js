import * as T from './vendor/three.module.min.js';

// One local, mipmapped atlas for the whole crowd. Channels are weights for
// dyed cloth, contrasting cloth and hardware, not the final colours.
let cloth;
export function textiles() {
  if (cloth) return cloth;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1152;
  const c = canvas.getContext('2d');
  c.scale(.75, .75);
  let seed = 113;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const fabric = '#c00000', lining = '#00ba00', shadow = '#00000066', glint = '#ff300033';

  function ink(d, color, width = 0) {
    const path = new Path2D(d);
    if (width) {
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke(path);
    } else {
      c.fillStyle = color;
      c.fill(path);
    }
  }
  function seam(d, width = 4) {
    ink(d, shadow, width + 3);
    ink(d, '#fa0900', width);
    c.setLineDash([2, 2]);
    ink(d, '#700000', 1);
    c.setLineDash([]);
  }
  function button(x, y, r = 5) {
    for (const [radius, color] of [[r + 2, shadow], [r, '#80004f'], [r - 1, '#380011']]) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, radius, 0, 7);
      c.fill();
    }
    c.fillStyle = '#190073';
    c.fillRect(x - 2, y - 3, 3, 1.5);
  }
  // Tapered ridges and occlusion at seams, elbows, knees and ankles.
  function fold(x, y, angle, length, depth) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(length, depth);
    const g = c.createLinearGradient(0, -1, 0, 1);
    for (const [p, color] of [[0, '#ff000000'], [.37, '#ff080052'], [.54, '#00000059'], [1, '#00000000']])
      g.addColorStop(p, color);
    ink('M0 0 Q.14 -1.65 1 0 Q.19 1.7 0 0Z', g);
    c.restore();
  }
  for (let tile = 0; tile < 9; tile++) {
    c.save();
    c.translate((tile % 3) * 512, Math.floor(tile / 3) * 512);
    c.beginPath();
    c.rect(0, 0, 512, 512);
    c.clip();
    c.fillStyle = fabric;
    c.fillRect(0, 0, 512, 512);
    if (tile < 6) {
      for (let i = 0; i < 80; i++)
        fold(512 * rand(), 512 * rand(), 1.4 + rand() * .38, 40 + 220 * rand(), 2 + rand() * 9);
    }
    if (tile < 4) {
      for (const sign of [-1, 1]) {
        c.save();
        c.translate(256, 0);
        c.scale(sign, 1);
        for (let i = 0; i < 16; i++)
          fold(118 + rand() * 29, (i % 2 ? 110 : 310) + 72 * rand(), 2.4 + rand() * 1.4, 90 * rand(), 5 + rand() * 16);
        seam('M115 0 Q150 140 119 188 Q107 280 124 511', 2);
        seam('M20 6 L128 48 L208 16', 3);
        if (tile === 3) {
          for (let y = 33; y < 475; y += 48) {
            const d = `M0 ${y} q60 17 126 2 t130 -3`;
            ink(d, '#00000020', 18);
            ink(d, shadow, 4);
            ink(d, glint, 1.2);
          }
        }
        if (tile === 2) {
          // Subdued windowpane plaid, with a bias-cut pocket flap.
          for (let x = 20; x < 272; x += 38) {
            ink(`M${x} 0v512 M0 ${x * 1.8}h256`, '#00000035', 11);
            ink(`M${x + 5} 0v512 M0 ${x * 1.8 + 8}h256`, glint, 1.8);
          }
          seam('M33 126v85l26 11 25 -11v-85Z', 2);
          ink('M33 126h51v22l-25 9 -26 -9Z', shadow);
          button(59, 142, 4);
        } else {
          ink('M99 315L65 410', '#340000', 10);
          seam('M101 316L67 411', 6);
          if (tile === 1) seam('M40 172l47 -9');
        }
        c.restore();
      }
      seam('M0 498Q260 505 512 497', 3);
      if (tile === 1) {
        const opening = 'M200 0L216 130Q238 295 208 515H303Q274 268 295 136L312 0Z';
        ink(opening, shadow, 16);
        ink(opening, lining);
        ink('M206 5Q256 150 306 5', shadow, 10);
        ink('M206 5Q256 142 306 5', '#00e100', 5);
        c.globalAlpha = .28;
        for (let y = 233; y < 518; y += 38) fold(216, y, rand() - .5, 65, 17);
      } else if (tile === 2) {
        seam('M250 0V512 M263 0V512', 2);
        for (let y = 64; y < 490; y += 54) button(256, y, 4);
      } else {
        ink('M256 0V512', '#500000', 9);
        c.setLineDash([2, 2]);
        ink('M256 0V512', '#240038', 4);
        c.setLineDash([]);
        seam('M250 0V512 M262 0V512', 2);
        ink('M256 53v19', '#21006e', 6);
      }
    } else if (tile === 4 || tile === 5) {
      const sleeve = tile === 4;
      for (let i = 0; i < 46; i++)
        fold(512 * rand(), (i % 2 ? 214 : 408) + 87 * rand(), rand() - .5, 135 + rand() * 144, 9 + rand() * 14);
      seam('M37 0L33 512 M45 0L41 512 M0 498H512', 3);
      if (sleeve) {
        seam('M0 457H512');
        button(270, 476, 7);
      } else {
        seam('M0 489H512 M308 0Q331 208 306 512', 2);
        ink('M100 174Q150 281 90 327', '#ff080033', 64);
      }
    } else if (tile === 6) {
      // Repeating woven diamonds and a double selvedge. The centre strip
      // doubles as plain weave on unprinted wraps.
      for (let x = 7; x < 512; x += 31) {
        for (let y = 20; y < 512; y += 64) {
          if (x > 181 && x < 331) continue;
          c.save();
          c.translate(x, y + (x % 2 ? 32 : 0));
          ink('M0 -16L9 0 0 16 -9 0Z', '#930a03', 3);
          ink('M0 -8L4 0 0 8 -4 0Z', '#802009');
          c.restore();
        }
      }
      for (const x of [9, 21, 491, 503]) {
        ink(`M${x} 0v512`, '#611107', 5);
        ink(`M${x} 0v512`, '#640900', 2);
      }
      for (let i = 0; i < 85; i++) fold(512 * rand(), 512 * rand(), 1.43 + rand() * .34, 250, 12);
    } else if (tile === 7) {
      seam('M0 88 Q180 202 201 356 Q256 399 311 356 Q342 202 512 88');
      for (let y = 54; y < 326; y += 56) {
        ink(`M218 ${y}l76 35 M294 ${y}l-76 35`, '#340000', 18);
        ink(`M218 ${y}l76 35 M294 ${y}l-76 35`, '#b0001e', 10);
      }
      seam('M0 475H512');
    } else {
      ink('M0 150H512 M0 370H512', '#3a0000', 13);
      c.setLineDash([2, 2]);
      ink('M0 150H512 M0 370H512', '#200035', 6);
      c.setLineDash([]);
      seam('M188 0V511 M325 0V511');
      ink('M222 167v40 M280 380v40', '#320060', 7);
      ink('M237 254h38v39h-38Z', '#600025');
      button(256, 274, 7);
    }
    c.restore();
  }
  // Bake a repeating weave without reading the full canvas back from the GPU.
  const swatch = document.createElement('canvas');
  swatch.width = swatch.height = 128;
  const brush = swatch.getContext('2d');
  const grain = brush.createImageData(128, 128);
  for (let i = 0; i < grain.data.length; i += 4) {
    grain.data[i + 3] = rand() * 42 + (i & 4 ? 0 : 14);
  }
  brush.putImageData(grain, 0, 0);
  c.resetTransform();
  c.fillStyle = c.createPattern(swatch, 'repeat');
  c.fillRect(0, 0, canvas.width, canvas.height);
  cloth = new T.CanvasTexture(canvas);
  cloth.flipY = false;
  cloth.anisotropy = 2;
  return cloth;
}
