// Mousavi (Forsat) St, no. 31. Balad poi_photo-3825565 (day); 3825580, 3825569,
// 3825562, 3825561, 3825559, 3825557, 3825556 (night); 3825577, 3825564 (pool
// in background); 3825573 (name). 3825572 & 3825570 are rooms beyond the court.
const sides = [-1, 1], rows = [-6.15, -8.86];
const pots = [[-2.13,-4.63,1.79],[2.33,-4.75,2.04],[-2.98,-10.32,2.08],[2.99,-10.29,1.78],
  [-5.34,-5.9,2.35],[-5.34,-7.53,1.77],[5.16,-11.52,1.9],[5.29,-3.04,2.19]];
const bays = [-4.16, 1.94, 4.46];
export const venue = {
  name: 'Afrid House of Culture and Food', fa: 'عمارت فرهنگ و غذای آفرید',
  photos: ['https://balad.ir/p/7pbUxKbk5xt2XQ/gallery'],
  observed: 'Iranshahr, Tehran, 31 Mousavi: Balad name and pin within 2 m, receipt reads عمارت آفرید. Courtyard with clipped-corner blue pool, brass jet, two reed-lined roofs with strings of bulbs, black wicker chairs, brick bays and green awnings. Diamond stained glass below two flower-box balconies, stair on left.',
  estimated: 'Court shortened to fit. Dimensions, spacing of awnings and furniture, mural shapes, gate and placement of Persian name inferred. The house is modeled to the courtyard elevation only; stairs and upper terraces are scenic.',
  width: 12, depth: 15, entry: -.95, eye: [-.64,-2.63,-.006], aim: [.28,-10.65],
  solids: [[0,-14.61,6,.39],[-5.9,-7.25,.1,7.25],[5.9,-7.25,.1,7.25],
    [-4.23,-.12,1.77,.12],[3.25,-.12,2.75,.12],[-5.15,-11.22,.65,3.05],[5,-13.1,.88,1.15],
    [0,-7.5,1.49,.73],[0,-7.5,1.23,1.17],[0,-7.5,.84,1.45],[-4.7,-4.21,.96,1.06],
    [2.83,-3.54,.35,.34],[.86,-2.45,.24,.25],[5.47,-7.39,.33,3.62],
    ...pots.map(([x,z])=>[x,z,.31,.31]), ...bays.map(x=>[x,-1.34,.86,1.1]),
    ...sides.flatMap(s=>[[1.65*s,-12.92,1.08,.96],[1.83*s,-9.94,.09,.09],[1.83*s,-5.06,.09,.09],
      [3.38*s,-7.5,.43,.38],[4.3*s,-7.5,.07,2.53], ...rows.map(z=>[s*3.59,z,.71,.95])])],
};

export function draw(b, sign) {
  const {sin,cos,PI}=Math, box=(...v)=>b.box(...v), q=(...v)=>b.quad(...v);
  const rod=(m,a,c,r,t=r)=>b.rod(m,a,c,r,t,5);
  const bisect=(a,c)=>a.map((v,i)=>(v+c[i])/2), tri=(m,a,c,d)=>q(m,a,c,bisect(c,d),d);
  const ink='metal:#242527', blue='metal:#234559', cane='fabric:#222224', oak='wood:#69432e',
    brick='brick:#b07a60', ivory='plaster:#f6e8d1', white='metal:#e4ddcb', green='fabric:#365d52', light='glow:#fff1b7';
  const leaf=['#30492a','#4e6836','#718445','#657b3e','#879553'];
  // Flat blades over a shaded core give the clipped shrubs a ragged silhouette.
  function shrub(x,y,z,r,h,count) {
    if(count>24) b.lathe(leaf[0],x,z,y,[[0,0],[r*.89,h*.13],[r,h*.5],[r*.62,h*.88],[0,h]],8);
    for(let i=0;i<count;i++) {
      const a=i*2.4+x+z, t=(i+.5)/count, s=r*(.58+.42*sin(t*PI)+.12*sin(17*i)), l=(count>24 ? .215 : .34)*r;
      const p=(u,v,w)=>[x+(s+w)*cos(a)+u*sin(a),y+t*h+v,z+(s+w)*sin(a)-u*cos(a)];
      q(leaf[i%5],p(0,-l,-l),p(-l,0,0),p(.5*l,1.6*l,.6*l),p(l,.3*l,-.22*l));
    }
  }
  for(const [x,z,h] of pots) {
    b.lathe('stone:#e5dcc7',x,z,0,[[.215,0],[.22,.04],[.195,.06],[.24,.39],[.26,.405],[.266,.52],[.29,.53],[.29,.57],[.21,.57]],8);
    shrub(x,.5,z,.34,h-.5,z > -5 ? 119 : 92);
  }
  box('tile:#aa8d78',0,-.12,-7.5,12,.12,15);
  box(ivory,0,0,-14.66,12,9.43,.68);
  box(ivory,5,0,-13.2,1.98,9.49,2.24);
  for(const s of sides) {
    box(s>0?brick:ivory,5.9*s,0,-7.27,.2,3.08,14.06);
    box('stone:#c1aa91',5.86*s,3.08,-7.27,.27,.078,14.06);
  }
  for(const [x,w] of [[-4.23,3.54],[3.25,5.5]]) {
    box(brick,x,0,-.12,w,2.95,.24); box('stone:#b89a80',x,2.95,-.14,w,.09,.28);
    box(ink,x,3.04,-.136,w,.046,.255); box(ink,x,3.71,-.129,w,.033,.036);
    for(let i=0;i<Math.floor(w*6);i++) {
      const u=x-w/2+.1+i/6;
      q(ink,[u,3.08,-.129],[u+.02,3.08,-.129],[u+.02,3.73,-.129],[u,3.73,-.129]);
    }
  }
  sign(1.46,1.84,.008,1.51,.36,'عمارت فرهنگ و غذای آفرید','','#284d46','#fff1ce');
  // Rear orosi. A two-tier band of eight lights with alternating triangles
  // behind the finer orthogonal and diagonal wooden leading.
  box(oak,.36,.175,-14.26,7.12,2.12,.13);
  for(let i=0;i<8;i++) for(const y of [.72,1.75]) {
    const x=-2.72+i*.88, p=(u,v,d=0)=>[x+u,y+v,-14.187+d];
    const pane=(m,w,h,d)=>q(m,p(-w,-h,d),p(w,-h,d),p(w,h,d),p(-w,h,d));
    const red='glow:#c53023', teal='glow:#247c83', gold='glow:#ecd04c';
    pane('glow:#39bebb',.416,.484,0); pane(red,.362,.48,.002); pane(i===1?red:gold,.358,.366,.004);
    for(const s of sides) {
      const c=(s>0)===(i%2===0)?red:teal;
      tri(c,p(-.356,0,.007),p(.356,0,.007),p(0,s*.366,.007));
      if(i<2) tri(gold,p(0,0,.009),p(.356*s,0,.009),p(0,.366*s,.009));
    }
    for(let j=-4;j<=4;j++) {
      const a=j*.089, k='#4d3023';
      q(k,p(a-.006,-.475,.014),p(a+.006,-.475,.014),p(a+.006,.475,.014),p(a-.006,.475,.014));
      q(k,p(-.41,a-.006,.015),p(.41,a-.006,.015),p(.41,a+.006,.015),p(-.41,a+.006,.015));
      for(const s of sides) {
        const u=Math.max(-.356,2*a-.356),v=Math.min(.356,2*a+.356);
        if(v>u) q(k,p(u,s*(u-2*a)-.01,.016),p(v,s*(v-2*a)-.01,.016),p(v,s*(v-2*a)+.01,.016),p(u,s*(u-2*a)+.01,.016));
      }
    }
  }
  box(oak,-3.81,0,-14.25,1.04,2.13,.15);
  for(let i=0;i<11;i++) box('#412b21',-4.26+i*.09,.03,-14.166,.018,2.07,.02);
  box(brick,4.95,0,-12.02,1.69,1.05,.17); box(ink,4.95,1.05,-11.96,1.75,.062,.27);
  box(blue,4.95,1.11,-12.04,1.67,1.19,.1); box('glow:#93bac8',4.95,1.15,-11.977,1.55,1.09,.03);
  box(blue,4.95,1.14,-11.95,.04,1.11,.04);
  box(blue,4.97,6.99,-12.062,1.17,1.13,.052);
  for(const s of sides) box('#465259',4.97+.28*s,7.045,-12.026,.498,1.01,.026);
  // Awning local u is across the face and v points into the yard.
  function awning(x,z,w,d,y,dx=1,dz=0) {
    const p=(u,v,h)=>[x+u*dx-v*dz,h,z+u*dz+v*dx], a=w/2;
    q(green,p(-a,0,y+.34),p(a,0,y+.34),p(a,d,y),p(-a,d,y));
    q(green,p(-a,d,y),p(a,d,y),p(a,d,y-.249),p(-a,d,y-.249));
    rod(white,p(-a,d,y),p(a,d,y),.033); rod(white,p(-a,0,y+.34),p(a,0,y+.34),.054);
    for(const s of sides) rod(white,p(a*s*.91,.01,y-.07),p(a*s*.91,d,y),.019);
  }
  awning(.29,-14.2,7.36,2.05,2.45); awning(4.96,-11.92,1.63,.65,2.23);
  // Two long gallery slabs, metal railing with inset squares and box planters.
  for(const h of [3.1,6.38]) {
    const z=h<4?-12.69:-12.31, start=h<4?-4.46:-5.72, w=4.02-start;
    box(ivory,-.91,h-.22,(z-14.32)/2,9.86,.22,z+14.32);
    box('stone:#ebe0cb',-.91,h-.06,z-.006,9.93,.071,.091);
    for(const [cx,n] of [[-2.54,4],[1.69,6]]) {
      box(blue,cx,h,-14.26,n*.58+.09,2.17,.145);
      for(let j=0;j<n;j++) box(j%4===0?'#99a5a1':'#d6ded4',cx+(j-n*.5+.5)*.58,h+.082,-14.18,.49,1.99,.042);
    }
    for(const x of [-4.49,-.56,3.69]) {
      box(blue,x,h+1.79,-14.24,.13,.32,.16); box(light,x,h+1.84,-14.12,.12,.19,.09);
    }
    for(const r of [.11,.24,.49,.79,.91]) box(blue,start+w/2,h+r,z,w,.032,.036);
    for(let i=0;i<=10;i++) box(blue,start+w*i/10,h,z,.043,.944,.054);
    for(let i=0;i<10;i++) {
      const x=start+w*(i+.5)/10;
      for(const s of sides) {
        box(blue,x+.17*s,h+.23,z+.014,.021,.55,.033);
        box(blue,x,h+.5+s*.27,z+.02,.365,.022,.021);
      }
      box('stone:#a75137',x,h+.71,z+.13,.53,.2,.206); box('stone:#c67353',x,h+.888,z+.13,.566,.047,.234);
      shrub(x,h+.916,z+.12,.195,.21,14);
    }
    if(h>4) awning(-.71,-14.28,9.29,1.08,8.78);
    else box(ink,-.22,5.63,-13.37,7.89,.093,.43);
  }
  box(ivory,0,9.37,-14.31,11.98,.17,1.3);
  for(const x of [-3.88,-1.49,1.11,3.42]) rod(ink,[x,5.69,-13.37],[x,6.17,-13.37],.009);
  for(let i=0;i<5;i++) box(blue,-.86,9.66+i*.172,-13.68,9.97,.034,.05);
  for(let i=0;i<=8;i++) box(blue,-5.79+i*1.23,9.54,-13.7,.068,.88,.06);
  for(let i=0;i<18;i++) {
    const y=(i+1)*3.1/18, z=-8.315-i*.25;
    box('stone:#494948',-5.146,0,z,1.238,y,.25);
    if(i%2===0) box(blue,-4.55,y,z,.046,.891,.046);
  }
  for(const y of [.27,.63,.94]) rod(blue,[-4.55,y+.14,-8.27],[-4.55,3.1+y,-12.67],.035);

  // Red banquettes, recessed illustrated panels and canvas blinds on the garden wall.
  function niche(x,z,dx,dz) {
    const p=(u,v,h)=>[x+u*dx-v*dz,h,z+u*dz+v*dx];
    const face=(k,d,w,y,h)=>q(k,p(-w,d,y),p(w,d,y),p(w,d,y+h),p(-w,d,y+h));
    face(ivory,.014,.89,.24,1.58); face(blue,.025,.687,.74,1.075);
    face('#ddba89',.036,.644,.77,1.01);
    for(let i=0;i<8;i++) {
      const u=-.646+i*.1615, hill=t=>p(t,.042,1.13+.16*cos(8*t+x+z));
      q('#6c5143',p(u,.042,.85),p(u+.162,.042,.85),hill(u+.162),hill(u));
      const a=i*PI/8,c=a+PI/8, arch=t=>p(.89*cos(t),.056,1.8+.22*sin(t));
      tri(ivory,p(0,.056,1.8),arch(a),arch(c)); rod(brick,arch(a),arch(c),.05);
    }
    for(const s of sides) {
      tri('#92624d',p(.63*s,.05,1.78),p(.17*s,.05,1.78),p(.63*s,.05,1.34));
      const f=.06+s*.003;
      tri('#354652',p(.64*s,f,.85),p(.18*s,f,1.34),p(-.34*s,f,.85));
    }
    for(const [k,d,h,y] of [[oak,.52,.39,0],['fabric:#c55653',.51,.1,.39],['fabric:#c55653',.12,.4,.49]]) {
      const [u,,v]=p(0,.08+d/2,0);
      box(k,u,y,v,dx?1.8:d,h,dx?d:1.8);
    }
    awning(x,z,2.2,1.06,2.43,dx,dz);
  }
  for(const x of bays) niche(x,-.25,-1,0);
  for(const z of [-4.94,-9.6]) niche(5.79,z,0,1);
  for(const [x,z] of [[5.64,-11.1],[5.64,-8.23],[5.64,-6.32],[5.64,-3.63],[3.18,-.42],[-2.8,-.4]]) {
    rod(ink,[x,2.1,z],z < -1 ? [5.82,2.17,z] : [x,2.17,-.23],.022);
    b.lathe(ink,x,z,1.74,[[.06,0],[.128,.074],[.109,.1],[.111,.29],[.14,.318],[.02,.405]],6);
    b.disc(light,x,z,1.84,.119,.119,.193,6);
  }
  // Splayed legs and continuous curved backs with a cutout below the wrap.
  function chair(x,z,s) {
    for(const a of sides) for(const c of sides)
      b.rod(cane,[x+a*.222,0,z+c*.222],[x+a*.185,.454,z+c*.182],.017,.027,4);
    box(cane,x,.413,z,.457,.047,.424);
    const p=(t,h,r)=>[x+sin(t)*r,h,z+s*(cos(t)*r-.032)];
    for(let i=0;i<8;i++) {
      const a=(i-4)*.43,c=a+.43;
      const hi=t=>p(t,.687+.155*cos(t),.262), low=t=>p(t,Math.abs(t)>.86 ? .428 : .546,.231);
      q(cane,low(a),low(c),hi(c),hi(a));
      q('#413d39',hi(a),hi(c),p(c,.675+.155*cos(c),.267),p(a,.675+.155*cos(a),.267));
    }
  }
  function table(x,z,w,bench=false) {
    for(const s of sides) for(const a of sides) {
      box(ink,x+s*(w/2-.055),0,z+.324*a,.046,.74,.046);
      if(!bench||a<0) chair(x+s*w*.245,z+.65*a,a);
    }
    box(ink,x,.728,z,w,.041,.79);
    for(let j=-1;j<2;j++) box(bench||z<-11?oak:'#453d37',x,.769,z+.25*j,w-.056,.019,.244);
    box('wood:#b3845c',x+.19,.788,z,.109,.107,.079); box('#fff7e6',x+.19,.889,z,.081,.033,.011);
  }
  for(const x of bays) table(x,-1.34,1.51,true);
  for(const s of sides) {
    table(1.65*s,-12.92,1.86);
    for(const z of rows) table(3.59*s,z,1.34);
    box(brick,s*3.38,0,-7.5,.71,.67,.67); shrub(s*3.38,.66,-7.5,.36,.91,61);
  }
  // Twin peaked reed shelters; bulbs hang from the exposed black edge beams.
  function bulb(x,z,h) {
    rod(ink,[x,h+.165,z],[x,h+.04,z],.007,.019);
    b.lathe(light,x,z,h,[[.001,-.04],[.043,-.021],[.036,.018],[.012,.05]],5);
  }
  for(const s of sides) {
    const x=3.065*s, l=1.54*s, r=4.59*s;
    for(const u of [1.83*s,4.3*s]) {
      box(ink,u,2.54,-7.5,.071,.108,5.67);
      for(const z of [-9.94,-5.06]) {
        box(ink,u,0,z,.069,2.63,.069);
        rod(ink,[u,2.11,z],[x,2.58,z],.035);
        rod(ink,[u,2.11,z],[u,2.58,z+(z < -7 ? .5 : -.5)],.033);
      }
      for(const d of sides) rod(ink,[u,2.62,-7.5+2.81*d],[u,3.157,-7.5],.041);
    }
    for(const d of sides) {
      const z=-7.5+2.81*d;
      q('fabric:#af8d66',[l,2.69,z],[r,2.69,z],[r,3.19,-7.5],[l,3.19,-7.5]);
      box('fabric:#917453',x,2.54,z,3.05,.15,.035);
      for(const u of [l,r]) rod(ink,[u,2.645,z],[u,3.146,-7.5],.034);
      for(let j=0;j<13;j++) {
        const v=d*(j+.5)/13,y=3.18-.5*Math.abs(v);
        q('#806247',[l,y,-7.5+2.81*v],[r,y,-7.5+2.81*v],[r,y-.004,-7.5+2.81*v+.013*d],[l,y-.004,-7.5+2.81*v+.013*d]);
      }
      box(ink,x,2.54,z-d*.37,2.54,.063,.078);
      for(let j=-2;j<=2;j++) bulb(x+j*.544,z-d*.003,2.384);
    }
    box(ink,x,3.09,-7.5,3.05,.08,.08);
    box(ink,x,2.998,-7.5,2.4,.136,.324); box('#483831',x,2.989,-7.5,2.28,.018,.248);
    box(ink,3.38*s,.66,-7.5,.077,2.43,.083);
    for(const d of sides) rod(ink,[3.38*s,2.28,-7.5],[3.38*s,2.924,-7.5+.98*d],.036);
    box(ink,1.825*s,2.752,-7.5,.139,.366,.19);
    for(const z of [-8.08,-6.92]) rod(ink,[1.83*s,2.583,z],[1.83*s,3.06,z],.028);
    for(let j=-4;j<=4;j++) bulb(s*1.83,-7.5+j*.58,2.41-.025*cos(j));
  }

  // Cobalt-painted pool with clipped corners, lip, waterline and bent feed pipe.
  const cobalt='concrete:#226ac9', brass='metal:#c6a575', water='#398ee0';
  const edge=[[-.7,-1.45],[.7,-1.45],[1.49,-.68],[1.49,.68],[.7,1.45],[-.7,1.45],[-1.49,.68],[-1.49,-.68]];
  for(let i=0;i<8;i++) {
    const p=(j,r,y)=>[edge[j%8][0]*r,y,edge[j%8][1]*r-7.5];
    const band=(k,r,y,s,h)=>q(k,p(i,r,y),p(i+1,r,y),p(i+1,s,h),p(i,s,h));
    band(cobalt,1,0,1,.273); band('#508fe0',1,.273,.99,.29); band('#3881db',.99,.29,.917,.29);
    band(cobalt,.917,.29,.917,.176); band('#2675cd',.917,.176,.824,.176);
    tri(water,p(i,.824,.176),p(i+1,.824,.176),[0,.176,-7.5]);
    tri('glass:#7dccff',p(i,.917,.18),p(i+1,.917,.18),[0,.18,-7.5]);
  }
  const tap=[.41,.462,-8.897], bend=[.41,.445,-8.61];
  rod(cobalt,[.41,.27,-8.897],tap,.016); rod(cobalt,tap,bend,.017);
  rod(brass,bend,[.41,.445,-8.52],.018); rod(ink,[.41,.39,-8.52],[.41,.48,-8.52],.015);
  rod(brass,[.373,.48,-8.52],[.447,.48,-8.52],.01);
  b.lathe(brass,0,-7.5,.176,[[.073,0],[.073,.089],[.078,.094],[.075,.145],[.06,.185],[.02,.207]],12);
  rod(ink,[0,.37,-7.5],[0,.49,-7.5],.012); b.disc(brass,0,-7.5,.477,.02,.02,.03,8);
  // Narrow plume; long broken streaks split into bright beads on the way down.
  for(let i=0;i<19;i++) {
    const a=2.4*i,r=.43+.28*cos(i*5.2),h=1.38+.47*sin(11*i);
    const jet=(t,w)=>[w*sin(a)+t*r*cos(a),.5+4*t*(1-t)*h-.315*t,-7.5-w*cos(a)+t*r*sin(a)];
    for(let j=0;j<21;j++) {
      const t=j/21,u=t+(j<6 ? .048 : .024+.016*sin(i+6*j)),w=.007+.002*cos(j*i);
      q(j%4?'#a1cfec':'glow:#d6f1ff',jet(t,-w),jet(t,w),jet(u,w*.6),jet(u,-w*.6));
    }
    for(let j=0;j<10;j++) {
      const t=a+j*.6,d=.103+.019*j;
      const ripple=(v,w)=>[r*cos(a)+cos(v)*w,.184+.0002*j,-7.5+r*sin(a)+sin(v)*w];
      q(j%3?'#7dbef1':'#c3edf8',ripple(t,d),ripple(t+.42,d),ripple(t+.42,d+.013),ripple(t,d+.012));
    }
  }
  // Perforated brick enclosure, lit overhead arch and the hanging bronze gong.
  box(brick,-4.7,0,-3.22,1.92,.76,.14);
  for(const s of sides) {
    box(brick,-4.7+s*.885,0,-4.28,.15,.76,1.98);
    rod(light,[-4.7+s*.81,.72,-5.19],[-4.7+s*.81,1.65,-5.19],.021);
    for(const y of [.293,.56]) {
      box('#392619',-4.7+s*.41,y,-3.146,.139,.085,.01);
      box('#392619',-4.7+s*.41,y-.057,-3.143,.066,.19,.01);
    }
  }
  const arch=t=>[-4.7+.81*cos(t),1.65+.81*sin(t),-5.19];
  for(let i=0;i<16;i++) rod(light,arch(PI*i/16),arch(PI*(i+1)/16),.021);
  box(oak,-3.827,.74,-3.87,.091,1.87,.093); box(oak,-3.827,2.52,-4.22,.093,.092,.86);
  rod(ink,[-3.827,2.54,-4.33],[-3.827,2.21,-4.33],.012);
  const gong=(t,r,x)=>[x,2.056+r*sin(t),-4.33+r*cos(t)];
  for(let i=0;i<16;i++) {
    const u=i*PI/8,v=u+PI/8;
    q(brass,gong(u,.227,-3.82),gong(v,.227,-3.82),gong(v,.18,-3.79),gong(u,.18,-3.79));
    tri('metal:#567368',gong(u,.18,-3.79),gong(v,.18,-3.79),[-3.753,2.056,-4.33]);
  }
  // Folded parasol on twin weighted feet and the bare branches over the tables.
  for(const s of sides) box('stone:#cbb59b',2.83,0,-3.54+s*.106,.63,.104,.2);
  rod(ink,[2.83,.08,-3.54],[2.83,2.64,-3.54],.035);
  for(let i=0;i<24;i++) {
    const p=(j,r,y)=>[2.83+cos(j*PI/12)*r,y,-3.54+sin(j*PI/12)*r], bottom=j=>p(j,j%2 ? .24 : .37,j%2?1.12:.84+.119*sin(j*PI/4));
    q(i%2?'fabric:#a3917a':'fabric:#cab89c',p(i,.042,2.6),p(i+1,.042,2.6),bottom(i+1),bottom(i));
  }
  box(brick,.86,0,-2.45,.44,.183,.42);
  rod(oak,[.86,0,-2.45],[1.02,2.94,-2.53],.126,.083);
  for(let i=0;i<7;i++) {
    const t=i*2.4, fork=[1+cos(t),3.39+.29*i,-2.53+.83*sin(t)];
    rod(oak,[1.02,2.92,-2.53],fork,.067,.044);
    for(let j=-1;j<2;j++) {
      const a=t+j*.78,end=[fork[0]+1.32*cos(a),fork[1]+.55+.24*cos(i+j),fork[2]+1.14*sin(a)];
      rod(oak,fork,end,.04,.008); shrub(...end,.19,.22,9);
    }
  }
  for(let i=0;i<8;i++) {
    const z=-7.19+.57*cos(1.63*i),x=-5.66+.055*sin(i);
    rod(leaf[0],[5.77,3.1,z],[5.62,1.55-.56*sin(i*.27),z],.028,.018);
    rod(leaf[0],[-5.79,3.1,-3.23-.31*i],[x,1.08-.36*cos(i),-3.23-.31*i],.041,.019);
    for(let j=0;j<5;j++) {
      shrub(5.62,2.77-j*.307-.56*sin(i*.27),z,.147,.36,12);
      shrub(x,2.7-j*.42-.36*cos(i),-3.23-.31*i,.139,.43,11);
    }
  }
  for(const s of sides) {
    // Narrow planted bands ending at the two front canopy posts.
    for(let i=0;i<10;i++) shrub(s*(1.9+.187*i),.03,-5.132,.119,.1+.04*cos(i),15);
    const x=2.57*s;
    for(const d of sides) rod(ink,[x,2.57,-5.06],[x+.138*d,2.17,-5.06],.006);
    b.lathe('#483831',x,-5.06,2.05,[[.03,0],[.135,.069],[.17,.149]],7);
    shrub(x,2.12,-5.06,.173,.155,18);
    for(let j=0;j<8;j++) {
      const u=x+.14*cos(j*PI/4),z=-5.06+.14*sin(j*PI/4);
      q('#cc5570',[u-.032,2.189,z],[u,2.162,z+.028],[u+.034,2.199,z],[u,2.253,z-.021]);
    }
  }
}
