import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { Park, brass, cream, ink, wood, saffron, turquoise, wine, both } from './daneshjoo-kit.js';
import { galleries, scroll, seats, tent } from './daneshjoo-plan.js';

const skin = 0xc98b63, hair = 0x321f1d;
function face(b, x, y, z, cloth) {
  b.bead(skin, x, y, z, 0.111, 0.159, 0.119);
  b.bead(cloth, x, y + 0.068, z - 0.032, 0.131, 0.129, 0.125);
  for (const s of both) b.box(hair, x + s * 0.046, y + 0.006, z + 0.105, 0.026, 0.017, 0.015);
  b.bead(skin, x, y - 0.022, z + 0.118, 0.021, 0.033, 0.025, 5);
}
function seated(b, x, cloth, scarf, drum) {
  for (const s of both) {
    const u = x + s * 0.117;
    b.rod(ink, [u, 0.68, 0], [u, 0.64, 0.34], 0.096, 0.08, 5);
    b.rod(ink, [u, 0.66, 0.34], [u, 0.21, 0.41], 0.083, 0.055, 5);
    b.bead(hair, u, 0.2, 0.47, 0.085, 0.078, 0.155, 5);
    b.rod(cloth, [x + s * 0.184, 1.17, 0], [x + s * 0.24, 0.87, 0.1], 0.079, 0.068, 5);
    if (drum && s < 0) continue;
    const end = [u, drum ? 1.01 : 0.78, 0.34];
    b.rod(cloth, [x + s * 0.24, 0.87, 0.1], end, 0.068, 0.042, 5);
    b.bead(skin, ...end, 0.05, 0.045, 0.064, 5);
  }
  b.lathe(cloth, x, 0, 0.61, [[0.217,0],[0.183,0.34],[0.21,0.56],[0.082,0.64]], 7, 0.73);
  face(b, x, 1.357, 0.035, scarf);
  if (scarf !== hair) b.bead(scarf, x, 1.22, -0.053, 0.164, 0.175, 0.12);
}

function lantern(b, x, y, z) {
  b.lathe(brass, x, z, y, [[0,-0.41],[0.195,-0.2],[0.173,-0.17]], 6);
  b.lathe(brass, x, z, y, [[0.21,0.19],[0.062,0.32],[0.049,0.4]], 6);
  b.bulb(0xffcc75, x, y, z, 0.2, true);
  for (const s of both) b.box(wood, x + s * 0.171, y - 0.2, z, 0.024, 0.4, 0.024);
}
function garland(b, w, z, y, n) {
  const p = i => [w * (i * 2/n - 1), y - 0.13 * Math.sin(Math.PI * i/n), z];
  for (let i = 0; i < n; i++) {
    beam(b, ink, p(i), p(i+1), 0.019);
    const [x, h] = p(i+0.5);
    b.bulb(i % 3 ? 0xffca74 : 0xf46d5c, x, h - 0.037, z, 0.054, i % 3 === 0);
  }
}
function naqqal(b) {
  b.box(wood, 0, -0.1, 0, 7.45, 0.49, 3.38);
  b.print('rug', [-3.61,0.402,1.56], [3.61,0.402,1.56], [3.61,0.402,-1.5], [-3.61,0.402,-1.5]);
  b.box(brass, 0, 0.266, 1.692, 7.4, 0.05, 0.053);
  b.wall(wine, [-3.41,-1.35], [3.41,-1.35], 0.37, 3.87);
  b.panel('pardeh', 0, 2.023, -1.29, 6.28, 3.12);
  b.panel('story', 0, 3.963, -1.27, 6.31, 0.74);
  b.box(brass, 0, 4.33, -1.36, 7.3, 0.085, 0.33);
  for (const s of both) {
    b.lathe(wood, s*3.4, -1.32, 0.32, [[0.24,0],[0.24,0.34],[0.132,0.5],
      [0.112,3.54],[0.22,3.73],[0.19,4.02]], 9);
    b.bead(brass, s*3.4, 4.49, -1.32, 0.18, 0.29);
    b.box(brass, s*3.37, 3.58, -0.93, 0.063, 0.067, 0.96);
    b.box(brass, s*3.37, 3.32, -0.49, 0.032, 0.31, 0.032);
    lantern(b, s*3.37, 2.93, -0.49);
    b.floor('lampPool', s*2.18, 0, 4, 3.2, 0.43);
    for (let i = 0; i < 4; i++) {
      const x = s * (0.72 + i * 0.8);
      b.box(ink, x, 0.39, 1.52, 0.24, 0.13, 0.16);
      b.bulb(0xffc270, x, 0.53, 1.52, 0.064, true);
    }
  }
  garland(b, 3.36, -1.23, 3.705, 22);
  // The storyteller holds the free hand against the sash.
  const x = -1.37, z = 0.53;
  for (const s of both) {
    const u = x + s*0.17;
    b.bead(hair, u, 0.48, z + 0.062, 0.11, 0.091, 0.19);
    b.rod(ink, [u, 0.47, z], [x + s*0.087, 1.33, z], 0.076, 0.129);
  }
  b.lathe(turquoise, x, z, 0.8, [[0.321,0],[0.23,0.54],[0.2,0.74],[0.25,1.13],[0.1,1.19]], 11, 0.78);
  b.lathe(brass, x, z, 0.8, [[0.322,0],[0.315,0.044]], 11, 0.79);
  b.lathe(wine, x, z, 1.35, [[0.244,0],[0.224,0.135]], 11, 0.78);
  for (const s of both) b.rod(brass, [x + s*0.14,1.966,z+0.099], [x,1.48,z+0.168], 0.018);
  b.rod(turquoise, [x-0.18,1.9,z], [x-0.31,1.57,z+0.07], 0.091, 0.08);
  b.rod(turquoise, [x-0.31,1.57,z+0.07], [x-0.06,1.56,z+0.2], 0.08, 0.062);
  b.bead(skin, x-0.04, 1.55, z+0.2, 0.088, 0.055, 0.045);
  face(b, x, 2.1, z, hair);
  b.bead(hair, x, 2.006, z+0.043, 0.11, 0.141, 0.089);
  b.bead(cream, x, 2.21, z-0.016, 0.16, 0.11, 0.156);
  b.lathe(brass, x, z-0.016, 2.17, [[0.162,0],[0.162,0.028]], 10);
  b.floor('shadow', x, z, 1.5, 1.15, 0.425);
}

function booth(b) {
  b.box(wine, 0, 0.05, -0.18, 3.85, 0.94, 2.04);
  b.box(wood, 0, 0.98, -0.18, 4, 0.1, 2.15);
  b.print('rug', [-1.87,0.2,0.855], [1.87,0.2,0.855], [1.87,0.972,0.855], [-1.87,0.972,0.855]);
  b.wall(ink, [-1.88,-1.14],[1.88,-1.14],1,1.82);
  for (let i = 0; i < 26; i++)
    b.bulb(0xffcf81, 1.6*Math.cos(21*i), 1.32 + (i*0.431)%1.21, -1.09, 0.024 + 0.01*(i%2));
  // Gored tent roof with a pinched peak and scalloped gold braid.
  for (const s of both) {
    b.wall(wine, [s*1.86,-1.14],[s*1.86,0.79],0.94,1.91);
    for (let i = 0; i < 12; i++) {
      const a = i/6 - 1, t = a + 1/6;
      b.quad(i%2 ? wine : saffron, [a*2.01,2.77,s*1.16], [t*2.01,2.77,s*1.16],
        [t*0.55,3.55,0], [a*0.55,3.55,0]);
    }
    b.quad(wine,[s*2.01,2.77,-1.16],[s*2.01,2.77,1.16],[s*0.55,3.55,0],[s*0.55,3.55,-0.04]);
    b.box(brass, s*1.91, 0.08, 0.81, 0.084, 2.74, 0.084);
    b.bead(brass, s*0.47, 3.58, 0, 0.086, 0.157);
    for (let i = 0; i < 10; i++) {
      const p = (j, w, h) => [s*(1.9 - j*w), h, 0.92 + (j%2)*0.094];
      const key = i%2 ? 0xc32646 : 0x85122f;
      b.quad(key,p(i,0.044,1),p(i+1,0.044,1),p(i+1,0.021,1.65),p(i,0.021,1.65));
      b.quad(key,p(i,0.021,1.65),p(i+1,0.021,1.65),p(i+1,0.081,2.73),p(i,0.081,2.73));
    }
    b.box(brass,s*1.79,1.621,1.013,0.26,0.068,0.06);
    lantern(b, s*1.724, 0.689, 1.04);
  }
  b.box(brass,0,2.49,1.098,4.04,0.441,0.17);
  b.panel('booth',0,2.712,1.19,3.992,0.414);
  garland(b,1.95,1.18,2.54,16);
  b.floor('lampPool',0,-0.15,3.72,1.99,1.094);
  // Tombak at the open side, turned end-on to the spectators.
  b.box(wood,-2.36,0.08,0.16,0.54,0.5,0.47);
  b.at(-2.36,0.16,0,()=>seated(b,0,0x236071,hair,true));
  for (const [k,z,r,w,d] of [[wood,0.28,0.157,0.081,0.12],[wood,0.4,0.081,0.178,0.17],
    [brass,0.57,0.178,0.178,0.034],[cream,0.604,0.178,0.001,0.006]])
    b.rod(k,[-2.36,0.894,z],[-2.36,0.894,z+d],r,w,12);
}

export function stages(b) {
  for (const [i,seat] of seats.entries()) {
    if (i%4 !== 1) continue;
    b.at(...seat,()=>{
      const x = i%3 ? 0.38 : -0.4;
      seated(b,x,i%3 ? 0x3e576a : 0xb8642f,i%2 === 1 && i%5 ? hair : wine);
      b.print('folio',[x-0.21,0.784,0.425],[x+0.21,0.784,0.425],
        [x+0.21,0.899,0.24],[x-0.21,0.899,0.24]);
    });
  }
  for (const [stage, , , wing, row] of galleries) {
    b.at(...stage, () => {
      const story = stage === scroll;
      b.floor('stones', 0, 1.66, story ? 10 : 8.6, story ? 9.5 : 8, 0.14, 3);
      for (const s of both) b.at(s*wing, row, Math.PI + s*0.42, () => {
        b.box(wood, 0, 0.52, 0, 2.03, 0.078, 0.51);
        for (const x of [-0.82, 0.82]) b.box(ink, x, 0.11, 0, 0.096, 0.43, 0.37);
        seated(b, -0.37, story ? wine : saffron, s < 0 ? hair : cream);
        seated(b, 0.4, s < 0 ? ink : turquoise, s > 0 ? hair : wine);
        b.floor('shadow', 0, 0, 2.8, 1.57, 0.165);
      });
    });
    b.at(...stage, () => stage === scroll ? naqqal(b) : booth(b), true);
  }
}

function doll(b, key, hat) {
  for (const s of both) {
    b.rod(wood,[s*0.076,-0.11,0],[s*0.125,-0.327,0.056],0.048,0.033);
    b.bead(ink,s*0.12,-0.327,0.081,0.061,0.053,0.093);
    b.rod(key,[s*0.104,0.115,0],[s*0.275,0.025,0.053],0.054,0.05);
    b.rod(key,[s*0.275,0.025,0.053],[s*0.356,0.22,0.07],0.047,0.031);
    b.bead(cream,s*0.356,0.22,0.07,0.048);
  }
  b.lathe(key,0,0,0,[[0.167,-0.17],[0.096,0],[0.129,0.124],[0.049,0.177]],10);
  b.lathe(brass,0,0,-0.17,[[0.17,0],[0.16,0.031]],10);
  b.lathe(hat,0,0,-0.02,[[0.116,0],[0.113,0.045]],10);
  face(b,0,0.281,0,hair);
  b.lathe(hat,0,0,0.37,[[0.145,0],[0.146,0.03],[0.067,0.139],[0,0.149]],9);
  b.bead(brass,0,0.531,0,0.037);
  for (const s of both) b.bead(wine,s*0.063,0.247,0.102,0.02,0.018,0.008);
}

// Each articulated unit is one coloured mesh. The rod strings follow the
// actual puppet wrists even when both puppets turn to bow to a close visitor.
export function performers(root, materials) {
  function frame([x,z,a]) {
    const group = new T.Group();
    group.position.set(x, height(x,z), z);
    group.rotation.y = a;
    root.add(group);
    return group;
  }
  const story = frame(scroll), play = frame(tent);
  const baton = new Park();
  baton.rod(turquoise,[0,0,0],[0.3,-0.136,0.01],0.096,0.07);
  baton.rod(turquoise,[0.3,-0.136,0.01],[0.58,0,-0.046],0.07,0.048);
  baton.bead(skin,0.58,0,-0.046,0.058,0.083,0.063);
  baton.rod(wood,[0.43,-0.067,0.103],[1.9,0.69,-1.31],0.028,0.018);
  baton.bead(brass,1.9,0.69,-1.31,0.053);
  const arm = baton.finish(story,materials,true);
  arm.position.set(-1.18,1.887,0.52);
  const hand = new Park();
  hand.rod(0x236071,[0,0,0],[0.134,0,0.348],0.069,0.045);
  hand.bead(skin,0.134,0,0.348,0.069,0.073,0.038);
  const tap = hand.finish(play,materials,true);
  tap.position.set(-2.6,0.87,0.307);
  const dolls = both.map(s => {
    const p = new Park();
    doll(p, s < 0 ? wine : turquoise, s < 0 ? saffron : wine);
    return p.finish(play,materials,true);
  });
  const g = new T.BufferGeometry(), thread = new T.BufferAttribute(new Float32Array(36),3);
  g.setAttribute('position',thread);
  const lines = new T.LineSegments(g, new T.LineBasicMaterial({ color:0xf4d89a }));
  lines.frustumCulled = false;
  play.add(lines);
  const v = new T.Vector3();
  return (x,z,t) => {
    const close = Math.max(0,1-Math.hypot(x-tent[0],z-tent[1])/5);
    arm.rotation.z = 0.04 + 0.31*Math.sin(t*1.36) + 0.07*Math.sin(t*3.94);
    tap.rotation.x = -0.26 - 0.34*Math.sin(t*10);
    let j = 0;
    for (let i=0;i<2;i++) {
      const d = dolls[i], s = both[i], beat = t*5 + i*Math.PI;
      d.position.set(s*(0.62+0.156*Math.sin(t*2)),1.54+0.131*Math.max(0,Math.sin(beat)),0.34);
      d.rotation.set(close*0.6, -s*(0.44+0.31*Math.cos(t*2.4)-close*0.56), 0.21*Math.sin(beat));
      d.updateMatrix();
      for (const u of [-1,0,1]) {
        v.set(u*0.356,u ? 0.22 : 0.53,u ? 0.07 : 0).applyMatrix4(d.matrix);
        thread.setXYZ(j++,v.x,v.y,v.z);
        thread.setXYZ(j++,s*0.61+u*0.23,3.04,0.25);
      }
    }
    thread.needsUpdate = true;
  };
}
