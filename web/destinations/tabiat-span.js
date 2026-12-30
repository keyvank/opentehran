import { bridges } from '../bridges.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { frame, sides } from './tabiat-kit.js';

const { cos, sin, hypot, atan2, PI } = Math;
const nature = 327418796;

// Sample the city's way, including the 6 short pitches of an unshared end
// ramp. The long crossing clears the entire valley on the chord between
// abutments; the shorter approach ways follow the hillside instead.
function profile({ line, width, layer }, end) {
  const len = (p, q) => hypot(q[0]-p[0], q[1]-p[1]);
  const dist = [0];
  for (let i = 1; i < line.length; i++) dist.push(dist[i-1]+len(line[i-1],line[i]));
  const lift = 5.4*layer, a = height(...line[0]), b = height(...line.at(-1));
  const nodes = [];
  function add(p, y, ramp) {
    nodes.push({ x:p[0], z:p[1], y, ramp });
  }
  add(line[0], a+lift, false);
  for (let i = 1; i < line.length; i++) {
    const p = line[i-1], q = line[i], l = dist[i]-dist[i-1], n = Math.ceil(l/12);
    for (let j = 1; j <= n; j++) {
      const r = [p[0]+(q[0]-p[0])*j/n, p[1]+(q[1]-p[1])*j/n];
      add(r, Math.max(height(...r), a+(b-a)*(dist[i-1]+l*j/n)/dist.at(-1))+lift, false);
    }
  }
  if (end) {
    const p = end > 0 ? line.at(-1) : line[0], q = end > 0 ? line.at(-2) : line[1];
    for (let j = 1; j <= 6; j++) {
      const t = lift*2.9*j/(6*len(p,q)), r = [p[0]+(p[0]-q[0])*t, p[1]+(p[1]-q[1])*t];
      add(r, height(...r)+lift+(0.049-lift)*j/6, true);
    }
  }
  nodes.sort((p,q) => p.x-q.x);
  const sections = [];
  for (let i = 1; i < nodes.length; i++) {
    const p = nodes[i-1], q = nodes[i];
    const l = hypot(q.x-p.x, q.z-p.z), angle = atan2(q.z-p.z, q.x-p.x);
    const grade = (q.y-p.y)/l, at = frame([p.x,p.y,p.z],angle,grade);
    sections.push({ p, q, at, l, angle, grade, half:width/2, ramp:p.ramp || q.ramp });
  }
  const atX = x => {
    const { p, at, angle, grade } = sections.find(s => s.q.x >= x);
    const origin = at((x-p.x)/cos(angle), 0, 0);
    return { origin, angle, at: frame(origin,angle,grade) };
  };
  return { sections, atX };
}

function planter(b, at, x0, x1, side, v) {
  const p = (x,h,t=0) => at(x,side*(v+t),h);
  beam(b, 'slate', p(x0,0.19), p(x1,0.19), 0.39, 0.24);
  beam(b, 'bronze', p(x0,0.29), p(x1,0.29), 0.43, 0.05);
  for (const t of sides) {
    const v = t*0.088;
    b.quad('plant', p(x0,0.294,v), p(x1,0.294,v), p(x1,0.79,2*v), p(x0,0.79,2*v),
      (x1-x0)/1.87,1);
  }
  for (let x = x0+0.6; x < x1-0.24; x += 2.45) {
    const [u,h,w] = p(x,0.39,-0.17);
    b.disc('opal',u,w,h,0.097,0.097,0.066,7);
    const l = Math.max(x0,x-2), r = Math.min(x+2,x1);
    b.quad('lampPool',at(l,side*v,0.046),at(r,side*v,0.046),
      at(r,side*(v-3.1),0.046),at(l,side*(v-3.1),0.046));
  }
}

// Mitred UV strips across the original tread, so neither the grain nor the
// safety cable jumps across an open wedge at a change of heading.
function dress(b, path, main) {
  const list = path.sections;
  for (let i = 0; i < list.length; i++) {
    const { at, l, half, angle, p, ramp } = list[i];
    const start = Math.tan((angle-(list[i-1]?.angle ?? angle))/2);
    const finish = Math.tan(((list[i+1]?.angle ?? angle)-angle)/2);
    const a = (v,h) => at(v*start,v,h), q = (v,h) => at(l-v*finish,v,h);
    const t = half-0.058;
    b.quad('wood', a(-t,0.021),q(-t,0.021),q(t,0.021),a(t,0.021),
      Math.max(1,Math.round(l/2.54)),main ? 2:1);
    for (const side of sides) {
      const v = side*half;
      b.rod('steel',a(v,1.08),q(v,1.08),0.047,0.047,6);
      b.quad('cable',a(v,0.21),q(v,0.21),q(v,1.01),a(v,1.01),l/0.145,5.5);
      beam(b,'amber',a(v-side*0.114,0.24),q(v-side*0.114,0.24),0.042,0.044);
      for (let j = 0; j < l-0.4; j += 2.6) {
        b.rod('alloy',at(j,v-side*0.16,0.17),at(j+0.24,v,1.065),0.044,0.038,5);
        b.rod('alloy',at(j,v-side*0.16,0.17),at(j-0.24,v,1.065),0.044,0.038,5);
      }
      if (!main || ramp) continue;
      // Round chords and small weld collars on the existing cross-braces.
      // Follow exactly the 4.5 m subdivision in Overpasses.build.
      const r = side*(half+0.30);
      for (const h of [-0.29,-4.58]) {
        b.rod('alloy',a(r,h),q(r,h),0.2,0.2,7);
        beam(b, 'ice', a(r+side*0.19,h), q(r+side*0.19,h),0.038,0.071);
      }
      for (let j = 0; j < l; j += 4.5) {
        const k = Math.min(l,j+4.5);
        for (const [u,w] of [[j,k],[k,j]]) {
          b.rod('alloy',at(u,r,-0.34),at(w,r,-4.57),0.187,0.187,7);
          const outer = r+side*0.197;
          b.quad('ice',at(u-0.045,outer,-0.34),at(u+0.045,outer,-0.34),
            at(w+0.045,outer,-4.57),at(w-0.045,outer,-4.57));
        }
        b.rod('steel',at((j+k)/2,r-0.23,-2.455),at((j+k)/2,r+0.23,-2.455),0.24,0.24,7);
        const [x,y,z] = at(j,r,-0.5);
        b.disc('alloy',x,z,y,0.24,0.24,0.34,8);
      }
      if (p.x > 1914 && p.x < 1952) {
        const v = side*3.77;
        b.quad('clear',a(v,-4.58),q(v,-4.58),q(v,-0.57),a(v,-0.57));
        for (let j = 0; j < l; j += 2.35)
          b.rod('slate',at(j,v,-4.6),at(j,v,-0.51),0.058,0.058,5);
      }
      if (l > 2.8 && ((p.x < 1733 && side === -1) || p.x > 1923 ||
          (p.x > 1830 && p.x < 1880 && side === 1) || (p.x > 1762 && p.x < 1780)))
        planter(b, at, 0.18, l-0.18, side, 3.42);
    }
    if (main && !ramp) {
      for (const s of sides)
        b.rod('alloy',at(0,s*3.98,-4.79),at(l,-s*3.98,-4.79),0.115,0.115,6);
      b.rod('alloy',at(0,-4.15,-4.69),at(0,4.15,-4.69),0.18,0.18,7);
    }
  }
}

// Slats fold from the seat down its front to hide a recessed steel frame.
function bench(b, at, side) {
  const p = (x,v,h) => at(x, side*(3.28+v),h);
  beam(b,'slate',p(-1.72,0,0.445),p(1.72,0,0.445),0.63,0.09);
  for (const s of sides)
    beam(b,'slate',p(1.44*s,0,0.23),p(1.49*s,0,0.23),0.52,0.45);
  for (let j = 0; j < 31; j++) {
    const x = (j-15)*0.111, k = j%5 ? 'bronze':'stoneRose';
    b.quad(k,p(x-0.052,-0.334,0.52),p(x+0.052,-0.334,0.52),
      p(x+0.052,0.33,0.52),p(x-0.052,0.33,0.52));
    b.quad(k,p(x-0.052,-0.334,0.52),p(x+0.052,-0.334,0.52),
      p(x+0.052,-0.26,0.09),p(x-0.052,-0.26,0.09));
  }
  beam(b,'amber',p(-1.69,-0.27,0.084),p(1.69,-0.27,0.084),0.025,0.032);
  b.quad('shadow',p(-2.2,-0.9,0.037),p(2.2,-0.9,0.037),p(2.2,0.49,0.037),p(-2.2,0.49,0.037));
}

// Sleeve the existing 1.53 m stems and forked beams. Above the central
// reservation begin above the low footway and both vehicle clearances.
function tree(b, { origin, at }, x) {
  const [,y,z] = origin, ground = height(x,z);
  const fork = ground+0.35*(y-4.78-ground);
  const start = ground+(x === 1911 ? -0.5 : 8.15);
  if (x === 1911) {
    for (let j = 0; j < 12; j++) {
      const t = tau*j/12, a = [x+cos(t)*0.87,start,z+sin(t)*0.87];
      b.rod('alloy',a,[x+cos(t)*0.67,fork,z+sin(t)*0.67],0.2,0.157,7);
    }
    b.disc('steel',x,z,fork-0.42,1.05,1.05,0.42,12);
  }
  for (const i of sides) for (const j of sides) {
    const t = Math.max(0,(start-fork)/(y-4.78-fork));
    const a = [x+7*i*t, Math.max(fork,start), z+3.4*j*t];
    const end = [x+7*i, y-4.78, z+3.4*j];
    b.rod('alloy',a,end,0.61,0.59,9);
    const mid = a.map((v,k) => (v+end[k])/2);
    for (const u of [2.4,11.3]) b.rod('alloy',mid,at(i*u,j*4.05,-4.62),0.27,0.18,7);
    b.rod('ice',[a[0],a[1],a[2]+j*0.56],[end[0],end[1],end[2]+j*0.54],0.05,0.05,5);
  }
}

// Two oval upper belvederes. The open centre admits daylight to the footway;
// all the supports and the short stair flights are outboard of its railing.
function crown(b, { origin, angle }, side) {
  const p = frame(origin, angle);
  const top = 3.97, n = 36;
  const ring = (j,h,a=7.6,d=11.85) => p(a*cos(j*tau/n),d*sin(j*tau/n),h);
  for (let i = 0; i < n; i++) {
    const rim = (j,h) => ring(j,h,4.16,2.38);
    b.quad('wood',ring(i,top),ring(i+1,top),rim(i+1,top),rim(i,top),1,3);
    b.quad('slate',ring(i,top-0.36),ring(i+1,top-0.36),rim(i+1,top-0.36),rim(i,top-0.36));
    for (const pt of [rim,ring]) {
      b.quad('alloy',pt(i,top-0.36),pt(i+1,top-0.36),pt(i+1,top),pt(i,top));
      b.rod('amber',pt(i,top-0.36),pt(i+1,top-0.36),0.051,0.051,5);
    }
    b.rod('steel',ring(i,top),ring(i,top+1.07),0.046,0.046,5);
    if (side*cos((i+0.5)*tau/n) < 0 || Math.abs(Math.abs(sin((i+0.5)*tau/n))-0.48)>0.105) {
      b.rod('alloy',ring(i,top+1.07),ring(i+1,top+1.07),0.067,0.067,6);
      b.quad('cable',ring(i,top),ring(i+1,top),ring(i+1,top+1),ring(i,top+1),10,6);
    }
    b.rod('steel',rim(i,top-0.39),ring(i,top-0.39),0.079,0.079,5);
    if (!(i%2)) b.rod('ice',rim(i,top-0.465),ring(i,top-0.465),0.03,0.03,4);
  }
  for (const s of sides) for (const k of sides) {
    const root = p(k*4.6,s*4.2,-4.67);
    for (const t of [0.45,0.84,1.31]) {
      const dest = p(k*7.52*cos(t),s*11.74*sin(t),top-0.25);
      b.rod('alloy',root,dest,0.31,0.21,8);
    }
    b.rod('alloy',p(k*3.3,s*4.5,-0.2),p(k*1.1,s*3.87,top-0.38),0.24,0.19,7);
  }
  for (const s of sides) {
    const step = (j,v,h) => p(side*(14.15-7.55*j/20),s*(5.72+v),top*j/20+h);
    for (let j = 0; j < 20; j++) {
      beam(b, 'bronze',step(j,-0.86,0),step(j,0.86,0),0.38,0.109);
      if (!(j%3)) b.rod('steel',step(j,0.79,0),step(j,0.79,1.05),0.045,0.045,5);
    }
    for (const v of [-0.79,0.79]) {
      b.rod('alloy',step(0,v,-0.12),step(20,v,-0.12),0.125,0.125,6);
      b.rod('alloy',step(0,v,1.05),step(20,v,1.05),0.059,0.059,6);
      b.rod('amber',step(0,v,0.076),step(20,v,0.076),0.03,0.03,4);
    }
    b.rod('alloy',p(side*12.7,s*4.1,-4.59),step(0,0,-0.07),0.215,0.162,6);
  }
}

function marker(b, { at, angle }, side, id) {
  const p = frame(at(0,side*3.61,0),angle);
  for (const s of sides) b.rod('alloy',p(s*0.69,0,0.01),p(s*0.69,0,1.31),0.044,0.044,6);
  beam(b,'slate',p(-0.97,0,1.12),p(0.97,0,1.12),0.085,0.536);
  b.sign(id,frame(p(0,-side*0.045,1.12),angle),1.9,side>0);
}

export function span(b) {
  const way = id => bridges.find(w => w.id === id);
  const main = way(nature);
  if (!main) return;
  const deck = profile(main,1);
  dress(b,deck,true);
  for (const [id,end] of [[451826579,-1],[1428776591,1],[1428776592,0],[1428776590,0]]) {
    const path = profile(way(id),end);
    dress(b,path,false);
    if (id === 1428776591) {
      const { at,angle } = path.atX(1899);
      const p = frame(at(0,1.52,0),angle-PI/2);
      b.rod('alloy',p(0,0,-0.4),p(0,0,1.83),0.063);
      beam(b,'slate',p(-0.91,0,1.58),p(0.91,0,1.58),0.09,0.51);
      b.sign(3,frame(p(0,0.052,1.58),angle-PI/2),1.78);
    }
  }
  for (const [x,s] of [[1699,1],[1713,1],[1726,1],[1749,-1],[1756,1],[1785,-1],
    [1826,-1],[1840,-1],[1857,-1],[1872,-1],[1914,1],[1920,-1]])
    bench(b,deck.atX(x).at,s);
  for (const x of [1742,1842,1911]) tree(b,deck.atX(x),x);
  crown(b,deck.atX(1807),-1);
  crown(b,deck.atX(1898),1);
  for (const [x,s,key] of [[1704,1,5],[1818,-1,4],[1852,1,9],[1881,-1,4],[1941,-1,6]])
    marker(b,deck.atX(x),s,key);
  return deck;
}
