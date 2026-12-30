// OSM (search.gz, scene.pack): Mellal 35.793051, 51.448166; wing bearings, pond and Amir Kabir pin.
// https://www.parsnews.com/بخش-شهر-33/270352-تاریخچه-عمارت-فرهنگ-سرای-ملل-قیطریه
// https://commons.wikimedia.org/wiki/Category:Gheytarieh_Park — veranda, paths, park marker and badminton.
// Heights, rear wings, monument likeness, court and planting layout are approximations.
export const site = {
  name: 'Qeytarieh Park · Mellal Cultural Center', fa: 'بوستان قیطریه و فرهنگسرای ملل', kind: 'park',
  x: 4359, z: -10324, angle: -0.414, level: true, arrival: [0, 44, 0.064],
  caption: 'Follow the flower walk past Amir Kabir to the garden mansion and its stained-glass veranda.',
  aliases: 'Gheytarieh Park Gheytariyeh Qeytariyeh Melal Cultural Centre Amir Kabir Library پارک قیطریه کتابخانه امیرکبیر',
  extent: [-40, -46, 40, 55],
  lots: [[-3.5, -4, 27, 9], [10, -20, 13, 9], [16, -36, 23, 11]],
  solids: [[-3.5, -4.1, 26.25, 7.9], [10, -20, 12.35, 8], [23.3, -37, 15.3, 9], [0.65, -32, 7.35, 7],
    [0, 6.7, 6.2, 2.95], [-13, 6, 6.7, 2.2], [13, 6, 6.7, 2.2],
    [11.7, 28.1, 6.6, 3.35], [11.7, 28.1, 4.5, 5.2], [-7.3, 34, 1, 1], [-4.6, 31, 0.85, 0.23]],
};

function mansion(b, sign) {
  // Pale hipped sheet roofs, terracotta gutters and deep plaster soffits.
  const wings = [[23.3, -37, 30.6, 18, 6], [0.65, -32, 14.7, 14, 5.85],
    [10, -20, 24.7, 16, 6.3], [-3.5, -4.1, 52.5, 15.8, 6.4]];
  for (const [x, z, w, d, h] of wings) {
    const front = z > -10, a = w / 2 + 0.5, r = d / 2 + 0.5;
    b.box('cast', x, -3, z, w, 5.28, d);
    b.box('stoneRose', x, 2.28, z - (front ? 1.6 : 0), w, h - 2.28, d - (front ? 3.2 : 0));
    b.floor('ivory', x, z, 2 * a, 2 * r, h);
    b.box('carved', x, h, z, w + 0.3, 0.72, d + 0.3);
    b.box('earth', x, h + 0.72, z, 2 * a, 0.24, 2 * r);
    const roof = (i, j, t) => [x + i * (a - 0.85 * r * t), h + 0.96 + 1.7 * t, z + j * r * (1 - 0.95 * t)];
    for (const s of [-1, 1]) {
      b.quad('white', roof(-1,s,0), roof(1,s,0), roof(1,s,1), roof(-1,s,1));
      b.quad('ivory', roof(s,-1,0), roof(s,1,0), roof(s,1,1), roof(s,-1,1));
      for (let v = -r + 2; v < r - (front ? 5 : 2); v += 3) {
        const side = x + s * w / 2;
        b.box('umber', side, 2.9, z + v, 0.12, 2.7, 1.5);
        b.wall('glass', [side+s*0.07,z+v-0.65], [side+s*0.07,z+v+0.65], 3, 2.5);
      }
      if (s === 1 && front) continue;
      for (let u = x - a + 2; u < x + a - 1.5; u += 3) {
        const face = z + s * d / 2;
        b.box('umber', u, 2.9, face, 1.45, 2.75, 0.14);
        b.wall('glass', [u-0.63,face+s*0.08], [u+0.63,face+s*0.08], 3, 2.55);
      }
    }
    b.box('brick', x, h + 2.64, z, 2 * (a - 0.85 * r) + 0.15, 0.13, r * 0.12);
  }
  b.box('carved', -3.5, 2.09, 2.3, 52.6, 0.2, 3.2);
  b.box('ivory', -3.5, 6.97, 3.97, 52.95, 0.14, 0.23);
  b.box('brick', -3.5, 7.32, 4.3, 53.55, 0.1, 0.1);
  for (let y = 2.42; y < 6.4; y += 0.12)
    b.wall('bronze', [-29.75,0.61], [22.75,0.61], y, 0.009);
  for (let i = 0; i < 13; i++) {
    const z = 9.5 - i * 0.46, y = 0.24 + i * 0.17, w = 12.6 - i * 0.27;
    b.box('cast', 0, -0.55, z, w, y + 0.55, 0.47);
    b.floor('pavers', 0, z, w, 0.47, y + 0.008, 2.4);
    b.box('stoneRose', 0, y - 0.065, z + 0.21, w, 0.066, 0.08);
  }
  for (let x = -28.5; x <= 22.5; x += 3) {
    b.lathe('carved', x, 3.1, 2.28, [[0.35,0],[0.35,0.17],[0.22,0.3],[0.25,0.4],
      [0.19,0.5],[0.16,3.38],[0.23,3.48],[0.2,3.59],[0.36,3.98]], 10, 1, 0.085);
    b.box('ivory', x, 6.26, 3.1, 0.79, 0.15, 0.79);
  }
  // Twin leaves with jewel-coloured lozenges beneath shallow segmental heads.
  for (let i = -9; i <= 7; i++) {
    const x = i * 3, y = i ? 2.83 : 2.28;
    b.box('umber', x, y, 0.65, 1.8, 5.66 - y, 0.18);
    const crown = (k, r) => [x + k * r, 5.65 + 0.2 * (1 - k * k) + r - 0.9, 0.75];
    for (let k = -1; k < 1; k += 0.5)
      b.quad('umber', crown(k,0.9), crown(k+0.5,0.9), crown(k+0.5,0.7), crown(k,0.7));
    for (const s of [-1, 1]) {
      const u = x + s * 0.42;
      b.box('glass', u, y + 0.14, 0.74, 0.74, 5.41 - y, 0.045);
      for (let j = 0; j < 3; j++) {
        const v = 3.4 + j * 0.85, key = ['teal', 'cherry', 'goldLight', 'jade'][(i + 9 + j) % 4];
        b.quad(key, [u-0.35,v,0.77], [u,v-0.42,0.77], [u+0.35,v,0.77], [u,v+0.42,0.77]);
      }
      if (!i) b.rod('bronze', [s*0.13,3.25,0.8], [s*0.13,3.84,0.8], 0.035);
    }
    b.box('bronze', x, y - 0.08, 0.71, 2, 0.09, 0.46);
    if (i % 2 === 0) {
      b.rod('iron', [x,6.4,1.94], [x,6.1,1.94], 0.03);
      b.disc('light', x, 1.94, 5.78, 0.12, 0.12, 0.34, 8);
      b.lathe('iron', x, 1.94, 6.1, [[0.23,0],[0.06,0.13]], 8);
    }
  }
  b.box('bronze', 0, 6.1, 4.32, 6.55, 1.23, 0.16);
  sign(0, 6.72, 4.42, 6.35, 1.1, 'فرهنگسرای ملل', 'MELLAL CULTURAL CENTER', '#163d47', '#ffedba');
}

function fountain(b) {
  const x = 11.7, z = 28.1;
  b.disc('cast', x, z, -1.6, 6.85, 5.4, 1.64);
  b.disc('poolTile', x, z, 0.04, 6.55, 5.1, 0.02);
  b.ring('carved', x, z, 0.065, 6.85, 5.4, 0.34, 36);
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4;
    const jet = f => [x + (3.4 - 3 * f) * Math.cos(t), 0.06 + 6.5 * f * (1-f), z + (3 - 2.6*f) * Math.sin(t)];
    for (let j = 0; j < 7; j++) b.rod('spray', jet(j/7), jet((j+1)/7), 0.035, 0.044, 4);
    b.disc('light', jet(0)[0], jet(0)[2], 0.06, 0.095, 0.095, 0.04, 6);
  }
  b.lathe('spray', x, z, 0.06, [[0.35,0],[0.09,1.8],[0.18,2.4],[0.03,2.75]], 10);
  // The broad half-bowl of planting standing in the pond.
  b.lathe('carved', 7, 26, 0.06, [[0.32,0],[0.8,0.24],[1.04,0.6],[1.09,0.79],[0.95,0.79]], 18);
  b.disc('leaf', 7, 26, 0.7, 0.96, 0.96, 0.14, 18);
  for (let i = 0; i < 22; i++)
    b.rod(i%3 ? 'leaf' : 'honey', [7,0.84,26], [7+Math.sin(i*3),1.25+0.32*Math.cos(i),26+Math.cos(i*3)], 0.17, 0.03, 4);
}

function markers(b, sign) {
  const x = -7.3, z = 34;
  b.box('cast', x, 0.35, z, 2, 0.7, 2);
  b.box('carved', x, 1.05, z, 1.36, 1.65, 1.36);
  b.box('bronze', x, 2.7, z, 1.53, 0.14, 1.53);
  b.lathe('patina', x, z, 2.84, [[0.41,0],[0.66,0.42],[0.54,0.6],[0.21,0.73],[0.21,0.92]], 12, 0.6);
  b.ball('cast', x, 3.94, z, 0.28, 0.37, 0.27);
  b.rod('patina', [x,3.87,z+0.13], [x,3.46,z+0.28], 0.25, 0.13, 9);
  b.rod('cast', [x,3.97,z+0.21], [x,3.89,z+0.35], 0.058, 0.04);
  b.disc('patina', x, z, 4.11, 0.31, 0.29, 0.37, 12);
  sign(x, 1.84, z+0.7, 1.15, 0.53, 'امیرکبیر', 'AMIR KABIR', '#4b352a', '#ffebbf');
  // Green reed-shaped municipal park marker.
  b.rod('leaf', [-4.6,0.15,31], [-4.92,3.76,31], 0.28, 0.065);
  b.quad('teal', [-5.36,1.2,31], [-4,1.2,31], [-3.5,2.55,31], [-4.9,3.72,31]);
  b.rod('leaf', [-4.6,0.5,31], [-5.78,2.9,31], 0.15, 0.04);
  sign(-4.6, 2.14, 31.23, 1.93, 1.1, 'بوستان قیطریه', 'QEYTARIEH PARK', '#086557', '#fff5ce');
}

// The terrain drops across the veranda. Grade the walks separately from the level mansion.
function grade(x, z) {
  if (x <= -11) return 0.765 - 0.08*(x+11) + 0.019*Math.max(0,z-14.4);
  const t = Math.max(0, Math.min(1, (z - 21) / 14));
  return 0.16 - 0.055*x + t*(0.2 - 0.02*x);
}

export function draw(b, sign) {
  mansion(b, sign);
  fountain(b);
  markers(b, sign);
  function pave(key, l, r, a, d, lift = 0) {
    const p = (x, z) => [x, grade(x,z) + lift, z];
    const corners = [p(l,d), p(r,d), p(r,a), p(l,a)];
    if (key === 'lampPool') return b.quad(key, ...corners);
    b.quad(key, ...corners, (r-l)/3, (d-a)/3);
    if (!lift) for (let i = 0; i < 4; i++) {
      const [x,y,z] = corners[i], [u,v,w] = corners[(i+1)%4];
      b.quad('cast', [x,y,z], [u,v,w], [u,v-0.36,w], [x,y-0.36,z]);
    }
  }
  for (const [l,r] of [[-32,-11],[-11,22]]) pave('pavers',l,r,9.66,14.4);
  for (const [a,d] of [[14.4,21],[21,35],[35,52]]) {
    pave('pavers', -3.4, 3.4, a, d);
    for (const s of [-1,1]) pave('carved', s*3.4, s*3.58, a, d);
  }
  // Open-air badminton lines off the west side of the walk.
  pave('porcelain', -19, -11, 15, 30);
  for (const x of [-18.05,-17.59,-12.41,-11.95]) pave('white', x-0.025, x+0.025, 15.8, 29.2, 0.014);
  for (const z of [15.8,16.56,20.52,24.48,28.44,29.2]) pave('white', -18.05,-11.95,z-0.025,z+0.025,0.015);
  for (const z of [15.8,24.48]) pave('white', -15.025,-14.975,z,z+4.72,0.014);
  for (const s of [-1,1]) {
    b.box('cast', s*13, -2, 6, 13.4, 3.93, 4.4);
    b.box('stoneRose', s*13, 1.9, 6, 13.52, 0.15, 4.53);
    b.box('leaf', s*13, 1.93, 6, 13.25, 0.2, 4.2);
    for (let j = 0; j < 10; j++) b.tree(s*(7+j*1.3), 7, 1.43, 'hedge', 2.22);
    // Slatted garden benches tucked against the terrace wall.
    for (const x of [s*8.6,s*16]) {
      const y = grade(x,9);
      for (const a of [-0.82,0.82]) {
        b.rod('teal', [x+a,y-0.36,8.94], [x+a,y+0.46,8.94], 0.065);
        b.rod('teal', [x+a,y+0.42,8.94], [x+a,y+0.97,8.62], 0.043);
      }
      for (let j = 0; j < 4; j++) b.box('earth', x,y+0.41,8.76+j*0.13,2.16,0.06,0.115);
      for (let j = 0; j < 2; j++) b.box('earth', x,y+0.7+j*0.16,8.78-j*0.09,2.16,0.136,0.07);
    }
    for (let i = 0; i < 8; i++) {
      const x = s*(23 + 3*Math.sin(i*4)), z = 5.2*i + 5;
      b.tree(x,z,12+4*Math.sin(i*5+s),i%3 ? 'plane' : 'cedar');
      b.tree(x+s*6,z+3,16+2*Math.cos(i*3),'plane');
    }
    for (const [u,z] of [[10,6],[17,6],[7,17],[8,40],[6,48],[13,44],[31,-9],[16,-20]]) {
      const x = u*s;
      if (z < 0 && s > 0) continue;
      b.tree(x,z,14+2*Math.cos(u+s),'plane',z === 6 ? 2.2 : undefined);
    }
    for (const z of [15.5,39.6]) {
      const x = s*4.86, y = grade(x,z);
      b.rod('iron', [x,y-0.36,z], [x,y+3.46,z], 0.095, 0.053);
      b.disc('light', x, z, y+3.46, 0.19, 0.19, 0.39, 8);
      b.lathe('iron', x, z, y+3.83, [[0.32,0],[0.1,0.19],[0,0.29]], 8);
      pave('lampPool',x-3.5,x+3.5,z-3.5,z+3.5,0.034);
    }
    for (let j = 0; j < 18; j++) {
      const x = s*4.14, z = 16.8 + j*1.45, y = grade(x,z);
      b.tree(x,z,0.85,'hedge');
      for (let k = 0; k < 10; k++) {
        const u = x + 0.37*Math.sin(k*7+j), v = z + k*0.14 - 0.7, h = y + 0.56 + 0.08*Math.sin(k);
        const key = ['honey','plum','white','rose'][j%4];
        for (const t of [-1,1]) b.quad(key, [u-0.13,h+0.08,v+t*0.1], [u-0.05,h-0.07,v],
          [u+0.05,h-0.07,v], [u+0.13,h+0.08,v-t*0.1]);
      }
    }
  }
}
