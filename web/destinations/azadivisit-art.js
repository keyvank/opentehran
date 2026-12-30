import { graphic } from '../scenery.js';

// One sheet for the lintel, exhibit cards, ground glass and the six study
// panels described in the complex's guide to the entrance courtyard.
export const tiles = {
  lintel: [0, 0, 1024, 128], museum: [0, 128, 512, 128], photo: [512, 128, 512, 128],
  plate: [0, 256, 512, 128], twin: [512, 256, 512, 128],
  cine: [0, 384, 512, 128], roses: [512, 384, 512, 128],
  finder: [0, 512, 256, 256], plan: [256, 768, 256, 256],
};
for (let i = 0; i < 6; i++) tiles[i] = [(i + 1) % 4 * 256, i < 3 ? 512 : 768, 256, 256];

export function artwork() {
  return graphic(1024, 1024, c => {
    c.fillStyle = '#fff';
    c.fillRect(768, 768, 256, 256);
    const text = (str, x, y, w, size, fa = false) => {
      c.direction = fa ? 'rtl' : 'ltr';
      c.font = `bold ${size}px ${fa ? 'Vazir' : 'Inter'}, sans-serif`;
      c.fillText(str, x, y, w);
    };
    const path = (...points) => {
      c.beginPath();
      points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
      c.stroke();
    };
    // Elevation: the two flared fins, pointed outer arch and tiled soffit.
    function tower() {
      for (const s of [-1, 1]) {
        c.save(); c.scale(s, 1);
        c.beginPath();
        c.moveTo(0, -89); c.lineTo(28, -96);
        c.bezierCurveTo(25, 16, 54, 35, 108, 91);
        c.lineTo(27, 91); c.bezierCurveTo(23, 45, 37, 3, 0, -40);
        c.closePath(); c.fill(); c.stroke();
        for (let i = 1; i < 6; i++) {
          c.beginPath(); c.moveTo(4 + i * 4, -78);
          c.bezierCurveTo(i * 5, 0, 18 + i * 5, 39, 27 + i * 13, 91); c.stroke();
        }
        c.restore();
      }
    }

    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#494847'; c.fillRect(0, 0, 1024, 128);
    c.fillStyle = '#fbf7ef';
    text('AZADI TOWER ARTISTIC', 230, 41, 410, 36);
    text('AND CULTURAL COMPLEX', 230, 88, 410, 36);
    text('مجموعه فرهنگی هنری برج آزادی', 789, 62, 420, 53, true);
    c.save(); c.translate(509, 64); c.scale(0.43, 0.43);
    c.fillStyle = '#47cbda'; c.strokeStyle = '#1b5b79'; c.lineWidth = 3; tower(); c.restore();
    for (const [id, fa, en] of [
      ['museum', 'موزه برج آزادی', 'AZADI TOWER MUSEUM'],
      ['photo', 'قاب آزادی', 'AZADI   /   SOUTHWEST'],
      ['plate', 'دوربین فانوسی', 'FOLDING PLATE CAMERA'],
      ['twin', 'دوربین دو لنزی', 'TWIN-LENS REFLEX'],
      ['cine', 'دوربین فیلم‌برداری', 'MOTION PICTURE CAMERA'],
      ['roses', 'باغچه‌های میدان آزادی', 'AZADI   /   GARDEN PLAN'],
    ]) {
      const [x, y] = tiles[id];
      c.fillStyle = id === 'roses' ? '#144b42' : '#173340'; c.fillRect(x, y, 512, 128);
      c.strokeStyle = '#bc965c'; c.lineWidth = 2; c.strokeRect(x + 9, y + 9, 494, 110);
      c.fillStyle = '#fff6db'; text(fa, x + 256, y + 43, 472, 48, true);
      c.fillStyle = '#ffcb81'; text(en, x + 256, y + 93, 474, 30);
    }

    c.save(); c.translate(128, 640); c.rotate(Math.PI);
    c.fillStyle = '#809da9'; c.fillRect(-128, -128, 256, 256);
    c.fillStyle = '#395349'; c.fillRect(-128, 76, 256, 52);
    c.fillStyle = '#f6e8cd'; c.strokeStyle = '#277183'; c.lineWidth = 2; tower();
    c.strokeStyle = '#19334380';
    for (const t of [-42, 42]) {
      path([-128, t], [128, t]); path([t, -128], [t, 128]);
    }
    c.restore();
    for (let i = 0; i < 6; i++) {
      const [x, y] = tiles[i];
      c.save(); c.translate(x + 128, y + 128);
      c.fillStyle = '#c2b9a5'; c.fillRect(-128, -128, 256, 256);
      c.fillStyle = '#ddd3bd'; c.strokeStyle = '#625543'; c.lineWidth = 3;
      c.strokeRect(-119, -119, 238, 238);
      if (i === 0) tower();
      if (i === 1) for (const a of [-1, 1]) for (const b of [-1, 1])
        path([a * 17, b * 36], [a * 59, b * 96], [a * 70, b * 89], [a * 32, b * 30], [a * 17, b * 36]);
      if (i === 2) for (let j = -4; j <= 4; j++) for (let k = -4; k <= 4; k++) {
        if ((j + k) % 2) continue;
        const u = 22 * j, v = 22 * k;
        path([u, v - 21], [u + 21, v], [u, v + 21], [u - 21, v], [u, v - 21]);
      }
      if (i === 3) for (const d of [-79, -52, -26, 0, 26, 52, 79])
        path([-92, 63], [d, -47 + Math.abs(d) / 2], [92, 63], [-92, 63]);
      if (i === 4) {
        c.strokeStyle = '#176661'; c.lineWidth = 2.5;
        const pt = (r, t) => [23 * (1 - r) + 108 * r * Math.cos(t), 73 * r * Math.sin(t)];
        for (let k = 0; k < 20; k++) {
          const a = k * Math.PI / 10;
          for (let j = 1; j <= 3; j++) {
            const r = j / 3, t = a + (j % 2) * Math.PI / 20;
            path(pt(r, t), pt(r, t + Math.PI / 10), pt(r - 1 / 3, t + Math.PI / 20));
          }
        }
        c.strokeRect(-108, -5, 216, 10);
      }
      if (i === 5) for (let d = 0; d < 75; d += 14)
        path([-105 + d, 83], [-87 + d, -72 + d], [0, -95 + d], [87 - d, -72 + d], [105 - d, 83]);
      c.restore();
    }
  });
}
