export const section = {
  title: 'Tirajeh · Crown floodlights and raised gold script',
  fa: 'تیراژه؛ نورافکن‌های تاج و حروف برجستهٔ طلایی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/0a948c559695441ea3cf868a7818c7e0-20221031_082543.jpg', // Balad poi_photo-1275368
    'https://cdn.balad.ir/crowd-images/all/original/c01925149b92432b9deb3415bf9034e2-image_picker7b6c7c77-c9d1-47d0-b16c-c11e90f67762.jpg', // poi_photo-1967462
    'https://cdn.balad.ir/crowd-images/all/original/b284d18ebc374dadbe74a1cd2dd7715d-Picture9.jpg', // poi_photo-1208502
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708947920.jpg' // poi_photo-411311
  ],
  observed: 'At Ashrafi Esfahani the upper lamps project on long wired arms above a curved billboard, with a second row at its foot. Paired silver posts flank a black slatted rack carrying تیراژه and a much smaller, stretched مرکز خرید. Two blue window belts have gold rails.',
  estimated: 'Only daylight views verified. The lamp wash, letter brightness and dusk reflections are estimates. The bare billboard follows photo 1275368, not the torn advert in 411311. Radii, rig depth and spacing scaled from doors; lobby and roof behind this elevation abbreviated.',
  camera: [2.15, 8.55, 11.6], target: [.35, 12.04, -.35]
};

export function draw(b) {
  // u measures distance round the curtain wall; d is stand-off from the glazing.
  const R = 24.3 / Math.PI, steel = 'metal:#b4bdc5', iron = 'metal:#313940', brass = 'metal:#dea963';
  const p = (u,y,d=0) => [(R+d)*Math.sin(u/R), y, (R+d)*Math.cos(u/R)-R];
  const face = (k,l,r,y,h,d) => b.quad(k,p(l,y,d),p(r,y,d),p(r,h,d),p(l,h,d));
  const ledge = (k,l,r,y,a,d) => b.quad(k,p(l,y,a),p(l,y,d),p(r,y,d),p(r,y,a));
  const rod = (k,a,c,r,n=5) => b.rod(k,p(...a),p(...c),r,r,n);
  const blue = ['#103354','#1d5272','#143658','#102b45','#215471','#091f34','#0f4663'];
  const slate = ['stone:#272934','stone:#252731','stone:#30313a','stone:#282a32'];
  b.box('concrete:#242631',0,0,-R,16,13.85,.08);
  for (let i=0; i<27; i++) {
    const l=(i-13.5)*.9, r=l+.9;
    face('#111922',l,r,0,13.83,-.4);
    ledge('stone:#635e5b',l,r,0,-.42,1.36);
    ledge('concrete:#333742',l,r,13.85,-R+.04,.29);
    face(blue[(i+2)%7],l,r,0,5.2,-.32);
    face('glass:#6996a9',l+.008,r-.008,0,5.2,-.19);
    for (const y of [.04,2.4,3.83]) face(steel,l,r,y,y+(y===2.4 ? .135 : .018),-.16);
    face(steel,l,l+.016,0,5.2,-.157);
    face(steel,l+.006,r-.006,5.19,6.12,.29);
    ledge(iron,l,r,5.19,-.4,.29);
    ledge(steel,l,r,6.12,-.4,.29);
    face(slate[i%4],l+.008,r-.008,6.12,12.12,-.035);
    for (const y of [7.03,10.43]) {
      face(blue[(i+(y>9?3:0))%7],l+.006,r-.006,y,y+1.68,0);
      face('glass:#528bad',l+.01,r-.01,y,y+1.68,.012);
      for (let j=0; j<4; j++) {
        const h=y+j*.56;
        face('#0f1a28',l,r,h-.042,h+.045,.03);
        const inShade = Math.abs(i-13)<=3 && h>7.8 && h<10.9;
        face(inShade?'metal:#584636':brass,l,r,h-.008,h+.055,.071);
        ledge('#815530',l,r,h-.008,.021,.071);
      }
    }
    face(slate[(i+1)%4],l+.005,r-.005,12.13,13.85,.29);
    ledge(iron,l,r,12.13,-.41,.29);
    for (const y of [12.13,13.8]) face(brass,l,r,y,y+.05,.31);
    for (const y of [14.03,14.23,17.92,18.15]) face(iron,l,r,y,y+.054,-1.15);
  }

  // The rods land on stone pilasters. V stays and turnbuckles cross the upper fascia.
  for (const u of [-9.45,-3.15,3.15,9.45]) {
    face(slate[0],u-.31,u+.31,0,6.12,.38);
    for (const s of [-1,1]) {
      const a=u+.123*s;
      b.quad(slate[2],p(u+s*.31,0,.38),p(u+s*.31,6.12,.38),p(u+s*.31,6.12,-.3),p(u+s*.31,0,-.3));
      rod(steel,[a,6.1,.19],[a,12.16,.19],.051,9);
      for (const y of [6.12,12.02]) rod(steel,[a,y,.19],[a,y+.115,.19],.07,8);
      rod(iron,[a,12.1,.34],[u+.78*s,13.91,.34],.016);
      rod(steel,[u+.33*s,12.66,.34],[u+.405*s,12.88,.34],.025);
      face(steel,u+.78*s-.085,u+.78*s+.085,13.78,13.94,.35);
    }
    for (const y of [6.12,12.02]) face(steel,u-.19,u+.19,y,y+.12,.242);
  }
  // Open louvre backs, folded edges, standoffs and silver end fixings.
  for (let u=-2.9; u<3; u+=1.45) {
    face(iron,u-.04,u+.04,7.88,10.91,.216);
    for (const y of [8.14,9.48,10.69]) rod(iron,[u,y,0],[u,y,.26],.052);
  }
  for (let i=0; i<19; i++) {
    const y=7.89+i*.163;
    for (let j=-7; j<7; j++) {
      const l=j*.42, r=l+.42;
      face('metal:#252931',l,r,y,y+.096,.323);
      ledge('#0f131b',l,r,y,.193,.323);
      ledge('metal:#50525a',l,r,y+.096,.193,.323);
      face(iron,l,r,y,y+.096,.193);
    }
    for (const s of [-1,1]) rod(steel,[s*2.88,y+.05,.317],[s*2.88,y+.05,.339],.023);
  }

  // Channel letters. Paired cubic contours in a 330 × 200 elevation keep the
  // counter open and bend both the illuminated faces and returns round the rack.
  function stroke(a,c,n=12,depth=.49) {
    function point(v,t,d) {
      const f=1-t, mix=i=>v.length===4 ? v[i]*f+v[i+2]*t :
        v[i]*f**3+3*v[i+2]*f*f*t+3*v[i+4]*f*t*t+v[i+6]*t**3;
      return p(R*Math.asin((mix(0)-165)/502),11.14-mix(1)/59,d);
    }
    const edge='metal:#a25b1a', lit=depth<.45?'glow:#ffd88a':'glow:#ffae26';
    let prev;
    for (let i=0; i<=n; i++) {
      const t=i/n, ring=[point(a,t,depth),point(c,t,depth),point(c,t,depth-.014),
        point(c,t,.321),point(a,t,.321),point(a,t,depth-.014)];
      if (i===0 || i===n) b.quad(edge,ring[0],ring[1],ring[3],ring[4]);
      if (prev) for (let j=0; j<6; j++) {
        const side=j===1 || j===5 ? brass : edge;
        b.quad(j?side:lit,prev[j],prev[(j+1)%6],ring[(j+1)%6],ring[j]);
      }
      prev=ring;
    }
  }
  stroke([35,73,53,51,74,39,100,33],[49,80,49,66,75,54,88,59]);
  stroke([35,92,57,139,145,79,102,51],[49,82,48,108,111,73,90,60],18);
  stroke([35,73,35,92],[49,80,49,82],1);
  stroke([100,33,102,51],[88,59,90,60],1);
  stroke([100,33,118,30],[102,51,118,47],3);
  stroke([35,73,2,114,6,149,43,149],[35,92,16,120,19,141,43,141]);
  stroke([43,149,88,149,134,104,160,63],[43,141,72,141,108,99,138,63]);
  stroke([119,129,159,101,171,72,193,21],[127,130,172,128,195,74,219,21]);
  stroke([118,151,154,132,180,118,208,66],[128,151,170,151,208,122,230,66]);
  stroke([212,98,221,117,236,89,249,68],[206,105,231,127,253,113,270,68],14,.494);
  stroke([253,97,268,119,283,88,291,68],[248,104,269,138,303,109,314,68],14,.497);
  for (const [x,y,w,h] of [[141,11,28,14],[125,30,50,18],[278,37,46,17],[192,128,48,17]])
    stroke([x,y+h,x+1,y+1,x+3,y,x+10,y],[x+w-6,y+h,x+w-4,y+h*.67,x+w-2,y+h*.33,x+w,y],5);
  // مرکز خرید with long horizontal joins, as fabricated rather than typeset.
  const bar=(x,y,X,Y,n=1)=>stroke([x,y,X,y],[x,Y,X,Y],n,.417);
  bar(10,180,33,183); bar(30,167,33,180); bar(21,186,24,189); bar(26,186,29,189);
  stroke([13,170,17,171,20,174,21,180],[14,167,20,168,23,172,24,180],6,.417);
  for (const x of [38,172,286])
    stroke([x,167,x,180,x,186,x-4,188],[x+3,167,x+3,180,x+3,189,x-4,190],7,.42);
  bar(41,180,166,183,10); bar(175,180,280,183,9); bar(289,180,299,183);
  bar(149,160,152,163); bar(172,159,175,162);
  stroke([149,176,146,166,161,166,163,180],[152,176,151,170,158,170,159,180],9,.417);
  stroke([280,180,277,173,273,172,270,171],[276,180,274,177,270,174,266,172],5,.417);
  stroke([266,172,275,166],[270,173,280,166],2,.42);
  bar(297,168,300,180);
  stroke([300,168,312,166,314,184,299,183],[300,171,308,170,308,181,300,180],10,.417);

  // Billboard frame and diffuse pools from the opposing banks of floodlights.
  const wash=['#747889','#848695','#9594a0','#a4a2a8','#b4b1b1','#c4bfb8','#d3ccc1','#dfd8ca','#ede4d3','#fbefdb'];
  for (let i=0; i<10; i++) {
    const l=(i-5)*1.9, u=l+.95;
    for (let j=0; j<12; j++) {
      const x=l+j*1.9/12, r=x+1.9/12;
      for (let k=0; k<22; k++) {
        const t=(j-5.5)/6, h=Math.min(k,21-k);
        const v=9-4*t*t/(1+h*.24)-Math.abs(h-3)*.51-.16*Math.abs(i-4.5);
        const panel=(a,m)=>p(a,14.26+m*3.6/22+.085*Math.sin(m*Math.PI/11)*Math.cos((a-u)*3.31),-1.06);
        b.quad(wash[Math.round(v)],panel(x,k),panel(r,k),panel(r,k+1),panel(x,k+1));
      }
      for (const y of [14.23,17.84]) face(brass,x,r,y,y+.047,-1.035);
    }
    face('#99968f',l,l+.017,14.26,17.85,-1.05);
    rod(iron,[u,13.85,-1.16],[u,18.16,-1.16],.038);
    for (const s of [-1,1]) {
      const y=s===1 ? 18.16 : 14.03, d=s===1 ? .18 : .12;
      const lamp=(x,v,z)=>p(u+x,y+.6*v-.8*z*s,d-.8*v*s-.6*z);
      const rim=(w,h,z,v=0)=>[lamp(-w,v-h,z),lamp(w,v-h,z),lamp(w,v+h,z),lamp(-w,v+h,z)];
      const front=rim(.208,.142,.046), back=rim(.184,.116,-.064);
      for (let a=0; a<4; a++) b.quad(iron,front[a],front[(a+1)%4],back[(a+1)%4],back[a]);
      b.quad(iron,...front); b.quad('glow:#fff2cf',...rim(.178,.112,.049));
      b.quad('metal:#5d6468',...back);
      for (let a=-3; a<=3; a++) b.quad(iron,...rim(.159,.006,-.066,.028*a));
      rod(iron,[u,y,-1.16],[u,y,d-.12],.024);
      for (const a of [-1,1]) b.rod(iron,p(u,y,d-.16),lamp(a*.21,0,0),.015,.015,5);
      if (s===1) for (let a=0; a<5; a++) {
        const wire=t=>[u+.1*t,y-.155*Math.sin(Math.PI*t),-1.16+t*1.32];
        rod('#191c25',wire(a/5),wire((a+1)/5),.008,4);
      }
    }
  }
}
