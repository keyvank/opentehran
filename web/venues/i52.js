export const venue = {
  name: 'Rate Cafe', fa: 'کافه ریت',
  photos: ['https://www.cafeyab.com/guide/rate-cafe'], // item-5851b1857d8e3.jpg, view towards the street
  observed: 'CafeYab names کافه ریت / Rate Cafe on Somayeh at South Mofatteh, Tehran (35.7057986, 51.4227534, about 14 m from the pin). Two groups of monochrome portraits on vertically grained dark panelling, a plugged-in cord, round lacquered tables and bent backs. The adjacent window has two brown blinds, paired white coffee pictograms, a deep sill with a black bag and red square planter and dark tiles below.',
  estimated: 'The listing dates from December 2016. Scale from the seating and print proportions; portraits are original tonal studies, including inferred tops to the cropped prints. Only this seating bay is visible; door position beyond the window, outer finishes, ceiling and room extent are estimates.',
  width: 5.2, depth: 4, entry: 1.825,
  eye: [-.48, -2.43, -.2], aim: [-.61, -.16],
  solids: [[0,-3.93,2.6,.07], [-2.53,-2,.07,2], [2.53,-2,.07,2],
    [-1.41,-.09,1.05,.09], [.435,-.215,.795,.215], [2.44,-.08,.02,.08],
    [-1.24,-.81,.35,.35], [-1.78,-.74,.23,.23], [-.71,-.89,.23,.23],
    [.78,-.89,.35,.35], [.25,-.98,.23,.23]],
};

const { sin, cos, PI } = Math;
const ebony = 'wood:#302019', trim = 'metal:#292422', walnut = 'wood:#4e3325', white = '#f3edda';
export function draw(b) {
  b.box('wood:#49372e', 0,-.12,-2, 5.2,.12,4);
  b.box('plaster:#d1c3ac', 0,2.72,-2, 5.2,.14,4);
  b.box('plaster:#a6907c', 0,0,-3.93, 5.2,2.72,.14);
  b.box(ebony, 0,0,-3.85, 4.92,.1,.02);
  for (const side of [-1,1]) {
    b.box('plaster:#bfa892', side*2.53,0,-1.93, .14,2.72,3.86);
    b.box(ebony, side*2.45,0,-2.02, .02,.1,3.64);
  }
  b.box(walnut, 1.05,2.43,-.07, 2.82,.29,.14);
  b.box(trim, 2.44,0,-.08, .04,2.43,.16);
  b.box(trim, 1.825,2.39,-.08, 1.19,.04,.16);

  // Two walnut leaves, including the low horizontal reveal behind the chairs.
  b.box(ebony, -1.41,0,-.07, 2.1,2.72,.14);
  for (const [x,w,k] of [[-.914,1.098,walnut], [-1.967,.978,'wood:#5a3a29']]) {
    b.box(k, x,.05,-.155, w,.46,.03);
    b.box(k, x,.518,-.155, w,2.202,.03);
    for (let i=0; i<56; i++) {
      const u=x+w*((i+.5)/56-.5), r=.003+.003*sin(4*i+.7);
      const point=(j,s) => [u+.004*sin(i+1.6*j)+s*r*(1+.5*sin(j+i)), .52+.44*j, -.171];
      for (let j=0; j<5; j++) b.quad(['#432b1f','#634331','#523424','#71503b'][i%4],
        point(j,-1),point(j,1),point(j+1,1),point(j+1,-1));
    }
  }
  b.box('metal:#8d7765', -1.41,0,-.16, 2.1,.05,.04);
  gallery(b);
  b.box('wood:#663727', -2.13,1.115,-.183, .087,.087,.026);
  b.rod(trim, [-2.13,1.16,-.195],[-2.13,1.16,-.235],.022,.017,10);
  const cord = [[-2.13,1.16,-.23],[-2.17,1.15,-.24],[-2.25,1.065,-.25],[-2.32,1.03,-.25],[-2.46,1.01,-.23]];
  cord.slice(1).forEach((p,i) => b.rod(white,cord[i],p,.005));

  // Slate apron, projecting wood ledge and staggered hems of the reed blinds.
  b.box('stone:#756861', .435,0,-.16, 1.59,.48,.32);
  for (const [y,h] of [[0,.168],[.172,.308]]) for (let i=0; i<3; i++)
    b.box('stone:#453c36', -.095+.53*i,y,-.33, .526,h,.02);
  b.box(walnut, .435,.48,-.215, 1.59,.068,.43);
  b.box(ebony, .435,.485,-.432, 1.59,.013,.008);
  for (const x of [-.333,1.203]) b.box(trim, x,.548,-.077, .054,1.882,.148);
  b.box(trim, .435,.548,-.08, 1.482,.032,.105);
  b.quad('glass:#69726c',[-.306,.58,-.06],[1.176,.58,-.06],[1.176,2.43,-.06],[-.306,2.43,-.06]);
  for (const [x,w,y] of [[.157,.97,1.412],[.925,.552,1.395]]) {
    b.box('fabric:#372722', x,y,-.151, w,2.43-y,.022);
    for (let i=0; i<62; i++) b.box(i%3?'wood:#42312a':'wood:#493831', x,y+.016*i,-.165, w,.013,.006);
    b.box(ebony, x,y,-.16, w,.017,.03);
    for (const u of [x-w/2+.033,x+w/2-.033]) b.box('#33231b',u,y,-.17,.004,1.01,.003);
  }
  b.rod('#a49a81',[.646,2.42,-.173],[.646,1.4,-.173],.003);
  b.disc(trim,.646,-.173,1.375,.007,.007,.035);
  decal(b,.82,false);
  decal(b,.455,true);
  ledge(b);
  for (const [x,z] of [[-1.24,-.81],[.78,-.89]]) {
    for (const i of [-1,1]) for (const j of [-1,1])
      b.rod(ebony,[x+i*.195,0,z+j*.195],[x+i*.175,.71,z+j*.175],.017,.026,10);
    b.disc(ebony,x,z,.644,.254,.254,.052,30);
    b.lathe(ebony,x,z,.688,[[0,0],[.332,0],[.349,.01],[.35,.03],[.344,.039],[.337,.042]],40);
    b.disc('wood:#483427',x,z,.724,.337,.337,.006,40);
    glints(b,x,z,.349,.717);
  }
  b.box('#e9cc7c',.84,.73,-1.08,.12,.006,.096);
  b.box(white,.853,.736,-1.08,.11,.004,.087);
  chair(b,-.71,-.89,1.87);
  chair(b,-1.78,-.74,-1.25);
  chair(b,.25,-.98,-1.86);
}

// Short highlights along the rounded lacquer lip.
function glints(b,x,z,r,h) {
  for (const a of [-2.32,-1.47,-1.39,-.91,.73,1.24,2.52]) {
    const p=(u,v)=>[x+(r+.001)*cos(u),h+v,z+(r+.001)*sin(u)];
    b.quad('metal:#cdb596',p(a-.043,0),p(a,.003),p(a+.05,.001),p(a,-.002));
  }
}

function chair(b,x,z,a) {
  const p=(u,h,v) => [x+u*cos(a)+v*sin(a),h,z+v*cos(a)-u*sin(a)];
  for (const s of [-1,1]) {
    for (const t of [-1,1]) b.rod(ebony,p(s*.146,0,t*.136),p(s*.118,.425,t*.1),.012,.021,9);
    const bend=[p(s*.118,.415,.1),p(s*.14,.47,.12),p(s*.158,.55,.151),p(s*.171,.66,.166),p(s*.172,.728,.15)];
    bend.slice(1).forEach((v,i)=>b.rod(ebony,bend[i],v,.017,.017,10));
  }
  b.lathe(ebony,x,z,.409,[[0,0],[.154,0],[.177,.01],[.184,.032],[.18,.042],[.164,.046],[0,.042]],28);
  glints(b,x,z,.184,.442);
  // Curved ribbon back with rounded rolled edges.
  const edge=(i,h,r) => p(r*sin(i*.112), h+.016*cos(i*.112), r*cos(i*.112)+.061);
  for (let i=-10; i<10; i++) {
    for (const r of [.178,.202])
      b.quad(ebony,edge(i,.678,r),edge(i+1,.678,r),edge(i+1,.736,r),edge(i,.736,r));
    for (const h of [.678,.736]) b.rod(ebony,edge(i,h,.19),edge(i+1,h,.19),.012,.012,7);
  }
  for (const i of [-10,10]) b.rod(ebony,edge(i,.678,.19),edge(i,.736,.19),.012);
}

// White vinyl on the glass: steaming long-handled pot and a brewer with three beans.
function decal(b,x,brewer) {
  const p=(u,v)=>[x-u/1000,1.185+v/1000,-.066];
  const line=(r,...points) => {
    for (let i=2;i<points.length;i+=2) {
      const [u,v,s,t]=points.slice(i-2,i+2), a=Math.atan2(t-v,s-u), dx=r*sin(a), dy=r*cos(a);
      b.quad(white,p(u-dx,v+dy),p(s-dx,t+dy),p(s+dx,t-dy),p(u+dx,v-dy));
    }
  };
  line(3,-137,-143,137,-143,146,-134,146,134,137,143,-137,143,-146,134,-146,-134,-137,-143);
  line(4,-88,-72,88,-72);
  const u=brewer?61:-31;
  line(3,u-19,-29,u+19,-29,u+12,-66,u-12,-66,u-19,-29,u-29,-34,u-25,-48,u-14,-53);
  if (brewer) {
    line(43,-31,-66,-31,68);
    line(6,-73,73,11,73);
    line(7,-53,84,-10,84);
    line(13,10,37,48,37);
    line(4,44,37,59,-19);
    for (const [s,t] of [[-31,14],[-47,-10],[-17,-10]])
      b.ball(trim,x-s/1000,1.185+t/1000,-.068,.011,.011,.002,7);
  } else {
    line(4,12,10,43,10,62,-55,49,-67,7,-67,-4,-55,12,10);
    line(4,-110,35,13,-13);
    line(3,30,8,36,-47);
    line(12,1,15,54,15);
    for (const t of [16,28,40]) line(1.5,t,33,t+3,53,t-2,66,t,83);
  }
}

function ledge(b) {
  const canvas='fabric:#282729';
  b.lathe(canvas,.795,-.251,.548,[[.193,0],[.238,.026],[.257,.19],[.232,.264],[.192,.299],[0,.318]],20,.54);
  for (const x of [.675,.915]) {
    b.box(trim,x,.572,-.382,.032,.226,.018);
    b.box('metal:#9d9480',x,.729,-.392,.021,.029,.006);
    b.rod(canvas,[x,.79,-.38],[x,.863,-.29],.018);
  }
  b.rod(trim,[.675,.86,-.29],[.915,.86,-.29],.017);
  b.disc('metal:#c7ac82',.494,-.37,.548,.032,.018,.011,10);
  // Rotated square coral planter, cream saucer and folded leaves.
  const corner=(i,r,h)=>[-.04+r*cos(i*PI/2+.34),h,-.25+r*sin(i*PI/2+.34)];
  for (const [k,r,h,R,H] of [[white,.143,.548,.152,.57],[white,.152,.57,0,.57],
    ['#bf4437',.118,.57,.138,.723],['#de584c',.138,.723,.131,.732],['#392a1b',.131,.731,0,.731]]) {
    for (let i=0;i<4;i++) b.quad(k,corner(i,r,h),corner(i+1,r,h),corner(i+1,R,H),corner(i,R,H));
  }
  for (let i=0;i<31;i++) {
    const a=2.4*i, r=.023+.094*(i%7)/6, h=.916-.49*r+.036*sin(7*i);
    const p=(u,v,y)=>[-.04+u*cos(a)-v*sin(a),y,-.25+u*sin(a)+v*cos(a)];
    b.rod('#718137',p(.22*r,0,.73),p(r,0,h),.003,.0015,5);
    for (const s of [-1,1]) for (const t of [-1,1]) {
      const leaf=(u,v,y)=>p(r+u,s*u*.59+v,h+y);
      const k=['#658535','#3b692e','#90aa48','#527730'][(i+t+2)%4];
      b.quad(k,leaf(0,0,0),leaf(.015,.018*t,.008),leaf(.032,.016*t,.004),leaf(.032,0,.016));
      b.quad(k,leaf(.032,0,.016),leaf(.032,.016*t,.004),leaf(.044,.009*t,-.006),leaf(.054,0,-.022));
    }
  }
}

// The irregular salon hang. Original small monochrome cut-paper busts, seen from -Z.
function gallery(b) {
  const inks=['#231f20','#4e4540','#786d61','#9d9180','#c1b6a2','#dfd4bd','#fff6df'];
  // centre, vertical format, head height, horizontal offset, tilt, background, hair, coat, beard, shade
  const prints=[
    [-.646,2.093,0,.116,-.08,-.21,4,0,0,0,1],[-.92,2.17,1,.173,.01,.12,0,1,0,1,0],
    [-.82,1.841,0,.12,-.059,.04,1,4,5,0,2],[-1.174,1.879,0,.204,-.051,.34,0,0,0,0,1],
    [-.699,1.591,0,.109,.022,.18,1,1,0,0,2],[-1.106,1.615,0,.254,.045,-.38,0,1,0,1,0],
    [-.942,1.346,0,.224,-.028,-.6,2,5,3,0,0],[-1.241,1.332,1,.236,.007,-.1,1,0,0,0,1],
    [-1.879,2.032,1,.23,.011,.2,3,1,0,0,0],[-1.709,1.678,1,.16,0,0,1,6,0,6,0],
    [-2,1.75,0,.19,-.026,.31,5,2,1,0,1],[-1.741,1.352,1,.251,-.005,-.1,3,6,1,0,0],
    [-1.974,1.459,1,.184,-.011,.36,5,0,0,0,0],
  ];
  prints.forEach(([x,y,t,h,u,a,bg,hair,coat,beard,d],i)=>{
    const w=t ? .1 : .15, r=t ? .15 : .105;
    b.box(ebony,x,y-r,-.18,2*w,2*r,.018);
    b.box(inks[bg],x,y-r+.004,-.19,2*w-.008,2*r-.008,.002);
    let z=-.191;
    const bound=(v,k)=>Math.max(.004-k,Math.min(k-.004,v));
    const yaw=[2,-4,8,10,-6,3,2,-4,-7,0,-12,-2,-5][i], scale=.99+.13*cos(i*1.76);
    const p=(s,v)=>[x-bound(u+.01*h*(cos(a)*s*scale-sin(a)*v),w),y-bound(.01*h*(v*cos(a)+s*scale*sin(a))-.021,r),z];
    const q=(k,...uv)=>{
      z-=.00035;
      b.quad(inks[k],p(uv[0],uv[1]),p(uv[2],uv[3]),p(uv[4],uv[5]),p(uv[6],uv[7]));
    };
    const face=(k,...uv)=>q(k,...uv.map((n,j)=>j%2 ? n : n+yaw));
    q(coat,-95,160,-78,58,-16,35,10,160); q(coat,-14,160,-20,35,79,56,94,160);
    q(3-d,-19,32,14,30,19,49,1,65); q(5-d,-22,38,-8,50,5,69,-32,45);
    q(hair,-38,0,-34,-36,-15,-50,21,-45); q(hair,-35,7,-20,-48,32,-40,35,12);
    q(3-d,-30,-24,24,-29,32,16,-24,26); q(3-d,-24,24,30,11,15,46,-7,50);
    q(5-d,-24,-31,18,-34,14,28,-19,29); q(6-d,-24,-24,8,-27,4,-6,-22,-5);
    q(4-d,-26,5,-11,11,-4,40,-20,31); q(6-d,7,5,19,3,12,24,8,20);
    if (i===12) q(0,-35,-16,-31,-42,27,-40,34,-15);
    if (hair>3) q(6,-32,-20,-26,-39,22,-42,13,-30);
    if (Math.abs(yaw)>6) {
      const s=Math.sign(yaw);
      q(2-d,-32*s,-14,-21*s,-30,-7*s,20,-18*s,30);
      q(hair,-38*s,-4,-31*s,-36,25*s,-36,-13*s,-26);
    }
    for (const s of [-1,1]) {
      const arch=2*Math.sin(i+s);
      face(2-d,4*s,-8-arch,16*s,-10,23*s,-6,8*s,-4);
      face(4-d,6*s,-3,23*s,-5,18*s,5,10*s,4);
      face(6-d,8*s,0,19*s,-2,19*s,0,12*s,2);
      face(1,11*s,-2,15*s,-2,15*s,2,12*s,2);
      face(3-d,7*s,17,14*s,23,20*s,33,16*s,30);
      if (beard===6) q(6,23*s,-32,35*s,-21,46*s,46,24*s,22);
      if (i===6) face(1,4*s,-5,27*s,-8,24*s,-4,4*s,-3);
    }
    face(6-d,-3,-5,3,-4,7,14,-4,17); face(3-d,-7,16,6,14,2,19,-6,18);
    if (beard) {
      q(beard,-26,16,-6,34,8,58,-17,46); q(beard,27,9,16,45,1,58,-5,36);
      q(beard,-17,29,-5,20,6,20,18,28);
    }
    const lip=i===6 ? 21 : [3,5,12].includes(i) ? 24 : 28;
    face(1,-13,lip,3,25,14,lip,2,29); face(5-d,-8,30,10,28,7,31,-3,32);
    if (i===5) {
      q(6,-47,-30,-32,-31,-29,14,-42,11);
      q(5,-41,9,-29,4,-43,37,-61,41);
    }
    if ([4,8,12].includes(i)) {
      const s=i===8?-1:1;
      q(5-d,13*s,31,23*s,20,39*s,35,28*s,54);
      q(6-d,29*s,42,38*s,29,53*s,74,37*s,95);
    }
  });
}
