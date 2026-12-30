import * as T from '../vendor/three.module.min.js';

// One bay is about three metres square. Keep the four openings registered
// with daylight.js, including the transom and the two balcony rail heights.
const widths = [86, 100, 66, 120];

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function box(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

function wash(c, x, y, w, h, ...colors) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  box(c, g, x, y, w, h);
}

function line(c, color, width, ...xy) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
  c.stroke();
}

function masonry(c, style, base) {
  const rnd = random(1879 + style);
  box(c, ['#deceb2', '#b9afa0', '#906549', '#b4c0bf'][style], 0, 0, 512, 512);
  if (style === 2) {
    // Thin buff and cinnamon bricks, running bond. Forty-eight stretchers
    // in a course so both the bed and the half-brick lap tile at the ends.
    const clay = ['#d3996a', '#c8895c', '#d99964', '#dcab78', '#d8a473', '#bd815b'];
    const w = 512 / 48;
    for (let y = 0; y < 512; y += 4) {
      for (let x = y % 8 ? -w / 2 : 0; x < 512; x += w)
        box(c, clay[Math.floor(rnd() * clay.length)], x, y, w - 0.7, 3.35);
      box(c, '#ffedb52c', 0, y, 512, 1);
    }
  } else if (style !== 3) {
    // Vein-cut travertine and larger, grey, cross-cut stone panels.
    const w = style ? 128 / 3 : 64, h = style ? 32 : 16;
    for (let y = 0; y < 512; y += h) {
      for (let x = y % (h * 2) ? -w / 2 : 0; x < 512; x += w) {
        box(c, rnd() < 0.5 ? '#692c1911' : '#fffceb25', x, y, w, h);
        for (let i = 0; i < 10; i++) {
          const u = x + rnd() * w, v = y + rnd() * h;
          box(c, i % 2 ? '#74463417' : '#fffce934', u, v,
            Math.min(x + w - u, rnd() * (style ? 6 : 32)), style ? 1 + rnd() * 4 : rnd() * 1.6);
        }
        box(c, '#49352643', x, y, 0.85, h);
      }
      box(c, '#5948394a', 0, y, 512, 0.8);
      box(c, '#fffce646', 0, y + 1, 512, 0.8);
    }
  }
  // The concrete photo contributes pores, form marks and irregular ageing.
  c.save();
  c.globalCompositeOperation = 'multiply';
  c.globalAlpha = style === 3 ? 0.31 : 0.18;
  c.drawImage(base, 0, 0, 512, 512);
  c.restore();
}

function vent(c, x, y, w) {
  box(c, '#fbefd9a8', x - 1, y - 1, w + 2, 12);
  box(c, '#373d39', x, y, w, 10);
  for (let i = 0; i < 4; i++) box(c, '#a59f91', x + 1, y + 2 + i * 2, w - 2, 1);
  wash(c, x, y + 11, w, 4, '#432e207d', '#432e2000');
}

// Split-system condenser with an exposed return line and wire fan guard.
function condenser(c, x, y) {
  line(c, '#483c33', 2, x + 13, y - 6, x + 17, y - 2, x + 17, y + 6, x + 13, y + 8);
  wash(c, x - 17, y + 2, 36, 22, '#241c17d9', '#241c1700');
  wash(c, x - 16, y, 32, 18, '#fff9e8', '#cdcbbf', '#a8a798');
  box(c, '#387f88', x + 6, y + 3, 8, 2);
  for (let i = 0; i < 4; i++) box(c, '#847e71', x + 7, y + 8 + i * 2, 6, 1);
  for (let r = 7; r > 0; r -= 2) {
    c.beginPath();
    c.arc(x - 5, y + 9, r, 0, Math.PI * 2);
    if (r === 7) {
      c.fillStyle = '#404949';
      c.fill();
    }
    c.strokeStyle = '#d7d4c6';
    c.lineWidth = 0.75;
    c.stroke();
  }
  box(c, '#746d61', x - 16, y + 18, 32, 2);
}

function surround(c, style, id, l, w) {
  const rnd = random(9143 * (id + 1));
  if (style === 0) {
    // Paired fluted piers, projecting cornice and a stepped stone apron.
    if (id % 2 === 0) {
      box(c, '#50382636', 0, 0, 11, 128);
      box(c, '#ede0c586', 0, 0, 8, 128);
      for (const x of [1, 4, 7]) box(c, '#47352249', x, 0, 1, 128);
    }
    box(c, '#f3e5ca', l - 7, 8, w + 14, 3);
    box(c, '#bfab8c', l - 5, 11, w + 10, 4);
    box(c, '#efe1c5', l - 5, 15, w + 10, 76);
    wash(c, l - 7, 11, w + 14, 12, '#432d21a6', '#432d2100');
    box(c, '#64442e52', l - 1, 96, w + 2, 16);
    box(c, '#e2d2b6', l + 1, 98, w - 2, 13);
    box(c, '#fff6db99', 0, 115, 128, 2);
    wash(c, 0, 117, 128, 6, '#44352973', '#44352900');
    if (id === 2 || id === 8 || id === 15) vent(c, 72, 99, 26);
  } else if (style === 1) {
    // The stone loggia extends down behind the guard, past the window sill.
    box(c, '#494038', 6, 5, 116, 95);
    line(c, '#827667', 9, 117, 9, 117, 99);
    wash(c, 6, 5, 116, 46, '#130f0eed', '#211b1833', '#211b1800');
    box(c, '#fffce55c', 122, 5, 1, 94);
    box(c, '#201f1e', l, 85, w, 15);
  } else if (style === 2) {
    // Soldier lintels and staggered open brickwork at the stair piers.
    box(c, '#724832', l - 4, 7, w + 8, 10);
    for (let x = l - 4; x < l + w + 4; x += 4)
      box(c, rnd() < 0.5 ? '#cf9768' : '#b47c53', x, 7, 3.25, 9);
    if (id % 4 === 1) {
      for (let y = 0; y < 128; y += 8) {
        const x = y % 16 ? 7 : 12;
        box(c, '#603826a1', x, y, 10, 5);
        box(c, '#3a2a20', x, y, 10, 3);
        box(c, '#ffe2b697', x, y + 5, 10, 1);
      }
    }
    if (id % 4 === 2) {
      box(c, '#361f1654', 113, 0, 7, 128);
      box(c, '#897463', 112, 0, 4, 128);
      box(c, '#cabb9d', 113, 0, 1, 128);
      for (const y of [16, 106]) box(c, '#473d37', 111, y, 6, 2);
    }
    if (id === 3 || id === 10 || id === 12) vent(c, 7, 26, 18);
  } else {
    // Rendered office strips: a deep continuous brow and enamel stringer.
    box(c, '#617779', 0, 5, 128, 8);
    box(c, '#e0ded1', 0, 12, 128, 3);
    wash(c, 0, 15, 128, 12, '#1b2327aa', '#1b232700');
    box(c, '#38464657', 0, 94, 1, 34);
    if (id === 2 || id === 7 || id === 9) condenser(c, 31, 99);
    else if (id % 3 === 0) vent(c, 83, 101, 34);
  }
  // Wind-driven dirt accumulates at the two ends of a drip edge.
  for (const x of [l, l + w - 4]) for (let n = 0; n < 5; n++) {
    const y = style === 1 ? 109 : 94;
    wash(c, x + rnd() * 6 - 2, y, 0.6 + rnd() * 3, rnd() * (128 - y),
      '#58382144', '#58382100');
  }
}

function glazing(c, style, id, l, w, lit) {
  const rnd = random(7919 * id * id + 307 * style + 713);
  const blind = rnd() < (style === 3 ? 0.63 : 0.19);
  const opening = rnd(), curtain = ['#edd3aa', '#d6d1c9', '#ac7863', '#91afa5'][Math.floor(rnd() * 4)];
  const gap = opening < 0.24 ? 0 : opening * w * 0.48;
  const light = 39 + rnd() * 28;
  c.save();
  c.beginPath();
  for (const x of [l + 5, 68]) {
    c.rect(x, 24, w / 2 - 8, 11);
    c.rect(x, 40, w / 2 - 8, lit && (style === 1 || style === 2) ? 27 : 45);
  }
  c.clip();
  if (lit) {
    if (light > 60) wash(c, l, 24, w, 61, '#88acbd', '#e4faff', '#688396');
    else wash(c, l, 24, w, 61, '#f7b467', '#ffe6ad', '#985635');
    box(c, '#fffdd9', light, 30, 18, 3);
  } else {
    wash(c, l, 24, w, 61, '#2e3b41', '#18252c', '#111a20');
  }
  if (blind) {
    const h = Math.round(rnd() * 18 + 5) * 2;
    box(c, lit ? '#463c355e' : '#bab4a9a8', l, 24, w, h);
    for (let y = 25; y < 24 + h; y += 2) box(c, '#322c275c', l, y, w, 0.85);
    box(c, '#23262aac', l, 24 + h, w, 1.5);
  } else {
    for (const side of [-1, 1]) {
      const end = 64 + side * gap * (0.44 + rnd() * 0.84);
      const start = side < 0 ? l : end, width = side < 0 ? end - l : l + w - end;
      box(c, lit ? '#7a452740' : curtain + 'a4', start, 24, width, 61);
      for (let x = start; x < start + width; x += 3 + rnd() * 3) {
        box(c, '#2f231e47', x, 24, 1 + rnd(), 61);
        box(c, '#ffefd42e', x + 2, 24, 1.2, 61);
      }
    }
  }
  if (!lit) {
    // A common sky across the leaves, with a different reflected roofline
    // on each pane. Muted at the head where the soffit cuts out the sky.
    wash(c, l, 24, w, 61, '#32434f9e', style === 3 ? '#80afbeaf' : '#89a9ba65', '#a9bec02e');
    for (const x of [l, 68]) {
      const horizon = 59 + rnd() * 25, span = 9 + rnd() * 14;
      for (let u = x; u < x + w / 2 - 4; u += span) {
        const y = horizon - rnd() * 12;
        const width = Math.min(span, x + w / 2 - 4 - u);
        box(c, '#27343c59', u, y, width, 85 - y);
        box(c, '#f4e3bf38', u, y, width, 1);
        box(c, '#c8b49a24', u, y + 1, 4, 84 - y);
        if (rnd() < 0.3) box(c, '#2e3b4255', u + 2, y - 4, 6, 4);
      }
      box(c, '#cadce627', x + 2, 24, 2 + rnd() * 6, 62);
      if (rnd() < 0.4) box(c, '#07101849', x, 24, w / 2 - 4, 61);
    }
    if (rnd() < 0.54) {
      const g = c.createLinearGradient(l, 40, l + w, 70);
      g.addColorStop(0, '#d7e8f500');
      g.addColorStop(0.42, '#d7e8f541');
      g.addColorStop(0.44, '#d7e8f509');
      g.addColorStop(1, '#d7e8f500');
      box(c, g, l, 24, w, 61);
    }
    wash(c, l, 24, w, 24, '#111317bd', '#17191b00');
  }
  wash(c, l, 40, w, 7, '#21191469', '#21191400');
  c.restore();
}

function windowFrame(c, style, id, l, w) {
  const metal = ['#887258', '#adb2aa', '#d8cdb5', '#5a6c72'][style];
  // Splayed reveal, recessed frame, rubber seals and asymmetric sliding rails.
  box(c, '#332c26', l - 2, 16, w + 4, 74);
  box(c, '#94826c', l + w - 1, 17, 3, 73);
  box(c, metal, l + 1, 20, w - 2, 69);
  box(c, '#181d1e', l + 4, 23, w - 7, 63);
  box(c, metal, l + 1, 36, w - 2, 3);
  box(c, metal, 62, 20, 5, 68);
  box(c, '#26221c90', 64, 21, 1, 67);
  box(c, '#f8f6df8f', 62, 21, 1, 67);
  box(c, '#fffce78f', l + 2, 36, w - 4, 1);
  box(c, '#fff9e9c2', l + 1, 86, w - 2, 1);
  wash(c, l - 2, 16, w + 4, 19, '#100f10da', '#1e191500');
  glazing(c, style, id, l, w, false);
  const x = id % 3 ? 66 : 61;
  box(c, '#262a2b', x, 56, 1.7, 7);
  box(c, '#dfdbce', x, 56, 1.5, 4);
}

function guard(c, style, id, l, w) {
  const balcony = style === 1;
  const a = balcony ? 4 : l - 5, b = 128 - a, foot = balcony ? 99 : 92;
  // The last left-hand balcony doubles as the grille on a courtyard gate.
  if (balcony && (id === 3 || id === 5 || id === 10 || id === 13)) {
    const x = id % 2 ? 88 : 37, rnd = random(1337 * id);
    box(c, '#9a5031', x - 13, 84, 26, 14);
    box(c, '#c68459', x - 15, 82, 30, 4);
    for (let i = 0; i < 32; i++) {
      const u = x + rnd() * 34 - 17, y = 68 + rnd() * 14;
      line(c, i % 3 ? '#3d552d' : '#83904a', 3, u, y, x + (u - x) * 0.6, y + 7);
    }
  }
  const iron = balcony ? '#262d2e' : '#344039';
  for (let i = 0; i <= 12; i += balcony ? 1 : 2) {
    const x = a + i * (b - a) / 12;
    box(c, '#19171365', x + 2, 71, 2, foot - 71);
    box(c, iron, x, 69, i % 3 ? 1.35 : 2.4, foot - 69);
    box(c, '#fbebcd71', x, 69, 0.65, foot - 69);
  }
  for (const y of [68, 73, foot - 4]) box(c, iron, a, y, b - a + 2, y === 68 ? 3 : 1.5);
  box(c, '#d6cdb7', a, 68, b - a + 2, 1);
  if (!balcony) {
    for (const x of [36, 55, 74, 93])
      line(c, iron, 1.5, x, 74, x + 8, 81, x, 89, x - 8, 81, x, 74);
  }
}

function atlas(style, base, lit) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d');
  const w = widths[style], l = 64 - w / 2;
  if (lit) box(c, '#000', 0, 0, 512, 512);
  else masonry(c, style, base);
  for (let id = 0; id < 16; id++) {
    c.save();
    c.translate((id % 4) * 128, (id >> 2) * 128);
    if (lit) {
      if (([0xa563, 0x5a92, 0x9463, 0x6a59][style] >> id) & 1)
        glazing(c, style, id, l, w, true);
    } else {
      surround(c, style, id, l, w);
      windowFrame(c, style, id, l, w);
      if (style === 1 || style === 2) guard(c, style, id, l, w);
      const x = style === 1 || style === 3 ? 0 : l - 6;
      const y = style === 1 ? 99 : 90;
      const h = style === 1 ? 11 : 5;
      wash(c, x, y, 128 - x * 2, h, '#eee5d3', '#c6b8a2', '#ab9e8c');
      wash(c, x, y + h, 128 - x * 2, h + 6, '#2d221ac2', '#382a214a', '#382a2100');
    }
    c.restore();
  }
  if (!lit) {
    // Take the grain from between two form joints. Stretch vertically to
    // break up the clean highlights with faint rain and soot marks.
    c.save();
    c.globalCompositeOperation = 'overlay';
    c.globalAlpha = 0.39;
    c.filter = 'grayscale(1) brightness(1.11) contrast(3)';
    c.drawImage(base, base.width * 0.28, base.height * 0.13,
      base.width * 0.39, base.height * 0.22, 0, 0, 512, 512);
    c.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  return map;
}

export function facade(style, base) {
  return atlas(style, base, false);
}

export function windows(style) {
  return atlas(style, null, true);
}
