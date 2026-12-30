export const section = {
  title: 'Milad Noor · gold letters behind the night lights',
  fa: 'حروف طلایی میلاد نور در نورپردازی شب',
  photos: [
    'https://www.flytoday.ir/blog/wp-content/uploads/2023/09/Best-malls-in-Tehran5.jpg',
    'https://media.karnaval.ir/uploads/2019/03/PsuAktr5jGZdrC9u-1551866706111.jpg',
    'https://bamkok.ir/blog/wp-content/uploads/2023/07/Milad-Noor-shopping-center-04.jpg',
  ],
  observed: 'The Flytoday night view shows paired amber lines and thinner green lines crossing the gold Persian name. Two bands of warm windows sit above it. MILAD runs down the angled left face; Bank Tejarat is on the dark fascia below.',
  estimated: 'The panel grid and letter outlines follow the daylight view. Metre scale, letter returns, light supports, reflections and the depth of the shop windows are approximate. This study shows the strip lighting, not the separate blue dot installation in Bamkok 04.',
  camera: [10, 9, 29], target: [1, 18, 0],
};

export function draw(b, sign) {
  const joint = 'metal:#08171c', trim = 'metal:#405456', dark = 'metal:#201f24';
  // Panel coordinates count right and down from the head of the sign wall.
  const p = (u, v, d = 0) => u < 0
    ? [-17.5 + (u + d) * Math.SQRT1_2, 34 - v, (d - u) * Math.SQRT1_2]
    : u > 43 ? [25.5 + d, 34 - v, 43 - u] : [u - 17.5, 34 - v, d];
  const plate = (k, u, v, w, h, d) => b.quad(k, p(u,v,d), p(u,v+h,d), p(u+w,v+h,d), p(u+w,v,d));
  const jade = ['#102326','#132c2c','#193836','#1f4641','#29594f','#36726a','#4a9283','#70b8aa'];
  b.box(joint, 3.98, 0, -4.02, 42.96, 34, 7.96);
  plate(joint, -6, 0, 6, 34, -.04);
  for (let u = -6; u < 51; u++) {
    const height = u < 0 ? 34 : 29;
    for (let v = 0; v < height; v++) {
      if (v >= 2 && v < 5 && ((u >= 2 && u < 16) || (u >= 19 && u < 33))) continue;
      const pool = (x,y) => Math.exp(-((u-x)**2 / 17 + (v-y)**2 / 48));
      const wash = 6 * pool(8,1) + 4 * pool(-4,1) + 6 * pool(47,1) + 4 * pool(48,28);
      const tone = Math.min(7, Math.floor(wash + (u < 0 ? 2 : .45) + ((u+7)*7+v*3)%11/12));
      plate('metal:' + jade[tone], u+.014, v+.018, .972, .968, 0);
      b.quad('metal:' + jade[Math.min(tone+1,7)], p(u+.014,v+.018), p(u+.986,v+.018),
        p(u+.986,v+.006,-.022), p(u+.014,v+.006,-.022));
    }
    b.rod(trim, p(u,0), p(u+1,0), .055, .055, 4);
  }
  // Two recessed, two-light clerestories, with unequal light behind the glass.
  const lamps = ['#f0904e','#ffb96c','#b8442a','#ffde93','#de613a','#87412f','#ffc988'];
  for (const start of [2,19]) {
    for (const v of [2,3.5,5]) b.box(joint, start-10.5, 33.935-v, .035, 14.15, .13, .18);
    for (let j = 0; j <= 14; j++) {
      const u = start+j;
      b.box(joint, u-17.5, 29, .038, .103, 3, .15);
      if (j === 14) break;
      for (let row = 0; row < 2; row++) {
        const v = 2+row*1.5;
        plate('glow:' + lamps[(j*3+row+start)%7], u+.05,v+.05,.9,1.4,-.01);
        plate('glass:#b68d74', u+.05,v+.05,.9,1.4,.04);
        plate('metal:#76675c', u+.08,v+.06,.028,1.38,.05);
      }
    }
  }

  // Form the rounded channel letters in panel units. Horizontal bands between
  // successive contour heights leave true openings through the meem and waw.
  function letter(outline, hole = []) {
    const edges = [], levels = new Set();
    for (const loop of [outline, hole]) {
      const rim = loop.flatMap(([x,y,r], i) => {
        if (!r) return [[x,y]];
        const [a,c] = loop.at(i-1), [e,f] = loop[(i+1)%loop.length];
        const sample = (t) => [x+r*((1-t)**2*Math.sign(a-x)+t*t*Math.sign(e-x)),
          y+r*((1-t)**2*Math.sign(c-y)+t*t*Math.sign(f-y))];
        return [0,.2,.4,.6,.8,1].map(sample);
      });
      for (let i = 0; i < rim.length; i++) {
        const [x,y] = rim[i], [a,c] = rim[(i+1)%rim.length];
        if (x === a && y === c) continue;
        b.quad('metal:#855228', p(x,y,.035), p(a,c,.035), p(a,c,.176), p(x,y,.176));
        levels.add(y);
        if (y !== c) edges.push({lo:Math.min(y,c), hi:Math.max(y,c), at:v=>x+(a-x)*(v-y)/(c-y)});
      }
    }
    const rows = [...levels].sort((a,c)=>a-c);
    for (let i = 1; i < rows.length; i++) {
      const t = rows[i-1], h = rows[i], mid = (t+h)/2;
      if (h-t < .00001) continue;
      const cuts = edges.filter(e=>e.lo<mid && e.hi>mid).sort((a,c)=>a.at(mid)-c.at(mid));
      for (let j = 0; j < cuts.length; j += 2) {
        const l = cuts[j].at, r = cuts[j+1].at;
        const strip = (k,d,x,y) => b.quad(k, p(l(t)+x,t+y,d), p(l(h)+x,h+y,d),
          p(r(h)+x,h+y,d), p(r(t)+x,t+y,d));
        strip('#071b1b',.012,.075,.15);
        strip('metal:#d4a25a',.176,0,0);
      }
    }
  }
  const square = (u,v,r=0) => [[u,v,r],[u+1,v,r],[u+1,v+1,r],[u,v+1,r]];
  // میلاد — the long baseline and the paired square dots are part of the mark.
  letter([[5,9,.98],[8,9,1],[8,12,1],[5,12,.98],[5,11],[7,11],[7,10],[5,10]]);
  letter([[9,8,.49],[10,8,.49],[10,10.6],[11,10.6],[11,8,.49],[12,8,.49],[12,12,1],[9,12,1]]);
  letter([[12,10.6],[24,10.6],[24,9,.49],[25,9,.49],[25,12,1],[12,12]]);
  letter([[25,10.6],[27,10.6],[27,9,1],[30,9,1],[30,12,1],[28,12],[28,11],[28,12,1],[25,12]], square(28,10,.5));
  for (const x of [23,25]) letter(square(x,13));
  // نور
  letter([[13,16,.49],[14,16,.49],[14,21,1],[12,21,.98],[12,20],[13,20]]);
  letter([[15,16,1],[18,16,1],[18,17.6],[20,17.6],[20,16,.49],[21,16,.49],
    [21,19,1],[18,19],[18,21,1],[15,21,.98],[15,20],[17,20],[17,19],[15,19,1]], square(16,17,.5));
  letter(square(19,14));
  // The return reads downwards, one block capital per four courses.
  letter([[-4.6,7],[-4.6,4],[-3.5,4],[-3,5.25],[-2.5,4],[-1.4,4],[-1.4,7],[-2.37,7],
    [-2.37,5.68],[-3,7],[-3.63,5.68],[-3.63,7]]);
  letter([[-3.5,8],[-2.5,8],[-2.5,11],[-3.5,11]]);
  letter([[-4.4,12],[-3.35,12],[-3.35,14.1],[-1.6,14.1],[-1.6,15],[-4.4,15]]);
  letter([[-4.65,19],[-3.58,16],[-2.42,16],[-1.35,19],[-2.42,19],[-2.56,18.53],[-3.44,18.53],[-3.58,19]],
    [[-3.25,17.85],[-3,16.98],[-2.75,17.85]]);
  letter([[-4.5,20],[-1.5,20,1.4],[-1.5,23,1.4],[-4.5,23]],
    [[-3.45,20.86],[-2.55,20.86,.63],[-2.55,22.14,.63],[-3.45,22.14]]);

  // The strings stand clear of both the faces and the window mullions.
  for (const u of [-4,-2,1,3,7,9,11,13,15,17,21,23,25,29,31,33,37,39,46,49]) {
    const amber = [1,7,9,15,17,23,25,31,33,39,46,49].includes(u), end = u < 0 ? 33.85 : 28.9;
    const width = amber ? .104 : .075;
    for (const v of [.1,5.5,12.5,19.5,25,end]) {
      b.rod(trim,p(u,v),p(u,v,.31),.033,.033,5);
      b.rod(dark,p(u,v-.07,.31),p(u,v+.07,.31),width*.71,width*.71,6);
    }
    plate(amber ? '#c26929' : '#126549', u-width*.78,.08,width*1.56,end-.08,.294);
    plate(amber ? 'glow:#ffb13a' : 'glow:#39da8c', u-width/2,.08,width,end-.08,.31);
    plate(amber ? 'glow:#ffebb0' : 'glow:#a0fbdc', u-width*.22,.08,width*.44,end-.08,.323);
  }
  for (const u of [-4,8,47]) {
    b.rod(trim,p(u,.05),p(u,.05,.74),.052);
    b.rod(dark,p(u,0,.72),p(u,.28,.61),.16,.31,12);
    b.rod('glow:#e3ffff',p(u,.28,.61),p(u,.31,.6),.28,.28,12);
  }

  // Lower ribbon of dark cladding over bright, deeply framed glazing.
  b.box('metal:#42373a',4,3,.18,43,2,.75);
  b.box(trim,4,4.96,.21,43,.07,.87);
  b.box(joint,4,2.88,.18,43,.12,.8);
  for (let j = 0; j < 20; j++) {
    const x = -17.5+(j+.5)*2.15;
    b.box(joint,x-1.04,0,.09,.095,2.9,.26);
    b.box('metal:#5b5352',x-1.04,3,.56,.026,1.97,.018);
    b.box(j<4 ? '#554c3e' : ['glow:#fff2cf','glow:#e7f9ff','glow:#ffe1ae'][j%3],x,.21,.01,2.06,2.6,.035);
    b.box('glass:#7b9da3',x,.18,.18,2.04,2.64,.025);
    for (const y of [.13,2.27]) b.box(trim,x,y,.21,2.08,.063,.07);
  }
  for (const x of [-14,-8,-2,4,10,24.5]) {
    b.box(dark,x,4.77,.67,.42,.14,.29);
    b.disc('glow:#ffe6aa',x,.7,4.735,.164,.1,.041,10);
  }
  b.box('metal:#253e44',19,3.14,.62,6.6,1.66,.14);
  sign(19.45,3.98,.705,5.2,1.47,'بانک تجارت','TEJARAT','transparent','#f2fff7');
  for (let j=0; j<3; j++) b.box('glow:#d7f4ff',16.43,3.63+j*.25,.717,.64-.1*j,.16,.046);
  b.box('stone:#393a3b',4,0,.12,43,.16,.56);
  b.floor('stone:#686862',2,2.6,49,7,0);
  b.floor('stone:#272828',4,.53,43,.28,.008);
  b.box('stone:#414748',2,-.55,6.04,49,.55,.25);
}
