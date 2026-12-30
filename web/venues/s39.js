// Balad poi_photo-1009808 looks OUT from the bar; 990804 is the reverse.
// 2855732: banquette / grille; 1005574: menu; CafeYab 12--76, 7--221: tabletops.
export const venue = {
  name: 'Rum Bistro', fa: 'رام بیسترو',
  photos: ['https://balad.ir/p/PIf0d6WRBruI29/gallery', 'https://www.cafeyab.com/guide/rum-bistro'],
  observed: 'Karim Khan, Tehran: Balad کافه رام بیسترو 16 m from the pin, same phone as CafeYab. Narrow garden court with gridded broken-marble paving, three parasols, wire screens and bulbs, hedge pots, cage benches opposite metal chairs, slatted bar. Inside: grille, coffee prints, striped cushions, split wood tops and red flowers.',
  estimated: 'Court shortened to fit; sizes from chairs and gate. Street face unseen (menu lettering used on gate); indoor bay width, teal door arrangement, room beyond the photographed seating and planting density inferred. Furniture varies between photos.',
  width: 6.3, depth: 15, entry: 0, eye: [-.075, -11.66, -.17], aim: [.84, -2],
  solids: [[0,-14.92,3.15,.08], [-3.08,-7.42,.07,7.42], [3.08,-7.42,.07,7.42],
    [-1.94,-.11,1.15,.11], [1.94,-.11,1.15,.11], [-1.93,-11.24,1.13,.09], [1.93,-11.24,1.13,.09],
    [2.02,-13.1,.98,1.72], [1.98,-10.31,1.16,.85],
    [1.78,-8.86,.94,.33], [1.9,-5.11,1.07,3.16], [1.53,-1.13,.42,.49],
    [-1.62,-10.08,.44,.44], [-1.66,-8.61,.85,.39], [-1.8,-7.03,.53,.78],
    [-1.67,-5.75,.86,.37], [-2.27,-4.47,.38,.38], [-1.64,-2.75,.84,.38], [-1.67,-1.4,.36,.36]],
};

export function draw(b, sign) {
  const {sin,cos,PI}=Math, both=[-1,1], box=b.box.bind(b), q=b.quad.bind(b);
  const ink='metal:#282625', zinc='metal:#999083', cream='plaster:#f3dec0', light='glow:#ffefd0';
  const pipe=(k,a,c,r=.012,s=r,n=5)=>b.rod(k,a,c,r,s,n);
  const strip=(k,[x,y,z],[u,v,w],h)=>q(k,[x,y,z],[u,v,w],[u,v+h,w],[x,y+h,z]);
  // Broken slabs in independent square beds. Jitter shared corners, split some
  // stones on a bias, then pull the pieces apart to leave individual grout lines.
  box('concrete:#b39d89',0,-.13,-7.5,6.3,.13,15);
  const chips=['stone:#e7d2ba','stone:#f4e4cc','stone:#ead9c5','stone:#e2cdb9','stone:#efe1d2'];
  for(let i=-5;i<=5;i++) for(let j=0;j<20;j++){
    const x=i*.54,z=-.62-j*.54,n=Math.abs(i)<3?3:2,seed=19*i+71*j;
    b.floor('concrete:#927c6a',x,z,.501,.501,.002);
    const d=(u,v)=>.498*((u+(u===0||u===n?0:.33*sin(seed+u*52+v*15)))/n-.5);
    const p=(u,v)=>[d(u,v),d(v,n-u)];
    for(let u=0;u<n;u++) for(let v=0;v<n;v++){
      const a=p(u,v),c=p(u+1,v),e=p(u+1,v+1),f=p(u,v+1),k=seed+u*5+v*17;
      const mix=([r,s],[t,l])=>[.81*r+.19*t,.81*s+.19*l],g=mix(a,c),h=mix(e,f);
      for(const poly of sin(k*83)>.38?[[a,g,h,f],[g,c,e,h]]:[[a,c,e,f]]){
        const mid=t=>poly.reduce((sum,r)=>sum+r[t],0)*.023;
        q(chips[Math.abs(k+(poly[0]===g?2:0))%5],...poly.map(([r,s])=>[x+mid(0)+r*.908,.005,z+mid(1)+s*.908]));
      }
    }
  }
  // Gate, folded ivory panel, side mesh, and the two lines of hanging lights.
  box('metal:#c7c4a9',0,2.25,-.11,2.79,1.96,.14);
  for(let x=-1.34;x<1.38;x+=.12) strip('#9b9b84',[x,2.25,-.184],[x+.013,2.25,-.184],1.96);
  sign(0,3.17,-.032,2.22,.31,'','RUM BISTRO & CAFÉ','transparent','#272f27');
  box(ink,0,2.19,-.12,2.82,.08,.2);
  for(const s of both){
    box(ink,s*1.95,0,-.10,2.27,2.2,.15);
    for(let i=0;i<15;i++) box('metal:#423e37',s*(.83+i*.156),0,-.108,.033,i<4?2.23:2.89,.205);
    box(ink,s*2.23,2.85,-.102,1.72,.05,.19);
    box('plaster:#72645b',s*3.09,0,-5.65,.12,2.8,11.16);
    box('metal:#a99b85',s*3.057,2.8,-5.65,.183,.064,11.16);
    for(let i=0;i<147;i++) strip('#4a413a',[s*3.02,0,-.17-i*.075],[s*3.02,0,-.177-i*.075],2.79);
    for(let i=1;i<37;i++) strip('#544a41',[s*3.019,i*.075,-.17],[s*3.019,i*.075,-11.2],.006);
    for(let i=0;i<7;i++){
      const z=-.21-i*1.82,x=2.91*s,y=2.56-.24*(i%2);
      box(ink,s*2.998,0,z,.075,2.81,.065);
      pipe(ink,[x,y,z],[s*3,y+.05,z],.02);
      if(i) pipe(ink,[x,y,z],[x,2.32+.24*(i%2),z+1.82],.009);
      b.lathe(ink,x,z,y-.095,[[.064,0],[.025,.045],[.02,.108]],6);
      b.lathe(light,x,z,y-.246,[[.001,0],[.07,.045],[.079,.104],[.042,.157]],8);
    }
  }
  const cable=t=>[2.94*t,2.87+.34*t*t,-7.15+.4*t];
  for(let i=-5;i<5;i++) pipe(ink,cable(i/5),cable((i+1)/5),.008);

  // Two-tier canvas vents, curved hems with dark piping, and folding stays.
  for(const [x,z,r,y] of [[-1.42,-6.66,1.56,2.09],[1.53,-4.54,1.46,2.06],[-1.45,-2.77,1.5,2.04]]){
    pipe(ink,[x,0,z],[x,y+.42,z],.032,.023,8);
    b.disc(ink,x,z,.006,.22,.22,.038,10);
    b.lathe('wood:#b18a62',x,z,y+.39,[[.044,0],[.035,.06],[.056,.09],[.001,.17]],8);
    const p=(i,a,h)=>[x+r*a*cos(i*PI/4),y+h,z+r*a*sin(i*PI/4)];
    for(let i=0;i<8;i++){
      const cloth=i%2?'fabric:#c7c6af':'fabric:#d9d6c0';
      pipe(ink,p(i,0,.37),p(i,1,0),.014,.009,4);
      pipe(ink,p(i,0,-.16),p(i,.42,.212),.01,.01,4);
      q(cloth,p(i,.014,.446),p(i,.25,.351),p(i+1,.25,.351),p(i+1,.014,.446));
      for(const [a,c,l,h] of [[i,i+.5,1,.91],[i+.5,i+1,.91,1]]){
        const u=p(a,l,l===1?0:.052),v=p(c,h,h===1?0:.052);
        q(cloth,p(a,l*.2,.329),u,v,p(c,h*.2,.329)); strip(ink,u,v,-.014);
      }
    }
  }
  // Boxed hedges alternating with old green tubs. A few denser cores under
  // individual sprays keep the foliage opaque at oblique angles.
  function shrub(x,z,r,h,tub=false){
    const w=r*1.61, bark='wood:#735638', pot='wood:#b66e44';
    if(tub){
      b.lathe('metal:#254338',x,z,.008,[[w*.4,0],[w*.48,.4],[w*.51,.42],[w*.5,.46]],10);
      b.disc('#513c2e',x,z,.458,w*.5,w*.5,.01,10);
    }else{
      box(pot,x,.01,z,w,.415,w); box('wood:#cd8557',x,.425,z,w+.035,.04,w+.035);
      b.floor('#513c2e',x,z,w-.054,w-.054,.468);
    }
    const y=.47+h*.54,m=h>2?384:207;
    pipe(bark,[x,.45,z],[x,y,z],.045,.019);
    for(let j=0;j<4;j++){
      const a=j*PI/2+z,u=x+.34*r*cos(a),v=z+.34*r*sin(a),l=y+.09*h*cos(a*3);
      pipe(bark,[x,.52,z],[u,l,v],.025,.008,4);
      b.lathe(j%2?'#435129':'#516030',u,v,l,[[.002,-.38*h],[r*.51,-.08*h],[r*.48,.18*h],[.003,.35*h]],5);
    }
    for(let j=0;j<m;j++){
      const s=2*j/m-1,a=j*2.4+z,c=cos(a),d=sin(a),f=(.89+.12*sin(46*j)+.07*sin(5*a+3*s))*r*Math.sqrt(1-s*s);
      const t=sin(j*8+x),p=(u,v,l)=>[x+(f+u)*c-v*d,y+.438*h*s+l,z+(f+u)*d+v*c];
      q(['#687a33','#849039','#485923','#a29f4c','#647837','#55692e'][j%6],p(-.1,-.074*t,-.076),p(.019,-.079,.023*t),p(.089,.096*t,.099),p(.041,.062,.015));
    }
  }
  for(const args of [[-1.62,-10.08,.52,1.32],[-1.92,-7.38,.49,1.12,true],[-2.27,-4.47,.46,1.38],
    [-1.67,-1.4,.42,1.21,true],[1.53,-1.13,.49,1.35],[1.47,-2.3,.44,.91],[1.39,-5.13,.46,1.17],
    [2.48,-5.15,.42,1.48],[1.559,-7.88,.397,1.49],[2.39,-8.01,.57,2.91,true]]) shrub(...args);

  // Pressed metal chair: splayed feet, flared gussets, raked hoop and central splat.
  function chair(x,z,s,k=zinc,h=.46,slats=false){
    const p=(u,v,y)=>[x+u*s,y,z+v],t=h+(h>.5?.207:.39);
    box(k,x,h-.049,z,.392,.049,.4);
    for(const a of both){
      for(const c of both){
        pipe(k,p(a*.217,c*.214,.006),p(a*.154,c*.152,h-.034),.014,.038,5);
        q(k,p(a*.205,c*.174,h-.046),p(a*.178,c*.174,h-.15),p(a*.116,c*.173,h-.065),p(a*.04,c*.173,h-.04));
        if(h>.5) pipe(k,p(.2*a,.2*c,.26),p(-.2*c,.2*a,.26),.01);
      }
      pipe(k,p(-.129,a*.181,h-.012),p(-.258,a*.159,t-.022),.012);
      pipe(k,p(-.258,a*.159,t-.022),p(-.279,a*.108,t),.012);
      if(slats) pipe(k,p(.165,a*.18,h),p(-.258,a*.159,t-.022),.014);
    }
    pipe(k,p(-.279,-.108,t),p(-.279,.108,t),.012);
    if(!slats&&h<.5) q(k,p(-.159,-.034,h),p(-.159,.034,h),p(-.279,.07,t),p(-.279,-.07,t));
    for(let j=-2;j<=2;j++) b.floor(slats?'#524239':'#34322f',x+j*.064,z,slats?.019:.012,slats?.37:.012,h+.002);
  }
  for(const [x,z,s] of [[-1.66,-8.61,1],[-1.67,-5.75,1],[-1.64,-2.75,1],[1.68,-8.86,-1]]){
    box('metal:#252322',x,.703,z,.74,.046,.73); box(ink,x,.055,z,.107,.65,.107);
    box(ink,x,.009,z,.5,.047,.45);
    chair(x+s*.594,z,-s,s>0?zinc:ink,.46,z===-2.75); chair(x-s*.597,z,s,ink);
  }
  // Welded wire-cage trestles under the paired benches and stone tables.
  for(const z of [-3.64,-6.56]) for(const i of [-1,0,1]){
    const x=1.92+i*.77,w=i?.414:.81,h=i?.394:.696;
    box('concrete:#978777',x,h,z,w,.055,1.61);
    if(i) box('fabric:#19271f',x,h+.055,z,w-.029,.045,1.565);
    for(const a of both){
      const v=z+a*.59,m=w*.42;
      for(const c of both) for(let j=-2;j<=2;j++) pipe(ink,[x+m*j/2,.006,v+c*.109],[x+m*j/2,h,v+c*.109],.008,.008,4);
      for(let y=.021;y<h;y+=.117) for(const c of both){
        strip(ink,[x-m,y,v+c*.11],[x+m,y,v+c*.11],.012);
        strip(ink,[x+c*m,y,v-.11],[x+c*m,y,v+.11],.012);
      }
    }
  }

  // Court bar, metal high stool, pump bottles and the little reservation tent.
  box(ink,2.13,0,-10.35,.105,2.84,1.6); box(ink,1.782,0,-10.35,.64,1.05,1.6);
  for(let i=0;i<15;i++) box(i%2?'wood:#995432':'wood:#ad673e',1.45,.026,-11.092+i*.106,.064,1.018,.097);
  box('#181615',1.756,1.042,-10.35,.731,.052,1.66); chair(1.055,-10.15,-1,zinc,.768);
  for(let i=0;i<4;i++){
    const z=-10.02+i*.085,h=[.19,.137,.182,.113][i];
    b.disc(i<2?'#ddd7bf':'#52aaaa',1.72,z,1.094,.032,.032,h,8);
    pipe('#fff6de',[1.72,1.094+h,z],[1.72,1.143+h,z],.019,.009);
    box('#f3eacc',1.69,1.117,z,.008,h*.42,.041);
    pipe('#fff6de',[1.72,1.143+h,z],[1.677,1.143+h,z],.007);
  }
  box(ink,1.56,1.094,-9.652,.158,.068,.035);
  sign(1.56,1.13,-9.674,.146,.039,'','RESERVED','transparent','#fffaf0',PI);

  // The speckled floor, teal leaf beside the opening, black division and grille.
  b.floor('stone:#b9ab96',0,-13.1,6.26,3.72,.004);
  box('plaster:#93806a',0,0,-14.92,6.3,3.18,.16); box(cream,0,3,-13.02,6.3,.19,3.66);
  for(const s of both) box(cream,s*3.08,0,-13.01,.14,3,3.67);
  box('plaster:#d1b18d',0,2.48,-11.21,6.3,.71,.18);
  box(ink,0,2.405,-11.246,6.2,.08,.19); box(ink,0,.006,-11.24,6.05,.019,.19);
  for(const x of [-3,-2.06,-.818,.818,1.945,3]) box(ink,x,0,-11.24,.076,2.44,.117);
  for(const s of both) strip('glass:#708078',[s*.82,.03,-11.23],[s*3,.03,-11.23],2.38);
  const teal='metal:#1b645d';
  box(teal,-1.44,.02,-11.2,1.16,.91,.068); box(teal,-1.44,2.22,-11.2,1.16,.18,.068);
  for(const x of [-1.96,-.92]) box(teal,x,.93,-11.2,.12,1.29,.068);
  pipe(zinc,[-.925,.84,-11.129],[-.925,1.19,-11.129],.021);
  for(const y of [.84,1.19]) pipe(zinc,[-.925,y,-11.129],[-.925,y,-11.18],.016);
  for(let j=0;j<9;j++) box(ink,1.98+j*.123,0,-11.38,.025,2.43,.037);
  for(let j=0;j<7;j++) box(ink,2.466,.079+j*.37,-11.381,1.066,.027,.039);
  box('#d7dbc2',1.13,1.44,-11.212,.302,.428,.016);
  sign(1.13,1.821,-11.199,.285,.054,'','RUM BISTRO & CAFÉ','transparent','#262b28');
  box('#4b382e',1.044,1.482,-11.199,.104,.289,.005);
  for(let j=0;j<10;j++) box('#716657',1.18,1.49+j*.029,-11.198,.135,.006,.006);
  for(let j=0;j<4;j++){
    const x=-2.72+j*.47,h=2.18+.08*sin(j*4);
    pipe(ink,[x,3,-11.89],[x,h,-11.89],.009);
    b.lathe(light,x,-11.89,h-.155,[[.001,0],[.062,.047],[.047,.113],[.02,.155]],8);
  }
  // Banquette, cushions, two joined-plank tables and jam jars of red blooms.
  box('fabric:#37312a',2.722,0,-13.186,.556,.415,3.274);
  box('fabric:#998272',2.713,.415,-13.186,.571,.063,3.274);
  box('fabric:#332e28',2.944,.45,-13.186,.119,.62,3.274);
  for(const z of [-12.44,-14.024]){
    for(const a of both){
      box(a>0?'wood:#cf9252':'wood:#dca264',2.088+.218*a,.721,z,.43,.048,1.227);
      box('fabric:#5d5145',2.798,.469,z+a*.28,.163,.353,.408);
      box('fabric:#ead0a5',2.673,.471,z+a*.224,.129,.306,.351);
      for(let j=-1;j<3;j++) box(a===1?'#403e29':'#2e241e',2.605,.472,z+a*.224+j*.087-.044,.009,.305,.042);
      for(const c of both) box(ink,2.088+.373*a,0,z+.55*c,.032,.724,.032);
      chair(1.385,z+a*.289,1);
    }
    b.lathe('glass:#a6d9cd',2.253,z,.77,[[.045,0],[.046,.108],[.036,.123],[.041,.133]],9);
    for(let j=0;j<5;j++){
      const x=2.253+.052*cos(j*2.4),v=z+.052*sin(j*2.4),y=.968+.023*sin(j*6);
      pipe('#61763c',[2.252,.776,z],[x,y,v],.003,.003,4);
      b.disc(j%2?'#8f1722':'#bc2626',x,v,y,.038,.033,.031,7);
      b.disc('#e69931',x,v,y+.031,.012,.012,.006,5);
    }
  }
  // Two ranks of small coffee prints above the cushions.
  for(let i=0;i<8;i++){
    const z=-11.85-(i<5?i*.293:(i-5)*.49),y=i<5?1.39:1.869,w=i<5?.237:.341;
    box([0,1,3].includes(i)?'#e5d7b9':ink,2.986,y,z,.041,.37,w);
    const face=(k,h,u,v)=>strip(k,[2.962-h*.01,y+h,z-u],[2.962-h*.01,y+h,z+u],v);
    face(['#778163','#ba7650','#699476','#e5a041','#c9a487'][i%5],.022,w*.422,.327);
    const mug=i%2?'#633925':'#efdac5',pt=(u,v)=>[2.959,y+v,z+u];
    q(mug,pt(-.03,.095),pt(.03,.095),pt(.067,.197),pt(-.067,.197));
    q(mug,pt(.045,.127),pt(.074,.131),pt(.093,.179),pt(.05,.178));
    face('#39251a',.19,.064,.017); face('#ffebc5',.228,.007,.054);
    face('#39251a',.071,.074,.009); face('#ffebc5',.044,.05,.007);
  }
  b.disc(ink,2.62,-11.78,.008,.207,.207,.45,10);
  for(let j=0;j<24;j++){
    const a=2.4*j,h=.91+.19*sin(j),p=(u,v,y)=>[2.62+u*cos(a)-v*sin(a),y,-11.78+u*sin(a)+v*cos(a)];
    q(j%2?'#3f6636':'#59733c',p(.04,0,.43),p(.19,-.09,h),p(.34,.02,h-.063),p(.22,.072,h-.147));
  }
  // The little piebald kitten crouching over the marble in the night view.
  b.ball('#eee6d4',.71,.079,-8.98,.081,.075,.148,8);
  b.ball('#272220',.725,.114,-8.938,.078,.057,.118,8);
  b.ball('#262223',.662,.069,-9.102,.074,.061,.064,8);
  for(const s of both) pipe('#262223',[.662+s*.041,.103,-9.097],[.662+s*.075,.154,-9.105],.029,.001);
}
