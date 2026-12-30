// Balad: مرکز تجاری سام سنتر, Fereshteh (2cvpznNGTiCqSy).
export const section = {
  title: 'Sam Center · Chrome canopy and illuminated entrance steps',
  fa: 'سام سنتر · سایبان کرومی و پله‌های نورانی ورودی',
  photos: [
    // حسین کجباف — poi_photo-280019 (reveal), 280018 (street), 280020 (lighting)
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-ba87dab2eb13493a94c83cabe112376c.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-2ec55e3a54084c9b99ed01aabe1437a4.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-3bad2de94103418db66c3c0fbfdd213d.png',
    // poi_photo-299890 — finishes visible beyond the doors
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-838870b3a1cd4ce592f9aff491614d02.jpg'
  ],
  observed: 'Two runs of mirrored pebble lights over six luminous steps. Glass cheeks, clipped shrubs in tapered pots, white gravel against black fins, a blue Montblanc pen panel and a gold-lit vitrine flank the glazed doors.',
  estimated: 'Scale from the people at the entrance. Canopy depth, light clusters and door overlaps are approximate; shop graphics and reflections are stylised. The glimpse into the lobby is compressed.',
  camera: [-1.12, 1.64, 6.42], target: [0.18, 2.1, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, dark = 'metal:#1b1c22', black = 'stone:#17171b', steel = 'metal:#a7afb4';
  const chrome = 'metal:#e4e6df', cream = 'stone:#efe9dd', warm = 'glow:#ffe6ae', gold = 'metal:#c09a58';
  const pane = 'glass:#abc6c8', ink = 'metal:#323e4c', sides = [-1, 1];
  const box = (...p) => b.box(...p), rod = (...p) => b.rod(...p);
  const panel = (key,x,y,z,w,h) => b.quad(key,[x,y,z],[x,y,z+w],[x,y+h,z+w],[x,y+h,z]);

  // Grooved stone approach, runner, and three slabs per tread over a recessed light channel.
  box('stone:#353b41',0,-.16,.5,10.6,.16,14.4);
  box('fabric:#626b79',0,0,3.98,2.24,.014,7.16);
  box('stone:#78736c',0,0,-2.36,6.28,.914,1.68);
  box(black,0,.914,-2.36,6.28,.016,1.68);
  for (let i=0; i<6; i++) {
    const z=.4-i*.32, h=(i+1)*.155;
    box('stone:#b9b1a6',0,0,z-.17,5.44,h-.038,.3);
    box(warm,0,h-.108,z-.016,5.44,.038,.016);
    box('metal:#756d63',0,h-.068,z-.016,5.44,.03,.015);
    for (let j=-1;j<=1;j++) box(cream,1.814*j,h-.038,z-.16,1.809,.038,.32);
  }
  for (const s of sides) {
    for (let i=0;i<55;i++) b.floor('#202329',s*(1.15+.032*i),3.93,.009,7.05,.003);
    for (const x of [1.55,2.57]) b.floor('glow:#e3efff',s*x,4.52,.039,6,.007);
    for (let i=0;i<6;i++) b.floor('metal:#967e54',s*1.65,.49+.097*i,.96,.027-.003*i,.006);
    b.floor('stone:#b8b2a8',s*3.03,1.52,.22,2.22,.004);
    for (let i=0;i<104;i++) {
      const x=s*(2.95+.05*(i%4)+.011*cos(i)), z=.43+i*.021;
      b.lathe(i%3?'stone:#ede9de':cream,x,z,.005,[[.032,0],[.022,.025+.01*sin(i)],[.001,.031+.01*sin(i)]],4,1.42);
    }
    // Sloping stone stringer, point fixings through the glass and a continuous cap rail.
    const x=s*2.74, f=.4, r=-1.24;
    b.quad(cream,[x,0,f],[x,.18,f],[x,.974,r],[x,0,r]);
    b.quad(cream,[x,.18,f],[s*3.14,.18,f],[s*3.14,.974,r],[x,.974,r]);
    box(cream,s*2.94,0,-2.11,.4,.974,1.74);
    b.quad(pane,[x,.08,f],[x,1.08,f],[x,1.874,r],[x,.874,r]);
    panel(pane,x,.91,-2.88,1.63,.964);
    rod(chrome,[x,1.08,f],[x,1.874,r],.022); rod(chrome,[x,1.874,r],[x,1.874,-2.88],.022);
    for (let i=0;i<6;i++) rod(steel,[x-s*.06,.097+i*.155,.32-i*.32],[x+s*.018,.097+i*.155,.32-i*.32],.024);

    // Tapered graphite tubs. Distribute leaf blades over an ellipsoid on a golden-angle spiral.
    const u=s*2.45;
    b.disc('#222327',u,.82,.007,.48,.42,.004,24);
    b.lathe(ink,u,.87,.01,[[.247,0],[.32,.52],[.322,.57],[.298,.57],[.295,.52]],22);
    b.disc('#37291f',u,.87,.52,.294,.294,.025);
    for(let i=0;i<11;i++) rod('wood:#59412a',[u+.08*sin(i),.54,.87],[u+.31*sin(i),.97,.87+.27*cos(i)],.017,.009);
    b.ball('#2b4621',u,.975,.87,.46,.337,.44,16);
    for (let i=0;i<620;i++) {
      const t=i*2.39996, a=i/310-1, l=Math.sqrt(1-a*a)*(.48+.025*cos(i*17));
      const X=u+l*cos(t), Y=.98+.36*a, Z=.87+l*sin(t), dx=.035*sin(t), dz=-.035*cos(t);
      b.quad(['#3f6026','#577b30','#738e42','#314a1f'][i%4],[X-dx,Y,Z-dz],[X,Y+.054,Z],[X+dx,Y,Z+dz],[X+.031*cos(t),Y-.031,Z+.031*sin(t)]);
    }

    // Return walls: louvred plinth, polished skirt and metal edging to the shop windows.
    box(dark,s*4.22,0,-.15,2.16,4.54,5.54);
    for(let i=0;i<13;i++) box('metal:#373940',s*3.13,.035+i*.047,-.15,.064,.017,5.52);
    box(steel,s*3.13,.64,-.15,.062,.28,5.52);
    box(chrome,s*3.122,.89,-.15,.085,.043,5.52);
    box(steel,s*3.21,.65,2.63,.19,3.7,.1);
    box(steel,s*4.96,.65,2.63,.16,3.7,.1);
    box(steel,s*4.12,.64,2.63,1.8,.29,.12);
    box('plaster:#c7c1b6',s*3.12,4.29,-.15,.13,.25,5.54);
    box(black,s*2.91,.93,-3.01,.46,3.61,.3);
    box(steel,s*2.66,.93,-2.864,.053,2.99,.062);
  }
  // Pale hoarding on the left. Crossed gold rays, also visible on the front return.
  panel('fabric:#e1dbd0',-3.117,.94,-2.85,5.42,3.34);
  box('fabric:#eee8de',-4.1,.94,2.625,1.57,3.34,.04);
  for (const d of sides) for (let i=-2;i<=2;i++) {
    rod(gold,[-4.1,3.19,2.67],[-4.1+d*.41,3.19+i*.184,2.67],.018,.006);
    rod(gold,[-3.087,3.19,1.52],[-3.087,3.19+i*.184,1.52+d*.41],.018,.006);
  }
  for(const z of [-1.6,-.22,1.16]) box(steel,-3.096,.93,z,.026,3.36,.018);
  panel(pane,-3.07,.94,-2.85,5.44,3.34);
  // Montblanc: the lit handbag niche, black glass, and two pen light boxes at right angles.
  panel('wood:#583617',3.11,1.58,-2.75,1.8,2.12);
  for (const z of [-2.74,-.96]) box(gold,3.014,1.55,z,.28,2.2,.06);
  for (const y of [1.57,2.42,3.67]) box(warm,3.01,y,-1.85,.29,.038,1.77);
  box('fabric:#b03624',2.987,1.61,-1.75,.18,.27,.54);
  for (let i=0;i<10;i++) {
    const p=t=>[2.97,1.87+.134*sin(t*PI/10),-1.75+.146*cos(t*PI/10)];
    rod('fabric:#8e281e',p(i),p(i+1),.012);
  }
  panel('glass:#64737a',2.85,.95,-2.84,1.96,3.31);
  panel('glass:#58636b',3.088,.95,-.89,1.85,3.31);
  for(const side of [true,false]) {
    const p=(u,y,v=0)=>side?[3.09-v,y,1.77+u]:[4.092+u,y,2.653+v];
    const blues=['#152336','#253e55','#405f78','#597993','#7697ae','#90aec2','#abc6d5'];
    for(let i=0;i<25;i++){
      const y=.94+i*.1336, c=blues[Math.floor((12-Math.abs(12-i))*.47)+(i%2)];
      b.quad(c,p(-.79,y),p(.79,y),p(.79,y+.1336),p(-.79,y+.1336));
    }
    const pen = (a,h,c,j,k,r,t=r) => rod(k,p(a,h,.037),p(c,j,.037),r,t,12);
    if(side) {
      pen(-.26,1.6,-.18,1.91,chrome,.005,.056); pen(-.18,1.91,-.12,2.24,steel,.052,.061);
      pen(-.12,2.24,.14,3.5,dark,.061,.041); pen(-.15,2.24,.11,3.5,steel,.012,.007);
      pen(.19,1.65,.12,2.53,dark,.058,.075); pen(.12,2.53,.12,2.6,chrome,.078);
      pen(.12,2.6,.12,2.64,'#922336',.067,.038); pen(.21,1.94,.18,2.5,chrome,.014,.025);
      for (const [word,h] of [['MONT',3.953],['BLANC',3.835]])
        sign(...p(.423,h,.03),.54,.17,'',word,'transparent','#ffffff',-PI/2);
    } else {
      pen(-.26,1.28,-.26,2.99,dark,.124,.145); pen(-.26,2.99,-.26,3.77,chrome,.145,.007);
      pen(.22,1.28,.22,3.01,ink,.105); b.ball(chrome,...p(.22,3.01,.05),.16,.16,.045,12);
    }
  }

  // Bronze-black header, transom and sliding leaves, set back from the street.
  box(black,0,3.91,-3.013,5.42,.63,.3);
  for (let i=-2;i<2;i++) {
    const x=1.32*(i+.5), z=Math.abs(x)<1?-2.94:-3.035;
    box(pane,x,.973,z,1.315,2.3,.014); box(steel,x,.93,z,1.316,.052,.047);
    box('metal:#585c5d',x-.648,.97,z,.021,2.31,.04);
    box('glass:#65737e',x,3.36,-2.95,1.31,.55,.013);
  }
  box(steel,0,3.265,-2.938,5.38,.096,.135); box(dark,0,3.27,-2.864,.32,.073,.028);
  box(black,0,.68,-6.49,10.6,.25,6.58); box('plaster:#ded7c9',0,4.1,-6.46,10.6,.5,6.6);
  box('stone:#625a53',0,.93,-9.64,10.6,3.17,.23);
  for (const x of [-1.51,0,1.51]) box('glow:#fff7e2',x,4.075,-4.75,.17,.028,2.97);
  for (const s of sides) {
    box(black,s*5.15,.93,-6.43,.3,3.17,6.54);
    b.floor(cream,1.54*s,-6.47,.098,6.52,.932);
    b.disc(cream,1.96*s,-6.8,.93,.35,.35,3.17,28);
    b.lathe('stone:#a79882',2.22*s,-3.31,.93,[[.18,0],[.284,.7],[.278,.74]],16);
    b.ball('#384822',2.22*s,1.82,-3.31,.304,.26,.282);
  }
  for(let i=-5;i<=5;i++) {
    const x=i*.89,z=-9.45+.054*x*x;
    box('wood:#99755a',x,.95,z,.884,2.29,.135); box('glow:#e7bc85',x,1.34,z+.09,.772,1.73,.035);
    box(dark,x,3.24,z+.12,.88,.86,.27); box(warm,x,3.205,z+.12,.88,.036,.27);
    for (const y of [1.45,2.19]) box(gold,x,y,z+.23,.76,.035,.23);
  }
  box('plaster:#f5eee2',0,4.54,-.15,6.3,.14,5.54);
  box(dark,0,4.54,2.41,10.6,1.9,.56);
  sign(0,5.56,2.703,5.88,.84,'','SAM  CENTER','transparent','#fff4da');

  // Shallow, unequal chrome pebbles gathered around downlights. The dark belt breaks up
  // the reflections of the light floor and ceiling, even without an environment map.
  for (const s of sides) for(let j=0;j<3;j++) {
    const X=.775*s, Z=1.54-j*1.57+.07*s;
    b.disc('#f9e8c6',X,Z,4.531,.777,.771,.008,28);
    for(let i=0;i<6;i++) {
      const t=i*PI*.4+j*1.26+s, x=X+(i?.516*cos(t):0), z=Z+(i?.53*sin(t):0);
      const a=i?.263+.054*sin(t*4):.337, y=i?4.324+.062*sin(t*3):4.212;
      const point=(k,r,h)=>{
        const q=k*PI/7, u=a*r*cos(q), v=.79*a*r*sin(q);
        return [x+u*sin(t)+v*cos(t),y+h+.096*u,z-u*cos(t)+v*sin(t)];
      };
      const profile=[[.015,0],[.55,.017],[.9,.066],[1,.129],[.93,.187],[.62,.222],[.02,.244]];
      for(let k=0;k<14;k++) for(let m=0;m<6;m++) {
        const P=(u,v)=>point(u,...profile[v]);
        b.quad([chrome,steel,k%6?ink:chrome,dark,steel,chrome][m],P(k,m),P(k+1,m),P(k+1,m+1),P(k,m+1));
      }
      if(i===0 || i===3) b.ball('glow:#fffbe2',x,y-.007,z,.061,.025,.061,10);
    }
  }
}
