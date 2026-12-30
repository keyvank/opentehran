// Balad poi_photo-1124203; SeeIran, مجتمع تجاری و اداری بوستان, gallery 810 and 808.
export const section = {
  title: 'Boostan frontage · the blue cascade', fa: 'آبنمای پلکانی جلوی مجتمع بوستان',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3409f058c5704ecaad059b6fea6f09ad-ei_1661605045577.jpg',
    'https://seeiran.ir/wp-content/uploads/2017/02/810.jpg',
    'https://seeiran.ir/wp-content/uploads/2017/02/808.jpg'
  ],
  observed: 'Four rough blue drops lead into a narrow pool between stone-capped beds. The low-sun view shows a fan of spray, clipped corners and steps up to the silver doors under the bilingual welcome board.',
  estimated: 'No verified night exterior. This close study uses the daylight frontage, combining the running jet with the burgundy planting. Basin depth, spray paths, planting density and the setback to the lower glazing are estimated.',
  camera: [.44, 1.62, 5.02], target: [0, 1.32, -.4]
};

export function draw(b, sign) {
  let seed = 180;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const pick = a => a[Math.floor(rand() * a.length)];
  const box = (...args) => b.box(...args), q = (...args) => b.quad(...args);
  const steel = 'metal:#adb5b5', frame = 'metal:#263640', blue = 'concrete:#408dcc';
  const coping = ['stone:#cbb799','stone:#d8c6a9','stone:#c4ae90'];
  const tau = 2 * Math.PI, {sin, cos} = Math;
  box('stone:#b9a489',0,-.2,-1.5,21,.2,13);
  box('stone:#d1b695',0,0,-4.99,21,.9,6.02);
  for (const s of [-1,1]) {
    // Six treads on each side of the water garden, dark seams under projecting nosings.
    for (let i=0; i<6; i++) {
      const z=-.18-.3*i, h=.15*(i+1);
      box('stone:#a58367',7*s,0,z-.15,7,h-.047,.3);
      box('#66503f',7*s,h-.05,z-.15,7,.011,.31);
      for (let j=0;j<7;j++) box(pick(coping),(4+j)*s,h-.04,z-.137,.997,.04,.325);
    }
    // Lower curtain wall only. Each pale band returns in glass to a deeper reveal.
    const bays=[[0,-7.6],[.76,-7.6],[1.8,-7.6],[2.62,-7.6],[2.62,-7.06],[3.58,-7.06],
      [3.58,-6.4],[4.64,-6.4],[4.64,-5.68],[5.69,-5.68],[5.69,-5],[6.8,-5],[6.8,-6.12],[8,-6.12],[9.2,-6.12],[10.4,-6.12]];
    for (let i=1;i<bays.length;i++) {
      const [x,z]=bays[i-1], [u,v]=bays[i], X=s*(x+u)/2, Z=(z+v)/2;
      const w=u-x || .045, d=Math.abs(v-z) || .045;
      box(frame,s*u,.9,v,.078,6.8,.087);
      for (let j=0;j<6;j++) {
        const y=.9+j*1.12;
        const tint=['#47514a','#6a7369','#b5b39a','#d7d2b1','#c4cfbd','#afc6c8'][j];
        const key=i<7 && j<3 ? '#1b2526' : x===u ? 'metal:#59676b' : 'metal:'+tint;
        q(key,[s*x,y,z],[s*u,y,v],[s*u,y+1.12,v],[s*x,y+1.12,z]);
        box(frame,X,y+1.09,Z,w+.03,.045,d+.035);
      }
    }
    const cx=s*2.5;
    box('glass:#9dacaf',s*4.16,.9,-5.57,.026,2.59,1.68);
    for (const x of [.82,4.18]) box(frame,s*x,.9,-4.7,.12,2.75,.12);
    for (let i=0;i<4;i++) {
      const x=s*(1.27+i*.82), z=i===1||i===2 ? -4.64 : -4.7;
      box('glass:#76959a',x,.94,z,.8,2.04,.02);
      for (const dx of [-.395,.395]) box(steel,x+dx,.9,z,.032,2.17,.052);
      for (const y of [1.91,2.01,2.11]) box('#b2beb4',x,y,z+.016,.77,.061,.006);
      box(steel,x,.9,z,.79,.07,.045);
    }
    box(steel,cx,2.99,-4.68,3.32,.19,.14);
    box(frame,cx,3.06,-4.59,.26,.075,.065);
    box('glass:#95aaad',cx,3.18,-4.69,3.26,.36,.025);
  }
  box('metal:#343b3c',0,3.55,-6,8.52,.17,3.14);
  for (let i=-2;i<=2;i++) for (const z of [-5.14,-6.38]) {
    box(steel,i*1.51,3.516,z,.47,.04,.26);
    box('glow:#ffe6bb',i*1.51,3.508,z,.39,.01,.18);
  }
  // The blue/cream wave on the board, outlined intertwined monogram and gold type.
  box(frame,0,3.72,-4.69,8.43,1.66,.19);
  box('#243c68',0,3.76,-4.58,8.32,1.57,.042);
  for (let i=0;i<32;i++) {
    const p=(n,h)=>[-4.15+n*.259,h===undefined?5.32:4.54+.68*cos(n*.12)+h,-4.548];
    q('#e2e0cd',p(i,.04),p(i+1,.04),p(i+1),p(i));
    q('#789cb9',p(i,-.03),p(i+1,-.03),p(i+1,.04),p(i,.04));
  }
  const logo=[[-3.72,4.04],[-3.65,4.39],[-3.4,4.83],[-3.04,5.12],[-3.26,4.28],[-3.11,4.21],[-2.81,4.29],[-2.7,4.51],[-2.78,4.68],[-3.32,4.71],[-2.86,4.7],[-2.69,4.86],[-2.72,5.04],[-2.89,5.12],[-3.04,5.12]];
  for (const r of [.068,.046]) for (let i=1;i<logo.length;i++) {
    const z=r>.05?-4.46:-4.41;
    b.rod(r>.05?'#efe3c6':'#31333b',[...logo[i-1],z],[...logo[i],z],r,r,5);
  }
  sign(2.94,4.99,-4.5,1.67,.37,'خوش آمدید','','transparent','#885114');
  sign(.03,4.53,-4.52,5.42,.59,'مجتمع تجاری اداری بوستان','','transparent','#57391d');
  sign(0,4.56,-4.49,5.42,.59,'مجتمع تجاری اداری بوستان','','transparent','#eeb653');
  sign(0,4.04,-4.49,5.18,.27,'','WELCOME TO BUSTAN SHOPPING CENTER','transparent','#ffdf81');

  // Wall local coordinates: distance along the edge, elevation and outward relief.
  function edge(s,x,z,u,v,lo,hi,wet,cap=true) {
    const L=Math.hypot(u-x,v-z), a=(u-x)/L, c=(v-z)/L;
    const p=(t,y,r=0)=>[s*(x+a*t-c*r),y,z+c*t+a*r];
    q(wet?blue:'stone:#41393a',p(0,lo),p(L,lo),p(L,hi),p(0,hi));
    const h=cap?hi-.085:hi;
    if (wet) {
      const rows=Math.max(1,Math.round((h-lo)/.09)), n=Math.ceil(L/.135);
      for (let j=0;j<rows;j++) for (let i=0;i<n;i++) {
        const t=(i+.38+.21*rand()+.085*sin(i+j*3))*L/n, y=lo+(j+.34+.29*rand())*(h-lo)/rows;
        const w=(.28+.18*rand())*L/n, r=(.24+.19*rand())*(h-lo)/rows;
        const A=p(t-w,y,.012), B=p(t+w,y+.01,.018);
        q(pick(['#5da3d5','#4a99d1','#579dda']),A,p(t-w*.55,y+r,.002),p(t+w*.63,y+r*.8,.002),B);
        q('#367db0',A,B,p(t+w*.5,y-r,.002),p(t-w*.64,y-r*.87,.002));
      }
    }
    q(wet?'#20577c':'#2f2724',p(0,h-.027,.022),p(L,h-.027,.022),p(L,h,.022),p(0,h,.022));
    if (!cap) return;
    const n=Math.ceil(L/.36);
    for (let j=0;j<n;j++) {
      const l=j*L/n, r=(j+1)*L/n-.005, k=pick(coping);
      q(k,p(l,h,.04),p(r,h,.04),p(r,hi,.04),p(l,hi,.04));
      q(k,p(l,hi,.04),p(r,hi,.04),p(r,hi,-.15),p(l,hi,-.15));
      q(k,p(l,h,-.15),p(l,h,.04),p(l,hi,.04),p(l,hi,-.15));
    }
  }
  // Pool, reflections broken up by the spray and the four cascade noses.
  box('metal:#326887',0,0,1.34,7.12,.135,2.48);
  box('stone:#4b403c',0,0,2.65,7.22,.21,.15);
  for (const s of [-1,1]) box('stone:#443b39',s*3.59,0,1.72,.1,.21,1.81);
  for (let i=0;i<340;i++) {
    const z=.14+rand()*2.38, x=(rand()-.5)*(z<1.53?1.66:6.7), d=.025+rand()*.21;
    q(pick(['#37799a','#679cb8','#92b3bb','#28506c']),[x-d,.138,z],[x,.139,z-.013],[x+d,.138,z],[x,.139,z+.009]);
  }
  for (let i=0;i<4;i++) {
    const z=.12-i*.48, h=.35+.22*i, w=1.1+.11*i;
    edge(1,-w,z,w,z,h-.22,i===3?1.11:h,true,i===3);
    if (i<3) {
      box('metal:#589ecd',0,h-.024,z-.223,2*w+.2,.024,.52);
      box('#8bbddd',0,h-.04,z+.018,w*2,.03,.044);
    }
  }
  function shrub(x,y,z,r,green=false) {
    const tones=green?['#6a822a','#9da73e','#487029','#344e24']:['#793045','#943741','#702838','#542133','#ad4d50'];
    b.ball(green?'#384d22':'#481d29',x,y+r*.32,z,r*.77,r*.67,r*.75,5);
    for (let i=0;i<13;i++) {
      const a=i*2.4+rand()*.6, h=.55+i*.057, l=1.05-i*.044;
      const p=(d,u,w=0)=>[x+r*(d*cos(a)-w*sin(a)),y+r*u,z+r*(d*sin(a)+w*cos(a))];
      const A=p(.1,h-.39), B=p(l*.64,h+.1), C=p(l,h+rand()*.44-.38);
      q(pick(tones),B,A,p(l*.52,h,-.22),C);
      q(pick(tones),B,C,p(l*.52,h,.22),A);
    }
  }
  const beds=[[-2.63,0,1.11],[-1.32,1.4,1.01],[-.84,1.27,.83],[-.36,1.14,.66],[.12,.94,.49],[1.22,.94,.49],[1.54,1.26,.49]];
  for (const s of [-1,1]) {
    for (let i=0;i<6;i++) {
      const [z,x,h]=beds[i], [v,u,next]=beds[i+1], X=i===5?3.21:3.52;
      q('#372927',[s*x,h-.07,z],[s*3.52,h-.07,z],[s*X,h-.07,v],[i?s*u:0,h-.07,v]);
      if (!i) edge(s,3.52,z,0,z,.9,h,false);
      if (i) edge(s,x,z,u,v,.12,h,true);
      edge(s,X,v,3.52,z,0,h,false);
      if (h>next || i===5) edge(s,u,v,X,v,i===5?.1:next,h,i===5);
      for (let j=0;j<(i===0?13:i===4?12:5);j++) {
        const t=rand(), a=i?x+(u-x)*t:0;
        shrub(s*(a+.19+rand()*(X-a-.35)),h-.03,z+t*(v-z),.23+rand()*.28,rand()<.23);
      }
    }
    for (let i=0;i<28;i++) {
      const a=i*2.4, h=.52+rand()*.62, l=1.24-h*.7;
      const p=(t,u,w)=>[s*3+t*cos(a)-w*sin(a),1.03+u,-1.84+t*sin(a)+w*cos(a)];
      q(pick(['#363e21','#6c6937','#526021']),p(0,0,0),p(.18,h*.55,-.055),p(l,h,0),p(.18,h*.55,.055));
    }
  }
  // The exposed pipe in 1124203 and the divided jet visible in SeeIran 810.
  b.lathe(steel,0,.92,.13,[[.073,0],[.073,.04],[.024,.06],[.024,.46],[.041,.47],[.04,.51]],12);
  for (let i=0;i<9;i++) {
    const a=i*tau/9, d=.43+rand()*.33, h=.8+rand()*.48;
    const p=t=>[d*t*cos(a),.64+4*h*t*(1-t)-.5*t*t,.92+d*t*sin(a)];
    const [X,,Z]=p(1), ring=(j,r)=>[X+r*cos(j*tau/10),.141,Z+r*sin(j*tau/10)];
    for (let j=0;j<10;j++) q(j<5?'#b8deee':'#164b6c',ring(j,.085),ring(j+1,.085),ring(j+1,.095),ring(j,.095));
    for (let j=0;j<16;j++) {
      const t=j/16;
      if (j<6 || rand()<.45) b.rod(j%3?'glass:#aae3f6':'#b8deee',p(t),p(t+.0625),.008,.005,4);
      const [x,y,z]=p(t+.05), k=x+.075*(rand()-.5);
      q('#e2f5fa',[k-.007,y,z],[k,y+.012,z],[k+.006,y,z],[k,y-.013,z]);
    }
  }
}
