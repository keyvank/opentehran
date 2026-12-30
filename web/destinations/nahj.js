import * as T from '../vendor/three.module.min.js';
import { mats } from '../scenery.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { both, point, materials, Garden, river, walk } from './nahj-park.js';
import { spans } from './nahj-spans.js';
import { cafe, hall, memorial, cinema, fair, bilino } from './nahj-venues.js';

const { cos, sin, PI } = Math, tau = PI * 2;

function archway(b, x, z, angle, fa, en, size = 5.6) {
  const c = cos(angle), s = sin(angle), y = height(x, z);
  const p = (t, h, v = 0) => [x + t * c + v * s, y + h, z - t * s + v * c];
  for (const k of both) {
    const [u, , v] = p(k * size, 0);
    b.rod('nahjStone', point(u, v, -0.5), p(k * size, 2.4), 0.58, 0.39, 8);
    b.rod('teal', p(k * size, 2.32), p(k * size * 0.7, 5.41), 0.29, 0.155, 8);
    b.rod('bronze', p(k * size, 2.32), p(k * size * 1.24, 4.93), 0.14, 0.12, 6);
    b.blooms(u + k * c, v - k * s, 1.07, k === 1 ? 'honey' : 'rose');
  }
  for (let i = -10; i <= 10; i++) {
    const a = i * size * 0.142, h = 5.48 - 0.0065 * i * i;
    beam(b, 'earth', p(a, h, -1.3), p(a, h, 1.3), 0.2, 0.16);
    if (i < 10) for (const k of both)
      beam(b, k < 0 ? 'teal' : 'bronze', p(a, h - 0.12, k), p(a + size * 0.142,
        5.36 - 0.0065 * (i + 1) ** 2, k), 0.17, 0.25);
  }
  for (const k of both) {
    const [u, h, v] = p(0, 4.76, 1.15 * k);
    b.panel(u, h, v, 6.7, fa, en, k === 1 ? angle : angle + PI);
  }
  b.land.floor('lampPool', x, z, 17, 17, 0.189);
}

function upper(b) {
  river(b, 0);
  river(b, 1);
  for (let i = 6; i <= 8; i++) cafe(b, i);
  walk(b, [[-5273,-9350],[-5277,-9274],[-5286,-9213],[-5327,-9199]]);
  walk(b, [[-5301,-9161],[-5318,-9101],[-5342,-9020],[-5377,-8918],[-5394,-8863],[-5402,-8812],[-5382,-8750]]);
  walk(b, [[-5301,-9032],[-5322,-9030],[-5340,-8978],[-5354,-8924],[-5366,-8833]], true, false);
  archway(b, -5318, -9030, PI / 2, 'اکوپارک فرحزاد', 'FARAHZAD  ·  ECO PARK', 4.65);
  b.shelter(-5318, -9007, 3.4);
  b.shelter(-5376, -8852, 3.3);
  b.lantern(-5327, -9036);
  b.seat(-5327, -9024, -PI / 2);
  b.sign(-5314, -9043, 'روددره فرحزاد', 'Farahzad Valley', 0.8);
  for (const s of both)
    for (let i = 0; i < 10; i++)
      b.land.tree(-5352 - i * 2.9 + s * 4, -8945 + i * 10, 5 + i % 4, i % 2 ? 'plane' : 'cedar');
}

function wild(b) {
  river(b, 2);
  walk(b, [[-5321,-8660],[-5300,-8550],[-5307,-8475],[-5305,-8395],[-5266,-8343],
    [-5273,-8256],[-5230,-8134],[-5238,-8097],[-5245,-8034],[-5284,-7992]]);
  b.shelter(-5317, -8497);
  b.shelter(-5288, -8263);
  b.sign(-5285, -8334, 'فرحزاد', 'Farahzad', 0.82);
}

function punak(b) {
  river(b, 3);
  spans(b, 1079205401);
  hall(b, 2);
  cafe(b, 11);
  walk(b, [[-5378,-7118],[-5358,-7143],[-5332,-7154],[-5300,-7154],[-5274,-7177]]);
  walk(b, [[-5271,-7698],[-5252,-7627],[-5257,-7603],[-5241,-7508],[-5246,-7474],
    [-5265,-7416],[-5269,-7396],[-5260,-7350],[-5233,-7308],[-5179,-7260],[-5157,-7229],
    [-5142,-7176],[-5147,-7115]], true);
  walk(b, [[-5306,-7417],[-5311,-7396],[-5293,-7330],[-5271,-7288],[-5221,-7235],
    [-5196,-7193],[-5195,-7122]]);
  walk(b, [[-5350,-7383],[-5324,-7380],[-5309,-7392]], false, false);
  b.shelter(-5217, -7294);
  b.shelter(-5213, -7199);
  b.sign(-5199, -7276, 'روددره فرحزاد', 'Farahzad Valley', 2.92);
  b.sign(-5309, -7423, 'پونک', 'Punak', -1.2);
  for (let i = 0; i < 4; i++) b.blooms(-5324 + i * 4, -7384, 1.35, i % 2 ? 'rose' : 'honey');
  // Orchard rows above the turn.
  for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++)
    b.land.tree(-5210 + j * 12 + sin(i) * 2.6, -7413 + i * 8 + cos(j) * 2, 6 + (i + j) % 4, 'plane');
}

function skate(b) {
  river(b, 4);
  cafe(b, 9);
  cafe(b, 10);
  walk(b, [[-5359,-6923],[-5344,-6916],[-5340,-6883],[-5346,-6855],[-5310,-6873]]);
  b.shelter(-5321, -6924);
  b.shelter(-5320, -6909);
  b.shelter(-5326, -6872);
  spans(b, 1448144203);
  walk(b, [[-5190,-7026],[-5163,-6925],[-5135,-6824],[-5138,-6778]], true);
  walk(b, [[-5216,-6803],[-5193,-6798],[-5175,-6792],[-5158,-6792],[-5134,-6792]], false);
  walk(b, [[-5100,-6880],[-5083,-6823],[-5087,-6763],[-5094,-6702],[-5094,-6630]], true);
  archway(b, -5148, -6783, -0.27, 'بوستان نهج‌البلاغه', 'NAHJ AL-BALAGHEH  ·  1', 4.7);
  b.shelter(-5167, -6779);
  b.shelter(-5184, -6772);
  b.land.floor('sidewalk', -5160, -6833, 31, 31, 0.097, 4.2);
  b.sign(-5150,-6820, 'زمین اسکیت', 'Skate Park', -0.64);
  // Swept half-pipe, launch wedge, low manual block and grind rails.
  const lip = (t, s) => point(-5160 + 5.02 * s, -6840 - 4.3 * t, 0.117 + 2.35 * t * t * t);
  for (let i = 0; i < 9; i++) {
    const t = i / 9, f = (i + 1) / 9;
    b.quad(i % 3 ? 'teal' : 'jade', lip(t, -1), lip(t, 1), lip(f, 1), lip(f, -1));
    for (const s of both) b.rod('orange', lip(t, s), lip(f, s), 0.09, 0.09, 5);
  }
  for (let j = -5; j <= 5; j += 2)
    b.rod('iron', point(-5160+j,-6844.3), lip(1, j / 5), 0.071);
  b.quad('orange', point(-5158,-6824,0.12), point(-5152,-6824,0.12),
    point(-5152,-6827,1.08), point(-5158,-6827,1.08));
  for (const s of both) {
    const x = -5160 + 4 * s;
    const p = (t, h) => point(x + t * 1.58, -6833 + 2.71 * t, h);
    b.rod('slate', p(-1, 0.71), p(1, 0.71), 0.056);
    for (const t of both) b.rod('slate', p(t, 0), p(t, 0.71), 0.063);
    b.lantern(-5160 + 13 * s,-6833, 5);
  }
  const x = -5286, z = -6894;
  walk(b, [[-5310,-6942],[-5310,-6890],[-5297,-6873],[-5266,-6873],[-5250,-6886],[-5250,-6935]]);
  b.sign(-5295, -6882, 'باغ صفا', 'Bagh-e Safa', 0.38);
  b.shelter(x, z - 16, 4.3);
  b.land.floor('pavers', x, z, 18, 22, 0.079, 4);
  b.land.floor('poolTile', x, z, 10.3, 16, 0.129, 5);
  for (const t of both) {
    beam(b, 'ivory', point(x + t * 5.21, z - 8.15, 0.21), point(x + t * 5.21, z + 8.15, 0.21), 0.36, 0.32);
    beam(b, 'ivory', point(x - 5.21, z + t * 8.15, 0.21), point(x + 5.21, z + t * 8.15, 0.21), 0.36, 0.32);
    for (let j = -4; j <= 4; j++) {
      b.blooms(x + t * 7.6, z + j * 2.31, 1.15, j % 2 ? 'rose' : 'honey');
      b.land.tree(x + t * 11, z + j * 4.36, 7.4 + j % 2, 'cypress');
      b.land.tree(x + t * 16, z + j * 6.61, 8.3 + j % 3, 'plane');
    }
  }
  for (let i = -1; i <= 1; i++) fountain(b, x, z + i * 4.7, 1.6);
}

function east(b) {
  river(b, 5);
  spans(b, 402158403, 402158405, 1448144199);
  cafe(b, 4);
  cafe(b, 5);
  cinema(b);
  memorial(b);
  hall(b, 0);
  walk(b, [[-5260,-6438],[-5267,-6415],[-5269,-6368],[-5263,-6305],[-5251,-6278],
    [-5257,-6245],[-5271,-6198],[-5291,-6151]], true);
  walk(b, [[-5190,-6443],[-5195,-6417],[-5194,-6350],[-5190,-6302],[-5191,-6257],[-5203,-6203],[-5228,-6115]]);
  walk(b, [[-5098,-6369],[-5121,-6367],[-5146,-6366]], false, false);
  archway(b, -5117, -6367, PI / 2, 'ورودی ایوانک', 'EIVANAK  ·  PARK', 4.8);
  b.lantern(-5106, -6374);
  b.sign(-5257, -6267, 'پل نهج‌البلاغه', 'Nahj al-Balagheh Bridge', -0.91);
  b.shelter(-5240, -6355);
  b.shelter(-5286, -6257);
  b.shelter(-5177, -6153);
  b.shelter(-5195, -6177);
  for (let j = 0; j < 7; j++) for (const s of both)
    b.land.tree(-5122 + j * 3.6, -6368 + s * 6.95, 6.2 + j % 3, 'cypress');
}

function northSwitchbacks(b) {
  river(b, 6);
  spans(b, 1448144201, 1023702731);
  bilino(b);
  cafe(b, 3);
  walk(b, [[-5291,-6151],[-5289,-6086],[-5273,-6021],[-5261,-5996],[-5294,-5963],
    [-5291,-5930],[-5306,-5863],[-5315,-5816],[-5314,-5764],[-5295,-5752],
    [-5251,-5753],[-5208,-5764],[-5197,-5785],[-5190,-5844],[-5182,-5948]], true);
  walk(b, [[-5228,-6115],[-5224,-6090],[-5198,-6044],[-5193,-6008],[-5200,-5971],
    [-5218,-5934],[-5221,-5887],[-5230,-5843],[-5237,-5811],[-5249,-5775],[-5283,-5776],
    [-5294,-5787],[-5291,-5809],[-5269,-5854],[-5250,-5911],[-5246,-5965]]);
  walk(b, [[-5351,-5968],[-5337,-5976],[-5292,-5950]], false, false);
  b.shelter(-5315, -6010);
  b.shelter(-5241, -5793);
  b.shelter(-5224, -5830);
  b.shelter(-5338, -5851);
  b.sign(-5317,-5720,'همت؛ فاز دو','Hemmat  ·  Phase 2', PI);
}

function gateway(b) {
  spans(b, 182547030);
  river(b, 7);
  walk(b, [[-5312,-5626],[-5305,-5614],[-5285,-5608],[-5213,-5608],[-5183,-5597],[-5164,-5576],
    [-5140,-5544],[-5144,-5509],[-5168,-5478],[-5189,-5448],[-5185,-5361],[-5180,-5329]], true);
  walk(b, [[-5308,-5600],[-5327,-5564],[-5333,-5540],[-5305,-5553],[-5284,-5572],
    [-5251,-5572],[-5228,-5568],[-5227,-5556],[-5238,-5525],[-5241,-5486],
    [-5253,-5440],[-5241,-5391],[-5219,-5344]]);
  walk(b, [[-5333,-5540],[-5326,-5502],[-5321,-5464],[-5333,-5420],[-5333,-5375],
    [-5327,-5319],[-5324,-5266],[-5316,-5182],[-5300,-5119],[-5308,-5071],[-5306,-5001]], true);
  archway(b, -5271, -5591, PI, 'بوستان نهج‌البلاغه', 'NAHJ AL-BALAGHEH  ·  2');
  walk(b, [[-5272,-5609],[-5270,-5571],[-5272,-5549]], false, false);
  for (const s of both) for (let i = 0; i < 9; i++) {
    b.blooms(-5271 + s * 4.2, -5603 + i * 3.26, 1.29, i % 2 ? 'rose' : 'honey');
    if (!(i % 3)) b.lantern(-5271 + s * 8, -5603 + i * 3.26);
  }
  for (const [x, z] of [[-5298,-5580],[-5237,-5586],[-5194,-5519],[-5314,-5455],
    [-5230,-5381],[-5347,-5292],[-5181,-5237]]) b.shelter(x, z);
  b.sign(-5289, -5352, 'رودخانه فرحزاد', 'Farahzad River', 0.25);
}

function fountain(b, x, z, high) {
  const y = height(x, z) + 0.17;
  b.disc('light', x, z, y, 0.48, 0.48, 0.06, 8);
  b.land.floor('lampPool', x, z, 7, 7, 0.171);
  for (let j = 0; j < 8; j++) {
    const p = t => [x + t * 1.95 * cos(j * PI / 4),
      y + 4 * high * t * (1 - t), z + t * 1.95 * sin(j * PI / 4)];
    for (let i = 0; i < 7; i++) b.rod('spray', p(i / 7), p((i + 1) / 7), 0.04, 0.045, 4);
  }
}

function sky(b) {
  spans(b, 616050820, 384648005, 1448137898);
  for (const i of [0,1,2]) cafe(b, i);
  // Two narrow east-bank ponds on the mapped outlines.
  for (const [a, u, v] of [[-5208,-5116,-5096],[-5220,-5047,-5026]]) {
    const x = z => a - (z - u) * 0.21;
    walk(b, [[x(u)+10,u-9],[x(v)+10,v+7]], false, false);
    for (let j = 0; j < 7; j++) {
      const z = u + (v-u) * j / 7, w = z + (v-u) / 7;
      const p = (d, t) => [x(d)+4.2*t,0.105,d];
      b.land.quad('nahjWater',p(z,-1),p(w,-1),p(w,1),p(z,1),0.45,1);
      for (const s of both) beam(b, 'ivory', point(x(z)+4.2*s,z,0.21), point(x(w)+4.2*s,w,0.21), 0.39, 0.42);
      if (j % 2) fountain(b, x(z), z, 1.65 + 0.85 * (j % 3));
    }
  }
  b.sign(-5198, -5116, 'آب‌نما', 'Water garden', 1.1, 2.9);
  b.sign(-5272, -5106, 'فاز دوم', 'Phase 2', 0.26);
  walk(b, [[-5347,-5229],[-5340,-5175],[-5338,-5143],[-5346,-5099],[-5360,-5060],[-5380,-5048]]);
  walk(b, [[-5180,-5329],[-5187,-5267],[-5187,-5239],[-5180,-5196],[-5166,-5142],
    [-5179,-5096],[-5180,-5078],[-5192,-5044],[-5198,-5002]], true);
  b.shelter(-5321, -5113);
  b.shelter(-5190, -5157);
  b.shelter(-5142, -5108);
  b.shelter(-5297, -5058);
  for (let j = 0; j < 8; j++) {
    b.land.tree(-5398, -5152 + 5 * j, 6 + j % 4, 'cypress');
    if (j === 0 || j === 6) b.land.tree(-5368 + j * 2.4, -5111, 7, 'plane');
  }
}

function playground(b) {
  const x = -5389, z = -4808, y = height(x, z);
  b.land.floor('nahjPath', x + 3, z, 22, 16, 0.094, 4);
  for (const s of both) for (const t of both)
    b.rod('honey', point(x + s * 1.41, z + t * 1.41), [x + s * 1.41,y + 4.4,z + t * 1.41], 0.088);
  b.box('teal', x, y + 1.86, z, 3, 0.21, 3);
  b.lathe('rose', x, z, y + 4.21, [[2.3,0],[0.12,1.4],[0,1.7]], 8);
  for (let j = 1; j <= 12; j++) {
    const p = (t, s) => [x + s * 0.68, y + 2 + t * (height(x,z+6)-y-1.6) + 0.13*sin(t*tau),
      z + 1.32 + t * 4.5];
    const u = j / 12, v = (j - 1) / 12;
    b.quad('orange', p(u,-1),p(u,1),p(v,1),p(v,-1));
    for (const s of both) b.rod('red',p(u,s),p(v,s),0.097,0.097,4);
  }
  const swing = x + 7, base = height(swing, z);
  for (const s of both) {
    for (const t of both) {
      b.rod('jade', point(swing + s * 3, z + t * 1.53), [swing+s*3,base+3.45,z], 0.099);
      const u = swing + s * 1.28 + t * 0.46;
      b.rod('iron', [u,base+3.42,z], [u,base+0.69,z], 0.026);
    }
    b.box('honey', swing + s * 1.28, base + 0.62, z, 1.14, 0.13, 0.49);
  }
  b.rod('teal', [swing-3.1,base+3.51,z], [swing+3.1,base+3.51,z], 0.12);
  b.sign(-5395, -4801, 'زمین بازی', 'Playground', 0.47);
  b.lantern(-5395,-4814);
}

function south(b) {
  river(b, 8);
  spans(b, 384648003, 1448137902);
  fair(b);
  hall(b, 1);
  playground(b);
  walk(b, [[-5306,-5001],[-5318,-4924],[-5324,-4889],[-5319,-4817],[-5338,-4803],
    [-5348,-4780]], true);
  walk(b, [[-5198,-5002],[-5211,-4944],[-5212,-4865],[-5203,-4793],[-5202,-4711],
    [-5208,-4621],[-5206,-4566],[-5229,-4541]]);
  walk(b, [[-5287,-4781],[-5287,-4766],[-5297,-4745],[-5291,-4684],[-5293,-4650],
    [-5307,-4610],[-5313,-4588],[-5316,-4566],[-5311,-4540]], true);
  b.shelter(-5326,-4962);
  b.shelter(-5186,-4851);
  b.shelter(-5286,-4695);
  b.shelter(-5230,-4611);
  b.shelter(-5240,-4785);
  // Two independent roadside markers: keep the actual Bidaki turn open.
  b.sign(-5390,-4597,'ورودی بیدکی','Bidaki  ·  Nahj',-1.14,4.35);
  b.lantern(-5395,-4599);
  b.blooms(-5391,-4596,1.01);
  b.sign(-5311,-4576,'بیدکی','Bidaki',-1.21);
  const x = -5127, z = -4885;
  b.land.floor('sidewalk',x,z,20,20,0.085,4);
  b.sign(x+5,z+5,'بوستان اوتیسم','Autism Park',-0.42);
  b.shelter(x-4,z-6);
  b.lantern(x-7,z+5);
  // A low sensory chime garden, with the path running through the middle.
  for (let j = 0; j < 13; j++) {
    const u = x - 6 + j * 0.96, v = z - 0.68 * sin(j * 0.8);
    const h = 1.14 + 0.79 * (1 + sin(j * 0.58));
    const p = y => point(u, v, y);
    b.rod(['orange','jade','rose','azure','honey'][j % 5], p(0), p(h), 0.17, 0.149, 8);
    b.ball('ivory', ...p(h), 0.18, 0.17, 0.18, 6);
    if (!(j % 3)) b.blooms(u,v+1.65,0.91);
  }
}

// Each reach has its own land and detail batches. The high bridge is separate
// so its silhouette survives the transition between the two adjoining reaches.
const reaches = [
  [-5412,-9350,-5222,-8658,upper], [-5332,-8658,-5200,-7980,wild],
  [-5380,-7740,-5110,-7082,punak], [-5380,-7050,-5060,-6498,skate],
  [-5300,-6495,-5080,-6115,east], [-5410,-6151,-5178,-5715,northSwitchbacks],
  [-5355,-5715,-5135,-5118,gateway], [-5410,-5330,-5065,-5000,sky],
  [-5410,-5118,-5108,-4536,south],
];

export function build({ scene }) {
  const chunks = reaches.map(([a, c, u, v, draw]) => ({ a, c, u, v, draw }));
  return (x, z, time) => {
    let active = false;
    for (const chunk of chunks) {
      const { a, c, u, v, draw } = chunk;
      const near = Math.hypot(Math.max(a-x, x-u, 0), Math.max(c-z, z-v, 0)) < (draw === sky ? 405 : 298);
      if (!near) {
        if (chunk.group) chunk.group.visible = false;
        continue;
      }
      if (!chunk.group) {
        materials();
        const group = new T.Group(), b = new Garden(group);
        group.name = 'Farahzad · ' + draw.name;
        draw(b);
        b.close();
        scene.add(group);
        chunk.group = group;
        chunk.motion = b.motion;
      }
      chunk.group.visible = true;
      for (const update of chunk.motion) update(time);
      active = true;
    }
    if (active) {
      const { sky } = scene.userData;
      mats.nahjWater.map.offset.y = -time * 0.000059 % 1;
      mats.nahjWater.emissiveIntensity = sky === 'night' ? 0.42 : sky === 'sunset' ? 0.16 : 0.032;
      mats.nahjLed.color.setHex(sky === 'night' ? 0x34edf9 : sky === 'sunset' ? 0xffc777 : 0x85cbca);
    }
    return active;
  };
}
