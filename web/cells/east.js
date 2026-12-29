// The two Mozaffar frontages, from Enghelab to Sedighi. The shells (and
// their interior collisions) belong to scene.pack; these are street elevations.
import { graphic, lambert, mats, polygon } from '../scenery.js';
import { beam, display } from '../architecture.js';

export const cells = [
  {
    id: 'R128-C130',
    name: 'Saba Garden & Mansion · Mozaffar',
    view: [360.15, -97.3, -1.44, .267],
    walk: [[356.5, -112], [354.8, -100], [353.4, -90], [351.5, -77]],
    sites: [[337, -98], [379, -53], [371, -25], [337, -30]],
    notes: 'Follow the garden railings past Saba’s tiled pool and brick arches toward Fire Station 46 and the Enghelab produce market.',
  },
  {
    id: 'R129-C130',
    name: "Mada'en Hospital · Mohtasham",
    view: [342.25, 94.25, -1.82, .166],
    walk: [[328.3, 90.4], [327, 98.8], [325.5, 108.2], [324.6, 115]],
    sites: [[316, 95], [351, 50], [351, 62], [390, 41]],
    notes: 'The west pavement of Mozaffar passes beneath the hospital drop-off canopy, south of the pharmacy and Café Murph.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < 236 || x > 465 || z < -160 || z > 170) return false;
  const pad = drive ? .72 : .085;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// Each pair is ordered left to right as seen from outside. u follows the
// surveyed edge, v projects out into the street. Keep the signs in this
// frame too so that lettering, mullions and their frames follow the grade.
function edge(b, [x, z], [a, t], offset = 0) {
  const len = Math.hypot(a - x, t - z), c = (a - x) / len, s = (t - z) / len;
  const p = (u, y, v) => [(x + a) / 2 + u*c - (v+offset)*s, y, (z + t) / 2 + u*s + (v+offset)*c];
  const flat = (u, v) => {
    const [i, , j] = p(u, 0, v);
    return [i, j];
  };
  function block(u, v, w, d) {
    solids.push([...flat(u, v), c, s, w / 2, d / 2]);
  }
  function face(key, u, y, v, w, h, across = 1, high = 1) {
    b.wall(key, flat(u - w/2, v), flat(u + w/2, v), y, h, across, high);
  }
  function floor(key, u, y, v, w, d, rep = 0) {
    const l = u - w/2, r = u + w/2, f = v + d/2, k = v - d/2;
    b.quad(key, p(l,y,f), p(r,y,f), p(r,y,k), p(l,y,k), rep ? w/rep : 1, rep ? d/rep : 1);
  }
  function box(key, u, y, v, w, h, d) {
    const l = u - w/2, r = u + w/2, f = v + d/2, k = v - d/2;
    floor(key, u, y + h, v, w, d);
    if (y > 1.65) floor(key, u, y, v, w, d);
    face(key, u, y, f, w, h);
    face(key, u, y, k, -w, h);
    b.wall(key, flat(l,k), flat(l,f), y, h);
    b.wall(key, flat(r,f), flat(r,k), y, h);
  }
  function sign(id, u, y, v, w, h) {
    const i = names.indexOf(id);
    const left = (i % 4) / 4 + .001, right = left + .248;
    const top = 1 - Math.floor(i / 4) / rows - .002, bottom = top - 1/rows + .004;
    face('eastSigns', u, y, v, w, h);
    b.parts.eastSigns.uv.splice(-8, 8, left,bottom, right,bottom, right,top, left,top);
  }
  function tree(u, v, h, kind = 'plane', y = .126) {
    b.tree(...flat(u, v), h, kind, y);
    if (kind !== 'hedge') block(u, v, .45, .45);
  }
  return { b, len, p, flat, block, face, floor, box, sign, tree };
}

// Local names from the search pins. One sheet for shop fascia, emergency
// panels and wayfinding, with a little bleed outside each enamel border.
const legends = {
  saba: ['باغ و عمارت صبا', 'SABA GARDEN & MANSION', '#074752', '#ffe6ad'],
  hospital: ['بیمارستان مدائن', "MADA’EN HOSPITAL", '#f1f3eb', '#133f68'],
  emergency: ['اورژانس ۲۴ ساعته', 'EMERGENCY', '#b31c2f'],
  entry: ['ورودی اصلی', 'MAIN ENTRANCE', '#145786'],
  fire: ['آتش‌نشانی ۴۶', 'FIRE STATION  46', '#a82520'],
  market: ['بازار میوه و تره‌بار انقلاب', 'ENGHELAB  •  FRUIT & VEGETABLES', '#155433', '#fff2aa'],
  qajar: ['قهوه قجری', 'QAJARI COFFEE', '#482836', '#f4c888'],
  naderi: ['داروخانه دکتر مژگان نادری', 'DR NADERI PHARMACY', '#00624e'],
  iran: ['پژوهشگاه علوم و فناوری اطلاعات ایران', 'IRANDOC', '#204264'],
  bala: ['کفش بلا', 'BALA', '#c34325'],
  miri: ['داروخانه دکتر میری', 'DR MIRI PHARMACY', '#007660'],
  murph: ['کافه مورف', 'CAFÉ  MURPH', '#1d2831', '#ffd6a2'],
  piano: ['کافه پیانو', 'PIANO CAFÉ', '#633124'],
  hotel: ['هتل پارادایس', 'HOTEL PARADISE', '#142d36', '#f9d690'],
  zamin: ['بانک ایران زمین', 'IRAN ZAMIN BANK', '#503067'],
  melli: ['بانک ملی ایران', 'BANK MELLI IRAN', '#ecddbc', '#68241f'],
  mozaffar: ['برادران مظفر', 'Baradaran Mozaffar', '#174286'],
  mohtasham: ['محتشم', 'Mohtasham', '#174286'],
  sarmad: ['سرمد', 'Sarmad', '#174286'],
  enghelab: ['انقلاب اسلامی', 'Enghelab', '#174286'],
};
const names = Object.keys(legends), rows = Math.ceil(names.length / 4);

function finishes() {
  const signs = graphic(2048, rows * 128, (ctx) => {
    names.forEach((key, i) => {
      const [fa, en, paper, ink = '#fffdf3'] = legends[key];
      ctx.save();
      ctx.translate(i % 4 * 512, Math.floor(i / 4) * 128);
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, 512, 128);
      ctx.strokeStyle = ctx.fillStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(8, 7, 496, 114);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = 'rtl';
      ctx.font = 'bold 62px Vazir';
      ctx.fillText(fa, 256, 43, 461);
      ctx.direction = 'ltr';
      ctx.font = 'bold 29px Inter, sans-serif';
      ctx.fillText(en, 256, 99, 457);
      ctx.restore();
    });
  });
  mats.eastSigns = lambert(0xffffff, signs, { emissive: 0xaaa79c, emissiveMap: signs });

  // Timber sash with a leaded, coloured fanlight. Let the brick show
  // through the spandrels; the actual arch rings stand proud of the glass.
  const orsi = graphic(256, 448, (ctx) => {
    const glass = ctx.createLinearGradient(0, 115, 0, 448);
    glass.addColorStop(0, '#142335');
    glass.addColorStop(.52, '#425766');
    glass.addColorStop(1, '#13202a');
    ctx.fillStyle = '#402626';
    ctx.fillRect(0, 127, 256, 321);
    ctx.strokeStyle = '#ad7946';
    ctx.lineWidth = 2;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const x = 10 + i * 81, y = 138 + j * 102;
      ctx.fillStyle = glass;
      ctx.fillRect(x, y, 74, 96);
      ctx.fillStyle = '#a8d7e534';
      ctx.fillRect(x, y, 5, 96);
      ctx.strokeRect(x, y, 74, 96);
    }
    ctx.translate(128, 128);
    ctx.strokeStyle = '#412b27';
    ctx.lineWidth = 4;
    const panes = ['#197781', '#eda94d', '#a83d35', '#88cac0', '#21599a'];
    for (const r of [126, 91, 56, 23]) {
      for (let j = 0; j < 12; j++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, Math.PI + j * Math.PI/12, Math.PI + (j+1) * Math.PI/12);
        ctx.closePath();
        ctx.fillStyle = panes[(j + r) % panes.length];
        ctx.fill();
        ctx.stroke();
      }
    }
  });
  mats.eastOrsi = lambert(0xffffff, orsi, { alphaTest: .5, emissiveMap: orsi, emissive: 0x8e7563 });
}

function sash({ b, p, box, face }, u, y, door) {
  const r = door ? 1.13 : .89, spring = y + 2.5*r;
  face('eastOrsi', u, y, .085, 2*r, 3.5*r);
  const arc = (i, radius, v) => {
    const a = i * Math.PI/12;
    return p(u - Math.cos(a)*radius, spring + Math.sin(a)*radius, v);
  };
  for (let i = 0; i < 12; i++) {
    const R = r + .185;
    b.quad(i % 2 ? 'ivory' : 'stoneRose', arc(i,r,.255), arc(i+1,r,.255),
      arc(i+1,R,.255), arc(i,R,.255));
    b.quad('earth', arc(i,r,.075), arc(i+1,r,.075), arc(i+1,r,.255), arc(i,r,.255));
    b.quad('bronze', arc(i,R,.07), arc(i+1,R,.07), arc(i+1,R,.255), arc(i,R,.255));
  }
  for (const k of sides) {
    box('stucco', u + k*(r+.09), y, .164, .18, 2.5*r, .185);
    box('ivory', u + k*(r+.09), spring-.07, .19, .29, .13, .25);
    if (door) {
      box('umber', u + k*.56, y, .136, 1.09, 2.5*r, .09);
      for (let j = 0; j < 3; j++) {
        box('earth', u + k*.56, y+.14+j*.89, .189, .86, .73, .04);
        face('faience', u + k*.56, y+.27+j*.89, .219, .49, .47);
      }
      box('bronze', u + k*.13, 1.02, .285, .05, .62, .15);
    }
  }
  box('stucco', u, spring + r - .065, .197, .245, .33, .243);
  if (!door) box('stucco', u, y-.15, .205, 2*r+.57, .15, .38);
}

function mansion(e, bays, entrance = false) {
  const { len, box, face, block } = e;
  face('bond', 0, 0, .04, len+.08, 16, len/2.1, 9.5);
  face('cladding', 0, 0, .067, len+.12, .74, len/2);
  for (const h of [5.26, 10.36, 15.58]) {
    box('earth', 0, h-.14, .108, len+.26, .23, .25);
    box('stucco', 0, h, .16, len+.39, .16, .37);
  }
  face('faience', 0, 14.93, .108, len+.21, .46, len/.48);
  box('teal', 0, 15.75, .21, len+.42, .32, .48);
  for (const k of sides) box('stucco', k*(len/2-.07), 0, .105, .29, 15.52, .23);
  block(0, .19, len+.22, .39);
  for (let j = 0; j < bays; j++) {
    const u = len * ((j+.5)/bays - .5);
    for (const h of [.99, 6.1, 11.21]) {
      const door = entrance && Math.abs(u) < .1 && h < 1;
      sash(e, u, door ? .18 : h, door);
    }
  }
  if (!entrance) return;
  // Paired capitals and a little railed balcony over the museum doors.
  for (const k of sides) {
    const u = k * 2.22;
    box('stucco', u, .15, 1.64, .62, .48, .62);
    box('ivory', u, .63, 1.64, .385, 3.35, .385);
    box('teal', u, .65, 1.64, .44, .12, .44);
    box('teal', u, 3.82, 1.64, .46, .18, .46);
    box('stucco', u, 3.98, 1.64, .62, .26, .62);
    block(u, 1.64, .62, .62);
  }
  box('stucco', 0, 4.24, 1.07, 6.56, 1.12, 2.17);
  face('faience', 0, 4.28, 2.166, 6.52, 1.04, 6);
  signBoard(e, 'saba', 0, 4.27, 2.185, 5.29, 1.06, 'bronze');
  box('ivory', 0, 5.36, 1.16, 6.81, .17, 2.38);
  for (let i = -10; i <= 10; i++) box('rail', i*.305, 5.53, 2.05, .048, .91, .05);
  for (const y of [5.71, 6.31, 6.43]) box('rail', 0, y, 2.05, 6.19, .06, .07);
  for (const k of sides) box('rail', 3.05*k, 6.43, 1.06, .07, .06, 2.04);
  box('light', 0, 4.183, 1.36, 2.68, .052, .13);
}

// An octagonal howz in the strip between the east elevation and the street.
function pool({ b, p, flat, block, box }) {
  const v = 5.44;
  const rim = (i, r, h) => {
    const a = (i+.5) * Math.PI/4;
    return p(Math.cos(a)*r, h, v + Math.sin(a)*r);
  };
  const water = [];
  for (let i = 0; i < 8; i++) {
    const [x,,z] = rim(i, 1.64, 0);
    water.push([x,z]);
    b.quad('faience', rim(i,1.78,.14), rim(i+1,1.78,.14), rim(i+1,1.78,.43), rim(i,1.78,.43), 5);
    b.quad('stucco', rim(i,1.83,.43), rim(i+1,1.83,.43), rim(i+1,1.83,.53), rim(i,1.83,.53));
    b.quad('ivory', rim(i,1.83,.53), rim(i+1,1.83,.53), rim(i+1,1.59,.53), rim(i,1.59,.53));
    b.quad('teal', rim(i,1.59,.35), rim(i+1,1.59,.35), rim(i+1,1.59,.53), rim(i,1.59,.53));
    if (i % 2) continue;
    const jet = (t) => rim(i, .09 + 1.04*t, .79 + 1.71*t - 2.09*t*t);
    for (let j = 0; j < 8; j++) beam(b, 'jade', jet(j/8), jet((j+1)/8), .024);
  }
  polygon(b, 'water', water, .432, 1);
  box('teal', 0, .4, v, .3, .33, .3);
  box('bronze', 0, .73, v, .36, .085, .36);
  b.floor('shadow', ...flat(0,v), 5.8, 5.8, .169);
  block(0, v, 3.37, 3.37);
}

function garden(b) {
  // The main east edge is 15 m; the centre bay on Enghelab steps 2 m
  // forward. Follow the jogs rather than filling the recesses with a box.
  const e = edge(b, [344,-92], [343,-107]);
  const { floor, tree, box, face, block, flat } = e;
  mansion(e, 5, true);
  for (const [a,t,n] of [
    [[343,-107],[338,-107],1], [[338,-107],[338,-109],0],
    [[331,-109],[331,-107],0], [[331,-107],[328,-107],1],
    [[328,-107],[328,-102],1], [[328,-102],[323,-102],1],
    [[326,-91],[344,-92],6],
  ]) mansion(edge(b,a,t), n);
  // The streamed gate on the street-facing bay has a 14 cm reveal.
  const north = edge(b, [338,-109], [331,-109], .126);
  mansion(north, 2);
  signBoard(north, 'saba', 0, 4.22, .454, 5.67, 1.12, 'teal');
  north.floor('walk', 0, .114, 2.9, 23.8, 5.8, 3);
  for (const k of sides) north.tree(k*6.05, 2, 7.8, 'cypress');

  floor('walk', 0, .111, 4.61, 24.2, 9.22, 3);
  floor('pavers', 0, .154, 5.34, 8.44, 10.68, 3);
  pool(e);
  for (const k of sides) {
    const bed = 6.34*k;
    floor('grass', bed, .166, 4.99, 3.59, 6.16, 3);
    for (const s of sides) {
      box('stucco', bed + 1.8*s, .14, 4.99, .106, .11, 6.32);
      box('stucco', bed, .14, 4.99 + 3.11*s, 3.69, .11, .11);
      tree(bed, 4.99 + 1.7*s, s < 0 ? 9.45 : 6.44, 'cypress', .168);
      for (let i = 0; i < 4; i++) tree(bed + 1.27*s, 2.85 + 1.42*i, 1.36, 'hedge', .17);
      block(bed + 1.27*s, 4.98, .83, 5.05);
    }
    // Low walls and open ironwork stop well short of the through path.
    box('bond', bed, .14, 8.69, 3.76, .64, .38);
    box('stucco', bed, .78, 8.69, 3.76, .11, .48);
    for (let j = -7; j <= 7; j++) box('rail', bed+j*.22, .87, 8.69, .04, 1.04, .043);
    for (const y of [1.01, 1.76]) box('rail', bed, y, 8.69, 3.7, .07, .066);
    block(bed, 8.69, 4.31, .68);
    for (const s of sides) {
      const u = bed + s*1.83;
      box('bond', u, .13, 8.69, .62, 2.18, .62);
      face('faience', u, .79, 9.01, .4, 1.23, 1, 3);
      box('stucco', u, 2.31, 8.69, .76, .16, .76);
      box('iron', u, 2.47, 8.69, .41, .12, .41);
      box('light', u, 2.59, 8.69, .29, .42, .29);
      box('rail', u, 3.01, 8.69, .46, .09, .46);
      box('bronze', u, 3.1, 8.69, .12, .14, .12);
    }
    b.floor('lampPool', ...flat(4.5*k,8.69), 7, 7, .185);
  }
}

function signBoard({ box, sign }, id, u, y, v, w, h, key = 'metal') {
  box(key, u, y-.05, v-.07, w+.12, h+.1, .14);
  sign(id, u, y, v+.012, w, h);
}

function ward(e, count, shallow = false) {
  const { len, box, face } = e;
  const bay = len / count;
  face('porcelain', 0, 0, .032, len+.07, 10, count, 3.2);
  for (const h of [4.67, 7.47]) {
    face('enamelBlue', 0, h-.21, .061, len+.12, 2.11);
    for (let i = 0; i < count; i++) {
      const u = (i - count/2 + .5)*bay;
      face('glass', u, h, .09, bay-.27, 1.65);
      // Half-drawn blinds behind the top lights of individual rooms.
      const drop = .26 + ((i*3 + Math.floor(h)) % 5) * .17;
      face('steel', u, h+1.65-drop, .114, bay-.31, drop);
      for (let j = 1; j < drop/.115; j++) face('chrome', u, h+1.65-j*.115, .121, bay-.31, .024);
      box('white', u, h, .138, .046, 1.67, .064);
      box('steel', u, h+1.24, .148, bay-.26, .059, .06);
    }
    box('cladding', 0, h-.14, .16, len+.22, .14, shallow ? .25 : .49);
  }
  for (let i = 0; i <= count; i++) {
    box('white', (i-count/2)*bay, 4.26, .2, .28, 5.57, shallow ? .26 : .48);
  }
  box('enamelBlue', 0, 9.65, .21, len+.31, .36, .51);
  box('steel', 0, 10.01, .19, len+.42, .11, .65);
}

function hospital(b) {
  // The north lot line almost touches the carriageway. Only mount trim
  // above it; project the covered entrances over the wider east pavement.
  const north = edge(b, [327,88], [303,85]);
  ward(north, 8, true);
  north.face('panel', 0, .28, .04, north.len, 3.84, 6);
  north.face('enamelBlue', 0, .46, .06, north.len, .15);
  for (let i = -3; i <= 3; i++) {
    north.face('glass', 3*i, 1.16, .076, 2.41, 1.86);
    north.face('white', 3*i, 1.16, .09, .09, 1.86);
  }
  signBoard(north, 'hospital', 0, 3.21, .21, 6.26, 1.15);
  north.block(0, .049, north.len, .1);
  const e = edge(b, [324,109], [327,88]);
  const { box, block, face, floor, flat, p, sign } = e;
  ward(e, 7);
  face('glass', 0, .14, .152, 20.89, 3.68);
  face('enamelBlue', 0, .24, .163, 20.88, .22);
  face('steel', 0, 1.02, .174, 20.8, .57);
  for (let i = -7; i <= 7; i++) box('steel', 1.49*i, 0, .187, .081, 3.44, .14);
  for (const k of sides) {
    const u = 3.06*k, key = k < 0 ? 'red' : 'enamelBlue';
    // Paired automatic doors with frosted safety bands and a sensor.
    box('slate', u, .13, .206, 3.18, 2.92, .17);
    for (const s of sides) {
      box('glass', u+s*.738, .19, .295, 1.409, 2.52, .072);
      face(key, u+s*.738, 1.15, .34, 1.41, .18);
      face('white', u+s*.738, 1.37, .34, 1.41, .064);
      box('steel', u+s*1.52, .13, .32, .102, 2.71, .141);
    }
    box('steel', u, 2.72, .29, 3.17, .24, .22);
    box('iron', u, 2.83, .429, .25, .085, .07);
    box('cladding', k*9.86, .05, .178, 1.2, 4.3, .46);
    box(key, k*9.86, .18, .42, .19, 3.92, .043);
    // Stanchions on the kerb side keep the central through-walk clear.
    const post = k*6.06;
    box('steel', post, .13, 2.63, .28, 3.18, .34);
    box(key, post, .27, 2.63, .31, .54, .38);
    beam(b, 'metal', p(post,2.52,2.63), p(post,3.37,1.66), .135, .15);
    block(post, 2.63, .31, .38);
    box('fluorescent', u, 3.15, 1.62, 3.97, .056, .13);
    b.floor('lampPool', ...flat(u,1.62), 8, 8, .18);
    box(key, 3.37*k, 3.27, 1.5, 6.74, .94, 3.1);
    sign(k < 0 ? 'emergency' : 'entry', 3.37*k, 3.31, 3.068, 5.25, .86);
    for (const s of sides) {
      const bollard = k*3.35 + s*1.92;
      box('metal', bollard, .102, 2.91, .126, .8, .126);
      box('white', bollard, .67, 2.91, .139, .099, .139);
      block(bollard, 2.91, .13, .13);
    }
  }
  block(0, .224, 21.17, .45);
  box('cladding', 0, 3.21, 1.53, 13.66, .111, 3.13);
  box('white', 0, 4.21, 1.54, 13.63, .112, 3.16);
  box('chrome', 0, 4.32, 1.54, 13.81, .08, 3.24);
  floor('walk', 0, .122, 1.63, 21.36, 3.26, 3);
  // Rooftop enamel lettering with a red crescent in relief.
  box('enamelBlue', 0, 9.52, .32, 11.84, 2.24, .61);
  box('white', 0, 9.66, .657, 11.55, 1.98, .091);
  sign('hospital', 1.04, 9.7, .719, 9.25, 1.89);
  const crescent = (i, inside) => {
    const r = inside ? .677 : .85, a = i / 12 * (inside ? 1.785 : 2.25);
    return p(-4.71 + (inside ? .39 : 0) - Math.cos(a)*r, 10.63 + Math.sin(a)*r, .73);
  };
  for (let i = -12; i < 12; i++)
    b.quad('red', crescent(i,false), crescent(i+1,false), crescent(i+1,true), crescent(i,true));
  // A projecting pulse trace at eye level either side of the entrance.
  for (const k of sides) {
    const x = 7.77*k;
    const trace = [[-1.11,0],[-.47,0],[-.24,.19],[0,-.35],[.21,.47],[.39,0],[1.11,0]];
    for (let i = 1; i < trace.length; i++) {
      const point = ([a,h]) => p(x+a, 2.19+h, .28);
      beam(b, 'red', point(trace[i-1]), point(trace[i]), .046, .093);
    }
  }
}

function fireStation(b) {
  const e = edge(b, [374,-65], [374,-44]);
  const { p, face, box, block, floor } = e;
  face('bond', 0, 0, .15, 21, 6.43, 9, 3.5);
  floor('walk', 0, .084, 6.6, 20.86, 13.2, 4);
  for (const u of [-6.6, 0, 6.6]) {
    box('iron', u, 0, .23, 5.57, 4.65, .21);
    for (let j = 0; j < 8; j++)
      face('red', u, .092+j*.562, .35, 5.33, .53);
    for (let j = -2; j <= 2; j++) {
      face('steel', u+j, 2.36, .362, .89, .47);
      face('glass', u+j, 2.4, .377, .8, .39);
    }
    box('light', u, 4.75, .32, 1.14, .107, .19);
    for (const k of sides) {
      const x = u+k*2.85;
      box('cladding', x, 0, .23, .27, 4.91, .21);
      for (let j = 0; j < 6; j++) face(j%2 ? 'yellow' : 'iron', x, j*.18, .35, .28, .18);
      beam(b, 'yellow', p(x,.104,.41), p(x,.104,10), .112, .013);
    }
  }
  box('red', 0, 4.97, .43, 21.12, 1.46, .91);
  signBoard(e, 'fire', 0, 5.01, .965, 7.6, 1.36);
  block(0, .197, 21, .4);
}

function shop(b, id, a, t, stock, colour, awning = false) {
  const e = edge(b, a, t);
  const { len, p, face, flat, box, block } = e;
  const width = Math.min(len-.28, id === 'market' ? 16.8 : 10.8);
  const bay = (width-1.6)/2;
  face('iron', 0, .02, .159, width, 3.76);
  face('glass', 0, .17, .18, 1.54, 2.48);
  for (const k of sides) {
    const u = k*(.8+bay/2);
    display(b, flat(u-bay/2,.187), flat(u+bay/2,.187), .44, 2.12, stock);
    box('steel', k*.79, .08, .226, .079, 2.67, .123);
    box(colour, u, .08, .191, bay, .36, .17);
    box('metal', u, .44, .23, .063, 2.16, .08);
    box('steel', k*.12, 1.03, .254, .039, .58, .12);
  }
  // Retain the yellow cloth awning already attached to the pharmacy.
  const fascia = id === 'miri' ? 3.09 : 2.65;
  box(colour, 0, fascia, .263, width+.12, 1.23, .39);
  signBoard(e, id, 0, fascia+.05, .498, Math.min(7.1, width-.37), 1.14, colour);
  block(0, .164, width, .33);
  if (!awning) return;
  const n = Math.round(width / .45);
  for (let j = 0; j < n; j++) {
    const l = width*(j/n-.5), r = l+width/n, cloth = j % 2 ? 'ivory' : colour;
    b.quad(cloth, p(l,2.4,1.26), p(r,2.4,1.26), p(r,2.69,.44), p(l,2.69,.44));
    face(cloth, (l+r)/2, 2.24, 1.26, r-l, .17);
  }
}

function shops(b) {
  // The pharmacy and IRANDOC share the 43 m oblique wall on Enghelab.
  shop(b, 'naderi', [280,-112.42], [268,-112.14], 6, 'green');
  shop(b, 'iran', [303,-112.95], [283,-112.49], 8, 'slate');
  shop(b, 'bala', [386,-113], [378,-113], 9, 'cherry');
  shop(b, 'qajar', [342,-15], [344,-34], 5, 'umber', true);
  shop(b, 'market', [363,-16], [381,-16], 1, 'rail', true);
  shop(b, 'miri', [350,45], [349,57], 6, 'green');
  shop(b, 'murph', [350,62], [349,72], 5, 'slate', true);
  shop(b, 'piano', [262,34], [248,34], 5, 'earth', true);
  shop(b, 'hotel', [403,32], [390,32], 8, 'teal');
  shop(b, 'zamin', [415,126], [418,105], 6, 'plum');
  shop(b, 'melli', [411,161], [415,126], 6, 'cherry');
  // Low slatted crates under the market awning, clear of the Sarmad kerb.
  const stall = edge(b, [363,-16], [381,-16]);
  for (const k of sides) {
    const u = k*4.68;
    stall.box('umber', u, .16, .47, 5.45, .6, .57);
    stall.block(u, .47, 5.45, .57);
    for (let j = 0; j < 7; j++) {
      const x = u+(j-3)*.769;
      stall.box('earth', x, .75, .47, .721, .163, .609);
      for (let i = -2; i <= 2; i++)
        stall.box(['red','orange','leaf','yellow'][(j+3*k+4)%4], x+i*.127, .87, .49, .113,
          .121 + .036*Math.cos(i*j), .429);
    }
  }
}

// Distances start at the first road point. Short pavement panels keep the
// green-and-white kerb, tactile strip and tree pits on the same slope.
function pavement(e, side, from, to, half = 4.5, depth = 3.18) {
  for (let i = from; i < to; i += 2) {
    const len = Math.min(2, to-i), u = i + len/2 - e.len/2;
    e.floor('walk', u, .126, side*(half+depth/2), len, depth, 3.6);
    e.floor('tactile', u, .137, side*(half+1.66), len, .337, .46);
    e.box((i-from)%4 ? 'curbo' : 'curb', u, .024, side*(half+.08), len, .134, .161);
  }
}

function streetSign(b, x, z, id, across) {
  const e = across ? edge(b,[x,z+1],[x,z-1]) : edge(b,[x-1,z],[x+1,z]);
  e.box('metal', 0, 0, 0, .09, 3.1, .09);
  e.block(0, 0, .09, .09);
  signBoard(e, id, 0, 2.49, .11, 2.17, .68, 'enamelBlue');
  e.sign(id, 0, 2.49, -.047, -2.17, .68);
}

function streets(b) {
  const avenue = edge(b, [258,-124], [365,-126]);
  pavement(avenue, 1, 5, 98, 6.5, 5.55);
  for (const u of [10, 26, 44, 61, 90]) avenue.tree(u-avenue.len/2, 10.76, 8.15);
  const north = edge(b, [363,-116], [352,-38]);
  const shops = edge(b, [343,27], [335,86]);
  const clinic = edge(b, [335,86], [326,148]);
  for (const side of sides) {
    pavement(north, side, 4, side > 0 ? 72 : 45);
    pavement(shops, side, 6, 53);
    pavement(clinic, side, 6, 59);
  }
  for (const u of [32, 43]) north.tree(u-north.len/2, -5.23, 7.78);
  north.tree(4.3, 5.18, 8.9);
  for (const u of [-16, -4, 17]) shops.tree(u, 5.23, 7.77);
  for (const u of [-11, 12, 22]) clinic.tree(u, -5.21, 8.65);
  for (let j = -4; j <= 4; j++) shops.floor('wear', shops.len/2-4.9, .071, j*.96, 2.45, .484);
  // Shaded waiting bench just south of the entrance.
  clinic.tree(1.6, 5.15, 8.47);
  for (const k of sides) {
    clinic.box('metal', 1.6+k*.85, .126, 7.24, .08, .45, .57);
    clinic.box('metal', 1.6+k*.85, .5, 7.49, .08, .62, .08);
  }
  for (let i = 0; i < 4; i++) {
    clinic.box('earth', 1.6, .56, 7.02+i*.14, 2.27, .066, .118);
    clinic.box('earth', 1.6, .71+i*.12, 7.43, 2.27, .095, .061);
  }
  clinic.block(1.6, 7.24, 2.27, .59);
  const valiasr = edge(b, [436,102], [426,170]);
  pavement(valiasr, 1, 5, 57, 6.5, 10.8);
  for (let j = -23; j < 26; j += 8) {
    valiasr.floor('grass', j, .132, 12.06, 2.1, 1.73);
    valiasr.tree(j, 12.06, 9.56+Math.cos(j));
  }
  streetSign(b, 355.8, -113.45, 'enghelab', true);
  streetSign(b, 354.94, -15.75, 'sarmad', false);
  streetSign(b, 341.7, 81.68, 'mohtasham', true);
  streetSign(b, 328.86, 80.04, 'mozaffar', false);
}

export function build(root, b) {
  solids.length = 0;
  finishes();
  garden(b);
  fireStation(b);
  hospital(b);
  shops(b);
  streets(b);
}
