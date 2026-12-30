export const section = {
  title: 'The curved entrance canopy beneath the living wall',
  fa: 'سایبان خمیدهٔ ورودی زیر دیوار سبز',
  // Balad, https://balad.ir/p/اطلس-مال-tehran-nei-hesar-bo-ali_shopping-mall-PA6WKTk59oVjhz/gallery
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377111.jpg', // poi_photo-374958, @marco_polo.ir, threshold and soffit
    'https://cdn.balad.ir/crowd-images/all/original/142850c749d24dc88e3ccaa2aadbbff2-ei_1653111198244.jpg', // poi_photo-970504, planting and mirror strip
    'https://cdn.balad.ir/crowd-images/all/original/4145080c1da6492a8d6e158194059879-image_pickere8fee027-6f1c-4179-a7ec-86e89fd9ed04.jpg' // poi_photo-1883511, adjoining glazing
  ],
  observed: 'A reddish, vertically divided fascia sweeps around the corner under trailing plants. Thin lines of light turn across the dark soffit. Three shallow steps lead back to glass; the stone wall on the uphill side has a stepped dark plinth and a yellow hydrant.',
  estimated: 'The 2021 street view partly hides the entrance behind trees. Timber finish, curve, canopy depth, door divisions and light runs are approximations. The wall is cropped above the first panes of the narrow mirror strip.',
  camera: [-2.5, 1.58, 7.35], target: [0, 2.72, -0.1]
};

export function draw(b) {
  const { sin, cos } = Math;
  let seed = 134;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dark = 'metal:#252933', steel = 'metal:#a1abaa', stone = 'stone:#384250', lamp = 'glow:#fff1ce';
  const lip = x => 1.54 - .017 * (x - .3) ** 2;
  const grade = x => Math.max(0, x - 4) * .105;
  const face = (key, a, c, y, h, za, zc = za) => b.quad(key,
    [a, y, za], [c, y, zc], [c, y+h, zc], [a, y+h, za]);
  // Paving runs level in front of the steps, then climbs past the stone return.
  for (let x = -9; x < 13; x++) {
    const point = (i, z, y) => [x+i, grade(x+i)+y, z];
    function strip(key, z, y, v, h) {
      b.quad(key, point(0,z,y), point(1,z,y), point(1,v,h), point(0,v,h));
    }
    strip('concrete:#5b5e63', 10, -.14, 4.2, -.14);
    strip('stone:#858484', 4.2, -.14, 4.2, .01);
    strip('stone:#c1bdb5', 4.2, .01, 3.98, .01);
    for (let j = 0; j < 8; j++) strip(j < 3 ? 'stone:#757779' : 'stone:#a2a19c', -.82+j*.6, 0, -1.42+j*.6, 0);
    strip('#505458', 3.987, .002, 3.934, .002);
  }
  for (let i = 0; i < 3; i++) {
    const z = 1.12 - i*.34, y = .15*i;
    b.box(stone, 0, y, (z-2)/2, 8, .15, z+2);
    b.box('stone:#76818a', 0, y+.119, z-.035, 8, .033, .1);
    b.box('#202732', 0, y+.092, z+.003, 8, .018, .009);
  }
  b.floor('stone:#28323c', 0, -1.12, 7.97, 1.55, .452);
  for (let i = 0; i < 5; i++) {
    const y = .15+i*.8;
    b.box('stone:#635c59', 4.06, y, -.45, .12, .784, 2.97);
    for (let j = 0; j < 4; j++) {
      const a = 4+1.6*j, c = a+1.6;
      face('stone:#978d82', a, c, y, .786, lip(a)-.26, lip(c)-.26);
      if (!i) face(stone, a, c, 0, .85+j*.19, lip(a)-.225, lip(c)-.225);
    }
  }
  b.box('#302c2e', 4.19, 0, -.45, .19, 4.15, 2.96);
  face('#362f31', 4, 10.4, 0, 4.15, lip(4)-.31, lip(10.4)-.31);

  // Dark glazed recess and the higher bank of reflective panes at left.
  b.box('#15202a', -2.5, 0, -2.68, 13, 9.6, .16);
  for (let i = -9; i < 4; i++) {
    const tall = i < -4, y = tall ? 0 : .45, h = tall ? 9.6 : 4.15;
    const z = i === -1 || i === 0 ? -1.84 : -1.91;
    b.box(dark, i, y, -1.91, .046, h-y, .13);
    for (let j = y; j < h; j += j === y ? 2.2 : 1.5) {
      const pane = tall ? '#445966' : j === y ? '#17242b' : '#40525b';
      face(pane, i, i+1, j, j === y ? 2.2 : 1.5, -2.48);
      face('glass:#88a2aa', i+.016, i+.984, j, j === y ? 2.2 : 1.5, z);
      b.box(dark, i+.5, j, z, 1, .042, .085);
    }
  }
  b.box(dark, 0, 2.61, -1.84, 4, .14, .185);
  b.box('#10171b', 0, 2.59, -1.726, .31, .092, .062);
  b.box(steel, 0, .454, -1.81, 4, .04, .135);
  for (const x of [-3, -1, 1, 3]) {
    b.box('metal:#788587', x, .46, -2.33, .061, 3.64, .1);
    b.disc(lamp, x, -2.23, 3.99, .083, .083, .023, 10);
  }
  // Curved fascia: individual boards, recessed shadow joint, cap and panelled underside.
  const boards = ['wood:#844731','wood:#8b513a','wood:#985d42','wood:#77442e'];
  for (let i = 0; i < 160; i++) {
    const a = -5.6+i*.1, c = a+.1, u = lip(a), v = lip(c);
    face(boards[Math.floor(random()*4)], a, c-.004, 4.17, .595, u, v);
    face(dark, a, c, 4.115, .65, u-.016, v-.016);
    face(steel, a, c, 4.765, .036, u+.018, v+.018);
    b.quad('metal:#505860', [a,4.8,u+.018], [c,4.8,v+.018], [c,4.8,-2.61], [a,4.8,-2.61]);
    b.quad('metal:#46454a', [a,4.115,-2.61], [c,4.115,-2.61], [c,4.115,v], [a,4.115,u]);
    if (i%10 === 0) b.box(dark, a, 4.108, (u-2.6)/2, .012, .008, u+2.6);
  }
  for (const [w,z] of [[6.94,.85],[5.98,.34]]) {
    for (const [key,s,y] of [[dark,.085,4.10],[lamp,.033,4.087]]) {
      for (const x of [-w/2,w/2]) b.box(key, x, y, (z-1.6)/2, s, .016, z+1.6);
      b.box(key, 0, y, z, w+s, .016, s);
    }
  }

  // A two-pane-wide slit in the sloping bands of foliage.
  const greens = ['#1c3629','#25442b','#335332','#4b6630','#667b35','#869337','#a7b24b'];
  const leaf = (x,y,z,s,k) => {
    const d = (random()-.5)*s;
    b.quad(greens[k], [x-s*.56,y,z], [x+d,y-s,z+.05], [x+s*.56,y,z+.02], [x-d,y+s*.42,z-.04]);
  };
  for (let i = 0; i < 50; i++) {
    const a = -5.6+i*.32, c = a+.32, u = lip(a), v = lip(c);
    face('#192922', a, c, 4.8, 4.8, u-.4, v-.4);
    if (i === 33 || i === 37) {
      const end = a+1.262;
      for (let j = 0; j < 3; j++) {
        face(['#868fa1','#8baacd','#7799bf'][j], a, end, 5.44+j*1.39, 1.37, u-.37, lip(end)-.37);
        face('glass:#a3c6e9', a, end, 5.44+j*1.39, 1.37, u-.34, lip(end)-.34);
      }
    }
    for (let j = 0; j < 15; j++) {
      if (i >= 33 && i < 41 && j >= 2) continue;
      const y = 4.8+j*.32;
      const k = Math.round(2+sin(a*1.6-y)*1.3+cos(3*a+y*.8)*.65);
      face(greens[k], a, c, y, .32, u-.18, v-.18);
      for (let n = 0; n < 5; n++) {
        const x = a+random()*.32;
        leaf(x, y+random()*.32, lip(x)-random()*.16, .10+random()*.14, k+Math.floor(random()*3));
      }
    }
    if (random() < .28) for (let n = 0; n < 9; n++) leaf(a+.05*sin(n),4.97-n*.058,u+.07,.11,2+n%4);
  }

  // Clipped shrubs at the low parapet; pollarded trees with whitewashed trunks.
  b.box(stone, -5.94, 0, 1.01, 5.3, .92, 1.28);
  b.box('stone:#798088', -5.94, .92, 1.01, 5.38, .055, 1.35);
  for (const [x,y,z] of [[-3.74,.96,1],[-3.12,0,2.25],[-4.18,0,2.25],[-5.24,0,2.25]]) {
    b.lathe(greens[2], x,z,y, [[.18,0],[.32,.16],[.33,1],[.25,1.19],[.01,1.23]], 9);
    for (let n=0; n<50; n++) leaf(x+.29*cos(n),y+.09+random()*1.08,z+.29*sin(n),.093,2+n%4);
  }
  for (const [x,z,r,lean] of [[-4.55,3,1.15,-.6],[3.3,2,.81,-.43],[5.55,1.8,1.1,-.38]]) {
    const y = grade(x), fork = [x+lean*.2, y+1.65, z];
    b.box(stone, x, y-.06, z, 1.26, .26, 1.05);
    b.floor('#33302a', x, z, 1.13, .92, y+.203);
    b.rod('plaster:#e7e4d7', [x,y+.18,z], fork, .144, .103);
    for (let i=0; i<5; i++) {
      const t = i*2.4, crown = [x+lean+r*.61*cos(t), y+1.68+r*(2.32+random()), z+.51*sin(t)];
      const elbow = [fork[0]+r*.3*cos(t), y+2.13, z+.24*sin(t)];
      b.rod('wood:#594f45', fork, elbow, .079, .062);
      b.rod('wood:#625a4f', elbow, crown, .067, .022);
      b.ball(greens[1+i%3], ...crown, r*.61,r*.74,r*.54,7);
      for (let n=0; n<58; n++) leaf(crown[0]+r*.56*cos(n),crown[1]+(random()-.44)*r*1.3,crown[2]+r*.5*sin(n),r*.16,2+n%4);
    }
  }
  const yellow = 'metal:#f2bb1a', y = grade(6.7);
  b.lathe(yellow,6.7,1.28,y, [[.145,0],[.145,.07],[.09,.1],[.09,.53],[.148,.55],[.148,.59],[.12,.6],[.085,.69],[.01,.71]],12);
  for (const s of [-1,1]) b.rod(yellow,[6.7,y+.43,1.28],[6.7+s*.18,y+.43,1.28],.084,.069,8);
}
