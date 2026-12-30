import * as T from '../vendor/three.module.min.js';
import { mats } from '../scenery.js';
import { tau } from '../plaza.js';
import { sites, places, inside, picnic, arena, hire, snacks, mountain, speed } from './chitgarforest-plan.js';
import { Park, palette, light, ribbon } from './chitgarforest-kit.js';
import { course } from './chitgarforest-riders.js';
import { riding } from './chitgarforest-arena.js';
import { clearing, rentals, buffet } from './chitgarforest-shelters.js';

const { cos, sin, hypot, abs } = Math;

function nearPath(path, x, z, radius) {
  for (let i=1;i<path.length;i++) {
    const [u,v] = path[i-1], dx = path[i][0]-u, dz = path[i][1]-v;
    const t = Math.max(0, Math.min(1, ((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)));
    if ((u+t*dx-x)**2 + (v+t*dz-z)**2 < radius*radius) return true;
  }
  return false;
}

// Broadleaf copses between belts of Eldar pine and silver cypress. Leave
// the understory open as in the actual plantation, with straw and leaf fall.
function planting(b, paths) {
  const g = b.site;
  let state = (g.x * 17 + g.z) >>> 0;
  const rand = () => (state = (Math.imul(state,1664525)+1013904223) >>> 0) / 4294967296;
  const stand = [];
  function tree(x,z,h,kind) {
    b.at();
    b.tree(x,z,h,kind);
    stand.push([x,z]);
    if (rand() > 0.39) return;
    b.at(x,z);
    const r = 1.15 + rand()*0.54;
    for (let i=0;i<6;i++) {
      const a = i*tau/6, t = a+tau/6;
      b.quad('_duff',[cos(a)*r,0.038,sin(a)*r],[cos(t)*r,0.038,sin(t)*r],
        [0,0.038,0],[0,0.038,0]);
    }
    // Narrow, tawny grass clumps and late-season leaves between the trunks.
    for (let j=0;j<4;j++) {
      const a = j*2.39, u = cos(a)*r*0.68, v = sin(a)*r*0.68;
      for (let i=0;i<6;i++) {
        const q = i*2.4, w = 0.13+rand()*0.19;
        const tip = [u+cos(q)*w,0.18+rand()*0.33,v+sin(q)*w];
        b.quad([0x808546,0xc0a354,0x758047][i%3],[u,-0.1,v],
          [u+sin(q)*0.084,-0.1,v-cos(q)*0.084],tip,tip);
      }
    }
  }
  if (g === arena) {
    for (let j=0;j<6;j++) {
      tree(-32,-12+j*4.8,9+4*rand(),'cypress');
      if (j!==2 && j!==3) tree(34,-12+j*4.8,9+4*rand(),'ash');
      tree(-25+j*9,-16.3,10+3*rand(),'pine');
    }
    return;
  }
  if (g === picnic) {
    for (const [x,z,h,kind] of [[-8,3,14,'ash'],[8,6,13,'pine'],[-5,17,14,'pine'],[2,-8,12,'oak'],
      [-9,-9,10,'cypress'],[-12,2,11,'oak'],[6,-22,13,'pine'],[5,12,10,'ash'],[-1,-14,12,'pine']])
      tree(x,z,h,kind);
  }
  if (g === snacks) {
    for (const x of [-10.2,-6.8,-2.4,2.4,7.3,11.8])
      tree(x,-5.7,9+4*rand(),x < 0 ? 'ash' : 'pine');
  }
  const step = g === picnic || g === hire ? 5.2 : 6.7;
  for (let j = -g.reach; j < g.reach; j+=step) for (let i = -g.reach; i < g.reach; i+=step) {
    const x = i+(rand()-0.5)*step*0.64, z = j+(rand()-0.5)*step*0.64;
    if (!inside(g,x,z) || paths.some(p => nearPath(p,x,z,3.8))) continue;
    if (g === picnic && abs(x+5)<21 && abs(z+3)<16 ||
        g === hire && abs(x)<15 && z>-6 ||
        g === snacks && x<14 ||
        g === speed && hypot(x+29,z+30)<10 ||
        g === mountain && hypot(x-23,z-32)<12) continue;
    if (stand.some(([u,v]) => (x-u)**2+(z-v)**2 < 11) ||
        g.lights.some(([u,v]) => hypot(x-u,z-v)<2.3)) continue;
    const k = rand() + 0.13*sin(z*0.11+x*0.06);
    tree(x,z,7.8+6.6*rand(),k<0.37 ? 'pine' : k<0.54 ? 'cypress' : k<0.82 ? 'ash' : 'oak');
  }
  // Low redbud and ground shoots near the visitor, beneath the high canopy.
  const clumps = g === picnic ? [[5.3,2.15],[1.8,2.16],[-3.1,5.9],[-7,6],[6.1,-3]]
    : g === mountain ? [[23,32],[25,32],[31,29],[32,29],[22,44]]
    : g === speed ? [[-33,-25],[-31,-21],[-31,-19],[-21,-28]]
    : [[-5,-2.6],[5,-2.6],[6,-2.9],[-6,-2.3]];
  for (const [x,z] of clumps) {
    b.at(x,z);
    for (let i=0;i<20;i++) {
      const a = i*2.4, r = 0.19+0.78*rand(), u = r*cos(a), v = r*sin(a);
      const h = 0.32+0.51*rand()-r*0.18;
      b.rod(0x73633a,[u*0.5,-0.13,v*0.5],[u,h,v],0.014,0.005,4);
      for (let j=0;j<6;j++) {
        const q = a+2.35*j, c = cos(q), s = sin(q), t = 0.07+0.15*rand();
        const dx = u*(1-j/12), dz = v*(1-j/12), y = h*(1-j/7);
        b.quad(i%5 === 0 && !j ? 0xbc6682 : [0x597337,0x82934e,0x436235][j%3],
          [dx,y,dz],[dx+c*t*0.6-s*0.057,y+0.05,dz+s*t*0.6+c*0.057],
          [dx+c*t,y+0.098,dz+s*t],[dx+c*t*0.6+s*0.057,y+0.05,dz+s*t*0.6-c*0.057]);
      }
    }
  }
}

function make(scene, paints, g) {
  const group = new T.Group(), b = new Park(g);
  group.name = places[sites.indexOf(g)][0];
  group.position.set(g.x,0,g.z);
  let update, paths = [];
  if (g === picnic) paths = clearing(b);
  else if (g === arena) update = riding(b,group,paints);
  else if (g === hire || g === snacks) {
    paths = g === hire ? rentals(b) : buffet(b);
    b.at();
    ribbon(b,'_trail',paths[0],2.42,0.042);
  } else {
    const track = course(b,group,paints);
    paths = [track.path];
    update = track.update;
  }
  for (const [x,z] of g.lights) light(b,x,z);
  planting(b,paths);
  b.finish(group,paints);
  scene.add(group);
  return { group, update };
}

export function build({ scene }) {
  const loaded = new Map();
  let paints;
  return (x,z,time) => {
    let active = false;
    for (const g of sites) {
      let site = loaded.get(g);
      const dx = x-g.x, dz = z-g.z;
      if (hypot(dx,dz)>g.reach+270) {
        if (site) site.group.visible = false;
        continue;
      }
      if (!site) {
        paints ??= { ...palette(), shadow:mats.shadow };
        site = make(scene,paints,g);
        loaded.set(g,site);
      }
      site.group.visible = true;
      if (site.update?.(time,dx,dz,scene.userData.sky === 'night')) active = true;
    }
    return active;
  };
}
