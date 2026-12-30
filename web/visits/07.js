// Eshratabad already stands in the cultural district. This neighbouring Qajar
// garden house follows the 17.50 × 16.22 m plan at https://fa.wikipedia.org/wiki/خانه_ظهیرالاسلام
// https://www.mehrnews.com/news/3709205/خانه-ظهیرالاسلام-امسال-به-بهره-برداری-می-رسد
// OSM way 686363080; centre on the scene.pack roof, just NW of the garden pin.
// The intact roof, joinery, colours and planting are a restoration impression.
export const site = {
  name: 'Zahir-ol-Eslam House', fa: 'خانه ظهیرالاسلام', kind: 'landmark', tour: 'History',
  x: 2886, z: 25, angle: .022, level: true,
  arrival: [-3.1, 25.4, .144], aim: [0, 6],
  caption: 'Hedayat Street · Three stone staircases lead up to a Qajar garden house with an oval fanlight.',
  aliases: 'Zahir al-Islam Mansion Zahir ol Eslam Zahiroleslam Sardar Tonekaboni خانه تاریخی ظهیرالاسلام',
  lots: [[0, 0, 9.5, 9.5]],
  solids: [[0, 0, 8.86, 8.2], [0, -9.35, 3.65, 1.4], [0, 9, 1.65, 1],
    [0, 16, 2.08, 2.08], [0, 16, 2.64, 1.25], [0, 16, 1.25, 2.64], [5.4, 16.4, 1.3, .25],
    ...[-1, 1].flatMap(s => [[9.4*s, 0, .7, 1.86], [5.4*s, -8.74, 1.9, .68],
      [7.15*s, 9.47, 1.21, 1.44], [9.6*s, 15, 1.28, 2.95]])],
};

const both = [-1, 1];
const panes = ['teal', 'goldLight', 'enamelBlue', 'rose', 'jade', 'cobalt'];
const frontLights = [-7.15, -4.74, -2.59, 0, 2.59, 4.74, 7.15];
// From the front corner to the rear stair hall: x, z, offsets of lights
// on the following edge. Reflect the plan, reversing the edge order.
const side = [
  [8.75, 8.1, [-1.28, 1.28]], [8.75, 2.1], [10, .85], [10, -.85], [8.75, -2.1],
  [8.75, -8.1, []], [7.2, -8.1], [5.95, -9.35], [3.55, -9.35, []], [3.55, -10.7, [-2, 2]],
];
const plan = side.concat(side.map(([x,z], i) => [-x,z,i ? side[i-1][2] : frontLights]).reverse());
const directions = plan.map(([x,z], i) => {
  const [X,Z] = plan[(i+1)%plan.length];
  return Math.atan2(Z-z, X-x);
});
const mitres = directions.map((v, i) => Math.tan((directions.at(i-1) - v)/2));

// Each straight run of wall has its own outward normal, including the little
// 45-degree returns of the projecting, three-light bays.
function face(b, i) {
  const next = (i+1)%plan.length;
  const [x,z,openings = [0]] = plan[i], [X,Z] = plan[next], front = openings === frontLights;
  const w = Math.hypot(X-x, Z-z), c = (X-x)/w, s = (Z-z)/w;
  const p = (u, y, d) => [(x+X)/2 + u*c - d*s, y, (z+Z)/2 + u*s + d*c];
  const panel = (key, u, y, a, h, d) => b.quad(key,
    p(u-a/2,y,d), p(u+a/2,y,d), p(u+a/2,y+h,d), p(u-a/2,y+h,d));
  const band = (key, y, h, d) => {
    const l = -w/2 - d*mitres[i], r = w/2 + d*mitres[next];
    panel(key, (l+r)/2, y, r-l, h, d);
    for (const v of [y,y+h]) b.quad(key, p(-w/2,v,0), p(w/2,v,0), p(r,v,d), p(l,v,d));
  };
  panel('brick', 0, -2.2, w, 8.57, 0);
  band('cast', -.85, 1.06, .04);
  band('earth', 1.28, .09, .07);
  band('stoneRose', 1.37, .1, .12);
  band('earth', 5.94, .17, .08);
  band('stoneRose', 6.11, .13, .18);
  band('umber', 6.24, .13, .24);
  for (let i = .17; i < w; i += .32) panel('stoneRose', i-w/2, 5.95, .15, .16, .11);
  // Folded sheet roof converging under the square lantern.
  const a = p(-w/2, 6.37, 0), e = p(w/2, 6.37, 0);
  const hip = ([u,,v]) => [u*.16, 7.59, v*.16];
  b.quad('metal', a, e, hip(e), hip(a));
  b.rod('slate', a, hip(a), .055, .045, 5);

  // Splayed brick voussoirs, a pale plaster fillet and radial coloured panes.
  function fan(u, y, r, h, oval = false) {
    const n = oval ? 24 : 10, step = Math.PI*(oval ? 2 : 1)/n;
    const pt = (i, k, d, f = 1) => p(u + (r*f+k)*Math.cos(i*step), y + (h*f+k)*Math.sin(i*step), d);
    for (let i = 0; i < n; i++) {
      b.quad(i%2 ? 'stoneRose' : 'brick', pt(i,.22,.07), pt(i+1,.22,.07),
        pt(i+1,.09,.11), pt(i,.09,.11));
      b.quad('ivory', pt(i,.09,.11), pt(i+1,.09,.11), pt(i+1,0,.065), pt(i,0,.065));
      b.quad('umber', pt(i,0,.035), pt(i+1,0,.035), pt(i+1,0,.035,.09), pt(i,0,.035,.09));
      b.quad(panes[Math.min(i,n-i-1)%6], pt(i+.07,0,.05), pt(i+.93,0,.05),
        pt(i+.93,0,.05,.12), pt(i+.07,0,.05,.12));
      if (front) b.quad('bronze', pt(i,.025,.062,.5), pt(i+1,.025,.062,.5),
        pt(i+1,0,.062,.5), pt(i,0,.062,.5));
    }
    panel('goldLight', u, y-.075, .15, .15, .078);
    panel('ivory', u, y+h+.055, .17, .22, .128);
  }
  for (const u of openings) {
    const entry = front && u === 0, door = entry || (front && Math.abs(u)>6);
    const r = entry ? .91 : Math.min(w*.31, door ? .79 : .68);
    const sill = entry ? .6 : door ? 1.45 : 2.26, top = entry ? 2.92 : 4.57;
    const depth = entry ? .13 : 0;
    panel('stoneRose', u, 1.48, 2*r+.57, 4.42, .015);
    panel('umber', u, sill-.04, 2*r+.18, top-sill+.11, depth+.045);
    if (front) {
      // Plaster lintels over lozenge panels, with a turquoise centre tile.
      b.box('earth', u, 5.44, 8.17, 1.63, .31, .12);
      b.box('ivory', u, 5.75, 8.2, 1.78, .08, .2);
      for (let j = -2; j <= 2; j++) {
        const a = u+j*.3;
        b.quad(j ? 'stoneRose' : 'jade', p(a-.14,5.6,.14), p(a,5.48,.14),
          p(a+.14,5.6,.14), p(a,5.72,.14));
      }
      if (!door) b.box('carved', u, 2.1, 8.23, 1.78, .14, .33);
    }
    for (const k of both) {
      if (front) b.box('carved', u+k*(r+.11), sill, 8.17+depth/2, .1, top-sill, .19+depth);
      else panel('ivory', u+k*(r+.09), sill, .085, top-sill, .077);
      panel(door?'earth':'glass', u+k*r/2, sill+.1, r-.11, top-sill-.2, depth+.055);
      if (door) {
        for (const v of (entry ? [.25,1.22] : [.21,1.16,2.11])) {
          panel('bronze', u+k*r/2, sill+v, r-.22, .79, depth+.07);
          panel('umber', u+k*r/2, sill+v+.055, r-.32, .68, depth+.078);
        }
        b.ball('bronze', u+k*.13, sill+1.07, 8.23+depth, .07, .09, .065, 6);
      } else {
        panel('bronze', u+k*r/2, sill+.1, .04, top-sill-.2, .069);
        for (let j = 0; j < 3; j++) panel('teal', u+k*r/2, sill+.12+j*.19, r-.13, .13, .073);
        panel('goldLight', u+k*r/2, top-.34, r-.14, .21, .078);
      }
    }
    if (entry) {
      b.box('carved', 0, top, 8.26, 2.35, .18, .37);
      fan(0, 4.39, .49, .72, true);
    } else fan(u, top, r, .53);
    if (!door) {
      if (!front) panel('ivory', u, sill-.14, 2*r+.39, .12, .13);
      panel('earth', u, top-.42, 2*r+.14, .065, .085);
      panel('umber', u, .13, 2*r, .93, .06);
      for (let i = -2; i <= 2; i++) panel('glass', u+i*r*.38, .2, r*.31, .75-.045*i*i, .066);
    }
  }
}

export function draw(b, sign) {
  for (let i = 0; i < plan.length; i++) face(b, i);
  for (const s of both) {
    // Brick pilasters, stepped capitals and a line of recessed mortar joints.
    for (const u of [1.52, 3.67, 5.86, 8.44]) {
      b.box('brick', s*u, .21, 8.16, .44, 5.63, .21);
      for (let j = 0; j < 34; j++) b.wall('stoneRose', [s*u-.22,8.27], [s*u+.22,8.27], .28+j*.16, .014);
      b.box('stoneRose', s*u, 5.71, 8.18, .58, .2, .32);
      b.box('earth', s*u, 5.91, 8.18, .68, .09, .39);
    }
    b.box('stoneRose', s*1.41, -.5, 9.06, .31, 1.24, 1.91);
    b.lathe('bronze', s*1.41, 9.76, .73, [[.24,0],[.22,.13],[.12,.28],[.15,.42]], 8);
    b.ball('light', s*1.41, 1.28, 9.76, .16, .2, .16, 7);
  }
  for (const s of [-1, 0, 1]) {
    const n = s ? 10 : 5, h = s ? 1.45 : .6;
    for (let i = 0; i < n; i++) {
      const y = h - i*.165, w = s ? 2.1 : 2.18+.08*i, z = 8.32+i*.27;
      b.box('cast', s*7.15, -1, z, w, 1+y, .28);
      b.box('carved', s*7.15, y-.055, z, w+.05, .06, .32);
    }
  }
  b.box('brick', 0, 7.27, 0, 3.64, 2.06, 3.64);
  b.box('stoneRose', 0, 8.35, 0, 3.8, .14, 3.8);
  b.box('slate', 0, 9.3, 0, 4, .15, 4);
  for (const s of both) {
    for (let i = -3; i <= 3; i++) {
      b.box('glass', i*.43, 8.49, 1.82*s, .33, .68, .05);
      b.box('glass', 1.82*s, 8.49, i*.43, .05, .68, .33);
    }
    b.quad('slate', [-2,9.45,2*s],[2,9.45,2*s],[.08,10.32,.08*s],[-.08,10.32,.08*s]);
    b.quad('metal', [2*s,9.45,-2],[2*s,9.45,2],[.08*s,10.32,.08],[.08*s,10.32,-.08]);
  }
  b.lathe('bronze', 0, 0, 10.3, [[.14,0],[.09,.18],[0,.49]], 8);

  // A level house and pool; the paving falls gently south with the garden.
  const ground = (x,z) => .012*x - .022*z + .06;
  function path(key, x,z,w,d, lift = 0) {
    const pt = (u,v) => [u,ground(u,v)+lift,v];
    const corners = [pt(x-w/2,z+d/2), pt(x+w/2,z+d/2), pt(x+w/2,z-d/2), pt(x-w/2,z-d/2)];
    if (lift) return b.quad(key, ...corners);
    b.quad(key, ...corners, w/4, d/4);
    corners.forEach((v, i) => {
      const a = corners[(i+1)%4];
      b.quad('cast', v, a, [a[0],-1,a[2]], [v[0],-1,v[2]]);
    });
  }
  path('pavers', 0, 17.1, 22.8, 18.2);
  for (const s of both) {
    path('stoneRose', 6.1*s, 17.2, .24, 18, .014);
    path('ivory', 6.32*s, 17.2, .08, 18, .016);
    path('lampPool', 1.41*s, 10.74, 5, 5, .042);
    b.box('stoneRose', 9.6*s, -1, 15, 2.56, 1.08, 5.9);
    b.box('leaf', 9.6*s, .07, 15, 2.31, .1, 5.65);
    b.tree(9.6*s, 13.1, 6.95, 'cypress', .17);
    b.tree(12.85*s, -3.8, 10.5, 'cedar', .1);
    b.flowerBed(9.6*s, 16, .96, 1.34, 'rose');
  }
  b.disc('cast', 0,16,-1, 2.62,2.62,1.05, 32);
  b.disc('poolTile', 0,16,.049, 2.43,2.43,.018, 32);
  b.ring('ivory', 0,16,.078, 2.65,2.65,.24, 32);
  b.ring('jade', 0,16,.07, 2.37,2.37,.055, 32);
  for (const r of [.32,.51,.76]) b.ring('spray', 0,16,.077, r,r,.018, 20);
  b.lathe('spray', 0,16,.07, [[.051,0],[.032,.5],[.09,.58],[.18,.44],[.28,0]], 10);
  b.box('patina', 5.4, -.8, 16.4, 2.53, 1.02, .44);
  b.box('bronze', 5.4, .16, 16.4, 2.6, .91, .21);
  sign(5.4, .62, 16.52, 2.48, .8, site.fa, site.name, '#143c43', '#fff1c8');
}
