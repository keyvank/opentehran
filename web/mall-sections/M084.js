// Sam Center, Fereshteh — پروانه بنایی on Balad, gallery 2cvpznNGTiCqSy.
export const section = {
  title: 'Sam Center · Illuminated inlays and lobby seating',
  fa: 'سام سنتر · نوارهای نورانی کف و نشیمن لابی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-e88881d1a0b34b288cc4449793de648d.jpg', // poi_photo-299889
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-838870b3a1cd4ce592f9aff491614d02.jpg', // poi_photo-299890
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-10adac6fee0543009d8f1584402f04dc.jpg', // poi_photo-299888
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-75b2ead1be99473bbd234dd6884d1578.jpg', // poi_photo-299886
  ],
  observed: 'Fine broken white veins cross the glossy black floor. Parallel pale strips end in amber-lit panels at the curved ivory border. Two crescent seats face contrasting three-point tables between white drum-clad columns.',
  estimated: 'Strip spacing and furniture footprints scaled from the upper-level view. Curvature, stone veining, reflected light and the spacing and depth of the shop displays are approximated; the study stops short of the escalators.',
  camera: [-2.7, 1.66, 3.8], target: [-2.42, .19, -.58]
};

export function draw(b, sign) {
  let seed = 84;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ink = 'metal:#19181c', steel = 'metal:#c6bdb2', brass = 'metal:#cb9953', cream = 'stone:#ede5da';
  const arc = x => .029*x*x - 6.85, front = x => arc(x)-1.65;
  const band = (k,l,r,d,t,y) => b.quad(k,[l,y,arc(l)+d],[l,y,arc(l)+t],[r,y,arc(r)+t],[r,y,arc(r)+d]);
  const face = (k,l,r,d,y,h) => b.quad(k,[l,y,arc(l)+d],[r,y,arc(r)+d],[r,y+h,arc(r)+d],[l,y+h,arc(l)+d]);

  // Sawn field. The curved ends follow the apron; the long joints remain parallel.
  for (let i=-4; i<4; i++) {
    const x=i*2.7, l=x-1.35, r=x+1.35;
    for (let j=0; j<4; j++) {
      const a=l+j*.675, c=a+.675;
      b.quad('stone:#696058',[a,-.2,5.5],[a,-.2,front(a)-3],[c,-.2,front(c)-3],[c,-.2,5.5]);
      b.quad('metal:#1b1b20',[a,0,arc(a)],[a,0,5.5],[c,0,5.5],[c,0,arc(c)]);
      band('stone:#887e70',a,c,-1.65,0,0);
      band(j%3 ? cream : 'stone:#e7dfd4',a+(j%2 ? 0 : .005),c,-1.65,0,.001);
      // Soft gold cove reflected in the stone
      band('metal:#453837',a,c,2,2.095,.001);
      band('metal:#705448',a,c,2.032,2.067,.0015);
    }
    // Intermittent, tapered calcite threads, deliberately cut at the slab breaks.
    for (let z=5.5; z>Math.min(arc(l),arc(r)); z-=1.4) {
      for (let v=0; v<4; v++) {
        const x0=l+.11+rand()*.95, slope=(rand()-.5)*1.75, depth=z-rand()*1.38;
        const k=['#534f51','#83807e','#aca59d','#4e4d54'][v];
        let last, width;
        for (let n=0; n<=8; n++) {
          const a=x0+n*.188, d=depth+slope*n*.188+(rand()-.5)*.064, w=.001+rand()**2*.008;
          if (d>=z || d<z-1.4 || d<arc(a)+.03) { last=null; continue; }
          if (last && rand()>.08) b.quad(k,[a-.188,.002,last-width],[a-.188,.002,last+width],[a,.002,d+w],[a,.002,d-w]);
          last=d; width=w;
        }
      }
    }
    b.floor('stone:#4c4845',x,5.5,2.7,.002,-.2);
    b.quad('stone:#3a3532',[l,-.2,5.5],[r,-.2,5.5],[r,0,5.5],[l,0,5.5]);
  }
  for (let i=-4; i<5; i++) {
    const x=i*2.7-1.35, l=x-.085, r=x+.085;
    b.quad('stone:#e6e1d9',[l,.003,arc(l)],[l,.003,5.5],[r,.003,5.5],[r,.003,arc(r)]);
    band(brass,l,r,0,1.06,.004);
    for (let j=0; j<12; j++) band(['glow:#ffdb88','glow:#ffecae','glow:#ffe59b','glow:#f5be62'][j%4],l+.006,r-.006,.007+j*.087,.007+(j+1)*.087,.005);
  }

  // Smooth the control polygons twice, then loft the rolled cushion edges and thin tabletops.
  function form(key, loop, rings, map) {
    for (let j=0;j<2;j++) loop=loop.flatMap(([x,z],i)=>{
      const [a,c]=loop[(i+1)%loop.length];
      return [[.75*x+.25*a,.75*z+.25*c],[.25*x+.75*a,.25*z+.75*c]];
    });
    const point=(i,j)=>map(loop[i%loop.length][0]*rings[j][1],rings[j][0],loop[i%loop.length][1]*rings[j][2]);
    const top=rings.length-1;
    for (let i=0;i<loop.length;i++) {
      for (let j=0;j<top;j++) b.quad(key,point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1));
      if (!(i%2)) b.quad(key,point(i,top),point(i+1,top),point(i+2,top),map(0,rings[top][0],0));
    }
  }
  function seat(x,z,s,white) {
    const place=(a,y,t)=>[x+s*a,y,z+s*t];
    const rim=[[-.42,-.72],[.04,0],[-.42,.78],[-.38,1.14],[.07,1.13],[.52,.05],[.21,-.78],[-.01,-1.14],[-.43,-1.09]];
    form('#100f15',rim,[[.005,1.07,1.04],[.04,.87,.94]],place);
    form('fabric:#575154',rim,[[.036,.89,.97],[.08,1,1],[.411,1,1],[.454,.95,.99],[.469,.85,.96]],place);
    const table=(a,y,t)=>place(a-.93,y,t-.12);
    form(white?'#f7f1ea':'metal:#48565a',[[-.5,-.17],[.17,-.87],[.31,-.85],[.21,-.01],[.55,.91],[.41,.94],[-.49,.07]],
      [[.392,.965,.977],[.402,1,1],[.421,1,1]],table);
    for (const [a,t] of [[.084,-.56],[-.23,0],[.203,.55]]) b.box('wood:#af5d34',...table(a,0,t),.225,.4,.04);
    const [u,,v]=table(-.06,0,-.04);
    b.lathe(cream,u,v,.421,[[.048,0],[.065,.08],[.02,.09]],10);
    for(let n=0;n<11;n++) b.ball(['#e59217','#aa2921','#ffd343'][n%3],u+.058*Math.cos(n*2.4),.519+rand()*.054,v+.057*Math.sin(n*2.4),.032,.035,.031,5);
  }
  seat(-1.83,.14,-1,false); seat(1.83,-.14,1,true); seat(4.81,-4.43,1,true);

  // Clad drums, terminal screens and cordons at the ends of the seating group.
  for (const [x,z] of [[-5.4,0],[5.4,0],[4.05,-4.43]]) {
    b.disc(steel,x,z,0,.487,.487,.128,28);
    for(let j=0;j<5;j++) {
      b.disc('metal:#dedbd8',x,z,.128+j, .49,.49,.992,28);
      b.disc('metal:#898380',x,z,1.12+j,.484,.484,.008,28);
    }
    if(z) continue;
    const s=Math.sign(x), a=x-s*.68;
    b.box(ink,a,0,0,.31,2.36,1.35);
    b.box('metal:#24252c',a-s*.16,.28,0,.018,1.83,1.16);
    for(const dir of [-1,1]) {
      const p=x-s*1.35, q=.68*dir;
      b.lathe(ink,p,q,.005,[[.145,0],[.145,.024],[.021,.063],[.017,.86]],12);
      b.ball(brass,p,.865,q,.042,.049,.042,7);
      for(let j=0;j<6;j++) {
        const sag=t=>[p+(a-p)*t,.838-.53*t*(1-t),q];
        b.rod('fabric:#2d2225',sag(j/6),sag((j+1)/6),.013,.013,5);
      }
      const u=x+(dir<0?s*.99:0), v=dir<0?-.11:.83;
      b.lathe(cream,u,v,.004,[[.127,0],[.165,.18],[.215,.83],[.21,.88],[.182,.88],[.18,.81]],16);
      b.disc('stone:#403630',u,v,.812,.182,.182,.02,16);
      for(let j=0;j<18;j++) b.ball(j%3?'#5c4d42':'#968572',u+.126*Math.sin(j*2.4),.838,v+.125*Math.cos(j*2.4),.043,.03,.044,5);
      for(let j=0;j<3;j++) {
        const h=1.38+j*.193, c=u+.135*Math.sin(j*2.1), d=v+.15*Math.cos(j*2.1);
        b.rod('wood:#826044',[u,.81,v],[c,h,d],.021,.01);
        for(let n=0;n<13;n++) {
          const t=n*2.4, m=.1+rand()*.1, y=h+.09-rand()*.13;
          const leaf=(w,r,f)=>[c+w*Math.sin(t)+r*Math.cos(t),y+f,d+w*Math.cos(t)-r*Math.sin(t)];
          b.quad(n%2?'#42622b':'#283e23',[c,h,d],leaf(m,-.034,.035),leaf(m*1.6,0,-.14),leaf(m,.034,.035));
        }
      }
    }
  }

  // Short returns of the curved window line and black gallery band above the paving.
  for (let i=-9;i<7;i++) {
    const l=i*1.35, r=l+1.35, x=(l+r)/2;
    const dark=i>=-7&&i<-3;
    band(dark?ink:cream,l,r,-4.65,-1.65,0);
    face(dark?'wood:#392726':'plaster:#e1c49b',l,r,-4.65,0,3.16);
    face('glass:#c5d0d1',l,r,-1.65,.085,2.99);
    face(steel,l,r,-1.64,0,.085);
    face(steel,l,r,-1.64,3.065,.08);
    band('plaster:#e8ded4',l,r,-4.65,.28,3.15);
    band('glow:#ffe0a2',l,r,.05,.18,3.144);
    face(ink,l,r,.28,3.15,1.42);
    face('metal:#49434a',l,l+.01,.284,3.15,1.42);
    b.disc('glow:#ffefd1',x,front(x)-.53,3.12,.075,.075,.03);
    if (i===-7 || i===-3 || i===1 || i===4) b.box(ink,l,0,front(l)-1.49,.16,3.15,3.08);
    if(dark) {
      for(let j=0;j<3;j++) for(let n=0;n<5;n++) if((i+j+n)%2) band(cream,l+j*.45,l+j*.45+.45,-4.6+n*.45,-4.15+n*.45,.004);
      continue;
    }
    const z=front(x)-1.13;
    b.box('wood:#997556',x,0,z,1.29,.73,.75);
    b.box(brass,x,.73,z,1.31,.043,.8);
    b.box('glass:#efdfc3',x,.773,z,1.31,.38,.8);
    b.box('glow:#ffdea0',x,.779,z+.31,1.22,.012,.036);
    for(let j=0;j<6;j++) b.lathe(j%2?brass:cream,x-.5+j*.2,z,.778,[[.085,0],[.08,.055],[.045,.158]],7);
    for(let j=0;j<7;j++) {
      const a=x-.55+j*.178;
      b.box(brass,a,1.17,z-.95,.039,1.45,.05);
      b.box('glow:#ffdf9a',a,1.33+(j%2)*.34,z-.92,.078,.32,.022);
    }
  }
  for(const [x,h] of [[-8.91,.54],[-8.37,.63],[-7.81,.69],[-7.22,.52]]) {
    const z=front(x)-.48;
    b.disc('wood:#a1744f',x,z,0,.215,.215,h,16);
    b.disc(brass,x,z,h,.216,.216,.02,16);
    for(let i=0;i<5;i++) b.lathe(i%2?cream:brass,x+Math.sin(i*2.4)*.123,z+Math.cos(i*2.4)*.116,h+.02,[[.032,0],[.032,.1],[.014,.115],[.014,.15]],6);
  }
  const yaw=Math.atan(.058*8.15);
  sign(-8.15,1.62,front(-8.15)+.04,1.13,.205,'','FINE PERFUMERY','transparent','#f6eee7',yaw);
  sign(-8.15,1.34,front(-8.15)+.04,1.21,.31,'','NAMISANATI','transparent','#f6eee7',yaw);
  sign(-8.15,1.11,front(-8.15)+.04,.69,.14,'ساخت طهران','','transparent','#f6eee7',yaw);
}
