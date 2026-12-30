// Twelve original drawings, in a single atlas. Draft on a 384 × 576 grid:
// only the 280 × 472 centre is field; the rest is guards, border and selvedge.
const { cos, sin, PI } = Math, turn = 2 * PI;
const ink = '#161a32', indigo = '#142d56', lapis = '#24518b', blue = '#63bfc3';
const madder = '#ae2335', lac = '#771f37', rust = '#dd592c', pink = '#ee9680';
const gold = '#eda746', bone = '#ffedbf', sage = '#81a679', leaf = '#14615c';
const dyes = [bone, gold, blue, pink, madder, leaf, lapis, rust];

function stroke(c, colour, w) {
  c.strokeStyle = colour;
  c.lineWidth = w;
  c.stroke();
}
function fill(c, colour, edge, w = 1.15) {
  c.fillStyle = colour;
  c.fill();
  if (edge) stroke(c, edge, w);
}
function oval(c, x, y, w, h, colour, edge, a = 0) {
  c.beginPath();
  c.ellipse(x, y, w, h, a, 0, turn);
  fill(c, colour, edge);
}
function diamond(c, x, y, w, h, colour, edge) {
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w, y);
  c.lineTo(x, y + h);
  c.lineTo(x - w, y);
  c.closePath();
  fill(c, colour, edge);
}
function flower(c, x, y, r, colour, heart = gold, n = 8) {
  c.beginPath();
  c.moveTo(x + 0.62 * r, y);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * turn / n, a = (i + 1) * turn / n;
    c.quadraticCurveTo(x + 1.42 * r * cos(t), y + 1.42 * r * sin(t),
      x + 0.62 * r * cos(a), y + 0.62 * r * sin(a));
  }
  fill(c, colour, ink, 0.92);
  oval(c, x, y, r * 0.39, r * 0.39, heart, ink);
  if (r > 9) oval(c, x, y, r * 0.16, r * 0.16, bone);
}

// Half palmettes with split leaves; the same drawing rotates onto the
// short borders and into the radial blossoms of the central medallion.
function palmette(c, x, y, r, a, colour, other) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  for (let i = -2; i <= 2; i++) {
    const t = i * 0.54, d = r * (0.57 - Math.abs(i) * 0.085);
    oval(c, d * sin(t), -d * cos(t), r * 0.195, d, i % 2 ? other : colour, ink, t);
  }
  oval(c, 0, -r * 0.24, r * 0.37, r * 0.43, gold, ink);
  oval(c, 0, -r * 0.18, r * 0.22, r * 0.27, lac);
  for (const s of [-1, 1]) oval(c, s * r * 0.43, r * 0.19, r * 0.48, r * 0.14,
    sage, ink, -s * 0.33);
  c.restore();
}

function bands(c, i, ground, main, guard) {
  const geometric = i === 3 || i === 7 || i === 11;
  const stripe = [ink, guard, gold, ink, main, ink, bone, guard, gold, ink, ground];
  for (const [j, d] of [0, 3, 10, 11.6, 14, 38, 40, 42, 49, 50.5, 52].entries()) {
    c.fillStyle = stripe[j];
    c.fillRect(d - 192, d - 288, 384 - 2 * d, 576 - 2 * d);
  }
  for (let side = 0; side < 4; side++) {
    const w = side % 2 ? 288 : 192, h = side % 2 ? 192 : 288;
    for (const d of [6.5, 45.5]) {
      for (let x = -w + d; x < w - d; x += 8)
        diamond(c, x, d - h, 3.8, 2.45, Math.floor(x / 8) % 2 ? gold : bone);
    }
    const n = side % 2 ? 16 : 10, step = 2 * (w - 26) / n;
    c.save();
    c.translate(26 - w, 26 - h);
    c.beginPath();
    c.moveTo(0, 0);
    for (let j = 0; j < n; j++) {
      const dir = j % 2 ? 1 : -1;
      if (geometric) {
        c.lineTo((j + 0.5) * step, dir * 9);
        c.lineTo((j + 1) * step, 0);
      } else c.quadraticCurveTo((j + 0.5) * step, 16 * dir, (j + 1) * step, 0);
    }
    stroke(c, gold, 1.8);
    for (let j = 0; j < n; j++) {
      const x = step * j, s = j % 2 ? 1 : -1;
      if (geometric) {
        diamond(c, x, 0, 13, 10.6, j % 2 ? bone : rust, ink);
        diamond(c, x, 0, 8.5, 6, indigo);
        diamond(c, x, 0, 4.5, 3.25, blue);
      } else if (j % 2 && i % 3 !== 2) {
        palmette(c, x, -4, 12, PI, blue, bone);
      } else flower(c, x, 0, 10.4, j % 2 ? blue : pink, j % 2 ? madder : gold);
      oval(c, x + step / 2, -3.2 * s, 2.9, 5.3, j % 2 ? bone : sage, ink, 0.74 * s);
    }
    c.restore();
    c.rotate(PI / 2);
  }
  c.beginPath();
  c.rect(-140, -236, 280, 472);
  c.clip();
}

function vine(c, x, y, s, r, colour) {
  c.beginPath();
  c.moveTo(x, y);
  c.bezierCurveTo(x + s * r * 1.36, y + r * 0.49, x + s * r * 1.09, y - 1.18 * r, x, y - r);
  c.bezierCurveTo(x - s * r * 0.76, y - 0.87 * r, x - s * r * 0.65, y - r * 0.21, x, y - r * 0.32);
  stroke(c, colour, 1.55);
  oval(c, x + s * r * 0.69, y - r * 0.13, 2.55, r * 0.21, sage, ink, 0.95 * s);
  oval(c, x - s * r * 0.42, y - r * 0.53, 2, r * 0.16, blue, ink, -0.58 * s);
  flower(c, x, y - r * 0.32, 4.1, gold, madder, 5);
}
function scrolls(c, pale = false) {
  for (let j = -5; j <= 6; j++) for (let i = -3; i <= 3; i++) {
    const x = i * 50 + (j % 2 ? 25 : 0), y = j * 43;
    const a = i * i + j * j;
    vine(c, x, y, j % 2 ? 1 : -1, 36, pale ? lapis : gold);
    if (a % 3) flower(c, x, y, 8.65, pale ? blue : a % 2 ? bone : blue, madder);
    else palmette(c, x, y, 12.5, j < 0 ? PI : 0, pale ? indigo : pink, gold);
  }
}

// Lachak-o-toranj: scalloped medallion with floral pendants, repeated
// as clipped quarter medallions in the spandrels.
function toranj(c, x, y, size, light) {
  c.save();
  c.translate(x, y);
  c.scale(size, 1.28 * size);
  const n = 16;
  for (const [j, r] of [87, 81, 76, 57, 51, 42, 35].entries()) {
    c.beginPath();
    c.moveTo(r, 0);
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * turn / n, t = (i + 1) * turn / n;
      c.quadraticCurveTo(1.17 * r * cos(a), 1.17 * r * sin(a), r * cos(t), r * sin(t));
    }
    fill(c, [gold, blue, light ? bone : indigo, gold, light ? lapis : madder, bone, leaf][j], ink);
  }
  for (let i = 0; i < n; i++) {
    c.rotate(turn / n);
    if (i % 2) palmette(c, 0, -64, 11, 0, rust, pink);
    else flower(c, 0, -69, 8.8, light ? madder : bone);
    diamond(c, 0, -48, 3.8, 4, bone);
  }
  flower(c, 0, 0, 31, gold, lac, 12);
  flower(c, 0, 0, 17, blue, madder);
  c.restore();
}
function kashan(c) {
  scrolls(c);
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) toranj(c, 140 * s, 236 * t, 1.12, true);
    diamond(c, 0, 146 * s, 32, 58, bone, ink);
    diamond(c, 0, 146 * s, 26, 51, indigo, gold);
    for (const t of [-1, 1]) flower(c, 0, s * (146 + t * 26), 8, pink);
    flower(c, 0, 146 * s, 19, blue, madder);
    palmette(c, 0, 207 * s, 16, s > 0 ? PI : 0, bone, blue);
  }
  toranj(c, 0, 0, 1.09, false);
}

// Herati: four curving fish-like leaves encircle the diamond rosette.
function herati(c) {
  for (let j = -6; j <= 6; j++) for (let i = -3; i <= 3; i++) {
    if ((i + j) % 2) continue;
    c.save();
    c.translate(i * 46, j * 46);
    diamond(c, 0, 0, 30, 30, lac, ink);
    diamond(c, 0, 0, 22, 22, gold, ink);
    flower(c, 0, 0, 15, indigo, bone);
    for (let k = 0; k < 4; k++) {
      c.rotate(PI / 2);
      c.beginPath();
      c.moveTo(-2, -35);
      c.bezierCurveTo(32, -40, 32, -3, 36, -2);
      c.bezierCurveTo(20, -8, 22, -24, -2, -35);
      fill(c, k % 2 ? leaf : lapis, ink);
      oval(c, 16, -29, 6, 1.5, bone, null, 0.46);
      oval(c, 26, -20, 1.5, 3.5, gold, null, -0.59);
      flower(c, 0, 46, 8.6, madder, blue);
    }
    c.restore();
  }
}
function isfahan(c) {
  scrolls(c);
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) toranj(c, s * 140, t * 236, 0.94, false);
    palmette(c, 0, 159 * s, 35, s > 0 ? PI : 0, blue, pink);
    flower(c, 0, 206 * s, 15, gold, madder, 10);
  }
  for (let i = 0; i < 20; i++) {
    c.rotate(turn / 20);
    const r = i % 2 ? 102 : 111;
    c.beginPath();
    c.moveTo(0, -74);
    c.bezierCurveTo(-31, -r, -3, -r, 0, -r - 21);
    c.bezierCurveTo(3, -r, 31, -r, 0, -74);
    fill(c, i % 2 ? lac : leaf, bone, 2);
    palmette(c, 0, -r + 6, 14, 0, gold, blue);
  }
  for (let i = 9; i > 0; i--) {
    const r = i * 8.7;
    oval(c, 0, 0, r, r, i % 3 ? indigo : gold, bone);
    for (let j = 0; j < 20; j++) {
      c.rotate(turn / 20);
      diamond(c, 0, -r + 4, r * 0.155, 6, i % 3 ? blue : bone, ink);
    }
    c.rotate(PI / 20);
  }
  flower(c, 0, 0, 28, gold, madder, 12);
}
function hooks(c, x, y, r, field) {
  c.save();
  c.translate(x, y);
  // The repeated small gul needs a coarser knot grid than the Heriz
  // centrepiece; its seven fine outlines otherwise merge to solid black.
  if (r < 33) {
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const d = (i % 2 ? 0.57 : 1) * r;
      c.lineTo(d * cos(i * PI / 8), d * sin(i * PI / 8));
    }
    c.closePath();
    fill(c, field, bone);
    diamond(c, 0, 0, r * 0.585, r * 0.585, madder, gold);
    diamond(c, 0, 0, r * 0.298, r * 0.298, bone, ink);
    c.restore();
    return;
  }
  for (const [j, d] of [1, 0.91, 0.74, 0.61, 0.44, 0.33, 0.23].entries()) {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      c.rotate(PI / 4);
      for (const [u, v] of [[-0.28, -0.68], [-0.12, -0.68], [-0.12, -0.87],
        [-0.19, -0.87], [0, -1.02], [0.19, -0.87], [0.12, -0.87], [0.12, -0.68]])
        c.lineTo(u * d * r, v * d * r);
    }
    c.closePath();
    fill(c, [bone, field, gold, madder, blue, bone, ink][j], ink, 1.7);
  }
  for (let j = 0; j < 8; j++) {
    const t = j * PI / 4 + PI / 8;
    diamond(c, r * 0.615 * cos(t), r * 0.615 * sin(t), 0.039 * r, 0.05 * r, bone);
  }
  diamond(c, 0, 0, r * 0.1, r * 0.1, gold);
  c.restore();
}
function heriz(c) {
  for (let t = -6; t <= 6; t++) for (let i = -3; i <= 3; i++) {
    const x = 43 * i + (t % 2 ? 21 : 0), y = 41 * t;
    diamond(c, x, y, 10, 13, gold, ink);
    diamond(c, x, y, 6, 9, leaf);
    c.beginPath();
    c.moveTo(x - 15, y - 12);
    c.lineTo(x - 15, y);
    c.lineTo(x, y + 15);
    c.lineTo(x + 15, y);
    c.lineTo(x + 15, y - 12);
    stroke(c, bone, 2.3);
  }
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) hooks(c, s * 140, t * 236, 115, lapis);
    hooks(c, 0, 161 * s, 52, indigo);
  }
  c.scale(1, 1.13);
  hooks(c, 0, 0, 136, indigo);
}

function bird(c, x, y, size, colour) {
  c.save();
  c.translate(x, y);
  c.scale(size, Math.abs(size));
  c.beginPath();
  for (const [a, b] of [[-9, 7], [-8, -13], [1, -13], [1, -3],
    [10, -3], [21, -11], [14, 8], [-9, 7]]) c.lineTo(a, b);
  fill(c, colour, ink);
  diamond(c, -9, -9, 8, 2.8, gold, ink);
  oval(c, -4, -10, 1.8, 1.8, bone, ink);
  diamond(c, 3, 2, 8, 4.2, blue, ink);
  c.fillStyle = ink;
  for (const d of [-3, 6]) c.fillRect(d, 8, 1.5, 6);
  c.restore();
}
function tree(c, x, y, h, colour) {
  c.save();
  c.translate(x, y);
  c.scale(h / 100, h / 100);
  c.beginPath();
  c.moveTo(0, -100);
  c.bezierCurveTo(-7, -81, -31, -7, 0, -7);
  c.bezierCurveTo(31, -7, 7, -81, 0, -100);
  fill(c, colour, ink, 2);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, -87);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) {
    c.moveTo(0, -13 - i * 10);
    c.lineTo(s * (12 - i * 1.2), -25 - i * 10);
  }
  stroke(c, gold, 2);
  c.restore();
}
function kerman(c) {
  for (const s of [-1, 1]) {
    c.save();
    c.scale(s, 1);
    for (let i = 0; i <= 4; i++) {
      const y = 118 - i * 62, d = i < 4 ? 1 : 0.68;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(72, y - 94, 86 * d, y + 36, 119 * d, y - 65);
      stroke(c, leaf, 4);
      for (let j = 0; j < 6; j++) {
        const x = (18 + j * 19) * d, v = y - 37 + 13 * sin(1.34 * j);
        oval(c, x, v + 7, 4.3, 13, sage, leaf, j % 2 ? 0.46 : -0.6);
        flower(c, x, v - 4, j % 2 ? 10 : 8, (j + i) % 2 ? madder : lapis);
      }
      palmette(c, 117 * d, y - 66, 20, 0.55, rust, pink);
    }
    tree(c, 110, 211, 147, leaf);
    bird(c, 69, 138, 1.55, indigo);
    bird(c, 73, -13, -1.1, lac);
    for (let j = 0; j < 3; j++) flower(c, 51 + 14 * j, 202 - 14 * (j % 2), 11, madder);
    c.restore();
  }
  c.fillStyle = leaf;
  c.fillRect(-3, -209, 6, 360);
  for (let i = 0; i <= 5; i++) flower(c, 0, 99 - 60 * i, i === 5 ? 23 : 15, madder, gold, 10);
  oval(c, 0, 174, 42, 44, lapis, gold);
  for (const y of [125, 139, 205, 214]) {
    c.fillStyle = indigo;
    c.fillRect(-32, y, 64, 9);
    c.fillStyle = gold;
    c.fillRect(-35, y, 70, 3);
  }
  flower(c, 0, 174, 24, bone, madder);
}
function garden(c, panels) {
  const nx = panels ? 4 : 2, ny = panels ? 5 : 2;
  const w = 280 / nx, h = 472 / ny, d = panels ? 2 : 10;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const n = i + j * 3, x = -140 + i * w, y = -236 + j * h;
    c.fillStyle = [indigo, madder, leaf, bone, lac][n % 5];
    c.fillRect(x + d, y + d, w - 2 * d, h - 2 * d);
    c.lineWidth = 2;
    c.strokeStyle = gold;
    c.strokeRect(x + d, y + d, w - 2 * d, h - 2 * d);
    if (panels) {
      if (n % 3) {
        tree(c, x + w / 2, y + h - 7, h - 15, n % 2 ? leaf : lapis);
        for (const s of [-1, 1]) for (let k = 0; k < 5; k++)
          flower(c, x + w / 2 + s * (16 + k), y + 14 + k * 16, 5.2, pink);
      } else hooks(c, x + w / 2, y + h / 2, 31, leaf);
    } else {
      for (let k = 0; k < 3; k++) {
        const u = x + 32 + 38 * k;
        tree(c, u, y + 115, 91 - k * 6, n % 2 ? leaf : lapis);
        vine(c, u, y + 200, -1, 24, gold);
        flower(c, u, y + 211, 11, blue);
        flower(c, u, y + 129, 10, pink);
      }
      for (const s of [-1, 1]) bird(c, x + 70 + 27 * s, y + 157, 1.16 * s, rust);
    }
  }
  if (panels) return;
  for (let i = -10; i <= 10; i++) {
    diamond(c, 0, i * 22, 4, 9, lapis, bone);
    if (Math.abs(i) < 6) diamond(c, i * 22, 0, 9, 4, lapis, bone);
  }
  diamond(c, 0, 0, 47, 47, blue, gold);
  flower(c, 0, 0, 26, lapis, pink);
}
function qashqai(c) {
  for (let j = -5; j <= 5; j++) for (let i = -3; i <= 3; i++) {
    const x = i * 40, y = j * 43, s = i > 0 ? 1 : -1;
    if ((i + j) % 2) bird(c, x, y, s * 0.87, Math.abs(j) % 2 ? bone : gold);
    else hooks(c, x, y, 14, lapis);
  }
  for (let j = -1; j <= 1; j++) {
    const y = j * 150;
    diamond(c, 0, y, 108, 80, bone, ink);
    diamond(c, 0, y, 99, 73, j ? indigo : leaf, ink);
    hooks(c, 0, y, 57, j ? leaf : indigo);
    for (const t of [-1, 1]) diamond(c, 69 * t, y, 20, 14, gold, ink);
  }
}
function boteh(c) {
  for (let j = -3; j <= 3; j++) for (let i = -2; i <= 2; i++) {
    c.save();
    c.translate(i * 56, j * 71);
    c.scale(j % 2 ? 1 : -1, 1);
    c.beginPath();
    c.moveTo(-18, -18);
    c.bezierCurveTo(-14, -52, 22, -26, 22, 5);
    c.bezierCurveTo(22, 39, -23, 41, -21, 7);
    c.bezierCurveTo(-19, -5, 7, -19, -7, -23);
    c.quadraticCurveTo(-13, -28, -18, -18);
    fill(c, (i + j) % 2 ? madder : indigo, gold, 2.4);
    vine(c, 0, 19, 1, 22, bone);
    flower(c, -4, 13, 10, blue);
    palmette(c, 7, -9, 11, -0.44, bone, pink);
    flower(c, -16, -19, 3.7, rust);
    c.restore();
  }
}
function lattice(c, pale) {
  for (let i = -2; i <= 2; i++) for (let j = -4; j <= 4; j++) {
    const x = i * 69, y = j * 65;
    c.beginPath();
    c.ellipse(x, y, 49, 46, 0, 0, turn);
    stroke(c, pale ? blue : gold, 2.2);
    for (const s of [-1, 1]) oval(c, x + 26 * s, y, 4, 9, sage, ink, s * 0.65);
    flower(c, x, y, 15, pale ? indigo : pink, gold, 10);
    flower(c, x + 34.5, y + 32.5, 11, pale ? blue : bone, lac);
  }
  if (pale) {
    for (const s of [-1, 1]) for (const t of [-1, 1]) toranj(c, s * 140, t * 236, 0.86);
    toranj(c, 0, 0, 1.07, true);
  }
}

const designs = [
  [madder, indigo, leaf, kashan], [bone, indigo, madder, herati],
  [indigo, madder, leaf, isfahan], [rust, ink, lac, heriz], [bone, leaf, lac, kerman],
  [blue, indigo, lac, garden], [ink, madder, leaf, c => garden(c, true)],
  [madder, leaf, indigo, qashqai], ['#cd8954', lac, leaf, boteh],
  [leaf, indigo, lac, lattice], [bone, lapis, indigo, c => lattice(c, true)],
  [lac, indigo, rust, c => {
    for (let i = -2; i <= 2; i++) for (let j = -3; j <= 3; j++) {
      const x = i * 60, y = j * 74;
      diamond(c, x, y, 30, 37, dyes[(i + 2 + (j + 3) * 3) % 8], ink);
      hooks(c, x, y, 21, indigo);
    }
  }],
];

export function weave(c, w) {
  c.save();
  c.scale(w / 1536, w / 1536);
  for (const [i, [ground, main, guard, draw]] of designs.entries()) {
    c.save();
    c.translate(192 + i % 4 * 384, 288 + Math.floor(i / 4) * 576);
    bands(c, i, ground, main, guard);
    draw(c);
    c.restore();
  }
  c.restore();

  // Abrash (changing batches of dye), rows of knots and faint warp threads.
  const h = w * 9 / 8;
  for (let y = 0; y < h; y += 2) {
    c.fillStyle = `rgba(18,9,22,${0.13 + 0.042 * sin(y * 0.13) + 0.045 * sin(y * 1.7)})`;
    c.fillRect(0, y, w, 1);
  }
  c.fillStyle = '#fff5cb0d';
  for (let x = 0; x < w; x += 3) c.fillRect(x, 0, 1, h);
}
