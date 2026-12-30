// OpenTehran OSM search: پاساژ چارسو (1112,587); six-corner lot in scene.pack (2,1).
// https://charsou.com/about-us/ — BonSar's three offset volumes and glazed food court.
// https://charsou.com/ — Jomhouri street photo. Heights, screen weave and ads are interpretations.
export const site = {
  name: 'Charsou Bazaar', fa: 'بازار چارسو', kind: 'shop',
  x: 1118, z: 590, angle: 0.1 - Math.PI, level: true,
  arrival: [1.5, 59.8, 0.389], aim: [-0.5, 23],
  caption: 'Look for the golden telephone receivers above the entrance at Hafez and Jomhouri.',
  aliases: 'Charsou Mall Charsoo complex Charsu Chaharsou Charsou Cinema پاساژ چارسو پردیس سینمایی چارسو',
  lots: [[0, 0, 35, 29]],
  solids: [[0, -5.5, 33, 23.5], [-19.5, 21.75, 13.5, 3.75], [19.5, 20, 13.5, 2],
    [33.35, -3.5, 0.35, 25.5], [-8, 28, 2.35, 0.57], [8, 28, 2.35, 0.57]],
};

// Distances along a facade, height above the central datum, projection from the skin.
function face(b, [x, z], [ex, ez]) {
  const length = Math.hypot(ex - x, ez - z), c = (ex - x) / length, s = (ez - z) / length;
  const p = (u, y, d = 0) => [x + c * u - s * d, y, z + s * u + c * d];
  const rect = (key, u, y, w, h, d = 0) =>
    b.quad(key, p(u, y, d), p(u + w, y, d), p(u + w, y + h, d), p(u, y + h, d));
  return { length, p, rect };
}

// Alternate fields of pressed fins, eight-point apertures and diagonal aluminium mesh.
function veil(b, { length, p, rect }, bays) {
  const w = length / bays, h = 5.2;
  for (let i = 0; i < bays; i++) for (let j = 0; j < 3; j++) {
    const x = i * w, y = 12.6 + j * h, type = (i * 3 + j * 2 + i % 3 + (i >> 1)) % 5;
    rect(type === 1 ? 'white' : type === 2 ? 'metal' : 'steel', x, y, w, h);
    if (type === 0 || type === 4) {
      for (let n = 0; n < 20; n++) {
        const u = x + w * n / 20, v = y + h * n / 20;
        if (type) b.quad('white', p(x, v, 0.11), p(x+w, v, 0.11),
          p(x+w, v+0.19, 0.02), p(x, v+0.19, 0.02));
        else b.quad('white', p(u, y, 0.02), p(u+w/25, y, 0.14),
          p(u+w/25, y+h, 0.14), p(u, y+h, 0.02));
      }
    } else if (type === 1) {
      for (let a = 0; a < 5; a++) for (let k = 0; k < 5; k++) {
        const u = x + (a + 0.5) * w / 5, v = y + (k + 0.5) * h / 5;
        const hole = (a + k) % 2 ? 'metal' : 'steel';
        rect(hole, u-0.28, v-0.28, 0.56, 0.56, 0.018);
        b.quad(hole, p(u-0.4,v,0.024), p(u,v-0.4,0.024), p(u+0.4,v,0.024), p(u,v+0.4,0.024));
      }
    } else {
      const count = type === 2 ? 6 : 9;
      for (let k = 1 - count; k < count; k++) for (const flip of [false, true]) {
        const lo = Math.max(k, 0) + 0.14, hi = Math.min(k + count, count) - 0.14;
        const q = (t, r) => p(x + w * (flip ? 1 - (t+r)/count : (t+r)/count),
          y + h * (t-k-r)/count, flip ? 0.09 : 0.055);
        b.quad('white', q(lo,-0.14), q(lo,0.14), q(hi,0.14), q(hi,-0.14));
      }
      if (type === 2) for (let k = 1; k < count; k++)
        rect('white', x + k*w/count - 0.05, y, 0.1, h, 0.12);
    }
  }
}

function skyline(b) {
  const middle = [[-33.5,22.6], [30.4,30.6], [34.5,-28.5], [-34,-28.5]];
  const crown = [[-33,32], [34.8,20.4], [34,-29], [-34.6,-29]];
  for (const [plan, y, top] of [[middle,12.6,28.2], [crown,28.24,42]]) {
    b.quad('metal', ...plan.map(([x,z]) => [x,y,z]));
    b.quad('steel', ...plan.map(([x,z]) => [x,top,z]));
    for (let i = 0; i < 4; i++) {
      const f = face(b, plan[i], plan[(i+1)%4]), { rect, length } = f;
      rect('slate', 0, y, length, top-y, -0.035);
      if (i === 0) {
        // The two cantilevers expose opposite triangular fields of soffit.
        const q = (u, d) => f.p(plan === middle ? length-u : u, y-0.035, -d);
        for (let k = 1; k <= 15; k++) {
          const u = 2*k, depth = 9.6 - k*0.6;
          b.quad('steel', q(u,0), q(u+0.06,0), q(u+0.06,depth), q(u,depth));
          if (k % 2 && k < 15)
            b.quad('fluorescent', q(u+0.5,1), q(u+1.5,1), q(u+1.5,1.1), q(u+0.5,1.1));
        }
        for (let k = 1; k <= 5; k++) {
          const d = k*1.5, end = 32 - k*5;
          b.quad('slate', q(2,d), q(end,d), q(end,d+0.05), q(2,d+0.05));
        }
      }
      if (plan === middle) {
        if (i < 2) veil(b, f, i ? 10 : 12);
        else for (let j = 0; j < 3; j++) rect('steel', 0, y+5.2*j, length, 5.1);
      } else {
        // A continuous curtain wall, with glimpses of ceiling lights behind the transoms.
        const n = Math.round(length / (i < 2 ? 2.25 : 3.6)), w = length / n, h = (top-y)/8;
        for (let j = 0; j < n; j++) for (let k = 0; k < 8; k++) {
          const shade = k < 2 + Math.sin(j * 0.53) ? 'glass' : k === 4 ? 'cobalt' : 'enamelBlue';
          rect(shade, j*w+0.04, y+k*h+0.05, w-0.08, h-0.1);
          if (i < 2 && (k === 2 || k === 6) && (j + k) % 7 < 4)
            rect(k === 2 ? 'goldLight' : 'steel', j*w+0.2, y+k*h+1.35, w-0.4, 0.075, 0.03);
        }
        rect('clear', 0, y, length, top-y+0.75, 0.08);
        rect('steel', 0, top+0.74, length, 0.08, 0.09);
      }
      rect('white', 0, y, length, 0.12, 0.15);
      rect('steel', 0, top-0.12, length, 0.12, 0.15);
    }
  }
  b.box('metal', -8, 42, -7, 27, 2.3, 17);
  b.box('steel', -8, 44.3, -7, 27.5, 0.25, 17.5);
}

// TV walls and illuminated rows of handsets sit behind the shopfront glazing.
function shops(b, { p, rect, length }, bays, ground, fall) {
  const w = length / bays;
  for (const u of [0,length])
    b.quad('metal', p(u,-3), p(u,-3,0.66), p(u,12.56,0.66), p(u,12.56));
  for (let i = 0; i < bays; i++) {
    const u = w*i, y = ground - i*fall;
    rect('metal', u, -3, w, y+3, 0.65);
    rect(i%3 ? 'teal' : 'enamelBlue', u, y+3.5, w, 9.1-y, 0.08);
    rect('steel', u, y, w, 0.5, 0.24);
    if (i % 3 === 1) {
      for (let j = 0; j < 3; j++) {
        const v = y + 0.57 + j * 0.86;
        rect('fluorescent', u, v, w, 0.09, 0.34);
        for (let k = 0; k < 6; k++) {
          const a = u + (k+0.5)*w/6;
          rect('iron', a-0.15, v+0.09, 0.3, 0.55, 0.31);
          rect(['azure','rose','honey','jade'][(k+j)%4], a-0.124, v+0.14, 0.248, 0.46, 0.33);
        }
      }
    } else {
      rect('iron', u+w/2-0.1, y+0.5, 0.2, 0.5, 0.21);
      rect('steel', u+0.2, y+0.8, w-0.4, 2.1, 0.28);
      rect('cobalt', u+0.26, y+0.86, w-0.52, 1.98, 0.3);
      for (let j = 0; j < 14; j++) {
        const bar = 0.8 + 0.65*Math.sin(i+j*0.7);
        rect(j%4 ? 'azure' : 'goldLight', u+0.33+j*(w-0.66)/14, y+1, (w-0.8)/17, bar, 0.32);
      }
    }
    rect('clear', u, y, w, 12.6-y, 0.64);
    rect('iron', u, y, 0.09, 12.6-y, 0.68);
    rect('fluorescent', u, y+3.2, w, 0.07, 0.52);
    for (let v = y+3.4; v < 12.6; v += 1.6) rect('slate', u, v, w, 0.075, 0.67);
    for (const v of [y, 12.56]) b.quad('metal', p(u,v), p(u+w,v), p(u+w,v,0.66), p(u,v,0.66));
  }
}

function displays(b, sign) {
  for (const [x,z] of [[-11.6,26], [11.6,22.5]]) {
    b.box('steel', x, 6.12, z-0.22, 10.85, 6.28, 0.44);
    const {rect, p} = face(b, [x-5.3,z+0.04], [x+5.3,z+0.04]);
    rect('slate', 0, 6.24, 10.6, 6);
    if (x < 0) {
      // Paired phones in perspective on the digital billboard.
      for (let i = 0; i < 2; i++) {
        const q = (u,v,d) => p(4.3 + i*2.35 + u + v*(i ? 0.18 : -0.14),
          9.25 + v + u*(i ? -0.18 : 0.14), 0.04 + i*0.16 + d);
        const phone = (key,a,h,w,l,d) => b.quad(key,q(a,h,d),q(a+w,h,d),q(a+w,h+l,d),q(a,h+l,d));
        phone('fluorescent', -1.24,-2.5,2.48,5,0);
        phone(i ? 'cobalt' : 'azure', -1.15,-2.4,2.3,4.8,0.03);
        if (i) {
          for (const [j,key] of ['plum','rose','orange','goldLight'].entries())
            b.quad(key,q(-1.14,-2+j*0.68,0.05),q(1.14,-0.75+j*0.68,0.05),
              q(1.14,-0.1+j*0.68,0.05),q(-1.14,-1.35+j*0.68,0.05));
        } else for (const a of [-0.9,-0.4]) for (const h of [1.32,1.82]) phone('glass', a,h,0.38,0.38,0.05);
      }
    } else {
      rect('plum', 0, 6.8, 10.6, 4.9, 0.03);
      for (let i = 0; i < 18; i++) for (const h of [6.4,11.8])
        rect('goldLight', 0.18+i*0.58, h, 0.31, 0.26, 0.04);
      sign(x,9.25,z+0.13,9.8,3.8,'پردیس سینمایی چارسو','Charsou Cinema','#6d2146','#ffedb9');
    }
  }
}

export function draw(b, sign) {
  skyline(b);
  b.box('glass', 0, -3, -5.5, 66, 15.56, 47);
  for (const [x, z, y] of [[-19.5,24.85,2.6], [19.5,21.35,1.35]]) {
    b.box('glass', x, -3, (z+18)/2, 27, 15.56, z-18);
    shops(b, face(b,[x-13.5,z],[x+13.5,z]), 8, y, 0.09);
  }
  shops(b, face(b,[33,22],[33,-29]), 12, 1.05, 0.21);
  sign(33.75,4.2,11,8.5,1.35,'موبایل و لوازم جانبی','Mobile & Accessories','#103450','#f3fffc',Math.PI/2);
  displays(b, sign);

  // Double-height entrance bay, sliding doors and suspended yellow telephone receivers.
  b.box('slate', 0, 5.32, 21.4, 12, 1.95, 6.8);
  b.floor('metal', 0, 21.4, 12, 6.8, 5.31);
  sign(0,6.29,24.85,11.85,1.89,site.fa,site.name,'#102233','#fffbea');
  for (const x of [-4,0,4]) {
    b.box('fluorescent', x, 5.24, 21.2, 0.12, 0.07, 5.2);
    b.box('clear', x, -1, 18.18, 3.9, 6.24, 0.08);
    for (const u of [-1.94,0,1.94]) b.box('steel', x+u, -1, 18.25, 0.07, 6.24, 0.09);
    for (const u of [-0.17,0.17]) b.box('steel', x+u, 1.8, 18.41, 0.045, 1, 0.08);
  }
  for (const [x,y,z,a] of [[-3.1,9.1,23.7,-0.35], [0,10.6,22,0.46], [3,9.7,23.4,-1]]) {
    const at = (u,v) => [x+u*Math.cos(a)-v*Math.sin(a), y+u*Math.sin(a)+v*Math.cos(a), z];
    b.rod('metal', at(0,0), [x,12.6,z], 0.026);
    for (const s of [-1,1]) {
      b.rod('honey', at(0,0), at(s*1.05,-0.12), 0.17, 0.23);
      b.rod('honey', at(s*1.05,-0.12), at(s*1.29,-0.52), 0.23, 0.38);
      b.ball('honey', ...at(s*1.23,-0.41), 0.365, 0.34, 0.36, 6);
      b.rod('goldLight', at(s*1.29,-0.52), at(s*1.33,-0.59), 0.38, 0.36);
    }
  }
  for (const x of [-8,8]) {
    const y = x < 0 ? 2.3 : 1.94;
    b.box('carved', x, -1, 28, 4.7, y+1, 1.14);
    b.box('earth', x, y, 28, 4.5, 0.04, 0.96);
    for (let i = -3; i <= 3; i++) b.ball('leaf', x+i*0.63, y+0.19, 28, 0.42, 0.42, 0.43, 6);
  }
}
