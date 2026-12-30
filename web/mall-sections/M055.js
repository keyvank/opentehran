// SeeIran, مرکز خرید مگامال تهران, plates 146685–6. Aparat stills:
// kara_behdis_barman /v/m70i786 (stack), parseled.com /v/qwpv208 (foot).
export const section = {
  title: 'Twin escalators at the red landing', fa: 'پله‌برقی‌های دوقلو در پاگرد قرمز',
  photos: [
    'https://seeiran.ir/wp-content/uploads/2017/11/مرکز-خرید-مگامال-تهران2.jpg',
    'https://seeiran.ir/wp-content/uploads/2017/11/مرکز-خرید-مگامال-تهران3.jpg',
    'https://static.cdn.asset.aparat.com/avt/49551244-1978-l__7787.jpg',
    'https://static.cdn.asset.aparat.com/avt/65869603-7337-l__9055.jpg',
    'https://seeiran.ir/wp-content/uploads/2026/12/مگامال2.webp',
  ],
  observed: 'At the curved end of the atrium, pairs of dark escalators stack between ringed cream columns. Red floor lines frame the common landing; the next gallery has yellow inlays. Glass guards have metal fins and several thin rails.',
  estimated: 'One flight isolated. Rise, step count, comb plates, handrail returns and the rear shop recesses are estimates from distant views. No separate fixed stair or legible shop name at this landing was visible.',
  camera: [-0.74, 1.65, 10.85], target: [0.07, 1.93, 2.2],
};

export function draw(b) {
  const H = 5.04, sides = [-1, 1], steel = 'metal:#b0b6b8', rim = 'metal:#e4e0d5',
    graphite = 'metal:#51585d', black = '#202129', glass = 'glass:#92bdc3',
    ivory = 'stone:#ecdfcd', white = 'plaster:#f5efe5', tile = 'tile:#efece4';

  // The head and foot flatten out before the combs. The skirts round off
  // slightly sooner than the step train; the same path carries the belt.
  const low = [[5.52,0],[4.72,0],[4.32,.055],[3.96,.21],[2.64,.98],[1.32,1.75]];
  const slope = [...low, [0,H/2], ...low.slice().reverse().map(([z,y]) => [-z,H-y])];
  for (const c of [-.805,.805]) {
    for (let i = -2; i <= 26; i++) {
      const z = (12-i)*.36, y = .012 + .21*Math.min(24,Math.max(0,i));
      const face = (key,x,w,h) => b.quad(key,[x-w/2,y-h,z+.18],[x+w/2,y-h,z+.18],
        [x+w/2,y,z+.18],[x-w/2,y,z+.18]);
      b.floor('#33373c',c,z,1.02,.36,y);
      if (i > 0 && i <= 24) face(graphite,c,1.02,.21);
      for (let j = -8; j <= 8; j++) {
        const x = c + j*.059;
        b.floor('#575e62',x,z,.014,.348,y+.002);
        if (i > 0 && i <= 24) b.quad('#31353a',[x,y-.196,z+.182],[x+.014,y-.196,z+.182],
          [x+.014,y-.018,z+.182],[x,y-.018,z+.182]);
      }
      b.floor(steel,c,z+.168,1.02,.017,y+.003);
    }
    for (const end of sides) {
      const y = end > 0 ? 0 : H;
      b.box(graphite,c,y+.003,5.89*end,1.58,.01,1.34);
      b.floor(steel,c,5.89*end,1.53,1.28,y+.015);
      for (let j = -12; j <= 12; j++) {
        b.floor(graphite,c+.059*j,5.92*end,.008,1.16,y+.018);
        b.floor('metal:#cdb375',c+.04*j,5.23*end,.023,.103,y+.019);
      }
      for (const z of [5.29,5.86,6.45]) b.floor(graphite,c,z*end,1.52,.012,y+.02);
    }
    for (const s of sides) {
      const u = c+s*.644, belt = slope.map(([z,y]) => [z,y+1.01]);
      for (let i = 1; i < slope.length; i++) {
        const p = ([z,y],x,h) => [c+s*x,y+h,z], a = slope[i-1], d = slope[i];
        const strip = (m,x,h,X,k) => b.quad(m,p(a,x,h),p(d,x,h),p(d,X,k),p(a,X,k));
        strip(graphite,0,-.76,.735,-.76);
        strip(steel,.735,-.76,.785,-.69);
        strip(i%2 ? 'metal:#a1a7aa' : 'metal:#a8adaf',.785,-.69,.785,.145);
        strip(rim,.785,.145,.756,.19);
        strip(steel,.756,.19,.511,.19);
        strip(graphite,.511,.19,.511,-.14);
        strip(black,.511,-.14,0,-.14);
        strip(glass,.644,.19,.644,1.01);
        strip(rim,.654,.19,.654,.232);
        if (i > 1) b.quad(graphite,p(a,.787,-.68),p(a,.787,.14),
          p(a,.787,.14).map((v,j) => j === 2 ? v+.009 : v),p(a,.787,-.68).map((v,j) => j === 2 ? v+.009 : v));
      }
      for (const end of sides) {
        const y = end > 0 ? 0 : H;
        b.box(steel,u,y+.014,5.56*end,.28,.234,.32);
        b.box(black,u,y+.204,5.598*end,.132,.122,.115);
        b.box(graphite,u,y+.052,5.724*end,.153,.104,.012);
        b.rod('glow:#86e3af',[u,y+.104,5.73*end],[u,y+.104,5.74*end],.029,.029,10);
        let last = [u,y+1.01,5.52*end];
        for (let j = 1; j <= 12; j++) {
          const a = j*Math.PI/12, z = (5.52+.37*Math.sin(a))*end, h = y+.64+.37*Math.cos(a);
          const centre = [u,y+.64,5.52*end], next = [u,h,z];
          b.quad(glass,centre,last,next,centre);
          if (end > 0) belt.unshift([z,h]); else belt.push([z,h]);
          last = next;
        }
      }
      // Continuous flanged rubber profile around both semicircular newels.
      const profile = [[-.028,-.036],[.028,-.036],[.028,-.016],[.045,-.016],[.045,.012],
        [.033,.025],[-.033,.025],[-.045,.012],[-.045,-.016],[-.028,-.016]];
      let prev;
      belt.forEach(([z,y],i) => {
        const a = belt[Math.max(0,i-1)], d = belt[Math.min(belt.length-1,i+1)];
        const t = Math.atan2(d[1]-a[1],a[0]-d[0]);
        const ring = profile.map(([x,r]) => [u+x,y+r*Math.cos(t),z+r*Math.sin(t)]);
        if (prev) ring.forEach((v,j) => {
          const k = (j+1)%ring.length;
          b.quad(j<2 || j===9 ? rim : black,prev[j],prev[k],ring[k],v);
        });
        prev = ring;
      });
    }
  }

  // Real void through the upper slab, with glazed returns to the newels.
  b.box(tile,0,-.25,0,19,.25,24);
  b.box(white,0,H+3.84,0,19,.24,24);
  for (const [x,z,w,d] of [[-5.7,0,7.6,24],[5.7,0,7.6,24],[0,7.7,3.8,8.6],[0,-8.7,3.8,6.6]]) {
    b.box(white,x,3.84,z,w,1.19,d);
    b.floor(tile,x,z,w,d,H);
  }
  function guard(x,z,dx,dz,count) {
    const p = (t,h,r=0) => [x+dx*t+Math.sign(dz)*r,H+h,z+dz*t-Math.sign(dx)*r];
    for (const h of [.84,.935,1.05]) b.rod(steel,p(0,h),p(1,h),h>1?.036:.013);
    for (let i = 0; i <= count; i++) {
      const t = i/count;
      if (i) b.quad(glass,p(t-1/count,.07),p(t,.07),p(t,.82),p(t-1/count,.82));
      b.rod(graphite,p(t,0),p(t,.71),.038,.031,6);
      b.rod(steel,p(t,.71),p(t,1.06,.062),.031,.023,6);
      b.disc(steel,x+t*dx,z+t*dz,H,.084,.084,.04,8);
    }
  }
  guard(-1.83,3.47,3.66,0,3);
  for (const s of sides) guard(1.94*s,-5.43,0,8.9,7);

  for (const y of [0,H]) {
    const dir = y ? -1 : 1, line = y ? '#e5da4d' : '#cf343a';
    b.floor(line,0,dir*6.79,4.14,.42,y+.005);
    for (const s of sides) {
      b.floor(line,dir*s*1.83,dir*5.04,.48,3.08,y+.005);
      for (const z of [-5.4,-1.8,1.8,5.4,9]) b.floor(line,s*5.83,z,6.98,.25,y+.005);
      for (const z of [-1.6,6.48]) {
        const x = s*4.03;
        b.disc(ivory,x,z,y,.56,.56,3.84,24);
        b.lathe(steel,x,z,y,[[.6,0],[.6,.105],[.56,.127]],20);
        for (const h of [.21,.34,2.93,3.1]) b.lathe(steel,x,z,y+h,[[.567,0],[.567,.043]],24);
        b.lathe('#b8aa99',x,z,y+3.79,[[.56,0],[.62,.05]],24);
      }
      // Recessed glazing and alternating pale linings beyond the piers.
      b.box(white,9.42*s,y,0,.16,3.84,24);
      b.box(ivory,9.27*s,y,0,.14,.18,24);
      for (let j = -3; j < 4; j++) {
        const z = j*3;
        b.box(j%2 ? 'metal:#938c81' : ivory,9.22*s,y+.18,z,.14,2.86,2.98);
        b.box(rim,8.67*s,y,z-1.5,.075,3.2,.068);
        b.quad(glass,[8.67*s,y,z-1.5],[8.67*s,y,z+1.5],[8.67*s,y+3.2,z+1.5],[8.67*s,y+3.2,z-1.5]);
        b.box('glow:#ffdfad',8.9*s,y+3,z,.05,.052,2.9);
      }
      b.box(white,8.98*s,y+3.15,0,.77,.69,24);
    }
    b.box('stone:#b9ab98',0,y,-11.88,19,3.84,.24);
    for (let j = -5; j <= 5; j++) {
      const x = j*1.58;
      b.box(j%3 ? ivory : 'metal:#796f67',x,y+.1,-11.57,1.56,3.1,.24);
      b.box(steel,x-.79,y,-10.98,.052,3.33,.06);
      b.quad(glass,[x-.79,y,-11],[x+.79,y,-11],[x+.79,y+3.32,-11],[x-.79,y+3.32,-11]);
      b.box('glow:#ffe6bb',x,y+3.2,-11.28,1.5,.038,.06);
    }
    b.box(white,0,y+3.3,-11.36,19,.54,.88);
    for (const x of [-6.4,-2.62,0,2.62,6.4]) for (const z of [-8,-4.5,-1,2.5,6,9.5]) {
      if (!y && !x && z > -5.4 && z < 3.4) continue;
      b.lathe(steel,x,z,y+3.81,[[.153,.03],[.133,0],[.098,0]],10);
      b.disc('glow:#fff3dc',x,z,y+3.814,.102,.102,.015,10);
    }
  }
}
