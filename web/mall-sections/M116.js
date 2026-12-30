export const section = {
  title: 'Sana · curved glass balustrade by the palm bench',
  fa: 'سانا · نردهٔ شیشه‌ای منحنی کنار نیمکت و نخل‌ها',
  photos: [
    // Balad, Sana Shopping Center, Andarzgoo — poi_photo-281973, 281972 (rail and fittings)
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-ee52ecbe07a44059a477892af0ebb89b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-7b2f9089eafc4fa4b174d7c253289a58.jpg',
    // poi_photo-281983, 809048, 281985 (plan, back of rail, view down into café)
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a204578322d1433bb2050fb964d5824b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/813419d546974ff5beb541479c2fbbf9-ei_1642773645545.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-da81c2a5c7024700b850de7ffae7f893.jpg',
    // poi_photo-281977 (seating seen through the panes)
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-356753c8a69b460b945674d8992fad58.jpg'
  ],
  observed: 'Clear curved panels with fine green vertical edges, a low continuous metal shoe and a silvery round grip. Beyond the glass are closely spaced brown fins, pin lights and the black café arches. Two tapering dark palm pots flank a timber seat on the mottled gold floor.',
  estimated: 'Radius, panel spacing, grip and shoe profiles estimated from the bench and floor heights. The cutaway compresses the shops, sale poster, diagonal escalator and café into the view through this run of glass.',
  camera: [-1.52, 1.63, .8], target: [0, .99, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, step = PI / 21, stone = 'stone:#dbbf91', cream = 'plaster:#f3e5cd';
  const satin = 'metal:#baafa1', glint = 'metal:#f4e9d7', dark = 'metal:#3a312d', lamp = 'glow:#fff3ce';
  const p = (a, d, y) => [(8+d)*sin(a), y, (8+d)*cos(a)-8];
  const band = (m, a, c, d, y, e, h) => b.quad(m, p(a,d,y), p(c,d,y), p(c,e,h), p(a,e,h));
  const wall = (m, a, c, d, y, h) => band(m,a,c,d,y,d,h);
  const ring = (m, a, c, d, e, y) => band(m,a,c,d,y,e,y);
  let seed = 116;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // Sweep the shoe, gaskets and the slotted round cap independently of the glass joints.
  const profile = [
    [.106,.002], [.044,.002,'stone:#a18766'], [.044,.081,satin], [.039,.087,glint],
    [.015,.087,satin], [.009,.09,dark], [-.009,.09,dark], [-.017,.087,dark],
    [-.049,.087,satin], [-.049,.001,'metal:#94877b']
  ];
  const grip = [
    [.009,1.05], [.019,1.054,dark], [.027,1.065,'metal:#7c6b5b'], [.029,1.079,satin],
    [.023,1.096,'metal:#dfd3bf'], [.014,1.103,glint], [0,1.107,satin],
    [-.016,1.102,'metal:#d8d1c5'], [-.027,1.088,glint], [-.029,1.074,satin],
    [-.022,1.059,'metal:#877563'], [-.009,1.05,dark], [.009,1.05,dark]
  ];
  for (let i=-3; i<=20; i++) {
    const start = (i-.57)*step, n = i<5 ? 7 : 3;
    for (let j=0; j<n; j++) {
      const a=start+step*j/n, c=a+step/n;
      for (const shape of [profile,grip]) for (let k=1; k<shape.length; k++) {
        const [d,y,m]=shape[k];
        band(m,a,c,...shape[k-1].slice(0,2),d,y);
      }
      wall('glass:#b3cec9',a+(j===0 ? .00042 : 0),c-(j===n-1 ? .00042 : 0),0,.087,1.054);
      ring(stone,a,c,.041,6.65,0);
      ring('metal:#918273',a,c,-.095,.043,-.004);
      wall('wood:#382319',a,c,-.047,-1.13,-.004);
      wall(satin,a,c,-.102,-1.17,-1.13);
      wall(cream,a,c,-.102,-1.42,-1.17);
      ring(cream,a,c,-.102,6.65,-1.42);
      ring(cream,a,c,-.102,6.65,3.58);
      for (const y of [-1.43,3.57]) ring(lamp,a,c,2.77,2.86,y);
    }
    // Two polished end faces separated by a narrow open joint, no intervening post.
    for (const t of [start+.00042,start+step-.00042]) {
      b.quad('#416863',p(t,-.009,.09),p(t,.009,.09),p(t,.009,1.05),p(t,-.009,1.05));
      wall('metal:#8eb1a6',t-.00022,t+.00022,.009,.09,1.05);
    }
    for (let j=0; j<13; j++) {
      const a=start+j*step/13, c=a+.004;
      wall(j%3?'wood:#74452b':'wood:#95603b',a,c,-.096,-1.13,-.006);
      for (const t of [a,c]) b.quad('wood:#4e2e1d',p(t,-.096,-1.13),p(t,-.046,-1.13),p(t,-.046,-.006),p(t,-.096,-.006));
      ring('metal:#c7baaa',a,c,-.096,-.045,.001);
      if (j===6) wall('glow:#ffd393',a-.005,a-.001,-.059,-1.095,-.987);
    }
  }

  // Speckled polished stone, fine butt joints and reflected strips of light at the seat.
  for (let j=0; j<550; j++) {
    const x=rand()*6-2, z=rand()*2.9, d=.006+rand()**3*.068, v=rand()*.035;
    b.quad(['#b99973','#957154','#efd6ac','#c3ab8d','#decda9'][j%5],
      [x-d,.001,z],[x,.001,z-v],[x+d,.001,z+.012],[x+d*.3,.001,z+v]);
  }
  for (let j=-2; j<5; j++) b.floor('#a38d70',j*1.2+.22,1.8,.005,3.5,.002);
  for (let j=0; j<3; j++) b.floor('#ab9576',1,1.15+j*1.2,7,.005,.0025);
  for (let j=0; j<4; j++) b.floor('stone:#f4e0b7',1.8+j*.81,.61,.74,.028,.003);
  for (const x of [.03,1.69]) {
    b.floor('#937557',x,1.32,.154,.534,.004);
    b.box('metal:#685d52',x,.004,1.32,.1,.441,.466);
  }
  b.box('metal:#84796a',.86,.345,1.32,1.56,.055,.39);
  for (let i=0; i<5; i++) b.box(i%2?'wood:#98612f':'wood:#af7943',.86,.4,1.132+i*.094,1.56,.045,.089);
  for (const [x,z] of [[-1.04,1.78],[2.53,.99]]) {
    b.disc('#a68a60',x,z,.003,.221,.21,.003,24);
    b.lathe('metal:#251d19',x,z,.006,[[.135,0],[.151,.013],[.235,.734],[.235,.768],[.217,.77],[.214,.734]],24);
    b.disc('#342319',x,z,.739,.214,.214,.008,20);
    for (let i=0; i<13; i++) {
      const a=i*2.4, r=(.47+rand()*.32)*(x<0 ? .8 : 1), h=1.14+rand()*.56, lift=.26+rand()*.22;
      const leaf = (t,s=0,drop=0) => [x+cos(a)*(.12+t*r)-sin(a)*s,h+lift*(2*t-1.8*t*t)-drop,z+sin(a)*(.12+t*r)+cos(a)*s];
      b.rod('wood:#70632d',[x+.08*cos(a),.745,z+.08*sin(a)],leaf(0),.014,.007,5);
      for (let k=0; k<9; k++) {
        const t=k/9, w=.045+.145*sin(PI*t);
        b.quad('#7d8736',leaf(t,-.006),leaf(t,.006),leaf(t+1/9,.006),leaf(t+1/9,-.006));
        for (const s of [-1,1]) {
          const m=['#546224','#718135','#3d5221','#829444'][(k+i)%4];
          b.quad(m,leaf(t),leaf(t+.068),leaf(t+.19,s*w*.68,w*.42),leaf(t+.12,s*w*.7,w*.45));
          b.quad(m,leaf(t+.12,s*w*.7,w*.45),leaf(t+.19,s*w*.68,w*.42),leaf(t+.22,s*w,w*1.34),leaf(t+.21,s*w,w*1.4));
        }
      }
    }
  }

  // The other side of the glass: lower concourse, circular piers and lit window bays.
  b.disc(stone,0,-8,-5.14,14.7,14.7,.14,80);
  for (let i=0; i<8; i++) {
    const a=step*(3*i-3.57), c=a+3*step;
    for (const y of [-5,0]) {
      const [x,,z]=p(a+.06,1.79,y);
      b.disc(cream,x,z,y,.35,.35,3.58,18);
      b.disc(satin,x,z,y,.36,.36,.09,18);
      wall('metal:#302728',a,c,6.64,y,y+3.59);
      wall(i%3?'plaster:#ffe1ab':'stone:#c39b76',a+.024,c-.024,6.19,y+.1,y+2.92);
      wall('glass:#b3c5b7',a+.024,c-.024,5.63,y+.09,y+2.99);
      wall(lamp,a+.03,c-.03,5.74,y+2.82,y+2.89);
      wall('metal:#2c2523',a+.024,c-.024,5.63,y,y+.09);
      for (let j=0; j<8; j++) {
        const t=a+.043+j*.047;
        wall(['#853736','#423539','#e1b076','#f7eee3'][(j+i)%4],t,t+.031,5.86,y+.52,y+1.23+.72*rand());
        wall('#51443b',t,t+.039,5.82,y+.35,y+.52);
      }
      if (i===4 && y===0) {
        const t=(a+c)/2, [u,,v]=p(t,5.29,0);
        sign(u,1.65,v,1.82,1.92,'','50','#be2723','#fff6e3',t+PI);
      }
    }
  }
  const flight = (s,h) => [(10.45+s)*Math.SQRT1_2,h,(s-10.45)*Math.SQRT1_2-8];
  for (const y of [-5,0]) {
    for (const [lo,hi,m] of [[-.94,-.88,lamp],[-.88,0,satin],[0,.88,'glass:#94afab'],[.88,.94,dark]]) {
      b.quad(m,flight(-4,y+lo),flight(4,y+5+lo),flight(4,y+5+hi),flight(-4,y+hi));
    }
  }

  // Black barrel canopy glimpsed below the handrail.
  const roof = (s,t) => [(s+1.61*cos(t))*Math.SQRT1_2,-2.62+1.22*sin(t),(-s+1.61*cos(t))*Math.SQRT1_2-8];
  for (let i=0; i<6; i++) {
    const s=i*1.9-4.75;
    for (let j=0; j<12; j++) b.rod(dark,roof(s,j*PI/12),roof(s,(j+1)*PI/12),.054,.054,5);
    for (const t of [0,PI]) {
      const [x,y,z]=roof(s,t);
      b.rod(dark,[x,-5,z],[x,y,z],.05);
    }
  }
  for (let j=0; j<7; j++) b.rod(dark,roof(-4.75,j*PI/6),roof(4.75,j*PI/6),.046);
  for (const t of [0,PI]) {
    const side = (s,y) => {const [x,,z]=roof(s,t);return [x,y,z];};
    b.quad(cream,side(-4.75,-3.05),side(4.75,-3.05),side(4.75,-2.62),side(-4.75,-2.62));
    for (let j=0; j<80; j++) {
      const [x,y,z]=roof(j*.118-4.7,t);
      b.quad(j%2?'#4a6028':'#354c24',[x-.15,y+.09,z],[x+.11,y+.08,z-.07],[x+.06,y-.16-rand()*.35,z],[x-.03,y-.11,z+.05]);
    }
  }
  for (let i=0; i<9; i++) {
    const a=.1+i*.192, c=a+.192, seat=i<7?'fabric:#343338':'fabric:#74232c';
    ring('wood:#805539',a,c,-3.32,-.51,-4.99);
    wall(seat,a,c,-3.1,-4.99,-3.95);
    ring(seat,a,c,-3.1,-2.7,-3.95);
    wall(seat,a,c,-2.7,-4.55,-3.95);
    ring(seat,a,c,-2.7,-2.21,-4.55);
    wall(seat,a,c,-2.21,-4.99,-4.55);
    const [x,,z]=p(a+.096,-1.72,0), [u,,v]=p(a+.096,-1.02,0);
    b.box(dark,x,-4.99,z,.11,.73,.11);
    b.box('wood:#b67d50',x,-4.26,z,.77,.062,.77);
    b.box('metal:#584035',x,-4.198,z,.09,.13,.09);
    b.box('wood:#382b24',u,-4.99,v,.34,.43,.34);
    b.box('fabric:#392f2a',u,-4.56,v,.46,.09,.46);
    wall(dark,a+.064,c-.064,-.82,-4.52,-4.12);
  }
}
