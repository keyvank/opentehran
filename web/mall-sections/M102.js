// Balad, Tirajeh on Ashrafi Esfahani: poi_photo-1208502, 1967462, 411311, 1275368, 1884097, 263525.
export const section = {
  title: 'Tirajeh · curved glass entrance and sliding doors',
  fa: 'تیراژه · ورودی شیشه‌ای منحنی و درهای کشویی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/b284d18ebc374dadbe74a1cd2dd7715d-Picture9.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c01925149b92432b9deb3415bf9034e2-image_picker7b6c7c77-c9d1-47d0-b16c-c11e90f67762.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708947920.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/0a948c559695441ea3cf868a7818c7e0-20221031_082543.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/5leC67FzqBEZXA-92554bbc07c740b689d8b3babc60d4fb.jpg'
  ],
  observed: 'Cream steps, paired sliding leaves, three graduated white discs on each sidelight, exposed four-arm glass fixings, silver columns and black stone piers. The silver brow curves into two more door bays under the gold تیراژه script.',
  estimated: 'Scaled from the door height. The glass curve is faceted; stair depth, ramp grade, planting, recessed ceiling and the compressed glimpse of the atrium are approximate. The cut ends above the sign.',
  camera: [1.45, 1.65, 8.35], target: [0, 3.02, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, H = .84, R = 6.55, D = R*cos(.15), L = R*sin(.15);
  const steel = 'metal:#b4bdc1', edge = 'metal:#ece8dc', rubber = '#161a1c', brass = 'metal:#d3ad63';
  const cream = ['stone:#dac6a8','stone:#e4cfaf','stone:#ddc8aa','stone:#d2bd9e'];
  // Tangent frames at the centre of each chord. Heights here are above the landing.
  const p = (a,u,y,d=0) => [(D+d)*sin(a)+u*cos(a),H+y,(D+d)*cos(a)-u*sin(a)-D];
  function panel(k,a,u,y,w,h,d=0,t=0) {
    const face = z => [p(a,u-w/2,y,z),p(a,u+w/2,y,z),p(a,u+w/2,y+h,z),p(a,u-w/2,y+h,z)];
    const f = face(d); b.quad(k,...f);
    if (!t) return;
    const r = face(d-t); b.quad(k,...r);
    for (let i=0;i<4;i++) b.quad(k,f[i],r[i],r[(i+1)%4],f[(i+1)%4]);
  }
  function dot(a,u,y,d,r,k) {
    const q = i => p(a,u+r*cos(i*PI/8),y+r*sin(i*PI/8),d);
    for (let i=1;i<15;i+=2) b.quad(k,q(0),q(i),q(i+1),q(i+2));
  }

  // Pavement, six courses of staggered risers, projecting tread stones and dark drip edges.
  b.box('stone:#977f72',0,-.12,2,34,.116,14);
  for (let i=-19;i<19;i++) for (let j=0;j<12;j++)
    b.floor(['stone:#c49c8b','stone:#bc9587','stone:#ceab97'][(i*i+3*j*j+j)%3],i*.64+(j%2)*.32,1.22+j*.44,.634,.434,0);
  b.box('stone:#c7b497',0,0,-3.11,13.8,H-.003,8.32);
  for (let i=0;i<6;i++) {
    const z=1.05+i*.32, y=H-i*.14;
    b.box('#735947',0,0,z-.164,7.8,y-.04,.326);
    for (let j=0;j<12;j++) panel(cream[(i+3*j)%4],0,(j-5.5)*.65,y-H-.14,.645,.082,z+.002);
    panel('#806346',0,0,y-H-.058,7.8,.017,z+.004);
    for (let j=0;j<8;j++) b.box(cream[(i*i+j)%4],(j-3.5)*.975,y-.041,z-.132,.97,.041,.319);
  }
  for (const s of [-1,1]) {
    b.box('stone:#af9675',s*4.38,0,1.78,.96,1.14,1.48);
    b.box(cream[1],s*4.38,1.14,1.78,1.03,.08,1.55);
    b.floor('#433c2e',s*4.38,1.78,.86,1.36,1.223);
    // Tubular rails at the planted cheeks, rising toward the right-hand pavement.
    const rail = (i,h) => [s*(4.9+i*1.35),(s>0 ? .06+.195*i : H)+h,2.52];
    b.quad(cream[3],rail(0,0),rail(4,0),[s*10.3,H,1.05],[s*4.9,s>0 ? .06 : H,1.05]);
    b.quad(cream[2],[s*4.9,0,2.52],[s*10.3,0,2.52],rail(4,0),rail(0,0));
    for (let i=0;i<=4;i++) b.rod(steel,rail(i,0),rail(i,.94),.029);
    for (const y of [.26,.61,.94]) b.rod(steel,rail(0,y),rail(4,y),y>.9?.042:.014);
  }
  function shrub(x,y,z,r,pot) {
    if (pot) {
      b.disc('#765847',x,z,y+.001,.315,.296,.002,16);
      b.lathe('stone:#a35b40',x,z,y,[[.23,0],[.32,.52],[.35,.53],[.35,.59],[.3,.59]],16);
      b.disc('#322821',x,z,y+.55,.3,.3,.02); y+=.57;
    }
    b.ball('#324324',x,y+r*1.27,z,r*.84,r*1.23,r*.84,9);
    for (let i=0;i<278;i++) {
      const a=i*2.4+sin(i*17)*.2, v=1-2*i/278, w=r*Math.sqrt(1-v*v)*(.84+.19*sin(47*i)), l=sin(i*7.9);
      const q = (du,d,h) => [x+cos(a)*(w+d)-sin(a)*du,y+r*(1.3+1.26*v+h),z+sin(a)*(w+d)+cos(a)*du];
      b.quad(['#414d29','#667933','#344724','#516332'][i%4],q(-.06*l,-.08,-.16),q(.087,.05,-.04*l),q(.09*l,.085,.13+.07*l),q(-.081,.04,.05*l));
    }
  }
  for (const s of [-1,1]) shrub(4.38*s,1.23,1.76,.58,false);
  shrub(3.77,0,2.61,.54,true); shrub(6.26,0,2.99,.64,true);

  // Cool vestibule in the shade of the drum; circular ceiling recess seen through the transom.
  b.box('#19232a',0,H,-7.15,13.8,5.25,.12);
  b.disc('plaster:#abaea7',0,-D,H+5.2,R,R,.035,64);
  b.disc('#716e62',0,-3.86,H+5.17,1.98,1.98,.02,40);
  b.disc('#454a48',0,-3.86,H+5.15,1.49,1.49,.018,40);
  b.box('stone:#a09073',0,H+3.45,-6.69,13.4,.33,.79);
  b.box('glass:#537574',0,H+3.78,-6.37,13.4,.88,.04);
  b.box(steel,0,H+4.66,-6.37,13.4,.046,.048);
  for (const s of [-1,1]) {
    b.box('stone:#243036',s*14.4,0,-6.69,16,14.4,.75);
    for (let j=0;j<11;j++) b.box('metal:#79796c',s*14.4,j*1.32,-6.295,16,.035,.04);
    b.box('#202829',s*6.6,H,-5.98,.3,5.2,2.24);
    shrub(s*2.23,H,-4.21,.68,true);
    b.box('stone:#aa7946',s*3.1,H,-6.11,.41,5.2,.41);
    for (let j=0;j<5;j++) {
      b.box(steel,s*(.95+j*1.17),H+3.78,-6.32,.031,.89,.036);
      b.box('glow:#ffdd9c',s*(.37+j*1.17),H+3.412,-6.43,.22,.038,.11);
    }
  }
  for (const bay of [-.9,0,.9]) {
    for (const s of [-1,1]) {
      const [x,y,z] = p(bay+s*.375,0,0,-.59);
      b.lathe(steel,x,z,y,[[.32,0],[.32,.085],[.30,.095],[.30,5.13],[.34,5.17],[.34,5.24]],24);
      for (const h of [2.4,3.8,4.76]) b.lathe('metal:#73787a',x,z,y+h,[[.302,0],[.302,.013]],24);
    }
    for (const j of [-1,0,1]) {
      const a=bay+j*.3, w=2*L-(j ? .29 : 0), u=-j*.145;
      panel('glass:#537486',a,u,0,w,2.25,j?0:-.042);
      panel('glass:#90b3c6',a,u,2.47,w,1.41);
      panel('glass:#a8c0cc',a,u,3.88,w,1.34);
      panel(steel,a,u,3.87,w,.018,.012);
      panel(rubber,a,u,2.228,w,.25,.036,.095);
      panel(j?steel:edge,a,u,2.25,w,.21,.067,.04);
      panel(edge,a,u,2.45,w,.012,.069);
      if (j) {
        for (let n=0;n<3;n++) dot(a,u,1.82-.42*n,.013,.12-.022*n,'#e1efed');
        panel(steel,a,j*(L-.3),0,.035,5.22,.018,.04);
      } else {
        panel(rubber,a,0,2.329,.23,.063,.089,.025);
        panel('#7a2221',a,.073,2.356,.016,.009,.091);
        for (const s of [-1,1]) {
          panel(steel,a,s*L*.5,.014,L-.012,.079,-.012,.07);
          panel(steel,a,s*.017,.09,.028,2.15,-.015,.042);
          panel(edge,a,s*L,0,.026,5.22,.019,.045);
        }
      }
      // Polished spider arms, through-bolts and flat circular caps.
      for (const s of [-1,1]) {
        const x=u+s*w/2;
        for (const h of [2.46,3.88,5.22]) for (const v of h===3.88?[-1,1]:[h<3?1:-1]) {
          const X=x-s*.111, Y=h+v*.106;
          b.rod(steel,p(a,x,h,-.072),p(a,X,Y,-.023),.012,.009,5);
          b.rod(steel,p(a,X,Y,-.04),p(a,X,Y,.028),.018,.027,6);
          dot(a,X,Y,.029,.027,edge);
        }
      }
    }
  }

  // Dressed jambs and cameras at the two inside corners.
  for (const a of [-1.35,-.45,.45,1.35]) {
    panel('#171b21',a,0,0,.63,6.07,.335,.674);
    for (let i=0;i<11;i++) for (const s of [-1,1])
      panel(['stone:#383536','stone:#292c31','stone:#353436'][(i+1+s)%3],a,s*.157,i*.55,.309,.543,.341);
    for (const s of [-1,1]) b.rod(steel,p(a,s*.113,6.02,.252),p(a,s*.113,10.96,.252),.043);
    if (Math.abs(a)>.5) continue;
    const [x,y,z] = p(a,-Math.sign(a)*.432,5.08,.182);
    b.disc(edge,x,z,y,.076,.076,.146,12); b.ball('#212326',x,y,z,.063,.064,.063,8);
    if (a>0) panel('#33839a',a,0,2.77,.16,.15,.348);
  }
  // Curved underside, silver fascia, blue mirror strips and horizontal brass joints.
  for (let i=0;i<36;i++) {
    const a=(i-17.5)*.075;
    const strip = (k,y,h,d,t=0) => panel(k,a,0,y,2*(D+d)*sin(.0375),h,(D+d)*cos(.0375)-D,t);
    strip('#242528',5.19,.084,.269,.35);
    strip(i%4?'metal:#a7a9ac':'metal:#a2a3a6',5.27,.79,.315,.235);
    strip('stone:#303237',6.06,4.88,.117);
    for (const y of [6.8,9.52]) {
      strip(['metal:#205273','metal:#287697','metal:#204763','metal:#357e98'][Math.floor(i/2)%4],y,1.38,.13);
      for (let j=0;j<4;j++) strip(brass,y+j*.46,.033,.15);
    }
    strip('stone:#333539',10.94,.76,.296,.21);
  }
  for (let i=-4;i<=4;i++) panel('#191d22',i*.092,0,7.45,.06,2.77,.354,.175);
  for (let j=0;j<18;j++) for (let i=-5;i<5;i++)
    panel('metal:#303033',(i+.5)*.082,0,7.46+j*.153,.567,.082,.437,.078);

  // Raised Persian lettering on the bowed louvre screen. Each pair spans the stroke.
  function script(...pairs) {
    const point = (r,i,d) => p((r[i]-431)*.00128,0,8.16+(350-r[i+1])*.00865,d);
    // Corner cutting rounds both edges while preserving the sharp terminals.
    const mix = (a,b) => a.map((v,i)=>(3*v+b[i])/4);
    if (pairs.length>2) pairs=[pairs[0],...pairs.slice(1).flatMap((q,i)=>[mix(pairs[i],q),mix(q,pairs[i])]),pairs.at(-1)];
    for (const q of [pairs[0],pairs.at(-1)])
      b.quad('metal:#a76116',point(q,0,.49),point(q,2,.49),point(q,2,.61),point(q,0,.61));
    for (let i=1;i<pairs.length;i++) {
      const l=pairs[i-1], r=pairs[i];
      b.quad('metal:#ffc342',point(l,0,.61),point(r,0,.61),point(r,2,.61),point(l,2,.61));
      for (const n of [0,2]) b.quad('metal:#a76116',point(l,n,.49),point(r,n,.49),point(r,n,.61),point(l,n,.61));
    }
  }
  script([349,347,357,349],[405,320,419,341],[448,286,469,322],[478,250,506,296],[510,200,556,200]);
  script([506,270,526,252],[530,286,538,260],[556,289,549,253],[581,278,560,239],[604,207,570,205]);
  script([570,263,594,243],[599,289,610,264],[621,295,624,259],[644,286,634,246],[663,258,647,211],[680,211,659,211]);
  script([354,313,357,316],[402,279,410,304],[435,230,450,277],[480,126,520,126]);
  script([381,196,420,198],[336,252,374,260],[293,295,320,310],[252,321,264,339],[219,325,218,341],[199,309,185,322],[196,283,178,293],[211,246,183,255],[240,218,197,225],[266,200,220,196],[304,182,251,170],[355,176,302,152],[355,166,355,145]);
  script([212,242,235,237],[228,267,250,250],[250,278,271,251],[282,274,293,240],[318,253,311,220],[339,226,314,203],[345,203,304,189],[334,173,295,180]);
  script([365,173,371,143],[439,175,450,144]); script([393,133,402,110],[434,134,443,110]);
  script([619,179,628,153],[686,184,697,157]); script([487,334,499,307],[555,336,566,308]);
  for (const s of [-1,1]) {
    const [x,y,z]=p(s*.162,0,7.765,.56);
    sign(x,y,z,2.24,.47,s>0?'مرکــــز':'خــــرید','','transparent','#ffc454',s*.162);
  }
}
