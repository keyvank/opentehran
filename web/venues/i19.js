// Azarshahr St, Iranshahr. Balad poi_photo-3399322 (gate, court, house),
// 3398283 (display), 3398282 (table), 3398280 (veranda), 3398279 (blade sign).
export const venue = {
  name: 'Bab-e Homayoun Café Restaurant', fa: 'کافه رستوران باب همایون',
  photos: ['https://balad.ir/p/2kcrFdn1u3G55g/gallery'],
  observed: 'Iranshahr listing on Azarshahr, 10 m from the pin; باب همایون on the projecting enamel sign. Copper pierced gates, grooved grey paving, tree and cantilever parasol, mint chairs, raised veranda with wavy ironwork, geraniums and a blue gramophone below.',
  estimated: 'Scaled from the gate, pavers and chairs. Court depth shortened; side boundaries, far roof and upper lights inferred. The communal table and striped display are seen separately; their placement behind the courtyard window is approximate. Walkable area ends at the raised house.',
  width: 8, depth: 15, entry: 2.2, eye: [2.85, 1.02, -0.042], aim: [0.32, -7.3],
  solids: [[0,-13.7,4,1.3],[-1.42,-11.89,2.52,.51],[-3.91,-6.2,.09,6.2],[3.91,-6.2,.09,6.2],
    [-1.5,-.13,2.5,.13],[3.7,-.13,.3,.13],[.98,-1.55,.18,1.55],[3.47,-1.55,.23,1.55],
    [-1.43,-4.47,2.39,.54],[-.37,-7.42,.39,.35],[1.84,-6.2,.45,.95],[1.68,-8.12,.96,.46],
    [1.68,-9.75,.96,.46],[-1.25,-9.4,.73,.94]],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, sides = [-1,1], box = b.box.bind(b), flat = b.floor.bind(b), q = b.quad.bind(b);
  const rod = (k,a,c,r,e=r,n=5) => b.rod(k,a,c,r,e,n), disk = (k,x,y,z,r,h,n=10) => b.disc(k,x,z,y,r,r,h,n);
  const lime='plaster:#f3ecdd', stone='stone:#dfd7c6', copper='metal:#b56a42', peach='metal:#ce835d',
    iron='metal:#312a27', oak='wood:#a65d36', walnut='wood:#61331e', brass='metal:#b58d57', light='glow:#ffe4a3';

  // Double-grooved square cement flags, round inspection lid and slotted trench.
  box('concrete:#797876',0,-.13,-6.2,8,.124,12.4);
  for(let i=0;i<20;i++) for(let j=0;j<31;j++) {
    if(j<8 && i<12) continue;
    flat(['concrete:#aeada9','concrete:#b6b4ae','concrete:#b2b1ad'][(i*7+j*j+i*j)%3],i*.4-3.8,-j*.4-.2,.381,.381,0);
  }
  for(let i=1;i<20;i++) flat('#aba9a4',i*.4-4,-6.2,.006,12.4,-.002);
  for(let i=1;i<31;i++) flat('#aba9a4',0,-i*.4,8,.006,-.003);
  disk(iron,1.79,0,-1.28,.116,.005,20); disk('metal:#8d8272',1.79,.005,-1.28,.103,.003,20);
  for(const s of sides) flat(iron,1.79,-1.28+s*.027,.109,.009,.009);
  flat(stone,-1.86,-11.26,3.8,.14,.006);
  for(let i=0;i<75;i++) flat('#53493d',-3.72+i*.05,-11.26,.014,.083,.008);

  // Street wall and return; four orange leaves folded back against the jambs.
  box(lime,-1.5,0,-.13,5,2.83,.26); box(lime,3.7,0,-.13,.6,2.83,.26);
  box(lime,2.2,2.33,-.13,2.4,.5,.26); box(stone,0,2.83,-.035,8,.12,.61);
  box(lime,2.2,2.37,-.34,2.48,.08,.2); box(copper,2.2,2.316,-.26,2.41,.03,.046);
  for(const s of sides) {
    box(lime,s*3.91,0,-5.83,.18,2.38,11.14); box(stone,s*3.91,2.38,-5.83,.18,.065,11.14);
    box(lime,2.2+s*1.3,0,-1.68,.2,2.35,2.84); box(stone,2.2+s*1.3,2.35,-1.68,.212,.057,2.84);
    const x=2.2+s*1.161;
    for (const y of [.35,1.52,2.03]) disk(brass,x-s*.014,y,-.88,.021,.082,6);
    for(const z of [-.57,-1.19]) {
      const panel=(y,h,d,w) => box(copper,x,y,z+d,.051,h,w);
      panel(.022,.24,0,.613); panel(1.43,.34,0,.613); panel(2.2,.045,0,.613);
      for(const a of sides) { panel(.262,1.168,a*.193,.227); panel(1.77,.43,a*.282,.049); }
      box('#524134',x+s*.021,.26,z,.007,1.175,.166);
      // Stamped quatrefoils interlocked at the corners with little diamonds.
      for(const [ny,nz,y,h,w] of [[8,1,.262,1.168,.159],[3,4,1.77,.43,.515]]) {
        const face=x-s*.019;
        for(let i=0;i<ny;i++) for(let j=0;j<nz;j++) {
          const point=(k,r) => {
            const a=k*PI/8, t=r*(k%4===0?.345:k%2?.546:.573);
            return [face,y+(i+.5+t*cos(a))*h/ny,z+((j+.5+t*sin(a))/nz-.5)*w];
          };
          for(let k=0;k<16;k++) {
            q('metal:#92744d',point(k,1),point(k+1,1),point(k+1,.845),point(k,.845));
            if(k%4===1) q(brass,point(k,1),point(k+2,1),point(k+2,.92),point(k,.92));
          }
        }
      }
    }
    box('metal:#703619',x-s*.096,.724,-1.394,.023,.47,.029);
    for(const y of [.76,1.133]) box('metal:#703619',x-s*.055,y,-1.394,.084,.022,.023);
  }
  for(const z of [-.59,-1.92]) for(let i=0;i<4;i++) disk(i%2?iron:'metal:#a1a39f',.9,2.41+i*.032,z,.068,.032);

  // Capsule-shaped lightbox on its short projecting steel bracket.
  box(copper,.76,2.848,.521,.089,.073,.51); box(copper,.76,2.742,.6,.07,.106,.243);
  for(const z of [.32,.44,.735]) disk(iron,.76,2.837,z,.014,.011,6);
  for(const s of sides) {
    const p=(i,r,x=.047) => {
      const end=i%22<11?1:-1,a=(i%11-5)*PI/10;
      return [.76+x*s,2.54+end*r*sin(a),.6+end*(.212+r*cos(a))];
    };
    for(let i=0;i<22;i++) {
      q(copper,p(i,.225),p(i+1,.225),p(i+1,.225,0),p(i,.225,0));
      q(copper,p(i,.225),p(i+1,.225),p(i+1,.211),p(i,.211));
      if(i%2===0) q('#fff8fa',p(i,.211),p(i+1,.211),p(i+2,.211),[.76+s*.047,2.54,.6]);
    }
    const swash=(i,h)=>[.76+s*.049,2.366+.036*sin(i*PI/10)+h,.6+s*(.25-i*.05)];
    for(let i=0;i<10;i++) q(copper,swash(i,0),swash(i+1,0),swash(i+1,.011),swash(i,.011));
    sign(.76+s*.052,2.54,.6,.772,.314,'باب همایون','','transparent','#ad5528',s*PI/2);
  }

  // House: sunken windows under a serving hatch; deep, raised porch to the left.
  for(const s of sides) box(lime,3.91*s,0,-13.2,.18,6.53,3.6);
  box(lime,0,0,-14.91,7.64,6.53,.18); box(lime,0,6.53,-13.2,8,.13,3.6);
  box('plaster:#49413a',0,1.05,-14.814,7.64,2.89,.012);
  box('tile:#bba998',0,.9,-13.66,7.64,.15,2.32); box(lime,0,3.94,-13.2,7.64,.15,3.6);
  box(lime,0,4.09,-11.49,7.64,2.44,.18); box(stone,1.91,4.48,-11.34,3.32,.08,.24);
  const panes=(x,y,z,w,h,n) => {
    box(oak,x,y,z,w,h,.067);
    for(let i=0;i<n;i++) {
      const a=x+w*((i+.5)/n-.5);
      box(i%2?'#322e29':'#202020',a,y+.052,z+.038,w/n-.064,h-.104,.014);
      box('glass:#a7bab1',a,y+.056,z+.05,w/n-.076,h-.112,.008);
    }
  };
  panes(1.91,4.56,-11.372,3.18,1.57,5);
  for(const [x,w] of [[.135,1.11],[3.395,.85]]) box(lime,x,0,-12.4,w,3.94,.18);
  for(const [y,h] of [[0,.057],[.713,.717],[2.879,1.061]]) box(lime,1.83,y,-12.4,2.28,h,.18);
  panes(1.83,.057,-12.397,2.28,.656,4);
  box(stone,1.83,1.39,-12.257,2.39,.058,.33); box(oak,1.83,2.815,-12.39,2.28,.064,.149);
  for(const s of sides) panes(1.83+s*.896,1.448,-12.381,.488,1.367,1);
  box(lime,-2.12,.89,-12.32,3.4,.16,1.88);
  for(const [x,w] of [[-3.48,.68],[-.766,.692]]) box(lime,x,1.05,-13.298,w,2.89,.144);
  box(lime,-2.126,3.13,-13.298,2.032,.81,.144);
  for(const s of sides) panes(-2.126+s*.771,1.05,-13.232,.49,2.08,1);
  box(lime,-.494,1.05,-12.82,.15,2.89,.91);
  box(oak,-2.126,3.07,-13.24,2.02,.067,.16);

  // Clay pots on the stair, ledge, railing and garden bed.
  function pot(x,y,z,i) {
    const bloom=['#db3d46','#ffabc5','#f16087','#f8e0de'][i%4];
    b.lathe(i%3?'#dca779':'#b96c45',x,z,y,[[.061,0],[.083,.13],[.091,.131],[.091,.156]],8);
    flat('#493425',x,z,.126,.126,y+.15);
    for(let j=0;j<3;j++) {
      const u=x+.081*sin(i+j*2.15),v=z+.069*cos(i+j*2.15),h=y+.322+.071*sin(j*4+i);
      rod('#57712b',[x,y+.14,z],[u,h,v],.007,.004,3);
      for(const a of sides) q(j?'#5c7935':'#829748',[x,y+.168,z],[u+.04*a,h-.075,v-.053],[u+.065*a,h-.043,v],[u+.04*a,h-.069,v+.053]);
      for(let m=0;m<4;m++) {
        const petal=a=>[u+.029*cos(m*1.58)+.028*cos(a),h+.024*sin(m*1.58)+.024*sin(a),v+.017*sin(a)+.008*m];
        q(bloom,petal(0),petal(1.05),petal(2.1),petal(3.14));
        q(m?bloom:'#fff4ce',petal(3.14),petal(4.19),petal(5.24),petal(0));
      }
    }
  }
  for(let i=0;i<3;i++) for(const s of sides) pot(1.83+s*(.654+i*.19),1.448,-12.19,i+1);
  for(let i=0;i<6;i++) {
    const x=.955-.25*i,y=.175*(i+1);
    box(lime,x,0,-11.855,.25,y-.027,.91); box(stone,x+.006,y-.027,-11.845,.262,.027,.93);
    pot(x,y,-12.155,i);
  }
  for(let i=0;i<8;i++) pot(-3.59+.407*i,1.05,-11.47,i);
  box(peach,-2.12,1.075,-11.566,3.4,.02,.018); box(peach,-2.12,1.899,-11.566,3.4,.03,.046);
  for(let i=0;i<16;i++) for(const s of sides) {
    const rail=(j,d) => [-3.714+i*.212+s*(.03-.024*cos(j*PI/3))+d,1.05+.85*j/18,-11.565];
    for(let j=0;j<18;j++) q(peach,rail(j,-.008),rail(j,.008),rail(j+1,.008),rail(j+1,-.008));
  }
  for(let i=0;i<3;i++) {
    rod(iron,[-3.82,3.62+i*.022,-13.192],[-.56,3.62+i*.022,-13.192],.006);
    rod(iron,[-3.815,3.62+i*.022,-13.192],[-3.815,3.62+i*.022,-11.4],.006);
  }
  rod(iron,[-2.15,3.94,-12],[-2.15,3.56,-12],.013);
  b.lathe(iron,-2.15,-12,3.25,[[.02,0],[.096,.04],[.115,.208],[.128,.221],[.037,.31]],6);
  b.lathe(light,-2.15,-12,3.298,[[.1,0],[.119,.15]],6);
  for(let i=0;i<6;i++) {
    const p=(r,y)=>[-2.15+r*sin(i*PI/3),y,-12+r*cos(i*PI/3)];
    rod(iron,p(.103,3.298),p(.122,3.45),.007);
  }
  flat('fabric:#833c3f',-2.214,-12.42,2.63,1.44,1.053);
  for(const s of sides) flat('#cd9874',-2.214,-12.42+s*.649,2.5,.034,1.055);
  box(walnut,-3.52,1.05,-12.97,.45,1.86,.48); box(walnut,-1.09,1.05,-12.735,1.01,.851,.49);
  for(const x of [-3.62,-3.42]) for(const y of [1.58,2.015,2.45]) box('#311e18',x,y,-12.723,.163,.411,.017);
  box(oak,-1.09,1.888,-12.735,1.08,.056,.56); box(stone,-.867,1.944,-12.7,.328,.085,.219);
  for(const x of [-2.46,-2.318,-2.185]) {
    rod(iron,[x,3.94,-13.913],[x,2.951,-13.913],.007);
    disk(light,x,2.865,-13.913,.047,.085,6);
  }
  for(let j=0;j<5;j++) disk(stone,-1.34,1.944+j*.012,-12.73,.136,.01);

  // Below the balcony: teak ledge, record sleeves and crank gramophone with a flared cyan horn.
  box('#352723',-2.12,0,-12.61,3.4,.9,.16); box(lime,-3.61,0,-11.95,.42,.89,1.14);
  box(oak,-1.91,0,-11.94,2.98,.131,1.114);
  box(stone,-.925,.132,-11.652,.27,.021,.202);
  box(walnut,-1.75,.132,-11.75,.216,.047,.182); disk(brass,-1.75,.179,-11.75,.071,.089,8);
  for(let j=0;j<6;j++) {
    const x=-1.52+j%2*.393,y=.14+Math.floor(j/2)*.247;
    box(j%2?'#262429':'#392f31',x,y,-12.48,.38,.239,.05);
    box(j%3?'#8a6150':'#bca291',x-.065,y+.039,-12.443,.098,.108,.019);
    box('#c9bfb2',x+.046,y+.171,-12.447,.127,.013,.01);
  }
  box(walnut,-2.486,.131,-11.754,.483,.184,.389); box(oak,-2.486,.311,-11.754,.504,.022,.405);
  disk(iron,-2.486,.333,-11.735,.16,.026,16); disk('#873442',-2.486,.359,-11.735,.15,.008,16);
  rod(brass,[-2.306,.326,-11.874],[-2.42,.388,-11.731],.016);
  rod(brass,[-2.26,.237,-11.72],[-2.153,.237,-11.72],.009); rod(brass,[-2.153,.237,-11.72],[-2.153,.293,-11.72],.01);
  const throat=[-2.603,.41,-11.897], flare=[-2.764,.525,-11.786], bell=[-2.953,.658,-11.653];
  rod(iron,[-2.61,.3,-11.899],throat,.028); rod('#056998',throat,flare,.032,.076,12);
  rod('#039fda',flare,bell,.076,.25,12); rod('#58d8f6',bell,[-2.966,.667,-11.644],.25,.261,12);

  // Painted tubular chairs and rose-checked cloths with the corners hanging over trestle tables.
  function chair(x,z,t,y=0,k='metal:#649583') {
    const p=(a,h,c)=>[x+a*cos(t)+c*sin(t),y+h,z+c*cos(t)-a*sin(t)];
    for(const s of sides) {
      for(const d of sides) rod(k,p(.216*s,0,.234*d),p(.187*s,.451,.186*d),.012,.017);
      rod(k,p(.188*s,.44,.183),p(.213*s,.838,.246),.016);
      rod(k,p(.19*s,.444,-.181),p(.205*s,.639,-.18),.013);
      rod(k,p(.205*s,.639,-.18),p(.206*s,.641,.218),.013);
    }
    q(k,p(-.205,.449,.201),p(.205,.449,.201),p(.205,.449,-.201),p(-.205,.449,-.201));
    for(let i=0;i<10;i++) {
      const f=(a,h)=>p(a,.504+h,.192+.157*h);
      q(k,f(-.198,.034*i),f(.198,.034*i),f(.198,.034*i+.03),f(-.198,.034*i+.03));
    }
  }
  function table(x,z,y=0) {
    const cloth='fabric:#efe2d4',check='fabric:#ad737b';
    box(walnut,x,y+.7,z,.78,.054,.78);
    for(const s of sides) for(const d of sides) rod(walnut,[x+.314*s,y,z+.314*d],[x-.211*s,y+.71,z-.211*d],.045,.055,4);
    flat(cloth,x,z,.81,.81,y+.758);
    for(let i=-5;i<=5;i++) { flat(check,x+i*.074,z,.018,.81,y+.759); flat(check,x,z+i*.074,.81,.014,y+.76); }
    for(let j=0;j<4;j++) {
      const p=(u,v,o)=>[x+u*cos(j*PI/2)+o*sin(j*PI/2),y+.758-v,z+o*cos(j*PI/2)-u*sin(j*PI/2)];
      const hem=(u,d)=>p(u,.224-.499*Math.abs(u),d);
      for(const s of sides) q(cloth,p(0,0,.405),p(s*.405,0,.405),hem(s*.405,.409),hem(0,.409));
      for(let i=-5;i<=5;i++) {
        const a=i*.074;
        q(check,p(a,0,.407),p(a+.018,0,.407),hem(a+.018,.413),hem(a,.413));
      }
      for(let i=0;i<3;i++) {
        const v=.03+i*.074,w=.446-2*v;
        q(check,p(-w,v,.415),p(w,v,.415),p(w-.032,v+.016,.415),p(.032-w,v+.016,.415));
      }
    }
    b.lathe(iron,x,z,y+.761,[[.086,0],[.068,.051],[.018,.084]],7);
  }
  table(1.84,-6.2); chair(1.84,-5.553,0); chair(1.84,-6.847,PI);
  for(const z of [-8.12,-9.75]) {
    table(1.68,z);
    for(const s of sides) chair(1.68+.653*s,z,s*PI/2);
  }
  table(-1.05,-9.4); chair(-1.05,-8.76,0); chair(-1.05,-10.04,PI); chair(-1.696,-9.4,-PI/2);
  table(-2.824,-12.333,1.05); chair(-3.467,-12.30,-PI/2,1.05);

  // Offset, tilted parasol; the short rods are the stretchers below the ribs.
  const crown=[1.36,2.61,-7.29],hub=[1.36,2.135,-7.29];
  box(iron,-.212,0,-7.29,.085,2.51,.085); rod(iron,[-.212,2.49,-7.29],crown,.036);
  rod(iron,[-.212,1.977,-7.29],[.43,2.534,-7.29],.022); rod(iron,hub,crown,.022);
  const shade=(i,r)=>[1.36+r*cos(i*PI/4),2.61-r*.269+r*.124*cos(i*PI/4),-7.29+r*sin(i*PI/4)];
  for(let i=0;i<8;i++) {
    const a=shade(i,1.76),c=shade(i+1,1.76),mid=a.map((v,j)=>(v+c[j])/2);
    mid[1]-=.028;
    q(i%2?'fabric:#e6d5bd':'fabric:#f4e7d4',crown,a,mid,c);
    rod(iron,crown,shade(i,1.76),.018,.013); rod(iron,hub,shade(i,.87),.013);
    for(const end of [a,c]) rod('#b29a7d',end,mid,.012);
  }

  // The garden and mature, leaning tree between the two runs of seating.
  box(lime,-1.43,0,-4.47,4.78,.41,1.08); flat('#524435',-1.465,-4.47,4.49,.847,.412);
  for(let j=0;j<3;j++) pot(.85,.41,-4.12-j*.35,j);
  const bark='wood:#685039', leaf=['#476138','#618037','#819343','#335431'];
  function tuft(x,y,z,r,t) {
    for(let j=0;j<4;j++) {
      const u=x+.437*r*sin(t+j*1.57),v=z+.46*r*cos(t+j*1.57),h=y+.26*r*sin(t+3*j);
      b.lathe(leaf[(t+j)%4],u,v,h,[[.062*r,-.358*r],[.573*r,0],[.05*r,.48*r]],5);
      for(let i=0;i<10;i++) {
        const a=i*2.4+t+j,d=sin(i*4.8+t);
        const p=(w,k,l)=>[u+r*(l*cos(a)-w*sin(a)),h+r*(k+.19*d),v+r*(l*sin(a)+w*cos(a))];
        q(leaf[(t+i+j)%4],p(0,-.08,.17),p(.152,.028,.461),p(.01,.21*d,.739),p(-.127,.074,.425));
      }
    }
  }
  for(let i=0;i<8;i++) {
    rod(bark,[.25-i*.49,.41,-4.47],[.25-i*.49,1.13+.22*sin(i),-4.47],.048,.029);
    tuft(.25-i*.49,1.09+.22*sin(i),-4.47,.667+.081*cos(i),i);
  }
  const root=[-.52,0,-7.52],fork=[-.265,2.813,-7.47];
  disk('#726451',root[0],.004,root[2],.235,.01,11);
  rod(bark,root,fork,.139,.108,9); rod(bark,fork,[-.66,5.21,-7.56],.109,.076,8);
  for(let i=0;i<16;i++) {
    const a=2.4*i,r=1.98+.43*sin(i*3.529),h=3.46+.164*i,x=-.44+r*cos(a),z=-7.55+r*sin(a);
    const start=[-.265-.39*i/16,2.813+2.397*i/16,-7.47-.09*i/16],elbow=[x-.67*cos(a),h-.337,z-.64*sin(a)];
    rod(bark,start,elbow,.058,.031); rod(bark,elbow,[x,h,z],.032,.012);
    tuft(x,h,z,.814+.167*cos(i),i);
  }
  tuft(-.5,5.73,-7.54,1.46,4);

  // Glimpse into the dining room beyond the hatch.
  box('stone:#b9ab97',1.155,1.795,-13.64,3.87,.064,.984);
  box('glass:#ced9d4',1.155,1.859,-13.64,3.91,.016,.998);
  for(const s of sides) {
    for(const a of sides) rod(walnut,[1.15+s*1.43,1.05,-13.64+.452*a],[1.15+s*1.43,1.81,-13.64-.246*a],.058,.062,4);
    rod(iron,[1.25+s*.233,3.94,-13.6],[1.25+s*.233,3.11,-13.6],.009);
  }
  for(let i=0;i<6;i++) b.lathe(iron,.066+.436*i,-13.64,1.875,[[.064,0],[.054,.05],[.004,.088]],6);
  chair(-1.387,-13.64,-PI/2,1.05,'metal:#9d2529'); chair(3.64,-13.64,PI/2,1.05,'metal:#b08b39');
  chair(-.318,-14.474,PI,1.05,iron); chair(.683,-14.474,PI,1.05,stone);
  for(const s of sides) {
    const corner=(a,d,t)=>[1.25+a*(.376-.035*t),2.88+.315*t,-13.6+d*(.211-.034*t)];
    q(iron,corner(s,-1,0),corner(s,1,0),corner(s,1,1),corner(s,-1,1));
    q(iron,corner(1,s,0),corner(-1,s,0),corner(-1,s,1),corner(1,s,1));
  }
  box(iron,1.25,2.873,-13.6,.76,.011,.432); box(light,1.25,2.868,-13.6,.703,.01,.376);
  b.lathe('#b96c45',3.3,-14.55,1.05,[[.12,0],[.167,.241],[.134,.264]],9);
  for(const s of [-1,0,1]) {
    const h=2.76-.25*Math.abs(s)+s*.09;
    rod('#335431',[3.3+s*.06,1.25,-14.55],[3.3+s*.151,h,-14.55],.042,.035,6);
    rod('#476138',[3.3+s*.10,h-.46,-14.55],[3.32+s*.207,h-.329,-14.46],.028);
    rod('#476138',[3.32+s*.207,h-.329,-14.46],[3.32+s*.207,h-.143,-14.46],.028,.017);
  }
  box('plaster:#a3b8c8',1.458,1.05,-14.77,1.88,2.89,.096);
  box('wood:#a4775b',1.458,1.05,-14.705,.894,1.836,.068);
  for(const s of sides) {
    for(const d of sides) box(stone,1.458+s*(.691+.122*d),1.126,-14.71,.017,1.745,.022);
    for(const y of [1.124,2.864]) box(stone,1.458+s*.691,y,-14.71,.259,.017,.022);
    b.lathe(oak,1.458+s*.17,-14.51,1.879,[[.022,0],[.042,.174],[.026,.191],[.047,.212],[.027,.294]],6);
  }
  box(walnut,1.458,2.162,-14.509,.482,.049,.223);
  for(let i=0;i<4;i++) box('glass:#c7c9c4',1.458,1.095+i*.421,-14.525,.901,.012,.311);
  box(oak,1.458,2.364,-14.522,.493,.182,.199); box(stone,1.458,2.531,-14.442,.448,.024,.051);
  for(let i=0;i<7;i++) rod(brass,[1.302+i*.052,2.455,-14.426],[1.302+i*.052,2.455,-14.401],.016);
  const hood=(i,j)=>[1.458+.64*sin(i*PI/18)*cos(j*PI/10),2.836+.643*sin(j*PI/10),-14.715+.528*cos(i*PI/18)*cos(j*PI/10)];
  for(let i=-9;i<9;i++) for(let j=0;j<5;j++) {
    q(i%4< -1 || i%4>1?'fabric:#8a7873':'fabric:#dddcd8',hood(i,j),hood(i+1,j),hood(i+1,j+1),hood(i,j+1));
    if(j%2===0) rod(stone,hood(i,j),hood(i+1,j),.011,.011,4);
  }
}
