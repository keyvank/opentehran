// Goharbin's Opal slideshow at https://www.goharbin.com/locations/#opal
// Attachment 22979: arcade side; 28330: reverse view down the sales counter.
export const section = {
  title: 'Goharbin jewellery vitrines',
  fa: 'ویترین‌های جواهری گوهربین',
  photos: [
    'https://www.goharbin.com/wp-content/uploads/2020/04/Goharbin-opal-shopping-center-gallery.jpg',
    'https://www.goharbin.com/wp-content/uploads/2021/09/goharbin-at-opal-shopping-center-2021.jpg'
  ],
  observed: 'Five projecting gold frames hang between slender uprights in the glass frontage. Black necklace forms and small stands sit below the raised G pattern and bilingual name. Inside, teal-lined wall cases interrupt gold lattice panels opposite a long, lit counter.',
  estimated: 'Bay widths and heights are scaled from the entrance. The two views give only part of the room: depth, counter position and far wall are compressed. Filigree, jewellery arrangements and stone veining are approximated.',
  camera: [-7.98, 1.63, 4.28], target: [-5.74, 1.68, 1.08]
};

export function draw(b, sign) {
  const gold = 'metal:#ebc47a', edge = 'metal:#fff0aa', bronze = 'metal:#b38546';
  const onyx = 'stone:#1c1e2d', velvet = 'fabric:#101321', teal = 'fabric:#12404a';
  const clear = 'glass:#c5e1e2', lamp = 'glow:#fff3d4', dark = '#11131d', sides = [-1, 1];
  const {sin, cos, PI} = Math;
  const face = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Flat ribbons for the chains, pierced screens and the fascia's layered relief.
  function ribbon(k,n,p) {
    for (let i=0; i<n; i++) b.quad(k,p(i,0),p(i+1,0),p(i+1,1),p(i,1));
  }
  b.box('stone:#cecdd1',0,-.12,2.52,20,.12,4.8);
  for (let i=0;i<64;i++) {
    const x=8.5*sin(71*i), z=.34+(i*1.71)%3.82;
    ribbon(i%3?'#aeacac':'#85838a',8,(j,k)=>[
      x+.095*j+.051*sin(17*j+i),.002,z+.04*j*cos(i)+.053*sin(i+5*j)+k*(.01+.009*cos(j*23+i))
    ]);
  }
  b.box('stone:#343237',0,-.12,-2.36,16,.12,4.96);
  b.box(onyx,0,0,-4.74,15.8,3.35,.2);
  b.box(dark,0,3.24,-2.31,15.8,.14,4.7);
  b.box('plaster:#faf8f6',0,4,.9,20,.2,7);
  b.box('plaster:#efe4d2',8.63,0,-.32,.86,4,.78);
  b.box('plaster:#e7dfd1',9.08,0,2.17,.1,4,4.22);
  b.box('glow:#ffd89f',8.25,0,.074,.052,4,.028);
  for (const s of sides) {
    b.box(onyx,s*7.8,0,-2.31,.2,3.3,4.68);
    for (const d of [.23,.37]) {
      b.floor(gold,s*(7.7-d),-2.31,.023,4.6,.004);
      b.floor(gold,0,-d,15.4-2*d,.023,.004);
    }
    b.floor(lamp,0,2.25+s*.45,19,.085,3.995);
  }
  for (const z of [-.77,-1.69,-2.48,-3.02,-4.18]) {
    b.box(bronze,0,3.219,z,15.4,.021,.028);
    if (z===-1.69 || z===-3.02) for (let i=-7;i<=7;i++) b.disc(lamp,i,z,3.204,.052,.052,.02,8);
  }
  // Chamfered, mitred surrounds. Each frame steps back to a black gasket.
  function vitrine(x,z,w,index,inside=false) {
    const h=inside ? .92 : 1.07, y=1.46-h/2, a=w/2-.11, bed=y+.115;
    const corner=(i,t,d) => [x+[-1,1,1,-1][i]*(w/2-t), y+(i<2?t:h-t), z+d];
    for (const [k,u,v,f,g] of [[bronze,0,0,-.36,0],[edge,0,.014,0,.012],['#ffe19a',.014,.096,.012,-.039],[edge,.096,.104,-.039,-.04],[bronze,.104,.11,-.04,-.35]]) {
      for (let i=0;i<4;i++) {
        const j=(i+1)%4;
        b.quad(k,corner(i,u,f),corner(j,u,f),corner(j,v,g),corner(i,v,g));
      }
    }
    if (inside || index) b.box(inside?teal:velvet,x,y,z-.357,w-.006,h,.018);
    else face(clear,x,y,z-.353,w,h);
    b.floor(inside?'#bee2e3':'#d4d4de',x,z-.2,2*a,.3,bed);
    b.floor('glow:#efffff',x,z-.163,2*a-.04,.083,y+h-.117);
    b.floor('glow:#c2d8e6',x,z-.058,2*a,.018,bed+.002);
    face(clear,x,bed,z-.045,2*a,h-.225);
    if (inside) b.floor(clear,x,z-.2,2*a,.29,1.48);
    const pair=w>1.3, count=inside?3:pair?7:4;
    for (const side of pair?sides:[index%2?-.4:.4]) {
      const cx=x+side*a*.46, cz=z-.229, long=side>0, metal=index%2?'glow:#d7ad60':'glow:#c9dcf9';
      b.box(velvet,cx,bed,cz,.198,.06,.14);
      b.lathe(velvet,cx,cz,bed+.06,[[.048,0],[.11,.151],[.129,.226],[.068,.26],[.058,.308],[0,.318]],12,.66);
      const drop=long ? .161 : .064;
      const link=(i,j)=>{
        const t=i/7-1;
        return [cx+.089*t,bed+.309-drop*(1-t*t)+j*.011,cz+.092-.04*t*t];
      };
      ribbon(metal,14,link);
      if (!inside) for (let i=1;i<=13;i+=3) b.ball('glow:#ffffff',...link(i,.5),.008,.009,.006,4);
      b.ball(long?'#e4faff':edge,cx,bed+.303-drop,cz+.095,.013,.021,.009,5);
    }
    // Paired stud mounts and low bracelet pads on the front ledge.
    for (let j=0;j<count;j++) {
      const cx=x+(2*j+1-count)*a/count, cz=z-.099, top=bed+.03+(j%3)*.008;
      b.box(velvet,cx,bed,cz,.115,top-bed,.079);
      if ((j+index)%2) {
        b.box(velvet,cx,top,cz,.07,.061,.018);
        for (const s of sides) b.box('glow:#d6c6ab',cx+s*.021,top+.022,cz+.013,.011,.036,.012);
      } else ribbon('glow:#b8ad96',8,(i,k)=>[cx+(.039+k*.008)*cos(i*PI/8),top+(.039+k*.008)*sin(i*PI/8),cz+.008]);
    }
  }
  // Five panels of overlapping gold loops behind the counter.
  for (let i=0;i<5;i++) {
    const x=-6.29+1.41*i;
    b.box(dark,x,0,-4.578,1.28,3.22,.12);
    for (const s of sides) b.box(gold,x+s*.61,0,-4.482,.052,3.22,.09);
    for (let r=0;r<17;r++) for (let j=0;j<5-(r%2);j++) {
      const cx=x+(j-2+(r%2)*.5)*.215, y=.19+r*.176;
      if (y>1.05 && y<1.88) continue;
      ribbon(gold,10,(a,t)=>[cx+(.144+.012*t)*cos(a*PI/5),y+(.144+.012*t)*sin(a*PI/5),-4.505+j*.002]);
    }
    vitrine(x,-4.127,.99,i,true);
  }
  b.rod(gold,[-3.47,2.49,-4.496],[-3.47,2.49,-4.473],.183,.183,24);
  b.rod(dark,[-3.47,2.49,-4.472],[-3.47,2.49,-4.468],.162,.162,24);
  sign(-3.47,2.49,-4.466,.23,.26,'','G','transparent','#e9c274');
  for (const x of [1.01,2.44,3.87,5.3,6.73]) {
    for (const s of sides) b.box(gold,x+s*.6,0,-4.57,.032,3.24,.14);
    vitrine(x,-4.25,.99,1,true);
  }
  // Gold-edged island, fluted kick panels, green velvet trays under glass.
  b.box(velvet,-3.39,0,-2.41,6,.83,.68);
  for (let i=0;i<112;i++) face('#30303b',-6.355+i*.0534,.065,-2.068,.015,.714);
  for (let i=0;i<=3;i++) b.box(gold,-6.39+i*2,0,-2.41,.054,1.13,.732);
  for (const y of [.018,.786]) b.box(gold,-3.39,y,-2.41,6.06,.044,.749);
  for (const s of sides) b.box(gold,-3.39,1.119,-2.41+s*.351,6.06,.044,.047);
  b.floor(clear,-3.39,-2.41,6,.714,1.164);
  face(clear,-3.39,.83,-2.055,6,.289);
  b.box(teal,-3.39,.83,-2.741,6,.29,.03);
  b.floor(lamp,-3.39,-2.7,6,.042,1.115);
  b.box(gold,-6.04,.739,-3.12,.8,.046,.74);
  b.floor(velvet,-6.04,-3.12,.75,.68,.787);
  for (const x of [-6.73,-5.35]) {
    const s=x<-6?-1:1;
    for (const u of sides) for (const v of sides)
      b.rod(dark,[x+u*.195,0,-3.14+v*.204],[x+u*.161,.45,-3.14+v*.16],.015,.026,6);
    b.ball(velvet,x,.466,-3.14,.258,.066,.235,10);
    b.ball(velvet,x+.207*s,.654,-3.14,.059,.236,.227,10);
  }
  for (let i=0;i<18;i++) {
    const x=-6.223+i/3;
    b.box(teal,x,.83,-2.397,.294,.03,.544);
    for (let j=0;j<3;j++) b.box(i%2?edge:'#eef0f1',x,.86,-2.24-j*.15,.1,.018,.052);
  }
  // Arcade glazing stops at the four sides of each suspended box.
  for (const [i,[x,w,left,right]] of [[-6.52,1.56,-7.7,-5.34],[-2.24,1.03,-3.44,-.98],[2.19,1.03,.98,3.5],[5,1.02,4.15,5.68],[6.62,1.36,5.68,7.7]].entries()) {
    for (const s of sides) b.box(gold,x+s*(w/2-.04),0,-.018,.046,2.68,.084);
    for (const [l,r] of [[left,x-w/2],[x+w/2,right]]) face(clear,(l+r)/2,0,-.023,r-l,2.68);
    face(clear,x,0,-.023,w,.925);
    face(clear,x,1.995,-.023,w,.685);
    for (const y of [0,2.626]) b.box(gold,(right+left)/2,y,-.022,right-left,.054,.072);
    vitrine(x,.124,w,i);
  }
  for (const [x,w] of [[-8.85,2.3],[-4.39,1.9],[3.825,.65],[7.95,.5]]) {
    b.box(onyx,x,0,-.236,w,x< -8?4:2.68,.67);
    b.box('#14151e',x,0,.105,w,.105,.02);
    for (let i=0;i<4;i++) ribbon('stone:#706e7a',6,(j,k)=>[x+w*(.23*sin(i*7)+j*.035* (i%2?1:-1)+.022*cos(j*4)),.24+i*.55+j*.093+k*.006,.101]);
  }
  for (const s of sides) {
    b.box(gold,s*.952,0,-.17,.094,2.68,.5);
    b.box(bronze,s*.884,0,-.42,.041,2.68,.058);
    b.rod(gold,[s*.85,.76,-.312],[s*.85,1.77,-.312],.022);
    for (const y of [.84,1.69]) b.rod(bronze,[s*.85,y,-.312],[s*.89,y,-.42],.013);
    b.disc(lamp,s*.35,-.18,2.66,.059,.059,.024,10);
  }
  b.box('#1c1e2b',0,2.68,-.257,15.4,1.32,.72);
  for (const y of [2.68,3.965]) b.box(dark,0,y,.128,15.4,.035,.065);
  // Overscale overlapping Gs, cut off by the top and bottom rails.
  for (const s of sides) for (const [u,y,r] of [[2.03,3.81,.49],[2.82,3.02,.52],[3.34,3.83,.41],[3.77,2.87,.38],[4.53,3.2,.56],[5.16,3.89,.51],[5.48,3.08,.41],[6.44,3.1,.72],[7.07,3.93,.48]]) {
    const x=u*s, z=.137+(u%1)*.025, clip=t=>Math.max(2.713,Math.min(3.966,t));
    for (const a of [1,.75]) {
      const p=(i,t,d=z)=>[x+r*(a-.13*t)*cos(.44+i*.265),clip(y+r*(a-.13*t)*sin(.44+i*.265)),d];
      ribbon('#343848',22,p);
      if (a===1) ribbon(dark,22,(i,t)=>p(i,0,t?z:.104));
    }
    b.box('#343848',x+.49*r,clip(y-.08*r),(.103+z)/2,1.21*r,.13*r,z-.102);
  }
  for (const [d,c] of [[0,'#090a0d'],[.022,'#ffe5a0']]) {
    sign(0,3.49+d,.11+d,2.34,.62,'گوهربین','','transparent',c);
    sign(.4,3.064+d,.11+d,1.42,.28,'','Goharbin','transparent',c);
  }
}
