// Archline's Colonel Yusef Bahrami restoration, n-office-design-1…27:
// 1–11 court and stair, 12–26 lower storey, 27 daylight elevation before planting.
export const venue = {
  name: 'Bahrami House', fa: 'منزل بهرامی',
  photos: ['https://archline.ir/مرمت-خانه-سرهنگ-یوسف-بهرامی-،شرکت-مهند/'],
  observed: 'Archline identifies the Bahrami residence on Amir Akram (Nofel Loshato), Tehran, matching OSM way 1454141486. South garden, lily pool, mint wire furniture, west steps, brick basement, two white storeys and glazed three-sided bay under a columned loggia.',
  estimated: 'The walkable area is the photographed court. Long street passage omitted, garden and villa scaled down, rear depth truncated. Side walls, curtained rooms and roof pitch inferred. Tables reflect the restoration gathering, not a confirmed current café layout.',
  width: 12, depth: 15, entry: -2.23, eye: [.5,1.72,.078], aim: [.5,-9],
  solids: [[0,-12.82,6,2.18], [.5,-9.71,1.37,.93], [.5,-10.07,1.78,.57],
    [.5,-10.44,2.03,.2], [-5.29,-10.48,.71,.22], [-5.9,-5.32,.1,5.32], [5.9,-5.32,.1,5.32],
    [-1.76,-9.41,.138,.136], [-1.91,-10.29,.17,.17], [-4.47,-10.37,.162,.166],
    [.5,-2.43,2,1.71], [.5,-5.97,1.12,.43], [-3.9,-6.18,.98,1.49], [4.4,-6.18,.98,1.49],
    [-3.85,-3.62,.65,.42], [4.2,-3.58,.98,.44], [-4.26,-8.83,.4,.4], [-5.25,-6.84,.19,.19]],
};

const stucco = 'plaster:#e7e5df', trim = 'plaster:#faf6ed', shade = 'plaster:#bcb9b3';
const brick = 'brick:#b78972', ash = 'stone:#aba69e', wood = 'wood:#834420', dark = 'wood:#542d20';
const iron = 'metal:#312f2c', tin = 'metal:#717c81', mint = 'metal:#90cda9', light = 'glow:#ffdf98';
const { sin, cos, PI, hypot } = Math, sides = [-1,1];

export function draw(b) {
  const box = (...args) => b.box(...args), rod = (k,a,c,r=.012) => b.rod(k,a,c,r,r,4);
  box('tile:#c4b8aa',0,-.12,-5.32,12,.12,10.64);
  box(ash,0,-.12,-12.82,12,.12,4.36);
  box('plaster:#91735e',.5,0,-14.89,10.26,7.56,.22);
  for (const s of sides) {
    box(brick,.5+s*5.03,0,-12.71,.2,1.86,4.14);
    box(stucco,.5+s*5.03,1.86,-12.71,.2,5.91,4.14);
    box('metal:#85918e',.5+s*2.045,.04,-10.56,.088,7.42,.09);
    for (const y of [.23,1.68,4.28,6.97]) box(tin,.5+s*2.045,y,-10.55,.1,.036,.105);
  }
  // The canted walls stop at the balcony. The upper doors sit well behind it.
  const plan = [[-4.63,-10.64],[-1.5,-10.64],[-.6,-8.82],[1.6,-8.82],[2.5,-10.64],[5.63,-10.64]];
  for (let j=0; j<5; j++) {
    const [x,z] = plan[j], [X,Z] = plan[j+1], w = hypot(X-x,Z-z), c = (X-x)/w, s = (Z-z)/w;
    const cant = j%2, wing = j===0 || j===4;
    const p = (u,y,f=0) => [(x+X)/2+c*u-s*f,y,(z+Z)/2+s*u+c*f];
    const rect = (k,a,h,d,t,f) => b.quad(k,p(a,h,f),p(d,h,f),p(d,t,f),p(a,t,f));
    function block(k,u,y,f,l,h,r) {
      if (!cant) return box(k,x+w/2+u,y,z+f-r/2,l,h,r);
      const a=u-l/2, d=u+l/2, t=y+h;
      rect(k,a,y,d,t,f); rect(k,d,y,a,t,f-r);
      for (const v of [a,d]) b.quad(k,p(v,y,f),p(v,t,f),p(v,t,f-r),p(v,y,f-r));
      for (const v of [y,t]) b.quad(k,p(a,v,f),p(d,v,f),p(d,v,f-r),p(a,v,f-r));
    }
    // Brick segmental heads, plaster archivolts and two different fans of coloured glass.
    function sash(level,r,y,spring,rise,cap) {
      const base = !level, fan = level===2 || (cant && !base), k = base ? brick : stucco;
      const foot = [0,1.89,4.46][level], rail = spring-(fan ? 0 : base ? .21 : .27), n = fan ? 16 : base && !cant ? 22 : 12;
      block(k,0,foot,0,w,y-foot,.19);
      for (const a of sides) block(k,a*(w/2+r)/2,y,0,w/2-r,cap-y,.19);
      const arc = (i,ext=0,f=0,scale=1) => {
        const q=i/n, u=fan ? -cos(q*PI) : q*2-1;
        const v=fan ? sin(q*PI)*(1-Math.abs(u)*.19) : 1-u*u;
        return p(u*(r+ext)*scale,spring+v*(rise+ext)*scale,f);
      };
      for (let i=0; i<n; i++) {
        const top = t => arc(t).map((v,m) => m===1 ? cap : v);
        b.quad(k,arc(i),arc(i+1),top(i+1),top(i));
        b.quad(base?dark:shade,arc(i),arc(i,0,-.12),arc(i+1,0,-.12),arc(i+1));
        b.quad(wood,arc(i,0,-.082),arc(i+1,0,-.082),arc(i+1,-.04,-.082),arc(i,-.04,-.082));
        if (base) {
          const end = t => p((2*t/n-1)*(r+.115),spring+.342,.005);
          b.quad(i%2?'#ab775e':'#b88369',arc(i+.035,0,.005),arc(i+.965,0,.005),end(i+.965),end(i+.035));
        } else {
          for (const [e,h,d,col] of [[.055,.124,.021,shade],[.063,.11,.036,trim],[.13,.15,.035,trim]])
            b.quad(col,arc(i,e,d),arc(i+1,e,d),arc(i+1,h,d),arc(i,h,d));
          if (!fan) {
            const flute = t => p((2*t/n-1)*(r+.16),spring+.13+rise*(1-(2*t/n-1)**2),.069);
            b.quad(shade,arc(i,.124,.031),arc(i+1,.124,.031),flute(i+1),flute(i));
            const lip = t => flute(t).map((v,m) => m===1?v+.034:v);
            b.quad(trim,flute(i),flute(i+1),lip(i+1),lip(i));
          }
        }
        if (fan) {
          const glass = ['#953f32','#435b62','#ca8840','#346651','#784358','#394660'];
          b.quad(glass[(i>>1)%6],arc(i,0,-.104,.55),arc(i+1,0,-.104,.55),arc(i+1,0,-.104),arc(i,0,-.104));
          b.quad(wood,arc(i,0,-.08,.54),arc(i+1,0,-.08,.54),arc(i+1,0,-.08,.59),arc(i,0,-.08,.59));
          if (!(i%2)) b.quad(wood,arc(i-.07,0,-.074),arc(i+.07,0,-.074),p(.01,spring,-.074),p(-.01,spring,-.074));
        }
      }
      rect('glass:#ae917a',-r,y,r,spring+rise,-.112);
      for (const a of sides) {
        block(wood,a*(r-.024),y,-.06,.052,spring-y,.06);
        if (base) continue;
        const u = a*(r+.166);
        block(shade,u,y,.045,.147,spring-y,.052);
        for (const du of [-.046,0,.046]) block(trim,u+du,y,.059,.034,spring-y,.026);
        for (const [v,l,h] of [[y,.215,.068],[spring-.085,.188,.046],[spring-.035,.242,.062]])
          block(trim,u,v,.094,l,h,.104);
        block(shade,u,spring+.023,.068,.12,.038,.068);
        if (level===2) {
          block(ash,u,y-.103,.108,.29,.05,.106);
          block(trim,u,y-.209,.073,.092,.116,.085);
        }
      }
      block(wood,0,rail-.024,-.045,2*r,.048,.069);
      const count = cant ? 3 : 6;
      for (let i=1; i<count; i++) {
        const u = r*(2*i/count-1), major = i%2===1 && !cant;
        const head = spring + (fan ? 0 : rise*(1-(u/r)**2)-.022);
        if (major) block(wood,u,y,-.053,.044,head-y,.051);
        else rect(wood,u-.012,y,u+.012,base ? head : rail,-.072);
      }
      for (const f of base ? [.32,.66] : [.14,.27,.87])
        rect(wood,-r,y+(rail-y)*f,r,y+(rail-y)*f+.024,-.069);
      if (base) return;
      // Pleated lace behind the two centre leaves, then a raised foliate cartouche.
      for (let i=0; i<12; i++) {
        const pt=(t,v) => p((t-6)*r/9,v,-.22-.024*(t%2));
        b.quad(i%2?'fabric:#c3a78a':'fabric:#deccb8',pt(i,y),pt(i+1,y),pt(i+1,rail),pt(i,rail));
      }
      for (let i=-3; i<=3; i++) {
        const u = i*(fan?.045:.101), v = spring+rise+(fan?.161:.189)-.006*i*i;
        b.quad(shade,p(u-.067,v,.04),p(u,v-.064,.056),p(u+.067,v,.04),p(u,v+.076,.071));
        b.quad(trim,p(u-.06,v,.052),p(u,v-.026,.082),p(u+.06,v,.052),p(u,v+.08,.08));
      }
    }
    sash(0,cant?.31:wing?.568:.67,.17,1.24,.088,1.84);
    block(ash,0,0,.022,w,.13,.048);
    block(ash,0,1.84,.048,w+.036,.05,.255);
    sash(1,cant?.402:wing?.68:.755,1.926,cant?3.546:3.71,cant?.47:.19,4.46);
    if (wing) sash(2,.665,4.645,6.16,.758,7.36);
    else {
      block(trim,0,4.46,.044,w+.04,.07,.224);
      block(stucco,0,5.05,.034,w+.04,.064,.175);
      block(dark,0,5.114,.061,w+.06,.032,.196);
      const count=cant?7:10;
      for (let i=0;i<count;i++) {
        const [u,,v] = p(w*((i+.5)/count-.5),0,-.052);
        b.lathe(trim,u,v,4.53,[[.064,0],[.041,.07],[.052,.13],[.026,.336],[.058,.416],[.04,.46],[.068,.52]],5);
      }
    }
    for (const [y,d,h,k] of [[7.36,.045,.088,shade],[7.448,.097,.043,trim],[7.491,.14,.132,shade],
      [7.623,.204,.062,trim],[7.685,.23,.062,tin]]) block(k,0,y,d,w+1.23*d,h,d+.16);
    for (let u=-w/2+.065;u<w/2;u+=.139) {
      rect(trim,u-.037,7.526,u+.037,7.637,.185);
      b.quad(shade,p(u-.037,7.526,.185),p(u+.037,7.526,.185),p(u+.037,7.526,.14),p(u-.037,7.526,.14));
    }
  }
  // Floors, shadowed interiors, and the cut-back rear of the balcony.
  for (const y of [1.73,4.33,7.23]) {
    box('plaster:#dfc7a6',.5,y,-12.776,10.17,.13,4.02);
    b.quad('plaster:#e6d3b6',[-1.5,y,-10.64],[2.5,y,-10.64],[1.6,y,-8.82],[-.6,y,-8.82]);
    b.quad('stone:#d2c8bc',[-1.5,y+.13,-10.64],[2.5,y+.13,-10.64],[1.6,y+.13,-8.82],[-.6,y+.13,-8.82]);
  }
  box('plaster:#dfd1c1',.5,4.46,-10.745,4,2.77,.21);
  for (const x of [-.78,.5,1.78]) {
    const w=x===.5?1.39:.6;
    box(wood,x,4.468,-10.61,w,1.7,.075);
    box('#493323',x,4.47,-10.561,w-.083,1.643,.025);
    for (const i of [-1,0,1]) box(wood,x+w*i*.316,4.47,-10.538,.036,1.674,.041);
    for (const h of [4.86,5.82]) box(wood,x,h,-10.532,w,.042,.041);
  }
  const lobes=[0,.14,.203,.244,.446,.483,.51,.61,.697];
  for (const s of sides) for (let i=0;i<8;i++) {
    const g = (t,h,f) => [.5+s*(8-t)*(.086+h*.013),6.168+lobes[t]+h*.081,-10.546+f];
    b.quad('#344039',g(i,0,0),g(i+1,0,0),g(i+1,0,0).map((v,k)=>k===1?6.16:v),g(i,0,0).map((v,k)=>k===1?6.16:v));
    b.quad(wood,g(i,0,.01),g(i+1,0,.01),g(i+1,.65,.01),g(i,.65,.01));
    b.quad(trim,g(i,1,0),g(i+1,1,0),g(i+1,1.7,0),g(i,1.7,0));
  }
  for (const s of sides) for (const [a,h,c,t] of [[-.478,6.41,-.086,6.16],[-.335,6.616,.377,6.16],[-.086,6.77,.494,6.383]])
    rod(wood,[.5+a*s,h,-10.51],[.5+c*s,t,-10.51],.017);
  for (const [x,z] of [[-1.42,-10.54],[-.55,-8.895],[1.55,-8.895],[2.42,-10.54]]) {
    box(trim,x,4.5,z,.158,.647,.158);
    b.lathe(trim,x,z,5.12,[[.094,0],[.079,.066],[.068,1.843],[.094,1.87],[.087,1.916],[.14,2.044]],10);
    box(trim,x,7.148,z,.279,.119,.279);
    for (let i=0;i<8;i++) {
      const f=PI*i/4, leaf=(u,v,h)=>[x+u*cos(f+v),h,z+u*sin(f+v)];
      b.quad(trim,leaf(.087,0,7.019),leaf(.13,-.37,7.117),leaf(.164,0,7.164),leaf(.13,.37,7.117));
    }
  }
  rod(iron,[.5,7.24,-9.5],[.5,6.51,-9.5]);
  b.lathe(iron,.5,-9.5,6.035,[[0,0],[.147,.082],[.147,.12],[.119,.12],[.119,.389],[.15,.39],[.016,.496]],8);
  b.disc(light,.5,-9.5,6.144,.14,.14,.279,8);
  for (let a=0;a<6.28;a+=PI/4) box('metal:#b48334',.5+.138*cos(a),6.13,-9.5+.138*sin(a),.024,.31,.023);
  // Standing seam hip and the polygonal return over the loggia.
  const roof = [[-4.84,-10.41],[-1.64,-10.41],[-.731,-8.58],[1.731,-8.58],[2.64,-10.41],[5.84,-10.41],
    [5.84,-14.98],[-4.84,-14.98],[-4.84,-10.41]];
  const hip = ([x,z],t) => [.5+(x-.5)*(1-.59*t),7.747+1.06*t,-12.93+(z+12.93)*(1-.84*t)];
  for (let i=0;i<8;i++) {
    const a=roof[i], c=roof[i+1];
    b.quad('metal:#86929a',hip(a,0),hip(c,0),hip(c,1),hip(a,1));
    b.quad(tin,hip(a,1),hip(c,1),[.5,8.807,-12.93],[.5,8.807,-12.93]);
    const n=Math.ceil(hypot(c[0]-a[0],c[1]-a[1])/.49);
    for (let q=0;q<n;q++) {
      const v=a.map((m,k)=>m+(c[k]-m)*q/n);
      const ridge = t => hip(v,t).map((m,k)=>k===1?m+.026:m);
      b.quad(tin,hip(v,0),hip(v,1),ridge(1),ridge(0));
    }
  }
  box(tin,.5,7.708,-12.728,10.68,.039,4.504);
  // Warm globes and the meeting-room book niches seen through the low lights.
  for (const x of [-3.065,.5,4.065]) {
    for (const y of [0,1.88]) {
      rod(iron,[x,y+1.79,-12],[x,y+1.35,-12],.007);
      b.ball(light,x,y+1.29,-12,.119,.14,.119,7);
    }
    box(wood,x,.008,-14.75,1,1.29,.1);
    for (let i=-1;i<=1;i++) box('#825f42',x+i*.297,.055,-14.68,.238,1.14,.078);
  }
  box(dark,.5,.005,-11.86,1.94,.054,1.03);
  for (const z of [-11.23,-12.49]) for (const x of [-.079,.5,1.079]) {
    box(wood,x,.331,z,.38,.081,.045);
    for (let i=-2;i<=2;i++) box(dark,x+i*.076,.001,z,.023,.34,.024);
  }
  for (const s of sides) {
    const x=.5+s*1.98;
    box('plaster:#e2c7a5',x,0,-12.72,.16,1.73,4.14);
    for (let i=0;i<3;i++) {
      box(wood,x-s*.158,.05+i*.395,-12.55,.29,.034,1.85);
      for (let j=0;j<8;j++) {
        const z=-13.27+(i%2)*.58+j*.116, y=.084+i*.395, h=.231+.042*sin(j), u=x-s*.28;
        b.quad(['#773b2a','#244d43','#aa8756','#452d24'][(i+j)%4],[u,y,z],[u,y,z+.105],[u,y+h,z+.105],[u,y+h,z]);
      }
    }
  }
  box(brick,5.77,0,-10.726,.28,2.54,.172);
  courtyard(b,box,rod);
}

function courtyard(b,box,rod) {
  // Brick spandrels above blind arches in the garden walls.
  for (const s of sides) {
    box(stucco,5.94*s,0,-5.32,.12,2.52,10.64);
    box(ash,5.9*s,2.52,-5.32,.19,.069,10.64);
    for (let i=0;i<4;i++) {
      const z=-(i+.5)*2.66;
      box(brick,5.84*s,0,z-1.216,.143,2.517,.221);
      box(light,5.74*s,1.855,z-1.216,.09,.121,.148);
      const rim = (q,h,f=0) => [s*(5.77+f),h || 1.68+.671*sin(q*PI/12),z-.11+1.219*cos(q*PI/12)];
      for (let j=0;j<12;j++) {
        b.quad(brick,rim(j),rim(j+1),rim(j+1,2.52),rim(j,2.52));
        b.quad(shade,rim(j),rim(j,0,.115),rim(j+1,0,.115),rim(j+1));
      }
    }
  }
  // West landing and stone treads with a varnished cap over the iron balustrade.
  for (let i=0;i<11;i++) {
    const h=(i+1)*.17, z=-10.4-i*.265;
    box(brick,-5.29,0,z,1.24,h-.037,.265);
    box('stone:#b9b7ac',-5.29,h-.037,z+.013,1.25,.04,.293);
    rod(iron,[-4.785,h,z],[-4.785,h+.713,z],.017);
  }
  for (const y of [.31,.83,.88]) rod(y>.85?wood:iron,[-4.785,y,-10.27],[-4.785,y+1.87,-13.185],y>.85?.041:.022);
  box(ash,-5.29,0,-13.645,1.24,1.87,.925);
  box(stucco,-5.29,0,-14.54,1.385,4.77,.92);
  box(tin,-5.3,4.725,-13.77,1.4,.136,2.407);
  box(stucco,-5.945,0,-12.36,.11,4.76,3.54);
  box(wood,-5.26,1.87,-14.04,.895,2.14,.135);
  for (const s of sides) box('#dfb176',-5.26+.2*s,2.199,-13.96,.331,1.345,.02);
  for (let i=0;i<10;i++) {
    const arc=(t,r)=>[-5.26+r*cos(t*PI/10),3.7+r*sin(t*PI/10),-13.933];
    b.quad(wood,arc(i,.388),arc(i,.455),arc(i+1,.455),arc(i+1,.388));
    b.quad(i%2?'#643528':'#ac6936',arc(i,0),arc(i+.04,.388),arc(i+.96,.388),arc(i,0));
  }
  // The formal pool, three lily baskets and low central jet.
  box('stone:#7b8473',.5,.001,-2.43,4,.038,3.42);
  box('#6e9287',.5,.039,-2.43,3.77,.015,3.19);
  b.floor('glass:#a6c4be',.5,-2.43,3.763,3.18,.06);
  for (const s of sides) {
    box(ash,.5+1.94*s,.039,-2.43,.12,.064,3.42);
    box(ash,.5,.039,-2.43+1.65*s,3.76,.064,.12);
  }
  b.lathe('#404544',.5,-2.69,.052,[[.085,0],[.074,.159],[.094,.171],[.047,.209]],10);
  b.lathe('glass:#d5eeef',.5,-2.69,.247,[[.04,0],[.023,.113],[0,.166]],9);
  for (const r of [.17,.25,.38]) b.lathe('#94b2a5',.5,-2.69,.064,[[r,0],[r+.008,.002]],18,.87);
  const baskets = [[-.35,-3.52],[-.28,-1.81],[1.26,-1.8]];
  for (const [x,z] of baskets) b.disc('#454333',x,z,.057,.118,.121,.026,10);
  for (const [x,z] of baskets) for (let i=0;i<12;i++) {
    const a=2.4*i, t=.039*i, y=.076+.068*(i%3);
    const u=x+t*cos(a), v=z+t*sin(a);
    b.quad('#424425',[x,.052,z],[x+.013,.052,z],[u+.015,y,v],[u,y,v]);
    const leaf = j => [u+.105*cos(a+.76*j),y+.025*cos(.76*j),v+.085*sin(a+.76*j)];
    for (let j=0;j<8;j++) b.quad(['#526635','#7c8f49','#45542a'][i%3],[u,y,v],leaf(j),leaf(j+1),[u,y,v]);
  }
  // The long serving table and settings from the opening gathering.
  box(wood,.5,.747,-5.97,2.24,.074,.86);
  box(dark,.5,.666,-5.97,2,.084,.701);
  for (const s of sides) for (const t of sides)
    b.lathe(dark,.5+s*.924,-5.97+t*.297,0,[[.024,0],[.046,.064],[.027,.109],[.045,.52],[.067,.575],[.05,.617],[.069,.699]],7);
  for (let i=-2;i<=2;i++) {
    const x=.5+i*.406;
    b.lathe('#e5e3d7',x,-5.783,.821,[[0,.009],[.11,.009],[.139,.038]],12);
    b.disc(i%2?'#b66026':'#e6b964',x,-5.783,.833,.082,.08,.049,8);
    b.disc('glass:#89a3a4',x-.116,-6.169,.821,.043,.043,.134,8);
  }
  b.lathe('#375739',.5,-6.013,.823,[[.078,0],[.1,.145],[.061,.22]],10);
  for (let i=0;i<9;i++) b.ball(i%2?'#ffcd44':'#e7e2bb',.5+.107*cos(i*4),1.097+.041*sin(i),-6+.066*sin(i*4),.059,.063,.055,5);
  // Four bent legs on the green glass-top tables; heart scroll chair backs.
  for (const [x,z] of [[-3.47,-3.62],[4.2,-3.58]]) {
    b.disc('glass:#a1c9b8',x,z,.746,.413,.413,.014,24);
    b.lathe(mint,x,z,.736,[[.412,0],[.418,.02],[.402,.025]],24);
    for (const y of [.302,.466]) b.lathe(mint,x,z,y,[[.09,0],[.09,.018]],12);
    for (const u of [-.173,.103]) b.lathe('glass:#aeccc5',x+u,z+.057,.765,[[.042,0],[.046,.107],[.042,.107]],9);
    for (let i=0;i<4;i++) {
      const p = (h,r) => [x+cos(i*PI/2+.63)*r,h,z+sin(i*PI/2+.63)*r];
      let a=p(0,.353);
      for (const [h,r] of [[.06,.231],[.22,.11],[.439,.067],[.626,.126],[.746,.317]]) {
        const c=p(h,r); rod(mint,a,c,.014); a=c;
      }
    }
    for (const s of sides) {
      if (s===1 && x<0) continue;
      const u=x+s*.68, back=(q,y)=>[u+s*(.172+.135*q),y,z+q*.99-.059];
      b.disc(mint,u,z,.42,.206,.206,.031,14);
      for (const t of sides) {
        for (const f of sides) rod(mint,[u+.151*f,0,z+t*.15],[u+.107*f,.42,z+t*.113],.013);
        const path=[[.098,.431],[.129,.598],[.19,.776],[.15,.883],[.067,.911],[0,.851],[.06,.789],[.097,.827],[.066,.851]];
        for (let i=1;i<path.length;i++) {
          const point=j=>back(t*path[j][0],path[j][1]);
          rod(mint,point(i-1),point(i),.01);
        }
      }
    }
  }
  b.disc('stone:#e4d8c6',-4.26,-8.83,.738,.4,.4,.035,18);
  for (const s of sides) for (const t of sides) rod(iron,[-4.26+s*.233,0,-8.83+t*.224],[-4.26+s*.12,.74,-8.83+t*.125],.013);
  garden(b,box,rod);
}

function garden(b,box,rod) {
  // Folded foliage; alternate the petal colours and heights across the two beds.
  const greens=['#254831','#54703c','#3d5a30','#1f4028','#627b44'];
  function leaf(x,y,z,a,r,h,w,i) {
    const p=(u,v,t)=>[x+r*cos(a)*u-w*sin(a)*v,y+t,z+r*sin(a)*u+w*cos(a)*v];
    b.quad(greens[i%5],p(0,0,0),p(.49,-1,h*.61+.03),p(1,0,h),p(.49,1,h*.61+.03));
  }
  // The clipped little tree to the left of the bay and strap-leaved pots by the stairs.
  for (const x of [-1.91,-4.47]) {
    const z=x<-4?-10.37:-10.29;
    b.lathe('stone:#875538',x,z,0,[[.093,0],[.161,.23],[.172,.25],[.139,.25]],10);
    b.disc('#463324',x,z,.226,.138,.138,.013,10);
    for (let i=0;i<19;i++) leaf(x,.235,z,i*2.39,.25+.118*cos(i),.48+.361*sin(4*i),.038,i);
  }
  const root=[-1.76,0,-9.41], fork=[-1.819,.95,-9.38], bark='wood:#524337';
  b.rod(bark,root,fork,.047,.029);
  for (let i=0;i<5;i++) {
    const point=(r,y,t=0)=>[fork[0]+r*cos(2.4*i+t),y,fork[2]+r*sin(2.4*i+t)];
    const a=point(.245,1.255+.148*sin(i)), c=point(.41,1.645+.243*cos(i),.193);
    b.rod(bark,fork,a,.026,.016,5); b.rod(bark,a,c,.016,.009,5);
    for (const s of sides) b.rod(bark,c,point(.55,c[1]+.181,.27*s),.009,.003,4);
  }
  for (const s of sides) {
    const cx=s<0?-3.9:4.4;
    box('#493f26',cx,.002,-6.18,1.96,.085,2.98);
    for (let i=0;i<54;i++) {
      const x=cx+((i%6)-2.5)*.331+.083*cos(i*4.38), z=-6.18+(Math.floor(i/6)-4)*.337+.094*sin(i*1.4);
      const y=.538+.243*(1+sin(i*3.71+s))+.18*cos(i*1.27);
      for (let j=0;j<9;j++) leaf(x,.085+(j%4)*y*.164,z,2.4*j+i,.253+.106*cos(i+3*j),y*.37,.091,(i+j)%5);
      if (i%4===0) continue;
      const color=['#ea7f8e','#bf3558','#f49028','#f7ccb6','#d23829','#da9ead'][i%6];
      b.quad('#4d662b',[x,.09,z],[x+.018,.09,z],[x+.018,y,z],[x,y,z]);
      for (let j=0;j<6;j++) {
        const a=PI*j/3, p=(r,t)=>[x+r*cos(a+t),y+r*(.51+.91*sin(a)),z+r*sin(a+t)];
        b.quad(color,p(0,0),p(.062,-.62),p(.083,0),p(.062,.62));
      }
    }
  }
  b.rod('wood:#594737',[-5.25,.012,-6.84],[-5.16,2.79,-6.9],.134,.063);
  for (let j=0;j<7;j++) {
    const x=-4.42+.59*cos(j), y=3.12+1.72*sin(j*4)**2, z=-6.93+sin(j)*1.54;
    rod('wood:#544330',[-5.18,1.87+j*.124,-6.88],[x,y,z],.041);
    for (let i=0;i<49;i++) leaf(x+.279*cos(i),y+.68*sin(i*4.07),z+.36*sin(i),i*2.4,
      .654,.49*cos(i*7.33),.149,i);
  }
}
