export const section = {
  title: 'Galleria · chandelier scrolls at the escalator landing',
  fa: 'گالریا · پیچ‌وتاب‌های لوستر کنار پاگرد پله‌برقی',
  photos: [
    // Balad, Galleria Velenjak: poi_photo-1171984 (side), poi_photo-1171981 (below)
    'https://cdn.balad.ir/crowd-images/all/original/ad5df94202764d52a8a066585ed0e88f-IMG_20220908_114012.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/29444c138dbd465a856ff6a576515c36-IMG_20220908_115623.jpg'
  ],
  observed: 'A winding dark stem between the escalators, loops of fine cord, curled leaf-like strips with rounded ends, gold sockets and small warm white drops. Across the well are blue step lights, fluted piers and the gold Serica lettering.',
  estimated: 'A landing-height slice of the longer hanging light. Scale from the guardrail; branch paths, leaf profiles, bulb spacing and depths across the well approximated. Adjacent storefronts simplified. The ceiling anchorage is out of frame.',
  camera: [.68, 1.65, 3.19], target: [0, 1.93, 0]
};

const { sin, cos, PI, hypot } = Math;
const steel = 'metal:#c7c4bc', black = 'metal:#343331', glass = 'glass:#c7ebea';
const stone = 'stone:#ecddc8', trim = 'stone:#f8ecd9', ink = 'stone:#352f30';

// Centreline and half-width of the two stamped shapes, in centimetres.
const crook = [[0,0,2],[6,-2,3],[12,-2,4.2],[17,1,5],[19,6,5],[18,11,4],
  [15,14,3],[12,15,2],[9,14,1.9],[7.5,12,2.4],[8,10,1.8],[9,9,.3]];
const leaf = [[0,0,2],[5,-2,3],[10,-1,4],[13,3,4.4],[14,8,3.8],[14,12,2.6],
  [16,16,2.4],[19,18,3.7],[23,18,5.2],[26,17,4.8],[28,16,3.2],[29,15,.4]];

function scroll(b, p, a, slope, twist, s, profile, finish) {
  // Roll the sheet about its tangent: a dark face can turn to a hairline mid-curl.
  let prev;
  profile.forEach(([u,v,w], i) => {
    const [x,y] = profile[Math.max(i-1,0)], [X,Y] = profile[Math.min(i+1,profile.length-1)];
    const t = twist + .85 * sin(.54*i), k = cos(t) / hypot(X-x,Y-y);
    const edges = [-w,w].map(d => {
      const m = u - d*(Y-y)*k, n = v + d*(X-x)*k, l = d*sin(t);
      const r = m*cos(slope) - n*sin(slope), h = m*sin(slope) + n*cos(slope);
      return [p[0]+s*(r*cos(a)-l*sin(a)), p[1]+s*h, p[2]+s*(r*sin(a)+l*cos(a))];
    });
    if (prev) b.quad(finish, prev[0], edges[0], edges[1], prev[1]);
    prev = edges;
  });
}

function cascade(b) {
  const stem = i => [.084*sin(.71*i)+.032*sin(1.4*i), -.84+.202*i, .079*cos(.91*i)];
  for (let i=2; i<27; i++) {
    const base = stem(i);
    b.rod(black, base, stem(i+1), .018, .018, 6);
    for (let j=0; j<3; j++) {
      const n = i*3+j, a = n*2.39996+.4*sin(7*n), r = .52+.16*cos(4.5*n)+.05*sin(i);
      const at = (u,h,v) => [base[0]+u*cos(a)-v*sin(a), base[1]+h, base[2]+u*sin(a)+v*cos(a)];
      const joint = at(r*.53,.11*sin(n*3.4),.083*cos(n)), end = at(r,.13*cos(n*2.1),0);
      b.rod(black, base, joint, .012, .009, 4);
      b.rod('metal:#635d55', joint, end, .009, .006, 4);
      const side = n%2 ? 1 : -1, scale = .011 + .0018*sin(1.9*n);
      scroll(b, joint, a+side*.9, n*.84, .9*cos(n), scale, leaf, n%4 ? black : 'metal:#b0a698');
      scroll(b, end, a+1.3*sin(n), .78*sin(n*5), side*.5, scale, crook, n%3 ? 'metal:#514e49' : black);
      if (n%7) scroll(b, end, a+PI-.92*cos(n), .63*cos(n), sin(n*1.6), scale*.89, leaf,
        n%4 ? 'metal:#847c73' : 'metal:#353534');
      if (n%2) {
        const wire = (t,d) => [joint[0]+(end[0]-joint[0])*t+d,
          joint[1]+(end[1]-joint[1])*t-.14*sin(PI*t), joint[2]+(end[2]-joint[2])*t+.06*sin(PI*t)+d];
        for (let k=0;k<5;k++) b.quad(black, wire(k/5,0), wire((k+1)/5,0), wire((k+1)/5,.004), wire(k/5,.004));
      }
      const [x,y,z] = end;
      b.lathe(n%9 ? 'metal:#e6bc61' : steel, x,z,y, [[0,-.05],[.02,-.05],[.036,-.02],[.025,0],[0,.008]], 6);
      b.lathe(n%13 ? 'glow:#ffedc9' : 'metal:#59564f', x,z,y,
        [[0,-.119+.007*sin(n)],[.025,-.093],[.028,-.071],[.013,-.049],[0,-.049]], 5);
    }
  }
}

function escalator(b) {
  const L = -4.4, R = 3.3, H = 4.2, back = -2.95, front = -1.5;
  for (let i=0; i<22; i++) {
    const x = L+.35*(i+.5), y = H*(1-i/22);
    b.box('metal:#55534f',x,y-.24,-2.225,.35,.24,1.29);
    b.floor('#c5a14f',x+.152,-2.225,1/40,1.28,y+.002);
  }
  b.quad('metal:#716d65',[L,H-.77,back],[R,-.77,back],[R,-.77,front],[L,H-.77,front]);
  for (const z of [back,front]) {
    const panel = (key,y,h) => b.quad(key,[L,H+y,z],[R,y,z],[R,y+h,z],[L,H+y+h,z]);
    panel('metal:#89847a',-.77,.98);
    panel(glass,.21,.76);
    b.quad(glass,[L-1.6,H+.21,z],[L,H+.21,z],[L,H+.97,z],[L-1.6,H+.97,z]);
    b.box(steel,L-.8,H,z,1.6,.21,.035);
    b.rod(black,[L,H-.725,z],[R,-.725,z],.011,.011,4);
    b.rod(steel,[L,H+.042,z],[R,.042,z],.013,.013,4);
    b.box(steel,3.8,0,z,1,.21,.035);
    for (const [y,key,r] of [[.205,steel,.025],[.91,'glow:#e3ffff',.013],[.972,'#201f21',.035]]) {
      b.rod(key,[L,H+y,z],[R,y,z],r,r,6);
      b.rod(key,[R,y,z],[4.18,y,z],r,r,6);
      b.rod(key,[L-1.6,H+y,z],[L,H+y,z],r,r,6);
    }
    for (let k=0; k<11; k++) b.box('glow:#1680ff',L+.35+.7*k,.12+H*(1-(k+.5)/11),z,.037,.036,.018);
    b.quad(glass,[R,.21,z],[4.18,.21,z],[4.18,.96,z],[R,.96,z]);
    for (const [x,y,side] of [[4.18,0,1],[L-1.6,H,-1]]) {
      const p = (i,r) => [x+side*r*sin(i*PI/9),y+.586+r*cos(i*PI/9),z];
      for (let i=0;i<9;i++) {
        b.quad(glass,p(i,.385),p(i+1,.385),p(0,0),p(0,0));
        b.rod('#201f21',p(i,.385),p(i+1,.385),.034,.034,5);
        b.rod('glow:#e3ffff',p(i,.325),p(i+1,.325),.012,.012,4);
      }
    }
  }
  b.box(steel,4.37,-.77,-2.225,2.14,.77,1.45);
  b.box(steel,-5.47,3.43,-2.225,2.14,.77,1.45);
}

function gallery(b, sign) {
  b.box('plaster:#dbc8b2',0,-5,-7,34,16,.2);
  for (const y of [0,4.2]) {
    b.box(stone,0,y-.86,-5,24,.82,3.8);
    b.box(ink,0,y-.09,-5,24,.09,3.83);
    b.floor('stone:#d2bba3',0,-5,24,3.7,y+.003);
    for (let i=-9;i<10;i++) {
      const x = 1.2*i;
      b.quad(glass,[x-.596,y,-3.15],[x+.596,y,-3.15],[x+.596,y+1,-3.15],[x-.596,y+1,-3.15]);
      b.box('metal:#849692',x-.6,y,-3.15,.011,1,.021);
      b.box('stone:#cbb59b',x-.6,y-.84,-3.1,.008,.75,.004);
    }
    b.rod(steel,[-11.4,y+1,-3.15],[11.4,y+1,-3.15],.029,.029,8);
    for (const x of [-10.4,-6,-1.6,2.8,7.2,11.6]) {
      b.box(stone,x,y,-3.62,.65,3.34,.66);
      for (let i=-4;i<=4;i++) {
        const u = x+i*.064;
        b.quad('stone:#cbb59e',[u,y+.15,-3.284],[u+.015,y+.15,-3.277],[u+.015,y+3.18,-3.277],[u,y+3.18,-3.284]);
      }
      for (const [h,w] of [[0,.78],[.08,.71],[3.18,.71],[3.26,.8]]) b.box(trim,x,y+h,-3.62,w,.08,w);
    }
  }
  b.box('plaster:#eee4d9',0,7.54,-5,24,.3,3.8);
  for (let i=-7;i<=7;i++) b.disc('glow:#fffbeb',1.45*i,-4.7,3.317,.095,.095,.027,8);
  for (const y of [0,4.2]) for (const x of [-13.6,-8.6,-3.6,1.4,6.4,11.4]) {
    b.box(trim,x,y,-6.8,4.96,3.34,.23);
    b.box('metal:#2c2b2b',x,y+2.67,-6.66,4.65,.53,.06);
    b.box('wood:#806f5e',x,y+.12,-6.66,4.65,2.41,.08);
    for (const j of [-2,-1,0,1,2]) b.box(steel,x+j*1.14,y+.06,-6.19,.032,2.48,.06);
    if (y || x!==1.4) {
      b.box('glow:#ffe9ca',x,y+2.42,-6.36,4.6,.065,.09);
      b.box('wood:#c0a287',x,y+.13,-6.4,4.6,.45,.37);
      for (const j of [-1,0,1]) b.box('wood:#bda387',x+j*1.3,y+.58,-6.45,.11,1.84,.23);
    }
    b.quad(glass,[x-2.33,y,-6.18],[x+2.33,y,-6.18],[x+2.33,y+2.55,-6.18],[x-2.33,y+2.55,-6.18]);
  }
  // Folded textiles and two pointed scarf displays behind the gold wordmark.
  sign(2.2,2.96,-6.615,1.55,.47,'','Serica','transparent','#e5b963');
  b.quad('metal:#c7a364',[1.98,2.755,-6.61],[2.65,2.796,-6.61],[2.53,2.757,-6.61],[2.03,2.736,-6.61]);
  b.box('glow:#ffebc5',1.4,2.18,-6.41,4.63,.32,.3);
  const cloth = ['#eaab5a','#7f4645','#f2dcb8','#535657','#d2bbb2','#eee7d7'];
  for (let i=0;i<8;i++) {
    const x = .44+i*.416;
    b.box(trim,x-.19,.1,-6.45,.035,2.1,.32);
    for (let j=0;j<12;j++) b.box('fabric:'+cloth[(i*5+j*7)%6],x,.17+j*.16,-6.42,.34,.134,.26);
  }
  for (const x of [1.98,3.14]) {
    b.quad(x<3?'fabric:#cda867':'fabric:#de8d46',
      [x-.23,.57,-6.23],[x,.29,-6.23],[x+.23,.57,-6.23],[x,2.13,-6.23]);
    for (let i=0;i<9;i++) {
      const h = .65+i*.145, d = (2.13-h)*.13;
      b.quad(i%2?'fabric:#614d3c':'fabric:#e6d3ab',[x-d,h,-6.22],[x+d,h+.1,-6.22],
        [x+d,h+.15,-6.22],[x-d,h+.05,-6.22]);
    }
  }
}

export function draw(b, sign) {
  cascade(b);
  escalator(b);
  gallery(b, sign);
  b.box(stone,0,-.6,3.3,9,.6,3.3);
  b.rod(steel,[-4.5,1.065,1.78],[4.5,1.065,1.78],.043,.043,12);
  b.box(steel,0,.975,1.7,9,.024,.036);
  for (let i=-4;i<=4;i++) {
    b.quad(glass,[i-.497,0,1.7],[i+.497,0,1.7],[i+.497,.98,1.7],[i-.497,.98,1.7]);
    b.box('metal:#769592',i-.5,0,1.7,.009,.98,.014);
    b.rod(steel,[i,.92,1.7],[i,1.06,1.78],.013,.013,6);
  }
}
