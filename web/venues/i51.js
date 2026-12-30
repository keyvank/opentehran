// Haftkhan Shandiz, Somayeh St. The fountain and its canopy share one centre.
const X = -.58, Z = -7.56, { sin, cos, PI } = Math, step = PI / 4;
const posts = Array.from({ length: 8 }, (_, i) => [X + 3.22 * sin(i * step), Z + 3.22 * cos(i * step)]);
const tables = [[-4.48,-3.12],[-4.48,-5.7],[-4.48,-9.6],[4.46,-3.53],[4.46,-7],[4.46,-10.65],
  [-3.88,-12.94],[-.96,-12.94],[1.97,-12.94]];

export const venue = {
  name: 'Haftkhan Shandiz', fa: 'هفت خوان شاندیز',
  photos: ['https://balad.ir/p/57IkA5imYYiwtA/gallery'], // poi_photo-362454 frontage; poi_photo-362453 hall
  observed: 'The name on the brick frontage matches the Somayeh St, Iranshahr, Tehran listing 12 m from the pin. Four tall left lights, a single light, lozenge-tiled piers and lanterns, turquoise stripe, inset Persian sign, studded door and red runner. Inside: ribbed painted dome, chandelier, brown columns, stepped scallop fountain in a fluted pool with flower pots, brick arches, landscape panel, fret border and dark chairs.',
  estimated: 'Scaled from the door and chairs. The right end beyond the crop, depth, alignment of hall to entry, full column circuit, outer ceiling and seating plan are inferred. Door leaves shown open. Murals, fretwork, calligraphy and tile designs simplified; photo dates unknown.',
  width: 11.6, depth: 14.4, entry: .9, eye: [1.22,-3.49,.051], aim: [-.25,-7.58],
  solids: [[0,-14.3,5.8,.1],[-5.7,-7.74,.1,6.46],[5.7,-7.74,.1,6.46],
    [-2.87,-1.185,2.93,.265],[3.77,-1.185,2.03,.265],[.135,-1.66,.08,.42],[1.665,-1.66,.08,.42],
    [X,Z,1.42,1.42],...posts.map(([x,z]) => [x,z,.21,.21]),...tables.map(([x,z]) => [x,z,.92,.92])],
};

const brick = 'brick:#ac583b', walnut = 'wood:#573322', oak = 'wood:#966037', dark = 'wood:#351f19',
  brass = 'metal:#c59653', bronze = 'metal:#492f22', ivory = 'plaster:#ffedc8', lit = 'glow:#fff2c4',
  marble = 'stone:#cf9258', cream = 'stone:#f4d9a8', blue = '#162e49', glass = 'glass:#968778';
const each = (n, fn) => { for (let i = 0; i < n; i++) fn(i); };
const sides = [-1,1];

export function draw(b, sign) {
  b.box(cream,0,-.15,-7.2,11.6,.15,14.4);
  b.floor('stone:#e4d7b8',0,-.65,11.6,1.3,.003);
  b.floor('fabric:#762921',.9,-.66,1.57,1.32,.006);
  for (const s of sides) {
    b.floor('#efdaaf',.9+s*.61,-.66,.118,1.32,.009);
    b.box('brick:#854931',s*5.7,0,-7.825,.2,3.8,12.75);
  }
  b.box('brick:#854931',0,0,-14.3,11.6,3.8,.2);
  frontage(b,sign);
  hall(b);
  pool(b);
  for (const [x,z] of tables) dinner(b,x,z);
}

function frontage(b, sign) {
  const face = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Soldier courses above the reveals. The inscription sits inside a round-shouldered brick frame.
  b.box(brick,0,2.41,-1.19,11.6,1.39,.54);
  b.box('#b1603d',0,2.42,-.91,11.6,.29,.04);
  each(126,i => face('#80402e',-5.75+i*.092,2.42,-.887,.009,.29));
  b.box('#3daca9',0,2.535,-.89,11.6,.065,.036);
  const clay = 'stone:#ad7058';
  face(clay,-.34,2.71,-.906,4.6,.93);
  b.box(brick,0,3.64,-.91,11.6,.14,.12);
  for (const s of sides) {
    const p = (i,r,z) => [-.34+s*(2.3+r*cos(i*PI/28)),2.71+r*sin(i*PI/28),z];
    each(14,i => {
      b.quad(clay,p(i,.93,-.906),p(i+1,.93,-.906),p(i+1,0,-.906),p(i,0,-.906));
      b.quad(dark,p(i,.93,-.91),p(i+1,.93,-.91),p(i+1,.93,-.81),p(i,.93,-.81));
      b.quad(i%3 ? '#bf714d' : '#aa5537',p(i,.93,-.81),p(i+1,.93,-.81),p(i+1,1.07,-.81),p(i,1.07,-.81));
      b.quad(brick,p(i,1.07,-.92),p(i+1,1.07,-.92),p(i+1,1.07,-.81),p(i,1.07,-.81));
    });
  }
  for (const [x,w,h,t] of [[-2.42,1.06,.53,'شاندیز'],[-.34,2.42,.89,'هفت خوان'],[1.75,1.47,.54,'رستوران']]) {
    sign(x-.038,3.075,-.887,w,h,t,'','transparent','#311c15');
    sign(x,3.12,-.849,w,h,t,'','transparent','#ffe8b5');
  }
  for (const x of [-5.57,-1.79,-.34,1.97,5.57]) {
    const wide = x === -.34;
    b.box(brick,x,0,-1.185,wide ? .8 : .46,2.41,.53);
    face(blue,x,.08,-.915,wide ? .51 : .256,2.31);
    each(wide?2:1,k => each(10,j => {
      const u=x+(wide?k*.25-.125:0), y=.2+j*.23;
      const lozenge = (c,r,z) => b.quad(c,[u-r,y,z],[u,y+r*.91,z],[u+r,y,z],[u,y-r*.91,z]);
      lozenge('#469396',.131,-.911); lozenge(j%2?'#f2e0af':'#91c7c9',.114,-.907); lozenge('#c49042',.081,-.903);
      face(blue,u,y-.044,-.899,.088,.088); lozenge('#ead39a',.046,-.895);
      face('#89b6ab',u,y+.092,-.891,.053,.041);
      for (const s of sides) {
        face('#5ea699',u+s*.088,y+.053,-.907,.054,.053);
        face('#f4d293',u+s*.088,y+.067,-.901,.024,.024);
      }
    }));
    b.box(bronze,x,2.06,-.9,.12,.27,.09);
    b.rod(bronze,[x,2.1,-.88],[x,2.29,-.61],.035);
    b.lathe(lit,x,-.61,2.3,[[.09,0],[.12,.06],[.066,.27]],10);
    b.lathe(bronze,x,-.61,2.25,[[.025,0],[.112,.045],[.117,.067]],10);
    b.lathe(bronze,x,-.61,2.56,[[.094,0],[.033,.056],[.012,.12]],10);
    for (const s of sides) b.rod(bronze,[x+s*.119,2.33,-.60],[x+s*.075,2.58,-.60],.009,.009,5);
  }
  for (const [l,r,n] of [[-5.34,-2.02,4],[-1.56,-.74,1],[2.2,5.34,4]]) {
    const w=(r-l)/n, x=(l+r)/2;
    b.box(brick,x,0,-1.17,r-l,.13,.56); b.box(oak,x,.13,-1.255,r-l,.05,.27);
    b.box(dark,x,1.94,-1.31,r-l,.47,.13);
    each(n,i => {
      const u=l+w*(i+.5);
      b.box(walnut,u,.18,-1.3,w,.27,.145);
      b.box(oak,u,1.906,-1.296,w,.043,.115);
      face(glass,u,.45,-1.3,w,1.46);
      for (const s of sides) {
        b.box(walnut,u+s*(w/2-.044),.16,-1.29,.087,1.98,.17);
        b.box(oak,u+s*.115,.2,-1.255,.03,1.725,.046);
        face(oak,u+s*(w/2-.062),.17,-1.201,.017,1.96);
        face(dark,u+s*.225,.21,-1.224,.156,.198);
      }
      const arch = (j,d,z) => [u+d*cos(j*PI/8),1.94+d*sin(j*PI/8),z];
      each(8,j => {
        b.quad(i%2 || n===1?'#a23425':'#52251f',arch(j,.116,-1.23),arch(j+1,.116,-1.23),arch(j+1,0,-1.23),arch(j,0,-1.23));
        b.quad(oak,arch(j,.116,-1.207),arch(j+1,.116,-1.207),arch(j+1,.15,-1.207),arch(j,.15,-1.207));
      });
    });
  }
  // Three glazed slots and two rows of bosses on each inward-open honey oak leaf.
  b.box(walnut,.9,2.22,-1.32,1.68,.19,.19);
  for (const s of sides) {
    const x=.9+s*.765;
    b.quad(oak,[.9,2.304,-1.218],[.9+s*.81,2.115,-1.218],[.9+s*.81,2.397,-1.218],[.9,2.397,-1.218]);
    b.rod(brass,[.9,2.304,-1.21],[.9+s*.81,2.115,-1.21],.014);
    for (const [y,h] of [[.02,.52],[1.78,.44]]) b.box(oak,x,y,-1.67,.09,h,.82);
    b.box(glass,x,.54,-1.67,.02,1.24,.81);
    each(4,j => b.box(oak,x,.535,-2.05+j*.253,.09,1.25,.06));
    each(3,j => {
      for (const y of [.36,1.91]) b.ball(bronze,x-s*.05,y,-1.92+j*.25,.022,.044,.044,6);
    });
    b.box(bronze,x-s*.066,.91,-2.045,.047,.29,.034);
  }
}

// Project hand-drawn hills, cypresses and a galloping horse onto the wall and dome panels.
function landscape(b,p,k) {
  const patch = (c,d,...a) => b.quad(c,...a.map(([x,y])=>p(x,y,d)));
  const warm = k%3===1;
  // Share vertices along the contours, so the painting itself forms the curved shell.
  const colors=['#493d2d',warm?'#b56532':'#6d8145','#d3ac5e',warm?'#f5cb79':'#acd0ce'];
  if (k>=0) colors.push('#f9df97','glow:#ffefc2');
  const point=(j,n)=>{
    const a=j/3-1, d=sin(j*3.4+k+n*2.7)*.044+cos(j*2.1+n)*.024;
    return [a,n===0 ? 0 : n===6 ? 1 : .144*n+d-(k<0 ? .176*a*a*n/4 : 0)];
  };
  colors.forEach((c,n)=>each(6,j=>patch(c,0,point(j,n),point(j+1,n),point(j+1,n+1),point(j,n+1))));
  for (const x of [-.79,-.64,.52,.76]) {
    const h=.46+.105*cos(15*x+k);
    patch('#374326',.041,[x-.064,.22],[x,h],[x+.062,.24],[x,.17]);
    patch('#b9b552',.054,[x,.28],[x,h],[x+.062,.24],[x+.03,.23]);
  }
  const body=k%2?'#36231e':'#f1ce8e', h=(...a)=>patch(body,.061,...a);
  h([-.21,.29],[-.27,.39],[.16,.41],[.12,.29]); h([.06,.35],[.13,.51],[.22,.49],[.14,.33]);
  h([.13,.52],[.29,.47],[.28,.43],[.14,.46]); h([-.2,.38],[-.29,.36],[-.5,.27],[-.35,.38]);
  for (const i of sides) for (const j of sides) {
    const x=i*.14, knee=x+i*.12+j*.054;
    h([x-.04,.33],[x+.03,.33],[knee,.24],[knee-.036,.24]);
    h([knee-.036,.245],[knee,.245],[knee-.044,.138],[knee-.066,.133]);
  }
  patch('#ede1ab',.076,[-.17,.392],[-.09,.312],[.017,.328],[.042,.388]);
  if (k>=0) {
    patch('#b95f35',.064,[-.44,.47],[-.31,.53],[-.076,.575],[-.115,.436]);
    patch(k%2?'#633024':'#8c3520',.083,[-.17,.42],[-.12,.57],[-.034,.58],[.04,.39]);
    patch('#e7c780',.088,[-.074,.566],[.13,.478],[.088,.446],[-.09,.498]);
    patch('#ca8a53',.085,[-.12,.58],[-.13,.64],[-.048,.66],[-.032,.59]);
    patch('#f2cb72',.089,[-.15,.63],[-.09,.69],[-.036,.67],[-.025,.63]);
  } else {
    patch('#8fae92',.025,[-.8,0],[-.38,.14],[.33,.17],[.15,0]);
    patch('#e3d893',.036,[-.76,.02],[-.42,.105],[.15,.17],[-.33,.087]);
  }
}

function hall(b) {
  const wood='wood:#683b28', shaft='stone:#b67548';
  // A square surround with a circular cut-out, then eight shallow vaults on polished posts.
  for (const [x,z,w,d] of [[0,-2.88,11.2,3.12],[0,-12.44,11.2,3.52],[-4.65,Z,1.9,6.24],[4.07,Z,3.06,6.24]])
    b.box(wood,x,3.37,z,w,.37,d);
  function vault([x,z],[u,v]) {
    const a=Math.atan2(v-z,u-x), pt=(i,d,y=2.762+.46*sin(i*PI/8)) =>
      [x+(u-x)*i/8-d*sin(a),y,z+(v-z)*i/8+d*cos(a)];
    each(8,i => {
      for (const s of sides) b.quad(ivory,pt(i,s*.137),pt(i+1,s*.137),pt(i+1,s*.137,3.38),pt(i,s*.137,3.38));
      b.quad(marble,pt(i,-.137),pt(i,.137),pt(i+1,.137),pt(i+1,-.137));
    });
  }
  const dome = (a,v,d=0) => [X+2.94*(1-v)*sin(a),3.36+1.23*v*(2-v)-d,Z+2.94*(1-v)*cos(a)];
  posts.forEach(([x,z],i) => {
    b.box(marble,x,0,z,.42,.085,.42);
    b.lathe(shaft,x,z,.085,[[.193,0],[.195,.044],[.151,.083],[.145,2.53],[.187,2.577],[.202,2.61]],12);
    b.box(cream,x,2.69,z,.438,.08,.438);
    b.box(brass,x,2.715,z,.45,.024,.45);
    vault([x,z],posts[(i+1)%8]);
    if (i%2 || i===4) {
      const [a,c]=i===4?[.79,-14.11]:[Math.sign(x)*5.51,z<Z?-10.27:-5.33];
      vault([x,z],[a,c]);
      b.box('brick:#894c35',a,1.18,c,.31,1.5,.31);
      b.box(cream,a,0,c,.295,1.18,.295);
      b.box(ivory,a,2.68,c,.39,.1,.39);
      b.box(brass,a,1.04,c,.33,.09,.33);
    }
    const edge=(t,r) => [X+r*sin(t),3.37,Z+r*cos(t)];
    const outer=t=>edge(t,3.12/Math.max(Math.abs(sin(t)),Math.abs(cos(t))));
    each(6,j => {
      const a=(i+j/6)*step,c=a+step/6;
      b.quad(cream,edge(a,2.93),edge(c,2.93),outer(c),outer(a));
    });
    landscape(b,(u,v,d)=>dome((i+.5-u*.5)*step,v,d),i);
    each(6,j => b.rod(oak,dome(i*step,j/6,.066),dome(i*step,(j+1)/6,.066),.064,.061,6));
  });
  b.lathe(brass,X,Z,3.29,[[2.9,0],[2.96,.04],[2.96,.105]],48);
  b.lathe(lit,X,Z,3.315,[[2.894,0],[2.897,.022]],48);
  b.rod(bronze,[X,3.67,Z],[X,4.59,Z],.034);
  b.lathe(lit,X,Z,3.46,[[0,0],[.31,.03],[.52,.15],[.54,.23]],12);
  b.lathe(bronze,X,Z,3.64,[[.555,0],[.556,.046]],12);
  each(8,i => {
    const x=X+.55*sin(i*step), z=Z+.55*cos(i*step);
    b.rod(bronze,[X,3.97,Z],[x,3.67,z],.018,.025,5);
    b.disc(brass,x,z,3.57,.032,.032,.173,6);
    b.ball(lit,x,3.76,z,.033,.055,.033,6);
  });
  for (const z of [-4.02,-7.8,-11.7]) {
    b.box(dark,3.92,3.302,z,1.82,.067,1.45);
    const panes=['#714e8d','glow:#f0bb58','#b84f34','glow:#fff1b1','#544279','#bf692b'];
    each(6,i=>b.floor(panes[i],3.92+.563*(i%3-1),z+(i<3?-.33:.33),.52,.61,3.297));
  }
  for (const [x,z,u,v] of [[0,-14.2,1,0],[-5.6,-7.8,0,-1],[5.6,-7.8,0,1]]) {
    const p=(a,y,d)=>[x+u*a-v*d,y,z+v*a+u*d], w=u?5.59:6.31;
    const panel=(c,l,r,y,h,d)=>b.quad(c,p(l,y,d),p(r,y,d),p(r,y+h,d),p(l,y+h,d));
    panel(cream,-w,w,.01,1.19,.01);
    panel(brass,-w,w,1,.19,.016);
    each(Math.floor(w/.16),i=>{
      const l=-w+.32*i;
      for (const [a,b,y,h] of [[0,.28,1.14,.028],[.25,.28,1.06,.1],[.08,.25,1.06,.026],[0,.03,1.02,.13],[0,.32,1.02,.024]])
        panel('#f9dc97',l+a,l+b,y,h,.021);
    });
    const center = u?-1.63:0;
    const arch=[[-2,1.19],[-2,1.88],[-1.89,2.15],[-1.67,2.32],[-.63,2.61],[0,2.88],[.63,2.61],[1.67,2.32],[1.89,2.15],[2,1.88],[2,1.19]];
    const curve=(i,s,d) => p(center+arch[i][0]*s,1.19+(arch[i][1]-1.19)*s,d);
    each(10,i=>{
      b.quad('#f9e3b2',curve(i,1,.035),curve(i+1,1,.035),p(center,1.8,.035),p(center,1.8,.035));
      for (const [a,c,k] of [[1,1.04,brass],[1.04,1.06,lit],[1.06,1.12,oak]])
        b.quad(k,curve(i,a,.046),curve(i+1,a,.046),curve(i+1,c,.046),curve(i,c,.046));
    });
    landscape(b,(a,y,d)=>p(center+1.99*a,1.19+1.44*y,d+.04),-1);
    for (const q of u?[2.87,-3.99]:[-3.01,3.01]) {
      const [a,,c]=p(q,2.1,.135);
      b.rod(bronze,p(q,2.08,.015),[a,2.19,c],.031);
      b.lathe(lit,a,c,2.17,[[.048,0],[.104,.126],[.081,.176],[0,.176]],8);
    }
    for (const q of u?[-4.69,1.49,4.17]:[-3.97,3.97]) {
      panel(dark,q-.59,q+.59,1.21,.76,.048);
      const fan=(j,r)=>p(q+r*cos(j*PI/10),1.97+r*sin(j*PI/10),.048);
      each(10,j=>{
        b.quad(['#513277','#956cbd','#e7ab65'][j%3],fan(j,.55),fan(j+1,.55),fan(j,0),fan(j,0));
        b.quad(j%2?oak:cream,fan(j,.56),fan(j+1,.56),fan(j+1,.66),fan(j,.66));
      });
      each(5,i=>panel(walnut,q-.53+i*.25,q-.49+i*.25,1.22,.74,.056));
    }
  }
}

function pool(b) {
  const turn=(k,a,n=24)=>b.lathe(k,X,Z,0,a,n);
  turn(blue,[[1.42,0],[1.42,.294],[1.15,.294],[1.15,.18]],56);
  b.disc('#2e5552',X,Z,.18,1.16,1.16,.039,56);
  // Brass nozzle and short broken highlights around the stone stem.
  b.lathe(bronze,X+.39,Z+.32,.218,[[.075,0],[.027,.046],[.019,.2],[.042,.262],[.014,.281]],8);
  each(78,i=>{
    const r=.26+.782*(i%13)/13, a=i*2.39, l=.052+.09*sin(i*7)**2;
    const p=(u,d)=>[X+(r+d)*sin(u),.223,Z+(r+d)*cos(u)];
    b.quad(i%4?'#699285':'#d6cc96',p(a,0),p(a+l,.006),p(a+l*.84,.018),p(a+.021,.01));
  });
  each(96,i=>{
    const p=(j,h)=>[X+1.424*sin(j*PI/48),h,Z+1.424*cos(j*PI/48)];
    b.quad('#92b7b3',p(i,.02),p(i+.18,.02),p(i+.18,.29),p(i,.29));
  });
  turn(marble,[[1.42,.27],[1.457,.298],[1.443,.344],[1.167,.344],[1.148,.31],[1.148,.265]],56);
  turn(brass,[[1.428,0],[1.438,.033],[1.421,.045]],48);
  turn(marble,[[.22,.21],[.225,.31],[.16,.36],[.184,.43],[.122,.65],[.176,.73],[.137,.84],
    [.106,1.23],[.147,1.32],[.092,1.54],[.144,1.61],[.083,2.02],[.116,2.12],[.08,2.29],
    [.062,2.53],[.089,2.61],[.073,2.701],[.101,2.727],[.082,2.76],[0,2.76]],16);
  // Alternating ridges in the stone run continuously from the fluted underside over the scalloped lip.
  for (const [r,y,h,n] of [[.69,1.193,.38,24],[.43,1.919,.31,20],[.225,2.47,.22,14]]) {
    const rings=[[.08,1],[r*.64,.77],[r*.94,.34],[r,.24],[r,.018],[r*.92,0],[r*.842,.22]];
    const p=(j,m)=>{
      const a=j*PI/n, [d,t]=rings[m], ridge=j%2 && m>0 && m<5;
      const radius=d+(ridge ? .021 : 0);
      return [X+radius*sin(a),y-t*h+(ridge && m===4 ? .024 : 0),Z+radius*cos(a)];
    };
    each(2*n,i=>each(6,j=>{
      const c=j<2 ? 'stone:#a35f38' : j===2 ? '#915534' : j===4 ? cream : marble;
      b.quad(c,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
    }));
    turn(brass,[[.15,y-h-.012],[.165,y-h+.016],[.142,y-h+.034]],16);
    b.disc('#436056',X,Z,y-.062,r*.905,r*.905,.036,n);
  }
  each(5,i=>{
    const a=.22+i*PI*.4, x=X+1.29*sin(a), z=Z+1.29*cos(a);
    b.lathe('#211e24',x,z,.344,[[.059,0],[.103,.159],[.083,.209],[.066,.238],[.092,.25]],9);
    each(8,j=>{
      const u=sin(j*step), v=cos(j*step), y=.72+.085*sin(7*j+i);
      b.quad('#334328',[x,.54,z],[x+u*.14-.043*v,.65,z+v*.14+.043*u],[x+u*.18,y,z+v*.18],[x+u*.14+.043*v,.65,z+v*.14-.043*u]);
      const flower=j%3 ? '#842b38' : i%2 ? '#d29446' : '#fff1c9';
      const petal=(q,h,r)=>[x+u*.103+r*cos(q*step*2),y+h,z+v*.103+r*sin(q*step*2)];
      each(4,q=>{
        b.quad(flower,petal(q,-.053,.009),petal(q,.014,.056),petal(q+1,.014,.056),petal(q+1,-.053,.009));
        b.quad(q%2?flower:j%3?'#ab4950':'#f6d69d',petal(q,.014,.056),petal(q,.044,.02),petal(q+1,.044,.02),petal(q+1,.014,.056));
      });
    });
  });
}

function dinner(b,x,z) {
  const chair='wood:#301e19';
  b.box(walnut,x,.68,z,.99,.092,.99);
  b.box(chair,x,.754,z,1.01,.035,1.01);
  for (const i of sides) for (const j of sides) b.box(chair,x+i*.405,0,z+j*.405,.075,.68,.075);
  for (const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]) {
    const p=(a,h,d)=>[x+u*d-v*a,h,z+v*d+u*a];
    b.box('fabric:#392429',x+u*.68,.406,z+v*.68,.45,.067,.45);
    for (const i of sides) for (const j of sides) {
      const [a,,c]=p(i*.19,0,.68+j*.186);
      b.box(chair,a,0,c,.047,j>0 ? .928 : .409,.047);
    }
    const top=(j,h)=>p(.104*j,.977-.027*j*j+h,.865);
    for (let j=-2;j<2;j++) b.quad(chair,top(j,0),top(j+1,0),top(j+1,.068),top(j,.068));
    b.quad(chair,p(-.19,.748,.863),p(.19,.748,.863),p(.19,.797,.863),p(-.19,.797,.863));
    for (const s of sides) {
      const a=s*.065;
      b.quad(chair,p(a-.013,.789,.865),p(a+.013,.789,.865),p(a+.035,.98,.865),p(a-.035,.98,.865));
    }
  }
}
