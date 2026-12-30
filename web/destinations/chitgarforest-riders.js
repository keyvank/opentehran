import * as T from '../vendor/three.module.min.js';
import { tau } from '../plaza.js';
import { Park, pair, amber, iron, ivory, steel, red, jade, oak, wood, orient, seat, ribbon } from './chitgarforest-kit.js';
import { speed, courses } from './chitgarforest-plan.js';

const { cos, sin, hypot } = Math;
const blue = 0x147dc4, rubber = 0x1d1b20, skin = 0xc98d66;

// The two closed bicycle ways from the local scene packets, in traversal
// order. Ease the mountain return away from the adjacent service road.
function loop(nums) {
  const p = [];
  for (let i = 0; i < nums.length; i += 2) p.push([nums[i], nums[i+1]]);
  p.push(p[0]);
  return p;
}
const dirt = loop([
  -56,29, -54,34, -52,42, -53,80, -34,91, -20,93, -12,88, 4,68, 13,51, 21,39,
  29,34, 40,37, 52,57, 59,75, 65,81, 73,73, 81,59, 82,44, 79,22, 58,-21, 66,-65,
  67,-87, 53,-112, 31,-86, -22,-19,
]);
const race = loop([
  10,93, 16,62, 18,52, 17,47, 15,43, 10,40, 4,39, -2,42, -7,49, -9,55, -17,80,
  -16,92, -13,100, -8,103, 0,99, 4,90, 12,46, 13,38, 15,28, 25,-7, 30,-18,
  45,-49, 49,-61, 51,-68, 49,-76, 47,-82, 41,-86, 36,-89, 30,-88, 26,-84, 25,-78,
  26,-70, 28,-49, 27,-41, 25,-29, 22,-17, 12,5, 10,11, 10,15, 10,19, 10,23, 9,27,
  6,31, 1,33, -5,32, -8,29, -10,26, -10,22, -10,17, -7,14, -4,11, 4,3, 11,-3,
  17,-13, 18,-18, 20,-28, 20,-43, 18,-66, 17,-73, 16,-80, 14,-85, 11,-89, 7,-91,
  2,-91, -3,-88, -5,-82, -5,-77, -5,-69, -4,-64, -2,-56, 2,-49, 8,-38, 11,-33,
  12,-31, 13,-27, 13,-22, 12,-18, 10,-14, 5,-5, -1,2, -7,6, -11,8, -16,7, -18,4,
  -20,0, -19,-4, -16,-8, -13,-10, -7,-12, -1,-14, 3,-17, 4,-20, 6,-24, 6,-28,
  4,-32, 2,-36, 0,-41, -4,-44, -6,-50, -9,-57, -11,-64, -11,-69, -11,-73,
  -11,-81, -9,-87, -7,-91, -4,-94, 7,-100, 9,-104, 10,-108, 9,-112, 6,-115,
  2,-117, -3,-118, -8,-118, -14,-114, -17,-110, -18,-106, -18,-100, -18,-87,
  -21,-59, -25,-33, -28,-8, -26,5, -22,17, -14,35, -13,41, -16,52, -20,65,
  -24,78, -25,82, -24,87, -24,95, -22,102, -19,108, -14,113, -8,113, -3,111, 2,108, 5,103,
]);

function wheel(b, x) {
  const point = (a, r, w) => [x + r*cos(a), 0.349 + r*sin(a), w];
  for (let i = 0; i < 20; i++) {
    const a = i*tau/20, t = a + tau/20;
    b.quad(rubber, point(a,0.35,-0.023), point(t,0.35,-0.023), point(t,0.35,0.023), point(a,0.35,0.023));
    for (const w of [-0.023,0.023]) b.quad(rubber, point(a,0.35,w), point(t,0.35,w),
      point(t,0.306,w*0.68), point(a,0.306,w*0.68));
    b.quad(steel, point(a,0.306,-0.017), point(t,0.306,-0.017), point(t,0.306,0.017), point(a,0.306,0.017));
    if (!(i % 2)) b.quad(steel, point(a,0.025,0), point(a,0.31,0), point(a+0.023,0.31,0), point(a+0.19,0.025,0));
  }
}

export function bike(b, paint, parked) {
  const wheelbase = 0.544, bb = [0,0.31,0], top = [-0.154,0.793,0], front = [0.399,0.844,0];
  const tube = (a, t, ink = paint, r = 0.024) => b.rod(ink,a,t,r,r,5);
  for (const s of pair) {
    const hub = [wheelbase*s,0.349,0];
    wheel(b, hub[0]);
    tube([hub[0],0.349,-0.08], [hub[0],0.349,0.08], iron, 0.035);
    for (const z of [-0.054,0.054]) {
      const tip = [hub[0],0.349,z];
      tube(tip, s < 0 ? top : front, s < 0 ? paint : iron, 0.014);
      if (s < 0) tube(tip, bb, paint, 0.015);
    }
    tube([0.45,0.975,0.18*s],[0.44,0.98,0.326*s],rubber,0.023);
  }
  tube(top, front);
  tube(bb,[0.42,0.736,0],paint,0.033);
  tube([0.42,0.736,0],front);
  tube(top,bb);
  tube(front,[0.39,0.969,0],steel,0.018);
  tube([0.39,0.969,0],[0.45,0.975,0],iron);
  tube([0.45,0.975,-0.2],[0.45,0.975,0.2],iron,0.015);
  tube(top,[-0.183,0.919,0],steel,0.017);
  b.oval(rubber,-0.17,0.918,0,0.14,0.04,0.081,6);
  b.oval(iron,0,0.31,0,0.095,0.095,0.045,6);
  for (const y of [0.29,0.405]) tube([0,y,0.05],[-0.544,0.33,0.05],iron,0.007);
  if (parked) {
    for (const s of pair) tube(bb,[0.15*s,0.31,s*0.105],steel,0.017);
    b.floor('_shadow',0,0,2.1,0.56,0.116);
  }
}

// Mark runs of vertices to rotate in the bike's XY plane. The entire rider,
// pedals and bike remain a single mesh even with articulated knees.
function cyclist(group, paints, i) {
  const jersey = [amber, 0x35bcc0, red, 0x438346, 0xa13876, blue][i % 6];
  const b = new Park();
  bike(b, i % 2 ? amber : red);
  const torso = [0.145,1.405,0], hip = [-0.168,1.024,0];
  b.oval(iron, ...hip, 0.15, 0.112, 0.16);
  b.rod(jersey,hip,torso,0.14,0.179,9);
  b.rod(ivory,[-0.127,1.072,0],[-0.094,1.115,0],0.151,0.153,9);
  b.oval(jersey,...torso,0.145,0.124,0.203);
  b.rod(skin,torso,[0.25,1.56,0],0.082,0.065);
  b.oval(skin,0.287,1.596,0,0.099,0.135,0.102,9);
  b.oval(iron,0.35,1.61,0,0.066,0.037,0.1);
  b.oval(ivory,0.268,1.679,0,0.152,0.097,0.128,10);
  for (const s of pair) {
    b.oval(iron,0.27,1.755,0.046*s,0.08,0.02,0.014);
    const shoulder = [0.133,1.4,0.146*s], elbow = [0.29,1.145,0.258*s], wrist = [0.44,0.994,0.253*s];
    b.rod(jersey,shoulder,elbow,0.072,0.045,6);
    b.rod(skin,elbow,wrist,0.043,0.029,6);
    b.oval(iron,...wrist,0.05,0.038,0.044,5);
  }
  const begin = () => b.parts.paint.pos.length;
  const limbs = [];
  for (const s of pair) {
    const z = s*0.113, thigh = begin();
    b.rod(iron,[0,0,z],[0.434,0,z],0.089,0.062,6);
    b.oval(iron,0.434,0,z,0.063,0.063,0.063,5);
    const calf = begin();
    b.rod(skin,[0,0,z],[0.431,0,z],0.057,0.035,6);
    b.rod(ivory,[0.326,0,z],[0.433,0,z],0.044,0.04,5);
    const foot = begin();
    b.oval(ivory,0.022,-0.014,z,0.125,0.048,0.054,6);
    b.box(iron,-0.043,-0.064,z,0.095,0.023,0.1);
    const crank = begin();
    b.rod(steel,[0,0,z*0.56],[0.157,0,z],0.016,0.014,5);
    limbs.push({ s, thigh, calf, foot, crank, end: begin() });
  }
  const paint = b.finish(group,paints), pos = paint.geometry.attributes.position;
  const start = limbs[0].thigh, source = pos.array.slice(start);
  pos.setUsage(T.DynamicDrawUsage);
  // Tiny articulated surfaces: rotate just the moving vertices, not the
  // bicycle, jersey or helmet. Thigh and calf lengths are fixed.
  function move(a, end, x, y, angle) {
    const c = cos(angle), s = sin(angle);
    for (let j = a; j < end; j += 3) {
      const dx = source[j-start], dy = source[j+1-start];
      pos.array[j] = x + c*dx - s*dy;
      pos.array[j+1] = y + s*dx + c*dy;
    }
  }
  return t => {
    for (const {s,thigh,calf,foot,crank,end} of limbs) {
      const a = -t + (s === 1 ? 0 : Math.PI);
      const x = 0.157*cos(a), y = 0.31 + 0.157*sin(a);
      const dx = x - hip[0], dy = y+0.057 - hip[1];
      const theta = Math.atan2(dy,dx) + Math.acos(Math.min(1,hypot(dx,dy)/0.865));
      const kx = hip[0] + cos(theta)*0.434, ky = hip[1] + sin(theta)*0.434;
      move(thigh,calf,hip[0],hip[1],theta);
      move(calf,foot,kx,ky,Math.atan2(y+0.057-ky,x-kx));
      move(foot,crank,x,y+0.057,0);
      move(crank,end,0,0.31,a);
    }
    pos.clearUpdateRanges();
    pos.addUpdateRange(start,source.length);
    pos.needsUpdate = true;
  };
}

function gate(b, [g,x,z,a,r]) {
  const race = g === speed;
  b.at(x,z,a);
  for (const s of pair) {
    b.box(iron,r*s,-0.42,0,0.36,0.86,0.36);
    b.box(race ? amber : wood,r*s,0.4,0,0.19,4.35,0.19);
    for (let i = 0; i < 5; i++)
      b.box(i % 2 ? ivory : race ? iron : red, r*s,0.47+i*0.2,0,0.204,0.2,0.204);
    b.span(iron,[r*s,2.5,0],[(r-0.8)*s,3.38,0],0.1);
  }
  b.box(race ? amber : wood,0,3.23,0,2*r+0.44,0.17,0.21);
  b.box(race ? blue : jade,0,4.54,0,2*r+0.66,0.135,0.53);
  b.sign(race ? 5 : 2,3.95,0,race ? 4.57 : 3.93);
  b.box('light',0,3.195,0,2.8,0.039,0.135);
  b.floor('_lampPool',0,0,8,8,0.13);
  if (race) {
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 3; j++) b.floor((i+j)%2 ? '_lines' : '_metal', (i-6.5)*0.226,
        (j-1)*0.226,0.226,0.226,0.094);
  }
}

export function course(b, group, paints) {
  const g = b.site, paved = g === speed, path = paved ? race : dirt;
  const width = paved ? 3.45 : 2.6;
  b.at();
  ribbon(b,paved ? '_street' : '_trail', path, width, 0.064);
  for (const s of pair) ribbon(b,paved ? '_lines' : '_duff',path,paved ? 0.09 : 0.22,0.078,(width/2-0.2)*s);
  const info = courses[paved ? 1 : 0];
  gate(b,info);
  if (paved) seat(b,-35,-18,-Math.PI/2);
  else {
    seat(b,13,23);
    // Log retaining rail at the inside lip of the mountain hairpin.
    b.at(29,30).onSlope(0);
    for (const x of [-2.5,0,2.5]) {
      b.rod(wood,[x,-0.21,0],[x,1.05,0],0.112);
      b.rod(amber,[x,0.87,0],[x,0.97,0],0.118);
      b.oval(oak,x,1.045,0,0.114,0.029,0.114);
    }
    for (const y of [0.34,0.79]) b.rod(wood,[-2.81,y,0.088],[2.81,y,0.088],0.073);
  }

  // Distance along a closed spline, so speed doesn't vary with survey density.
  const curve = new T.CatmullRomCurve3(path.slice(0,-1).map(([x,z]) => new T.Vector3(x,0,z)),true);
  curve.arcLengthDivisions = 1152;
  const length = curve.getLength();
  let gateDist = 0, closest = Infinity;
  const pos = new T.Vector3(), tangent = new T.Vector3();
  for (let j = 0; j < length; j++) {
    curve.getPointAt(j/length,pos);
    const d = hypot(pos.x-info[1],pos.z-info[2]);
    if (d < closest) {
      gateDist = j;
      closest = d;
    }
    if (paved && d > 2.7 && j % 29 === 0) {
      curve.getTangentAt(j/length,tangent);
      b.at(pos.x,pos.z,Math.atan2(tangent.z,tangent.x));
      for (const s of pair) b.quad('_lines',[-0.39,0.085,s*0.41],[-0.09,0.085,s*0.41],
        [0.49,0.085,0],[0.19,0.085,0]);
    }
  }
  const offsets = paved ? [3,-4,-11,87,165,253,365,374,481,602,708,811,897,1004,1128] : [3,-5,81,180,298,407,515];
  const riders = offsets.map((offset,i) => {
    const model = new T.Group();
    group.add(model);
    const pedal = cyclist(model,paints,i);
    const shade = new T.Mesh(new T.PlaneGeometry(2.5,0.8).rotateX(-Math.PI/2),paints.shadow);
    shade.position.y = 0.021;
    model.add(shade);
    return { offset, model, pedal };
  });
  let epoch;
  return { path, update(time,x,z,night) {
    epoch ??= time;
    let active = false;
    const distance = (time-epoch) * (paved ? 0.0054 : 0.0041);
    for (const { offset, model, pedal } of riders) {
      const d = distance + offset + gateDist;
      const t = (1 + d%length/length) % 1;
      curve.getPointAt(t,pos);
      const r = hypot(pos.x-x,pos.z-z);
      model.visible = !night && r < 100;
      if (!model.visible) continue;
      active = true;
      curve.getTangentAt(t,tangent);
      const a = Math.atan2(tangent.z,tangent.x);
      curve.getTangentAt((t+1.6/length)%1,tangent);
      const bank = 0.43 * (cos(a)*tangent.z - sin(a)*tangent.x);
      orient(model,g,pos.x,pos.z,a,0.076,bank);
      pedal(d * 1.36);
    }
    return active;
  }};
}
