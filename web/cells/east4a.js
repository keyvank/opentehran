// Amirkabir south court, Saeid and Shahriyar. The first two buildings use
// campus-survey corners; the street elevations use the edges in scene.pack.
import { beam, plaque } from '../architecture.js';
import { survey } from '../campus-survey.js';
import { height } from '../terrain.js';
import { graphic, mesh } from '../scenery.js';
import { MeshBasicMaterial, PlaneGeometry } from '../vendor/three.module.min.js';

export const cells = [
  {
    id: 'R126-C132',
    name: 'Amirkabir · Computer Engineering',
    view: [747, -409, 0.455, 0.213],
    walk: [[732, -418.2], [755.4, -420.5], [777, -422.64]],
    sites: [[761, -441], [854, -534]],
    notes: 'The south walk passes shaded study tables and a copper circuit screen at Computer Engineering, with a wing display across campus at Aerospace.',
  },
  {
    id: 'R127-C132',
    name: 'Physics & Energy · Saeid',
    view: [768.3, -263.5, 1.16, 0.181],
    walk: [[781.05, -297], [781.55, -273], [781.86, -257.5]],
    sites: [[787, -266], [797, -298], [780, -263]],
    notes: 'Follow the Saeid pavement from Industrial Engineering to the orbital relief and spectrum fins of Physics & Energy beside Life Café.',
  },
  {
    id: 'R128-C132',
    name: 'Roudaki Hotel · Shahriyar',
    view: [828, -47, -2.69, 0.259],
    walk: [[803, -35.6], [820, -33.6], [831, -32.3]],
    sites: [[826, -24], [865, -47], [792, -26]],
    notes: 'A brass marquee and stacked balconies turn the corner at Roudaki Hotel on the walk from the arts school toward Agh Banoo confectionery.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive = false) {
  if (x < 720 || x > 870 || z < -529 || z > -12) return false;
  const pad = drive ? 0.78 : 0.16;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx*c + dz*s) < w + pad && Math.abs(dz*c - dx*s) < d + pad) return true;
  }
  return false;
}

// Local u follows the wall from left to right, v is the setback into the
// forecourt. All vertices and obstacle centres go into the same metre frame.
function edge(root, b, [x, z], [a, t]) {
  const w = Math.hypot(a-x, t-z), c = (a-x)/w, s = (t-z)/w;
  const at = (u, v) => [x + c*(u+w/2) - s*v, z + s*(u+w/2) + c*v];
  const xyz = ([u, y, v]) => {
    const [px, pz] = at(u, v);
    return [px, y, pz];
  };
  const yaw = Math.atan2(-s, c);
  return {
    w, at, yaw, box: b.box, floor: b.floor, wall: b.wall,
    quad(key, p, q, r, h, ...uv) {
      b.quad(key, xyz(p), xyz(q), xyz(r), xyz(h), ...uv);
    },
    solid(u, v, width, depth) {
      solids.push([...at(u,v), c, s, width/2, depth/2]);
    },
    sign(u, y, v, width, h, fa, en, bg) {
      const m = plaque(root, ...xyz([u,y,v]), width, h, fa, en, bg, '#fff3d4', yaw);
      m.rotation.z = Math.atan2(height(...at(u+width/2,v)) - height(...at(u-width/2,v)), width);
    },
    plant(u, v, size, kind = 'hedge') {
      this.solid(u, v, 0.85, 0.85);
      this.box('brick', u, 0.12, v, 0.78, 0.5, 0.78);
      this.box('stoneRose', u, 0.59, v, 0.87, 0.13, 0.87);
      b.tree(...at(u,v), size, kind, 0.7);
    },
  };
}

function computerCourt(root, b) {
  const lot = way => survey.aut.buildings.find(([id]) => id === way)[2];
  const p = lot(208005664), f = edge(root, b, p[8], p[7]);
  // The longest wall already has a centred 6.24 m canopy, glass doors and
  // four rows of study windows in campus-blocks. Clip a fascia to its lip.
  f.box('teal', 0, 3.29, 2.67, 7.19, 1.28, 0.23);
  f.sign(0, 3.94, 2.81, 7.07, 1.18, 'دانشکده مهندسی کامپیوتر و فن‌آوری اطلاعات', 'COMPUTER ENGINEERING & IT', '#0b464c');
  f.box('light', 0, 3.23, 2.61, 5.94, 0.067, 0.16);
  f.floor('walk', 0, 3.06, 56.4, 6.12, 0.16, 3.6);
  f.floor('granite', 0, 3.68, 56.4, 0.11, 0.176, 1.5);
  f.floor('granite', 0, 5.84, 56.4, 0.11, 0.176, 1.5);
  b.road([713.7,-420.65], f.at(-28,4.76), 2.45, 0.157, 'walk');
  // Open copper tracery outboard of the glazing, with a glazed tile core.
  f.box('teal', 0, 6.77, 0.53, 2.49, 2.49, 0.26);
  f.wall('faience', [-1.04,0.68], [1.04,0.68], 6.97, 2.08);
  for (const dir of sides) {
    f.box('bronze', 4.9*dir, 4.66, 0.51, 0.13, 6.74, 0.23);
    f.box('bronze', 0, dir < 0 ? 4.63 : 11.35, 0.51, 9.91, 0.11, 0.23);
    for (let i = -3; i <= 3; i++) {
      const y = 8.01 + i*0.32, end = 8.01 + i*0.86;
      const bend = 2.12 - 0.19*Math.abs(i);
      const pt = (u,h) => [u*dir,h,0.565];
      beam(f, 'bronze', pt(1.19,y), pt(bend,y), 0.09, 0.088);
      beam(f, 'bronze', pt(bend,y), pt(3.42,end), 0.09, 0.088);
      beam(f, 'bronze', pt(3.42,end), pt(4.29,end), 0.09, 0.088);
      f.box(i%2 ? 'jade' : 'goldLight', dir*4.29, end-0.113, 0.58, 0.225, 0.226, 0.14);
    }
    // Two lightweight timber shades over shared reading tables.
    const x = dir*11.2;
    f.floor('shadow', x, 2.02, 10.1, 5.58, 0.171);
    for (const s of sides) {
      f.box('metal', x+s*3.65, 0.16, 2.84, 0.13, 2.96, 0.13);
      f.solid(x+s*3.65, 2.84, 0.13, 0.13);
      f.box('metal', x, 3.07, 1.75+s*1.14, 7.56, 0.15, 0.16);
      f.box('walnut', x, 0.58, 1.85+s*0.81, 4.64, 0.095, 0.4);
      f.box('iron', x+s*1.91, 0.16, 1.85, 0.13, 0.44, 2.03);
      f.box('iron', x+s*1.91, 0.57, 1.85, 0.13, 0.33, 0.64);
    }
    f.box('walnut', x, 0.89, 1.85, 4.86, 0.11, 0.87);
    f.solid(x, 1.85, 4.86, 2.03);
    for (let i = -9; i <= 9; i++)
      f.box('bronze', x + i*0.4, 3.2, 1.75, 0.17, 0.21, 2.96);
    f.plant(dir*5.58, 1.98, 1.79);
    f.plant(dir*17.16, 2.1, 3.86, 'cypress');
    b.tree(...f.at(dir*22.4,2.4), 7.1, 'plane', 0.16);
    f.solid(dir*22.4, 2.4, 0.36, 0.36);
  }

  const q = lot(444729921), wing = edge(root, b, q[3], q[2]);
  wing.floor('walk', 0, 4.5, 22.2, 9.03, 0.154, 3.2);
  wing.box('cobalt', 0, 3.31, 2.67, 6.31, 1.13, 0.21);
  wing.sign(0, 3.89, 2.8, 6.19, 1.03, 'دانشکده مهندسی هوافضا', 'AEROSPACE ENGINEERING', '#183665');
  // Swept-wing exhibit on the garden side of the entrance.
  wing.solid(-6, 4.85, 5.8, 4.1);
  wing.box('granite', -6, 0.15, 5, 4.7, 0.31, 3.47);
  beam(wing, 'metal', [-6,0.45,5.64], [-6,1.66,4.8], 0.29, 0.31);
  for (const dir of sides) {
    wing.quad('steel', [-6,2.36,3.04], [-6+dir*2.85,1.4,6.42],
      [-6+dir*2.81,1.32,6.74], [-6,1.47,5.54]);
    beam(wing, 'cobalt', [-6,2.36,3.04], [-6+dir*2.85,1.4,6.42], 0.09);
  }
  beam(wing, 'white', [-6,2.41,2.9], [-6,1.42,5.84], 0.3, 0.21);
}

function doors(f, u, width, key) {
  f.box('glass', u, 0.14, 0.32, width, 3.13, 0.35);
  for (let i = -2; i <= 2; i++) f.box(key, u+i*width/4, 0.16, 0.53, 0.075, 3.04, 0.092);
  f.box(key, u, 2.55, 0.53, width, 0.09, 0.1);
  for (const dir of sides) f.box('steel', u+dir*0.15, 0.89, 0.63, 0.047, 0.81, 0.11);
}

// An atom in shallow relief above the physics entrance. Each brass orbit
// tilts through the others rather than sitting on a printed sign.
function orbits(f, u) {
  for (let j = 0; j < 3; j++) {
    const a = j*Math.PI/3, c = Math.cos(a), s = Math.sin(a);
    const pt = (i, r) => {
      const t = i*Math.PI/16, x = (2.22+r)*Math.cos(t), y = (0.73+r)*Math.sin(t);
      return [u + x*c - y*s, 7.04 + x*s + y*c, 0.65 + 0.19*Math.sin(t)];
    };
    for (let i = 0; i < 32; i++)
      f.quad('bronze', pt(i,0), pt(i+1,0), pt(i+1,0.084), pt(i,0.084));
    const [x,y,z] = pt(j*9,0.04);
    f.box('light', x, y-0.106, z, 0.212, 0.212, 0.14);
  }
  f.box('jade', u, 6.77, 0.45, 0.54, 0.54, 0.49);
}

function saeid(root, b) {
  // This long west face lies outside the main AUT outline. The south
  // elevation nearly touches Naeini, so keep the street furniture on Saeid.
  const f = edge(root, b, [785,-308], [786,-255]);
  f.floor('walk', 0.72, 3.24, 51.4, 6.42, 0.146, 3.7);
  f.floor('tactile', 0.72, 4.28, 51.4, 0.36, 0.163, 0.36);
  f.floor('granite', 0.72, 6.31, 51.4, 0.19, 0.177, 2.4);
  f.box('cladding', 0.72, 0.02, 0.069, 51.4, 4.58, 0.23);
  f.solid(0.72, 0.34, 51.4, 0.7);
  const u = 10.6;
  f.box('slate', u, 0.12, 0.153, 9.38, 9.72, 0.4);
  orbits(f, u);
  doors(f, u, 5.39, 'bronze');
  for (const dir of sides) {
    f.box('cladding', u+dir*4.37, 0.12, 0.52, 0.65, 9.89, 0.96);
    f.solid(u+dir*4.37, 0.6, 0.65, 0.88);
    f.plant(u+dir*3.41, 1.21, 1.81);
  }
  f.box('cladding', u, 9.78, 0.55, 9.72, 0.39, 1.23);
  f.box('metal', u, 3.13, 1.23, 8.29, 0.22, 2.56);
  f.floor('porcelain', u, 1.32, 8.17, 2.31, 3.12, 1.6);
  f.box('teal', u, 3.24, 2.36, 8.32, 1.36, 0.42);
  f.sign(u, 3.93, 2.59, 8.16, 1.24, 'دانشکده فیزیک و مهندسی انرژی', 'PHYSICS & ENERGY ENGINEERING', '#0d484f');
  // Spectrum brise-soleil at the joint with Industrial Engineering.
  f.box('glass', 1.42, 0.19, 0.26, 8.58, 9.63, 0.19);
  for (const [i,key] of ['plum','cobalt','azure','jade','leaf','lemon','orange','red'].entries()) {
    const x = -2.32+i*1.06;
    f.box(key, x, 0.26, 0.64, 0.18, 9.62, 0.83);
  }
  f.solid(1.42, 0.64, 8.58, 0.85);
  for (const y of [0.2,4.52,9.78]) f.box('cladding', 1.42, y, 0.64, 8.61, 0.22, 1.12);
  doors(f, -14, 7.9, 'steel');
  f.box('cobalt', -14, 3.18, 0.86, 9.31, 1.22, 1.82);
  f.sign(-14, 3.78, 1.79, 8.73, 1.1, 'مهندسی صنایع و سیستم‌های مدیریت', 'INDUSTRIAL ENGINEERING', '#193559');
  for (const x of [-21.35,-7.12]) {
    f.box('glass', x, 0.68, 0.25, 5.42, 2.64, 0.23);
    for (let j = -2; j <= 2; j++) f.box('steel', x+j*1.05, 0.65, 0.41, 0.084, 2.75, 0.14);
    f.plant(x, 1.65, 3.25, 'cypress');
  }
  // Street hatch at the southern end of the department.
  f.box('walnut', 20.45, 0.18, 0.37, 8.51, 3.96, 0.42);
  f.box('slate', 20.45, 1.13, 0.59, 7.85, 1.78, 0.06);
  f.box('ivory', 20.45, 1.13, 0.86, 8.23, 0.12, 0.78);
  f.solid(20.45, 0.94, 8.35, 0.71);
  f.box('steel', 18, 1.25, 0.89, 1.23, 0.59, 0.46);
  for (let i = 0; i < 9; i++) f.box('ivory', 20.4+i*0.35, 1.25, 0.88, 0.156, 0.18, 0.156);
  f.sign(20.45, 3.55, 0.613, 4.51, 1.04, 'کافه لایف', 'LIFE CAFÉ', '#56362a');
  f.quad('rail', [16.2,3.06,0.54], [24.7,3.06,0.54], [24.7,2.69,2.19], [16.2,2.69,2.19]);
  f.box('rail', 20.45, 2.5, 2.18, 8.5, 0.2, 0.088);
}

function roudaki(root, b) {
  // The hotel occupies the 27 m infill block at the pedestrian cut-through.
  const f = edge(root, b, [826,-30], [814,-31]);
  const flank = edge(root, b, [824,-16], [826,-30]);
  f.box('bond', 0, 0, 0.063, 12, 26.92, 0.23);
  f.wall('bond', [-6,0.19], [6,0.19], 0, 26.91, 8, 18);
  f.solid(0, 0.29, 12, 0.63);
  flank.solid(0, 0.19, 14.14, 0.48);
  flank.box('stucco', 0, 0, 0.05, 14.1, 4.66, 0.36);
  for (const dir of sides) {
    f.box('stoneRose', dir*5.69, 0, 0.31, 0.47, 27.1, 0.61);
    f.box('ivory', dir*2.85, 0, 0.31, 0.28, 26.95, 0.59);
    f.box('faience', dir*4.28, 0.16, 0.28, 2.41, 3.97, 0.29);
    f.box('bronze', dir*4.28, 2.03, 0.53, 0.4, 0.89, 0.28);
    f.box('goldLight', dir*4.28, 2.1, 0.61, 0.26, 0.75, 0.19);
    f.plant(dir*5.27, 1.29, 2.56, 'cypress');
    flank.box('glass', dir*3.48, 0.61, 0.3, 5.84, 2.64, 0.17);
    for (let j = -2; j <= 2; j++)
      flank.box('bronze', dir*3.48+j*1.41, 0.58, 0.39, 0.071, 2.72, 0.089);
  }
  doors(f, 0, 5.19, 'bronze');
  // A stepped marquee with inset lamps and a return along the alley.
  f.box('bronze', 0, 3.03, 1.69, 9.16, 0.34, 3.41);
  f.floor('umber', 0, 1.71, 9.15, 3.35, 3.022);
  f.box('rail', 0, 3.24, 1.74, 8.85, 1.29, 3.13);
  f.box('bronze', 0, 4.48, 1.69, 9.14, 0.13, 3.46);
  f.sign(0, 3.89, 3.329, 7.24, 1.12, 'هتل رودکی', 'ROUDAKI RESIDENCE HOTEL', '#103936');
  for (let i = -10; i <= 10; i++)
    f.box('goldLight', i*0.428, 3.09, 3.41, 0.112, 0.11, 0.07);
  flank.box('bronze', 0, 3.26, 0.72, 14.48, 0.24, 1.61);
  flank.floor('umber', 0, 0.73, 14.3, 1.44, 3.25);
  flank.sign(3.2, 4.04, 0.252, 5.14, 0.97, 'هتل رودکی', 'ROUDAKI', '#103936');
  for (let i = 0; i < 6; i++) {
    const y = 4.86 + i*3.59;
    for (const u of [-4.18,0,4.18]) {
      const w = u ? 2.14 : 4.68;
      f.box('glass', u, y+0.28, 0.25, w, 2.59, 0.24);
      f.box('bronze', u, y+0.28, 0.42, 0.07, 2.59, 0.11);
      f.box('bronze', u, y+2.29, 0.42, w, 0.08, 0.11);
    }
    f.box('ivory', 0, y, 0.78, 5.49, 0.24, 1.38);
    f.floor('stucco', 0, 0.81, 5.48, 1.31, y-0.01);
    f.box('rail', 0, y+1.15, 1.36, 5.41, 0.092, 0.1);
    for (let j = -6; j <= 6; j++)
      f.box('rail', j*0.437, y+0.24, 1.36, 0.044, 0.92, 0.044);
    for (const dir of sides)
      f.box('rail', dir*2.63, y+1.15, 0.79, 0.061, 0.094, 1.19);
    flank.box('stoneRose', 0, y+0.14, 0.08, 14.17, 0.18, 0.64);
  }
  f.box('ivory', 0, 26.72, 0.28, 12.32, 0.43, 1.19);
  // Vertical enamel name strip faces Shahriyar.
  const map = graphic(128, 896, (c, w, h) => {
    c.fillStyle = '#123b38';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffe3a2';
    c.font = 'bold 97px Inter';
    c.textAlign = 'center';
    for (const [i, letter] of [...'ROUDAKI'].entries()) c.fillText(letter, 64, 101+128*i);
  });
  f.box('bronze', -5.28, 5.12, 0.72, 1.13, 7.26, 0.57);
  const [x,z] = f.at(-5.28,1.027);
  mesh(root, new PlaneGeometry(1.02,7.14), new MeshBasicMaterial({map}), x, 8.75, z).rotation.y = f.yaw;
}

function shahriyar(root, b) {
  const street = edge(root, b, [784,-43], [835,-37]);
  street.floor('walk', 0, 6.21, street.w, 5.39, 0.143, 3.6);
  street.floor('tactile', 0, 5.34, street.w, 0.36, 0.156, 0.36);
  for (let i = 0; i < 32; i++) {
    const w = street.w/32;
    street.box(i%2 ? 'curbo' : 'curb', (i-15.5)*w, 0.033, 3.58, w, 0.154, 0.19);
  }
  for (const u of [-5.55,0]) {
    b.tree(...street.at(u,7.46), 7.2, 'plane', 0.145);
    street.solid(u, 7.46, 0.34, 0.34);
  }
  const school = edge(root, b, [800,-35], [791,-36]);
  school.box('slate', 0, 0, 0.1, 9.01, 4.03, 0.36);
  school.solid(0, 0.3, 9.01, 0.67);
  doors(school, 0, 2.74, 'steel');
  school.sign(0, 3.52, 0.304, 8.27, 0.95, 'مرکز آموزش علمی کاربردی فرهنگ و هنر واحد ۱۴', 'ART & CULTURE  /  14', '#19324a');
  for (const dir of sides) {
    const u = dir*2.92;
    school.box('ivory', u, 0.68, 0.34, 2.18, 2.18, 0.08);
    school.wall('faience', [u-0.95,0.4], [u+0.95,0.4], 0.81, 1.91);
  }

  const shop = edge(root, b, [851,-45], [863,-43]);
  shop.floor('walk', 0, 3.06, 14.5, 6.12, 0.147, 3.2);
  shop.box('walnut', 0, 0.05, 0.1, 12.11, 4.28, 0.38);
  shop.solid(0, 0.61, 12.1, 1.22);
  doors(shop, 0, 2.33, 'bronze');
  shop.sign(0, 3.74, 0.328, 6.57, 1.08, 'قنادی آق بانو', 'AGH BANOO', '#73302f');
  for (const dir of sides) {
    const x = dir*3.54;
    shop.box('umber', x, 0.29, 0.38, 4.39, 2.54, 0.13);
    for (let i = 0; i < 3; i++) {
      const y = 0.49+i*0.63;
      shop.box('ivory', x, y, 0.76, 4.32, 0.091, 0.78);
      for (let j = -3; j <= 3; j++) {
        const key = ['stoneRose','ivory','brick'][(i+j+3)%3];
        shop.box(key, x+j*0.57, y+0.09, 0.79, 0.51, 0.25, 0.49);
        shop.box('bronze', x+j*0.57, y+0.13, 1.045, 0.46, 0.062, 0.027);
      }
    }
    shop.wall('clear', [x-2.18,1.17], [x+2.18,1.17], 0.35, 2.38);
    shop.box('light', x, 2.65, 0.79, 4.23, 0.071, 0.1);
  }
  for (let i = 0; i < 22; i++) {
    const x = (i-11)*0.54, key = i%2 ? 'canopy' : 'ivory';
    shop.quad(key, [x,3.2,0.21], [x+0.54,3.2,0.21], [x+0.54,2.77,2], [x,2.77,2]);
    shop.wall(key, [x,2], [x+0.54,2], 2.56, 0.21);
  }
}

export function build(root, b) {
  solids.length = 0;
  computerCourt(root, b);
  saeid(root, b);
  roudaki(root, b);
  shahriyar(root, b);
}
