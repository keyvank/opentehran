export const section = {
  title: 'Living wall under the curved balcony', fa: 'دیوار سبز زیر تراس منحنی اطلس مال',
  photos: [
    // Balad, Atlas Mall, @marco_polo.ir: poi_photo-374956 (front), poi_photo-374955 (court)
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377041.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605376973.jpg'
  ],
  observed: 'Eight staggered, deep brown-framed openings interrupt the hanging grasses and broad leaves. A dark stone base has round inset lights and a grille. Two rows of downlights follow the cream balcony above.',
  estimated: 'The photos show planting below the glass-railed balcony, not whether there are planters on its deck. Radii, recess depths, plant groupings and the extent of the flanking glazing are approximate.',
  camera: [1.3, 1.64, 9.6], target: [0, 4.93, 0]
};

export function draw(b, sign) {
  const {sin, cos, abs, PI} = Math;
  let seed = 133;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const pick = a => a[Math.floor(rand() * a.length)];
  // Developed distance along the convex garden; reverse the radius at the glazed returns.
  const P = (s, y, d) => {
    const t = abs(s), a = 5.5 / 9;
    if (t <= 5.5) return [(9+d)*sin(s/9), y, (9+d)*cos(s/9)-9];
    const u = a - (t-5.5)/7;
    return [Math.sign(s)*(16*sin(a)-(7-d)*sin(u)), y, 16*cos(a)-(7-d)*cos(u)-9];
  };
  const face = (k,l,r,y,h,d) => b.quad(k,P(l,y,d),P(r,y,d),P(r,y+h,d),P(l,y+h,d));
  const ledge = (k,l,r,y,a,c) => b.quad(k,P(l,y,c),P(r,y,c),P(r,y,a),P(l,y,a));
  const steel = 'metal:#b4bdc1', seam = '#23282b', cream = 'stone:#e6dcd0', lamp = 'glow:#ffeac0';
  b.floor('stone:#535c68',0,4,36,19,0);
  for (let i=-18; i<=18; i++) for (const dir of [-1,1]) {
    const x = i*1.6, u = x+dir*15;
    b.quad('#858d94',[x,.003,-3],[x+.014,.003,-3],[u+.014,.003,12],[u,.003,12]);
  }
  // Spandrels, balcony soffit and the glass wind screen in its metal shoe.
  for (let i=-14; i<14; i++) {
    const l=i*1.1, r=l+1.1, s=l+.55;
    const band = (y,n,d) => {
      face('#877f75',l,r,y,.31*n,d-.02);
      for (let j=0; j<n; j++) face(cream,l+.006,r-.006,y+j*.31,.298,d);
      ledge('plaster:#c2b9a9',l,r,y,-1.7,d);
      ledge('stone:#b9b6aa',l,r,y+n*.31,-1.7,d);
      face('metal:#928373',l,r,y,.042,d+.012);
    };
    const pane = (y,h,d,tint) => {
      face(seam,l,r,y,h,d-.028);
      face(tint,l+.014,r-.014,y+.025,h-.05,d);
      face('glass:#89b2cf',l+.012,r-.012,y+.02,h-.04,d+.021);
    };
    band(8.5,6,1.87);
    face(steel,l,r,10.36,.1,1.79);
    face('glass:#a7d1dc',l+.008,r-.008,10.45,.99,1.76);
    b.rod(steel,P(l,11.44,1.76),P(r,11.44,1.76),.027,.027,5);
    face(steel,l,l+.042,10.41,.99,1.77);
    pane(10.36,3.8,-1.6,i%3 ? '#6596c5' : '#749fcd');
    if (abs(s)>5.5) {
      band(4.05,4,-.54);
      pane(0,4.05,-.8,i%2 ? '#132928' : '#1c3533');
      pane(5.29,3.21,-.8,i%3 ? '#28434c' : '#36525d');
      face('metal:#16282f',l,r,2.87,.045,-.76);
      face('metal:#16282f',l,r,7.53,.042,-.76);
      continue;
    }
    for (const d of [.65,1.53]) {
      const [x,,z] = P(s,8.5,d);
      b.disc('metal:#786547',x,z,8.481,.092,.092,.021,8);
      b.disc(lamp,x,z,8.475,.058,.058,.008,8);
    }
    // Charcoal plinth, lip, horizontal grille & inset path lights.
    ledge('stone:#343d46',l,r,1.13,-.7,.48);
    for (const a of [l,s]) {
      face('stone:#343e4a',a,a+.55,0,.98,.48);
      face('#515a63',a,a+.012,0,.98,.481);
      face('#141d25',a,a+.55,.98,.15,.46);
      for (let j=0;j<5;j++) face('metal:#828f99',a,a+.55,.988+.031*j,.012,.467);
      for (let j=0;j<8;j++) face('metal:#697782',a+j*.069,a+j*.069+.008,.98,.15,.47);
      face(steel,a,a+.55,1.115,.034,.485);
    }
    b.rod(steel,P(s,.74,.47),P(s,.74,.505),.086,.086,10);
    face(lamp,s-.056,s+.056,.719,.042,.509);
  }
  // White angular lettering in the right-hand return in the court view.
  for (let i=0; i<4; i++) {
    const l=10.4+i*.29, r=l+.26, k='glow:#e8f4ff';
    face(k,l,r,3.24,.075,-.739);
    face(k,r-.04,r,3.315,.44,-.739);
    face(k,l,l+.042,3.315,.44,-.739);
    face(k,l+.102,i%2 ? r-.04 : l+.16,3.68,.075,-.739);
  }
  const [sx,,sz]=P(10.98,3.11,-.72);
  sign(sx,3.11,sz,.79,.147,'','BURGER PLANET','transparent','#e8f4ff',5.5/9-5.48/7);

  // Centre on arc, sill, outside width and height, traced by tier, not a regular grid.
  const bays = [[-3.98,2,1.24,1.62],[.36,1.63,2.04,2.28],[3.31,2,1.53,1.74],
    [-3.26,5.37,1,1.14],[-.81,4.16,1.56,1.67],[1.97,4.54,1.08,1.18],
    [-.4,6.36,1.87,1.86],[3.13,6.28,1.37,1.42]];
  const jamb = (k,x,y,h,d,f) => b.quad(k,P(x,y,d),P(x,y,f),P(x,y+h,f),P(x,y+h,d));
  for (const x of [-5.5,5.5]) jamb('#1b2b1d',x,1.13,7.37,-.81,.06);
  for (const [x,y,w,h] of bays) {
    const l=x-w/2, r=x+w/2, top=y+h, wood='wood:#68392e', shadow='wood:#341e1c';
    face(y>6?'#506873':y>4?'#575750':'#172225',l,r,y,h,-.62);
    face('glass:#556977',l,r,y,h,-.59);
    for (const j of [l+.18,x+.18]) face(seam,j,j+.032,y,h,-.56);
    for (const t of [.45,.75]) face(seam,l,r,y+h*t,.034,-.56);
    for (const a of [l,r-.074]) {
      face(wood,a,a+.074,y,h,.164);
      jamb(shadow,a===l?a+.074:a,y+.2,h-.4,-.63,.163);
    }
    ledge(wood,l,r,y+.2,-.63,.168);
    ledge('wood:#25191b',l,r,top-.2,-.63,.168);
    for (const sy of [y,top-.2]) {
      face(shadow,l,r,sy,.2,.17);
      const n=Math.ceil(w/.1);
      for (let j=0;j<n;j++) face(pick([wood,'wood:#80483a','wood:#754131']),l+w*j/n,l+w*(j+1)/n-.006,sy,.2,.177);
    }
  }
  // Cut out the planting substrate so the eight reveals are open all the way to the glazing.
  const cuts=[-5.5,5.5,...bays.flatMap(([x,,w])=>[x-w/2,x+w/2])].sort((a,b)=>a-b);
  for (let i=1;i<cuts.length;i++) {
    const l=cuts[i-1],r=cuts[i];
    let bottom=1.13;
    for (const [x,y,w,h] of bays.filter(([x,,w])=>abs((l+r)/2-x)<w/2).sort((a,b)=>a[1]-b[1])) {
      face('#1b3218',l,r,bottom,y-bottom,0);
      bottom=y+h;
    }
    face('#1b3218',l,r,bottom,8.5-bottom,0);
  }
  // Pointed leaves in fans. Winding bands of lime ivy, silver foliage and dark broad leaves.
  const colors = [['#1a4220','#255828','#3b6b28','#47772a'],['#507322','#698c28','#8ba332','#b9be57'],
    ['#385735','#668054','#869c72','#a5b88a'],['#123c27','#1c532c','#25612a','#397433']];
  for (let i=0;i<1730;i++) {
    const x=rand()*11-5.5, y=1.26+rand()*7.2;
    if (bays.some(([s,t,w,h])=>abs(s-x)<w/2 && y>t && y<t+h)) continue;
    const u=x+.3*sin(y*1.95)+.11*sin(x*5+y*4), v=y+.24*cos(x*3);
    const group=v<4 && (abs(u+2)<1 || u>1.3) ? 1 : abs(u-.54)<.46 && v<6 ? 2 :
      (v>5 && abs(u-1)<1 || u< -2.6 && v<4) ? 3 : 0;
    const phase=rand()*PI*2, length=(group===3?.27:.2)*(.73+rand()*.63);
    for (let j=0;j<5;j++) {
      const a=phase+j*1.257, dx=cos(a)*length, dy=(sin(a)-.36)*length, d=.13+rand()*.19;
      const k=group===1 && x>1 && rand()<.067 ? '#efe3b6' : pick(colors[group]);
      b.quad(k,P(x,y,-.012),P(x+dx*.6-dy*.42,y+dy*.6+dx*.42,d*.65),
        P(x+dx,y+dy,d),P(x+dx*.6+dy*.42,y+dy*.6-dx*.42,d*.85));
    }
  }
  // Cascades of strap-shaped blades over the sills.
  for (const [s,t,w,h] of [[-3,5.1,1.1,2.1],[-1.89,6.36,1.17,1.69],[.51,5.7,.53,1.88],[2.72,6.34,.69,1.33],[5,8.34,.89,2.43]]) {
    for (let i=0;i<41;i++) {
      const x=s+(rand()-.5)*w, y=t-rand()*.38, len=h*(.55+rand()*.6), phase=rand()*6.28;
      const blade=(u,r)=>P(x-.18*u+.12*sin(phase+u*5)+r*(1-u*.94),y-u*len,.09+.4*sin(u*2.15)+.09*cos(phase));
      const k=pick(['#718638','#3c6b37','#8d9c46','#295126','#b3995c']);
      for(let j=0;j<5;j++) b.quad(k,blade(j/5,0),blade(j/5,.04),blade((j+1)/5,.04),blade((j+1)/5,0));
    }
  }
}
