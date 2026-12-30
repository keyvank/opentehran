export const section = {
  title: 'Sana · the two ribbed gallery rims',
  fa: 'سانا · لبه‌های چوبی دو طبقهٔ مشرف به آتریوم',
  photos: [
    // Balad, Sana Shopping Center, Andarzgoo — poi_photo-281978, poi_photo-809048, poi_photo-281985
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-ab99a2204c0445e2af14807da26f178f.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/813419d546974ff5beb541479c2fbbf9-ei_1642773645545.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-da81c2a5c7024700b850de7ffae7f893.jpg',
    // poi_photo-281983 (plan from above), poi_photo-281973 (bench), poi_photo-281972 (edge detail)
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a204578322d1433bb2050fb964d5824b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-ee52ecbe07a44059a477892af0ebb89b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-7b2f9089eafc4fa4b174d7c253289a58.jpg'
  ],
  observed: 'On the yellow swoosh side, close vertical brown fins follow the curve of two floor edges. Small amber lights sit between their feet. Pale stepped soffits, round columns, clear guards and a bench between two dark palm pots.',
  estimated: 'Partial arc viewed from the void. Radius, timber section, lamp spacing and floor heights scaled from people and rails. Shop interiors and escalator landings compressed; temporary hanging fruit omitted.',
  camera: [3.4, 1.65, 8.15], target: [0, 1.52, 0]
};

export function draw(b) {
  const { sin, cos } = Math, R = 11.4, H = 4.9;
  const cream = 'plaster:#f6ead7', gold = 'stone:#dbb98a', steel = 'metal:#b9b3a5';
  const ink = 'metal:#29252a', glass = 'glass:#b8d7dc', light = 'glow:#fff7d9';
  // s is developed length along the fin tips; d runs back into the gallery.
  const p = (s,d,y) => [(R+d)*sin(s/R), y, R-(R+d)*cos(s/R)];
  const sweep = (k,s,t,d,y,e,h) => b.quad(k,p(s,d,y),p(t,d,y),p(t,e,h),p(s,e,h));
  const face = (k,s,t,d,y,h) => sweep(k,s,t,d,y,d,h);
  const ring = (k,s,t,d,e,y) => sweep(k,s,t,d,y,e,y);
  const reveal = (k,s,d,e,y,h) => b.quad(k,p(s,d,y),p(s,e,y),p(s,e,h),p(s,d,h));
  const woods = ['wood:#905735','wood:#75432b','wood:#834e32','wood:#9c6542','wood:#78452e'];
  // Section through the projecting nosing, dark recess, bead, light shelf and drop.
  const profile = [
    [1.84,0,gold],[.29,0,steel],[.29,.115,steel],[.11,.115,steel],[.11,0,steel],
    [-.024,0,steel],[-.024,-.065,ink],[.116,-.065,'#281918'],[.116,-1.22,ink],
    [-.014,-1.22,steel],[-.014,-1.26,cream],[.49,-1.26,'plaster:#c6ab92'],
    [.49,-1.09,'plaster:#e5cfb2'],[1.04,-1.09,cream],[1.04,-1.47,cream],
    [1.84,-1.47,'plaster:#c9ae96'],[1.84,-1.19]
  ];
  for (const y of [0,H]) {
    for (let i=0; i<48; i++) {
      const s = (i-26)*.4, t = s+.4;
      for (let j=1; j<profile.length; j++) {
        const [d,a,k] = profile[j-1], [e,c] = profile[j];
        sweep(k,s,t,d,y+a,e,y+c);
      }
      // Eight deep blades to a light bay. Side cheeks remain visible from oblique views.
      for (let j=0; j<4; j++) {
        const a = s+.028+j*.1, c = a+.044;
        reveal('wood:#58311f',a,0,.117,y-1.22,y-.065);
        reveal('wood:#49281e',c,0,.117,y-1.22,y-.065);
        face(woods[(i*3+j)%5],a,c,0,y-1.22,y-.065);
        face('wood:#b48057',a,a+.005,-.001,y-1.22,y-.065);
      }
      if (i%2) {
        for (let j=0; j<3; j++) {
          const d=.082-.022*j, h=y-.85-.086*j;
          b.quad(['#683922','#bd703a','glow:#ffaf56'][j],p(s-.028,d,y-1.2),p(s+.028,d,y-1.2),
            p(s+.012,d,h),p(s-.012,d,h));
        }
        face(light,s-.023,s+.023,.013,y-1.183,y-1.111);
        ring(ink,s-.033,s+.033,0,.115,y-1.19);
        const a = s-.4, c = s+.4;
        face(glass,a+.002,c-.002,.20,y+.1,y+1.07);
        face('#70918c',a,a+.006,.20,y+.11,y+1.07);
        b.rod(steel,p(a,.20,y+1.075),p(c,.20,y+1.075),.032,.032,8);
      }
      if (i%5===3) {
        // Nested pools of light on the recessed curved riser.
        for (let j=0; j<4; j++) {
          const w=.43-.092*j, d=1.029-.003*j;
          b.quad(['#f8e6bf','#ffedc8','glow:#ffedc1',light][j],p(s-w,d,y-1.464),
            p(s+w,d,y-1.464),p(s+.055,d,y-1.16-.04*j),p(s-.055,d,y-1.16-.04*j));
        }
        ring(ink,s-.066,s+.066,.18,.31,y-1.265);
        ring(light,s-.046,s+.046,.2,.29,y-1.27);
        ring(light,s-.044,s+.044,1.34,1.43,y-1.474);
      }
    }
    for (const s of [-10.4,8.8]) reveal(cream,s,.116,1.84,y-1.24,y);
  }

  // Stone concourse wraps a slot behind the solid outer strip.
  for (const y of [-H,0,H]) {
    for (let i=-13; i<11; i++) {
      const s=i*.8,t=s+.8, slot=i>=-10 && i<-2;
      if (y<0) ring(gold,s,t,-3,1.84,y);
      if (y===H) ring(cream,s,t,0,1.84,y+3.43);
      if (!slot || y<0) ring(gold,s,t,1.84,4.24,y);
      if (!slot || y===H) ring(cream,s,t,1.84,4.24,y+H-1.19);
      if (slot && y!==H) for (const d of [1.84,4.24]) face(cream,s,t,d,y+H-1.19,y+H);
      ring(i%3?'stone:#dfc196':gold,s,t,4.24,7.44,y);
      ring(cream,s,t,4.24,7.44,y+H-1.19);
      ring(light,s,t,4.71,4.79,y+H-1.20);
      ring(light,s,t,5.78,5.84,y+H-1.20);
      ring(light,s+.37,s+.43,6.03,6.12,y+H-1.20);
      ring(ink,s,t,6.17,6.69,y+.012);
      if (y>=0 && (i<-6 || i===-4 || i===-3 || (y===H && i>0))) {
        face(cream,s,t,6.58,y+.02,y+3.72);
        face('stone:#c7bbaa',s,s+.007,6.57,y+.02,y+3.72);
        continue;
      }
      face(y<0?'stone:#ceab84':'metal:#252427',s,t,7.44,y,y+3.72);
      face(ink,s,s+.12,6.56,y,y+3.72);
      face(ink,s,t,6.56,y+3.28,y+3.72);
      face(glass,s+.12,t,6.61,y+.04,y+3.27);
      if ((y===0 && (i===-2 || i===4)) || (y<0 && i%4===0)) {
        face('metal:#322e2b',s+.18,t-.06,7.12,y+.27,y+2.99);
        face('glow:#fffdf1',s+.21,t-.09,7.09,y+.32,y+2.94);
      } else if (y<0) {
        for (let h=.42;h<2.8;h+=.49) {
          ring(ink,s,t,6.98,7.44,y+h);
          face(light,s,t,6.98,y+h-.035,y+h);
        }
      }
    }
    for (const s of [-8,-.8,6.4]) {
      const [x,,z] = p(s,1.43,y);
      b.disc('#bda17b',x,z,y+.002,.48,.48,.004,20);
      b.lathe(steel,x,z,y,[[.375,0],[.375,.12],[.348,.14]],22);
      b.lathe('stone:#edd7b5',x,z,y,[[.35,.13],[.35,3.43],[.38,3.45]],24);
    }
  }
  // Stacked diagonal flights visible through the gaps between the columns.
  const [ax,,az]=p(-8,3.18,0), [bx,,bz]=p(-1.6,3.18,0);
  for (const y of [-H,0,H]) {
    const q=(u,w,h)=>[ax+(bx-ax)*u+w*sin(4.8/R),y+u*H+h,az+(bz-az)*u+w*cos(4.8/R)];
    for (const w of [-.7,.7]) {
      const band=(k,a,c)=>b.quad(k,q(0,w,a),q(1,w,a),q(1,w,c),q(0,w,c));
      band('metal:#d4d0ca',-1.03,-.08);
      band(steel,-.08,.12);
      band(glass,.12,.94);
      band(ink,.94,1.01);
      band(light,1.01,1.035);
    }
    b.quad(steel,q(0,-.7,-1.03),q(1,-.7,-1.03),q(1,.7,-1.03),q(0,.7,-1.03));
    for (let j=0; j<25; j++) {
      const a=j/25,c=a+.04,h=-H/25;
      b.quad(ink,q(a,-.7,0),q(a,.7,0),q(c,.7,h),q(c,-.7,h));
      b.quad(steel,q(c,-.7,h),q(c,.7,h),q(c,.7,0),q(c,-.7,0));
    }
  }
  // Black recessed storefront and the small yellow mark visible behind the palms.
  face('metal:#363539',0,3.2,6.42,0,3.72);
  face('#151519',.39,2.81,6.28,0,2.98);
  face('metal:#414048',.45,2.75,6.23,.035,2.90);
  const logo = [[-.44,1.96,2],[-.41,1.84,2.1],[-.34,1.77,2.2],[-.32,1.76,2.06],
    [-.27,1.74,1.985],[-.19,1.74,1.96],[-.1,1.77,1.97],[.54,2.19,2.205]];
  for (let j=1; j<logo.length; j++) {
    const [a,l,u]=logo[j-1], [c,m,v]=logo[j], pt=(s,y)=>p(1.6+s,6.07,y);
    b.quad('glow:#ffbf10',pt(a,l),pt(c,m),pt(c,v),pt(a,u));
  }

  // The plain slatted seat and its two flanking, tapered palm tubs.
  ring('#bf996e',.69,2.51,.71,1.31,.004);
  for (let j=0; j<6; j++) ring(woods[j%5],.76,2.44,.74+j*.084,.817+j*.084,.445);
  face('wood:#805330',.76,2.44,.74,.38,.445);
  for (const s of [.76,2.44]) {
    for (const d of [.78,1.18]) face(ink,s-.05,s+.05,d,0,.45);
    for (const a of [s-.05,s+.05]) reveal(steel,a,.78,1.18,0,.45);
    ring(steel,s-.05,s+.05,.74,1.24,.45);
  }
  for (const s of [.24,2.98]) {
    const [x,,z] = p(s,1,0);
    b.disc('#ac855e',x,z,.002,.25,.25,.003);
    b.lathe(ink,x,z,0,[[.145,0],[.235,.76],[.24,.8],[.205,.8]],18);
    b.disc('#3c281c',x,z,.748,.224,.224,.02);
    for (let i=0; i<14; i++) {
      const a=i*2.4+s, r=.46+.25*cos(i*4), h=1+.22*sin(i*7);
      const frond=(t,w=0)=>[x+r*t*cos(a)-w*sin(a),.76+h*t*(1.9-t)-.23*t**5-Math.abs(w)*.6,z+r*t*sin(a)+w*cos(a)];
      b.rod('#686131',frond(0),frond(.42),.012,.008,4);
      for (let j=4;j<10;j++) for (const side of [-1,1]) {
        const t=j/10,w=side*.09*sin((t-.3)*4.45);
        b.quad(i%3?'#53692f':'#899242',frond(t),frond(t+.1),frond(t+.19,w*.62),frond(t+.12,w));
      }
    }
  }
}
