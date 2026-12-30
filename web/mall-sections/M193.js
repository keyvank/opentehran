export const section = {
  title: 'Tirajeh 2 · Entry hall and heart sculpture',
  fa: 'تیراژه ۲ · تالار ورودی و سازهٔ قلب',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d8983b53330049dda36378ad1f82db2c.jpg', // Balad poi_photo-283703
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5a82013011594ff48c0bbdde52f7b37f.jpg', // poi_photo-283704
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-108d0c18e9fe4353a322f70070eab25f.jpg', // poi_photo-283698
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d5798953dadf4d1cb846cbf0f8cf52c3.jpg', // poi_photo-283697
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-f1224b20b4854e0ab39be344bf3250a7.jpg' // poi_photo-283705
  ],
  observed: 'Under a slatted soffit, a rectangular floor inlay narrows into broken pink and brown stripes. Four timber palm boxes flank white standing letters and a red heart. The gap between A and E is visible in 283703.',
  estimated: 'Scaled from paving and handrail heights. The sculpture and hanging decorations follow the entry photo; the video wall shows the laterally tiled ecco image from 283698. Artwork, foliage and the distant kiosk are simplified. The study ends at the lower galleries.',
  camera: [.42,1.65,12.15], target: [0,.92,0]
};

export function draw(b,sign) {
  const {sin,cos,PI} = Math, wood = 'wood:#57382e', dark = 'metal:#292326', white = 'plaster:#faf5eb';
  const box = (...args) => b.box(...args), sides = [-1,1];
  const inlay = ['stone:#b38c79','stone:#d3a097','stone:#825e55','stone:#64483e'];
  box('stone:#b6ada3',0,-.153,.8,20.8,.15,25.6);
  for(let i=-13;i<13;i++) for(let j=-15;j<17;j++)
    b.floor(['stone:#ece4d8','stone:#f1eae0','stone:#eee6db'][(i*i+5*j*j+i+39)%3],i*.8+.4,j*.8+.4,.795,.795,0);
  for(const s of sides) {
    b.floor(inlay[0],s*2,8.94,.28,1.32,.003);
    b.floor(inlay[0],0,8.94+s*.52,3.72,.28,.003);
    for(let i=0;i<15;i++) {
      const end = .5+(i*7+(s+1)*3)%9*.22, outer = 4.9-(i*11%5)*.24;
      b.floor(inlay[(i*3+i%3)%4],s*(end+outer)/2,-2.36+i*.32,outer-end,i%3 ? .32 : .17,.003);
    }
  }
  // Narrow, staggered strips leading away from the rectangle.
  for(const [x,w,z1,z2,c] of [[-.61,.18,3.72,8.28,0],[-.47,.10,4,8,2],[-.35,.14,3.7,8.28,1],
    [-.18,.2,3.45,7,1],[-.02,.12,3,6.8,3],[.13,.18,4,7.35,2],[.3,.16,4.35,8.28,1],
    [.44,.12,3.5,6.35,3],[.60,.20,3.55,8.28,0],[-2.8,.72,2.9,3.28,0],[1.84,.62,5.1,5.37,2]])
    b.floor(inlay[c],x,(z1+z2)/2,w,z2-z1,.003);
  function shade(x,z,w,d) {
    for(const [pad,key,y] of [[.28,'#cebdab',.005],[.11,'#aa9482',.007],[.01,'#67564b',.009]])
      b.floor(key,x,z,w+pad,d+pad,y);
  }

  // Built-up channel letters. Join pairs of edges through the depth of a curved or raked stroke.
  function stroke(a,c,u,v,face,edge,d) {
    const p = ([x,y],s) => [x,y,s*d];
    for(const s of sides) b.quad(face,p(a,s),p(c,s),p(v,s),p(u,s));
    for(const [l,r] of [[a,u],[c,v]]) b.quad(edge,p(l,1),p(r,1),p(r,-1),p(l,-1));
  }
  const enamel = '#fffefa', silver = 'metal:#dbdfde';
  const bar = (x,y,w,h) => box(enamel,x,.24+y,0,w,h,.28);
  shade(0,0,4.96,.6);
  box(silver,0,0,0,4.88,.075,.53);
  box(enamel,0,.075,0,4.96,.165,.6);
  bar(-2.01,0,.17,.83); bar(-2.01,.83,.62,.17);
  for(const [x,y,h] of [[-1.36,0,1],[-.94,1,.95]]) {
    bar(x,y,.51,.15); bar(x,y+.15,.16,h-.3); bar(x,y+h-.15,.51,.15);
  }
  bar(-.94,0,.17,1);
  for(const y of [.53,1.08]) box(enamel,-.77,y,0,.17,.16,.28);
  const arc = (i,r) => [-.685+r*sin(i*PI/12),.885+r*cos(i*PI/12)];
  for(let i=0;i<12;i++) stroke(arc(i,.355),arc(i,.195),arc(i+1,.355),arc(i+1,.195),enamel,silver,.14);
  stroke([-.529,.24],[-.344,.24],[-.77,.58],[-.585,.58],enamel,silver,.14);
  bar(.025,.31,.31,.14);
  for(const s of sides) {
    const leg = x => [.025+s*x,.24];
    stroke(leg(.34),leg(.16),[.025+s*.11,1.24],[.025,1.24],enamel,silver,.14);
    // Two rounded lobes, with a continuous red return on the cut edge.
    const heart = i => {
      const t = PI*i/16, x = .312*(1-cos(t));
      return [[.025+s*x,2.04+.224*sin(t)-.18*x/.624],[.025+s*x,1.24+.62*(1-cos(t/2))]];
    };
    for(let i=0;i<16;i++) stroke(...heart(i),...heart(i+1),'#d45462','metal:#a22c45',.13);
  }
  bar(1.19,0,.17,1);
  for(const y of [0,.425,.85]) bar(1.47,y,.39,.15);
  for(const x of [1.81,2.23]) bar(x,0,.17,1);
  bar(2.02,.425,.25,.15);

  // Timber troughs with recessed feet; each leaf folds along a raised midrib.
  function planter(x,z,w) {
    shade(x,z,w,w);
    box(dark,x,.01,z,w-.19,.52,w-.19);
    for(let j=0;j<3;j++) box(j===1?'wood:#a06a45':'wood:#885232',x,.07+j*.145,z,w,.138,w);
    box('wood:#b27d52',x,.5,z,w+.04,.05,w+.04);
    box('#312720',x,.54,z,w-.13,.024,w-.13);
  }
  function spray(x,y,z,r,h,n) {
    const greens = ['#486b39','#315635','#69934f','#224c32','#5d803f'];
    for(let i=0;i<n;i++) {
      const a=i*2.4+x+z, reach=r*(.54+.46*sin(i*3.13+1.5)**2), up=h*(.56+.42*cos(i*4.3)**2);
      const p = (t,u,k) => [x+reach*(t*cos(a)-u*sin(a)),y+k*up,z+reach*(t*sin(a)+u*cos(a))];
      for(const s of sides) b.quad(greens[(i+2+s)%5],p(0,0,0),p(.49,s*.22,.78),p(1,0,.89),p(.58,0,.96));
    }
  }
  function palm(x,z) {
    planter(x,z,1.78);
    for(let i=0;i<8;i++) spray(x+.64*cos(i*PI/4),.56,z+.64*sin(i*PI/4),.34,.42+.14*sin(i),9);
    b.rod(wood,[x,.56,z],[x,8.7,z],.28,.21,10);
    // Stagger the projecting remnants of the old leaf bases.
    for(let j=0;j<49;j++) for(let i=0;i<9;i++) {
      const a=(i+j*.5)*2*PI/9, y=.57+j*.16, r=.264-.0013*j;
      const p=(u,v,d) => [x+(r+d)*cos(a+u),y+v,z+(r+d)*sin(a+u)];
      b.quad(['#38251f','#573326','#755039','#43291f','#674131'][(i*3+j*j)%5],
        p(-.33,0,0),p(.33,0,0),p(.23,.18,.068),p(-.22,.21,.062));
    }
    for(let i=0;i<12;i++) {
      const a=i*2.4, lift=i%3*.42;
      const fan = (t,u,v) => [x+t*cos(a)-u*sin(a),8.35+lift*t+v,z+t*sin(a)+u*cos(a)];
      b.rod('#718058',fan(.06,0,-.28),fan(.82,0,.04),.038,.017,5);
      for(let j=-5;j<=5;j++) {
        const rib = k => fan(1.72-.018*k*k,k*.158,-.012*k*k+.08*(j%2));
        b.quad(j%2?'#405e48':'#799071',fan(.72,j*.022,0),rib(j-.44),rib(j+.44),fan(.72,(j+1)*.022,0));
      }
    }
  }

  // Framing piers and the two edges of the lower gallery.
  for(const s of sides) {
    for(const z of [3.25,-2.38]) palm(4.28*s,z);
    for(const z of [-.78,1.33]) {
      planter(5.23*s,z,1.08);
      for(let i=0;i<3;i++) {
        const x=5.23*s+.22*cos(i*2.1), h=1.25+.3*i;
        b.rod('#657043',[x,.54,z],[x,h,z],.047,.031,5); spray(x,h,z,.67,1.1,11);
      }
    }
    box(wood,s*5.23,.27,.275,.8,.2,1.04);
    box('wood:#44302b',s*10.25,0,.8,.28,10.4,25.6);
    for(const z of [3.52,-2.96,-9.44]) {
      box(wood,s*6.19,0,z,1,10.4,.85);
      box(dark,s*5.67,0,z,.06,10.4,.85);
      for(let j=0;j<13;j++) box('stone:#dfcdb9',s*5.62,j*.8,z,.08,.793,.88);
    }
    for(const [x,y,w,h,key] of [[8,4.24,4.8,.27,white],[8,4.51,4.8,.15,dark],[8,4.66,4.84,.7,white],
      [5.66,5.36,.18,.15,wood],[5.68,5.51,.02,.94,'glass:#99bec0'],[5.68,6.45,.09,.07,wood],[8,9.3,4.8,1,white]])
      box(key,s*x,y,.8,w,h,25.6);
    for(let j=0;j<16;j++) box(dark,s*5.68,5.51,j*1.6-11.2,.055,.94,.04);
    for(let j=0;j<5;j++) {
      const z=5*j-9.5;
      box(wood,s*9.38,0,z,1.5,3.77,4.96);
      box(dark,s*8.59,.12,z,.15,3.06,4.54);
      box(s>0?'glow:#ffdf98':'#957252',s*8.50,.34,z,.025,2.55,4.25);
      for(const y of [.34,1.42,2.79]) box(wood,s*8.23,y,z,.54,.085,4.36);
      for(let k=0;k<5;k++) box(k%2?'#faf2d8':'#593b2f',s*8.25,.425,z+k*.78-1.55,.22,.33+.17*(k%2),.49);
      box('glass:#c5d5d6',s*7.93,.36,z,.02,2.52,4.37);
    }
  }

  // Arrival soffit, recessed fittings and the suspended round-ended cutouts.
  box('#292224',0,4.36,9.15,11.4,.38,8.9);
  for(let i=-53;i<=53;i++) box(wood,.105*i,4.18,9.15,.048,.19,8.9);
  box(white,0,4.12,4.44,11.4,.62,.56);
  for(let i=-5;i<=5;i++) {
    b.disc(dark,i*1.01,4.44,4.099,.123,.123,.02,10);
    b.disc('glow:#fff5da',i*1.01,4.44,4.087,.105,.105,.011,10);
  }
  for(const s of sides) for(const [x,y,z] of [[1.87,3.91,5.43],[2.15,3.85,.78]]) {
    const X=x*s;
    b.rod('metal:#c7c0ad',[X,y,z],[X,z>4?4.25:4.85,z],.008,.008,4);
    b.ball('glow:#cbecff',X,y,z,.393,.481,.024,10);
    b.ball(s>0&&z<4?'#6999bd':'#e4e6d9',X,y,z+.01,.36,.45,.026,10);
    for(let j=-2;j<3;j++) box(['#849c8a','#be8744','#769aaf'][Math.abs(j)],X+j*.113,y-.21,z+.035,.085,.24+.11*cos(j*3),.015);
  }

  // A shallow view into the brown trellis behind the sculpture, then the tiled display.
  box('#35292a',0,0,-11.85,20.5,10.4,.28);
  box('wood:#734b32',0,0,-6,8.1,.07,5.38);
  box('glow:#ffc165',0,.52,-8,6,2.33,.16);
  box(wood,0,.05,-6.75,5.9,1.07,1);
  for(const s of sides) {
    for(const z of [-3.34,-7.76]) box(wood,s*3.85,0,z,.29,3.27,.3);
    box('brick:#974c35',s*2.69,.06,-3.47,2.36,1.01,.61);
    box(wood,s*2.69,1.07,-3.47,2.41,.1,.66);
    for(let j=0;j<6;j++) spray(s*(1.71+j*.39),1.17,-3.47,.27,.27,6);
    for(let j=0;j<5;j++) box(wood,s*(1.47+j*.6),2.95,-5.55,.125,.18,4.42);
  }
  for(let j=0;j<8;j++) box(wood,0,3.13,-3.34-j*.63,8,.18, .16);
  box('wood:#482a25',0,2.87,-3.34,8,.39,.3);
  box(wood,0,3.2,-3.34,3.43,.62,.26);
  box(dark,0,4.06,-8.6,10.9,2.39,.58);
  for(let i=0;i<9;i++) for(let j=0;j<3;j++)
    box(i>5?'glow:#93c7ec':['#293461','#464da2','#41689a','#306590'][(i+j*j)%4],(i-4)*1.12,4.31+j*.63,-8.28,1.108,.619,.06);
  sign(3.36,5.25,-8.237,2.21,.88,'','ecco','transparent','#233056');
}
