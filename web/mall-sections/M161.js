export const section = {
  title: 'Ava Center · The rounded corner from the street',
  fa: 'آوا سنتر؛ نمای کنج ساختمان از خیابان',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658235.jpg', // Balad poi_photo-374960, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg', // poi_photo-970533
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658369.jpg', // poi_photo-374962, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658303.jpg', // poi_photo-374961, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658491.jpg', // poi_photo-374965, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/1RzabtOgpbqqlX-fcef4030a17c4badae028666feae01e3.jpg', // poi_photo-239500
  ],
  observed: 'Six open tiers of alternating concrete diagonals between two glazed volumes. The long elevation folds inward under a straight upper deck. Silver parapets, a narrow AVA CENTER band, A|X above the corner steps, clipped trees and green-white curbs.',
  estimated: 'Storey heights, corner radii and the varying depth of the recess are scaled from the guardrails and glazing. The two street fronts are cut off behind the decks; grade, shop interiors and planting are simplified.',
  camera: [-7, 2.2, 52], target: [-3.1, 21.6, 0],
};

export function draw(b, sign) {
  const cast = 'concrete:#cfc6b6', edge = 'concrete:#bfb5a5', soffit = 'concrete:#625e59';
  const white = 'metal:#e1e4e7', steel = 'metal:#959c9e', mullion = 'metal:#515e68', dark = '#1c2127';
  // Chainage in 1.8 m bays. The shared nose turns through eight panes.
  const angle = Math.PI / 16, R = 1.8 / angle;
  const p = (t, y, d = 0) => {
    const a = Math.min(4, Math.abs(t)) * angle, run = Math.max(0, Math.abs(t) - 4) * 1.8;
    return [Math.sign(t) * ((R + d) * Math.sin(a) + run * Math.cos(a)), y,
      10 - R + (R + d) * Math.cos(a) - run * Math.sin(a)];
  };
  const wall = (key, i, j, y, h, d = 0, e = d) =>
    b.quad(key, p(i,y,d), p(j,y,e), p(j,y+h,e), p(i,y+h,d));
  const ledge = (key, i, j, y, d, back, e = d) =>
    b.quad(key, p(i,y,d), p(j,y,e), p(j,y,back), p(i,y,back));
  function brace(key, i, j, y, h, d, e, w = .22) {
    const end = (t, z, v) => [p(t-w,z,v), p(t+w,z,v), p(t+w,z,v-.51), p(t-w,z,v-.51)];
    const a = end(i,y,d), c = end(j,y+h,e);
    for (let k = 0; k < 4; k++) b.quad(k ? soffit : key, a[k], a[(k+1)%4], c[(k+1)%4], c[k]);
  }

  // Two curtain walls: recessed tinted backing, structure, then outer glass and pressure caps.
  for (let i = -24; i < 16; i++) {
    const j = i + 1, entry = i >= -3 && i < 3;
    wall(dark,i,j,0,42.7,-8.25);
    for (const [y,key] of [[6.3,'#36383a'],[11.6,soffit],[31,soffit],[42.7,'#a4a8ac']])
      ledge(key,i,j,y,0,-8.25);
    if (!entry) wall('stone:#66686b',i,j,0,1.5);
    for (const [y,h,key] of [[6.3,.8,'metal:#5b707a'],[11.6,1.6,white],[31,.55,white],
      [36.05,.86,'metal:#50789b'],[41.41,1.29,white]]) wall(key,i,j,y,h,.025);
    for (const y of [1.5,7.1,31.55,36.91]) {
      if (entry && y === 1.5) continue;
      const high = y > 30, h = y === 1.5 ? 4.8 : 4.5;
      const tint = high ? ['#344d6a','#354e70','#405e80','#3a5879'] : ['#203f45','#274550','#254449','#1d323d'];
      wall(tint[(i+24)%4],i,j,y,h,-1.23);
      if (!(i%2) && !(i === 2 && y === 1.5)) {
        const flip = ((i+24)%4 === 0) !== (y === 7.1 || y === 36.91);
        brace(high ? '#677e93' : '#81a698',i+(flip?1.8:.2),i+(flip?.2:1.8),y,h,-.26,-.26,.17);
      }
      wall(high ? 'glass:#7196be' : 'glass:#73999c',i,j,y,h);
      wall(mullion,i-.019,i+.019,y,h,.042);
      for (let r = 0; r < 4; r++) wall(mullion,i,j,y+r*h/3-.027,.054,.03);
    }
    wall(steel,i-.008,i+.008,11.6,1.6,.04);
    b.rod(steel,p(i,42.51),p(i,42.85,.33),.031,.031,4);
    wall(steel,i,j,42.83,.047,.33);
  }
  for (const t of [-24,16]) b.quad(soffit,p(t,0),p(t,42.7),p(t,42.7,-8.25),p(t,0,-8.25));
  sign(...p(1,36.48,.1),4.8,1.04,'','A   V   A','transparent','#faf7e9',angle);
  sign(...p(5.65,36.48,.1),10,1.04,'','C   E   N   T   E   R','transparent','#faf7e9',4*angle);
  sign(...p(-1.85,9.43,.09),4.6,1.93,'آرمانی اکسچنج','A | X','transparent','#ffeccc',-1.85*angle);
  sign(...p(4.5,5.48,.08),2.1,.69,'','swatch','transparent','#ffffff',4*angle);

  // The slot between the two lobes shallows, then disappears under the bridging slab.
  const depth = (t,k) => -.45 - [5.4,5.8,5.9,5.6,3.8,0,0][k] *
    Math.max(0,1-Math.pow(Math.abs(t+12)/4.7,1.45)) ** 2;
  const bay = 5/6;
  for (let k = 0; k < 6; k++) {
    const y = 12.4 + k*3.1, inset = t => depth(t,k);
    for (let n = 0; n < 48; n++) {
      const i = -24 + n*bay, j = i+bay, d = inset(i), e = inset(j);
      ledge('#514f49',i,j,y,d,-8.25,e);
      if (k) {
        wall(edge,i,j,y-.5,.5,d,e);
        ledge(soffit,i,j,y-.5,d,-8.25,e);
        wall('#403d39',i,j,y-.61,.11,d-.69,e-.69);
        for (const h of [.26,.47,.68,.89]) wall(steel,i,j,y+h,h>.8?.056:.027,d+.052,e+.052);
        brace(steel,i,i,y-.34,1.29,d+.09,d+.09,.023);
        const m = (i+j)/2, s = (d+e)/2;
        b.quad(cast,p(m-.098,y,s-.06),p(m+.098,y,s-.06),p(m+.052,y+.59,s-.06),p(m-.052,y+.59,s-.06));
      }
      if (!(n%2)) {
        const a = (n/2+k)%2 ? i+2*bay-.33 : i+.33, c = 2*j-a;
        brace(cast,a,c,y,3.1,inset(a)-.1,depth(c,k+1)-.1,.245);
      }
    }
  }

  // Granite fan of stairs and the deep, shaded corner entrance.
  for (let i = -3; i < 3; i++) {
    for (let s = 0; s < 10; s++) {
      const d = 3.61 - .38*s - (s>=5?.65:0), y = s*.15;
      wall('stone:#77797d',i,i+1,y,.15,d);
      ledge('stone:#acacad',i,i+1,y+.15,d,d-(s===4?1.03:.38));
    }
    b.quad('stone:#999a9a',p(i,1.5,-.84),p(i+1,1.5,-.84),[(i+1)*1.6,1.5,5],[i*1.6,1.5,5]);
  }
  b.box(dark,0,0,4.84,10.2,6.3,.38);
  b.box('metal:#252b2e',0,1.5,5.08,7.8,3.63,.19);
  for (let n = -3; n < 3; n++) {
    b.box('#41515a',n*1.17+.585,1.5,5.19,1.14,2.77,.035);
    b.box(steel,n*1.17,1.5,5.24,.052,2.82,.11);
    b.disc('glow:#ffeac4',n*1.17+.585,6.77,6.24,.115,.115,.057,8);
  }
  for (const s of [-1,1]) {
    b.quad('#2a3235',p(s*3,0),[s*5.08,0,5],[s*5.08,6.3,5],p(s*3,6.3));
    brace(cast,s*2.75,s<0?.46:1.58,1.5,4.8,-.52,-.37,.27);
    b.box(white,s*.13,2.4,5.31,.04,.65,.06);
  }
  sign(0,4.7,5.21,3.2,.72,'','AVA CENTER','transparent','#eee1bc');

  // Approaching street: low two-tone kerb, delineators, clipped plane trees and outreach lights.
  b.floor('concrete:#66696c',0,0,126,104,-.16);
  for (let i = -24; i < 16; i++) {
    ledge('tile:#beb8ac',i,i+1,0,5.27,0);
    if (i < -3 || i >= 3) ledge('#817f76',i,i+1,.012,.88,0);
    for (const t of [i,i+.5]) {
      const key = t===i ? '#356d50' : '#e5e2d7';
      ledge(key,t,t+.5,.012,5.5,5.27);
      wall(key,t,t+.5,-.16,.172,5.5);
    }
  }
  for (const t of [-20,-15,-9,-5,4,8,13]) {
    const [x,,z] = p(t,0,3.13), h = 4.4 + Math.sin(t*7)*.8;
    b.disc('#78786a',x,z,.014,2.24,1.58,.01,12);
    b.disc('stone:#626359',x,z,.023,.82,.82,.095,9);
    b.rod('wood:#594637',[x,.08,z],[x+.12,h,z],.17,.085,6);
    for (let n = 0; n < 6; n++) {
      const a = n*2.4+t, r = n===5?.15:1.04;
      b.ball(['#304b2a','#426238','#516d34'][n%3],x+r*Math.cos(a),h+n*.32,z+r*Math.sin(a),1.43,1.65,1.41,5);
    }
  }
  for (const t of [-12,-2.5,10]) {
    const [x,,z] = p(t,0,4.7), end = p(t,7.76,7.65);
    b.rod(steel,[x,0,z],[x,6.85,z],.095,.055);
    b.rod(steel,[x,6.85,z],end,.055,.048);
    b.ball(steel,...end,.24,.125,.4,6);
    b.disc('glow:#ffe3a3',end[0],end[2],7.625,.17,.23,.044,8);
  }
  for (const x of [3.2,3.84,4.48]) {
    b.disc('#b93129',x,15.4,-.16,.078,.078,.87,7);
    for (const y of [.23,.52]) b.disc(white,x,15.4,y,.081,.081,.071,7);
  }
}
