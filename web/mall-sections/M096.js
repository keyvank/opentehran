// Balad: https://balad.ir/p/چرم-بوفالو-قهوه-ای_clothing-store-PsZXLYtF4dZYhW/gallery
export const section = {
  title: 'Brown Buffalo Leather · twin fascia, unit 12A',
  fa: 'سردر دو زبانه و ویترین چرم بوفالو قهوه‌ای، واحد ۱۲A',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/PsZXLYtF4dZYhW-f05cdd6cbb4347c099b9f7bb6837a022.jpg', // poi_photo-3142014
    'https://cdn.balad.ir/crowd-images/all/original/PsZXLYtF4dZYhW-b382b6d46bc94f7b947369dd0f9318cf.jpg' // poi_photo-3142013
  ],
  observed: 'English and Persian boards hang on either side of a round buffalo badge behind the glass. Two four-spot tracks repeat the spacing over black plinths, white shelves, leather jackets and luggage. A black stone stripe crosses the cream arcade floor.',
  estimated: 'One complete shop bay is visible, not the adjoining fascias. Width, ceiling height, pier returns and stock spacing are estimated; the shop depth is shortened and the lettering and emblem simplified.',
  camera: [1.28, 1.64, 3.58], target: [.37, 1.49, 0]
};

export function draw(b, sign) {
  const black='metal:#1b1b20', steel='metal:#acaba6', gold='metal:#d3a666', white='plaster:#f6f2e7';
  const pane='glass:#d8e6e9', onyx='stone:#2c2829', lamp='glow:#fff4d2', ink='#fff8e9';
  const jet='#1c1c23', tan='#aa562d', wine='#6f3022', navy='#29334a', sand='#ecdcc4';
  const sides=[-1,1], box=(...args)=>b.box(...args);
  const line=(m,a,c,r,n=6)=>b.rod(m,a,c,r,r,n);
  const disk=(m,x,y,z,r,d,n=24)=>line(m,[x,y,z-d],[x,y,z],r,n);

  // Two inlaid stone bands, with the narrower one continuing under the door pivots.
  box('stone:#978a7f',0,-.12,.12,9.12,.116,8.48);
  for(let i=-6;i<6;i++) for(let j=-5;j<6;j++)
    b.floor((i+j)%3?'stone:#e5dac9':'stone:#dfd3bf',.76*i+.38,.76*j+.38,.756,.756,0);
  for(const z of [0,.9]) b.floor(onyx,0,z,9.12,.14,.003);
  for(const s of sides) b.floor(onyx,s*2.68,2.61,.14,3.3,.003);
  box(white,0,3.04,.1,9.12,.15,8.5);
  box(white,0,2.45,-2.16,5.38,.59,3.91);
  box('plaster:#d5d3c9',0,2.45,-.18,5.36,.55,.09);
  box(black,0,2.99,.016,9.12,.05,.12);
  box(steel,0,2.955,0,5.36,.04,.055);
  box('plaster:#e7dfd1',0,0,-4,5.4,2.45,.12);
  for(const s of sides) {
    box(white,s*2.74,0,-2,.16,2.46,4);
    box('stone:#ded3bf',s*3.62,0,-.11,1.88,3,.2);
    box(onyx,s*3.62,0,.005,1.87,.12,.04);
    for(let i=0;i<5;i++) box('stone:#beaa90',s*2.79,.61*i+.002,.034,.2,.606,.112);
    box(steel,s*2.673,.02,.025,.037,2.96,.07);
    box(black,s*2.9,.05,.047,.014,2.95,.034);
    box(onyx,s*1.7,.006,-.29,1.94,.18,.7);
    box(steel,s*1.7,.185,-.01,1.94,.024,.094);
    box(white,s*1.7,.192,-.328,1.925,.025,.615);
    b.floor('#a29281',s*1.7,.12,1.96,.102,.004);
    const a=s*.73, c=s*2.65;
    b.quad(pane,[a,.21,0],[c,.21,0],[c,2.96,0],[a,2.96,0]);
    b.quad(pane,[a,.02,0],[a,.02,-.702],[a,2.16,-.702],[a,2.16,0]);
    for(const z of [0,-.702]) line(steel,[a,.02,z],[a,z?2.16:2.96,z],.005);
    for(const y of [.01,2.115]) box(steel,a,y,-.066,.034,.05,.169);
    box(steel,s*.634,.005,0,.126,.008,.102);
  }
  b.quad(pane,[-.73,2.16,0],[.73,2.16,0],[.73,2.96,0],[-.73,2.96,0]);
  // Suspended boards and separate circular medallion. Both texts read top to bottom.
  for(const s of sides) {
    const x=1.35*s;
    for(const u of [-.47,.47]) line(steel,[x+u,2.86,-.075],[x+u,2.96,-.075],.004);
    box(black,x,2.463,-.079,1.18,.418,.058);
    sign(x,2.766,-.044,s<0?1.13:.41,.209,s>0?'چرم':'',s<0?'BROWN BUFFALO':'','transparent',ink);
    sign(x,2.564,-.044,s<0?.65:1.166,.218,s>0?'بوفالو قهوه ای':'',s<0?'LEATHER':'','transparent',ink);
    const u=s<0?-1.03:1.78;
    disk('#b41a19',u,1.985,.009,.094,.006);
    sign(u,1.985,.013,.176,.078,s>0?'اوت لت':'',s<0?'OUTLET':'','transparent',ink);
  }
  line(steel,[0,2.86,-.08],[0,2.96,-.08],.005);
  disk(black,0,2.68,-.051,.216,.054,40);
  const mark=(x,y)=>[x*.003,2.68-y*.003,-.046];
  const profile=[[-51,22,26],[-44,14,32],[-37,-5,30],[-29,-16,24],[-16,-24,24],[-6,-24,29],[17,-12,20],[31,-7,14],[39,2,13],[42,12,16]];
  profile.slice(1).forEach(([x,t,l],i)=>{
    const [u,h,k]=profile[i]; b.quad(ink,mark(u,h),mark(x,t),mark(x,l),mark(u,k));
  });
  for(const [x,y,u,v] of [[-45,24,-57,16],[-36,28,-48,38],[-11,25,-14,44],[13,17,1,31],[36,9,52,24],[25,-7,36,-16],[36,-16,21,-40],[21,-40,26,-48],[26,-48,41,-45]])
    line(ink,mark(x,y),mark(u,v),y<0?.005:.011,5);
  disk(black,-.118,2.626,-.04,.006,.003,8);
  box(black,0,2.17,.012,.142,.094,.015);
  box(white,0,2.177,.021,.129,.08,.005);
  for(const [x,y,u,v] of [[-4,2,-3,3],[-3,3,-3,-3],[-1,3,1,3],[1,3,1,1],[1,1,-1,-3],[-1,-3,1,-3],[2,-3,3.5,3],[3.5,3,5,-3],[2.5,-1,4.5,-1]])
    line(black,[x*.009,2.217+y*.008,.028],[u*.009,2.217+v*.008,.028],.003,4);

  // Track heads, ceiling returns and recessed lamps.
  for(const s of sides) {
    box(black,s*1.48,2.421,-.293,.98,.03,.063);
    for(let i=0;i<4;i++) {
      const x=s*1.48+(i-1.5)*.216, u=x+(i-1.5)*.034;
      line(black,[x,2.435,-.29],[x,2.39,-.29],.018);
      line(black,[x,2.398,-.29],[u,2.237,-.332],.041,10);
      line(lamp,[u,2.238,-.332],[u,2.23,-.334],.034,10);
    }
    box(black,s*.825,2.427,-2.15,.04,.023,2.44);
    for(let j=0;j<4;j++) {
      const z=-1.2-.66*j;
      line(black,[s*.825,2.44,z],[s*.935,2.293,z],.046,8);
      line(lamp,[s*.935,2.293,z],[s*.94,2.285,z],.04,8);
      b.disc(lamp,s*1.89,z,2.438,.092,.092,.013,12);
    }
    box('metal:#918d87',s*2.27,3.029,1.29,.34,.012,1.61);
    box(lamp,s*2.27,3.02,1.29,.29,.012,1.55);
  }
  for(let i=0;i<6;i++) box('metal:#777778',0,2.444,-.8-i*.027,.74,.008,.014);

  // Chamfered leather cases. Side-wall stock turns its clasps towards the aisle.
  function bag(x,y,z,w,h,m,side=0,handle=true) {
    const d=Math.min(.09,w*.225);
    const p=(u,v,t=d)=>side?[x-side*t,y+v*h,z+side*u*w]:[x+u*w,y+v*h,z+t];
    const edge=[[-.46,0],[-.5,.1],[-.47,.87],[-.37,1],[.37,1],[.47,.87],[.5,.1],[.46,0]];
    const pt=(i,t)=>p(...edge[i%8],t);
    for(let i=0;i<8;i++) b.quad(m,pt(i,d),pt(i+1,d),pt(i+1,-d),pt(i,-d));
    for(const t of [-d,d]) for(let i=0;i<3;i++) b.quad(m,pt(i,t),pt(i+1,t),pt(6-i,t),pt(7-i,t));
    const patch=(key,l,r,a,c,t)=>b.quad(key,p(l,a,t),p(r,a,t),p(r,c,t),p(l,c,t));
    patch(black,-.45,.45,.62,.65,d+.002);
    patch(gold,-.056,.056,.565,.675,d+.004);
    if(handle) for(let j=0;j<7;j++) {
      const arc=(i,r)=>p(Math.cos(i*Math.PI/7)*r,1+Math.sin(i*Math.PI/7)*r*1.4,0);
      b.quad(m,arc(j,.24),arc(j+1,.24),arc(j+1,.184),arc(j,.184));
    }
  }
  const stock=[jet,wine,jet,navy,tan,jet,sand,jet];
  for(let i=0;i<4;i++) {
    const y=.23+i*.51;
    box(white,0,y,-3.711,5.25,.05,.36);
    box('plaster:#b6d2de',0,y+.051,-3.919,5.21,.415,.012);
    box('glow:#ceeaff',0,y+.465,-3.874,5.21,.032,.016);
    for(let k=0;k<12;k++) bag((k-5.5)*.424,y+.05,-3.685,.32+.04*(k%2),.23+.03*(k%3),stock[(k+3*i)%8]);
    for(const s of sides) {
      box(white,s*2.46,y,-2.025,.395,.05,3);
      box('plaster:#ded699',s*2.64,y+.05,-2.025,.02,.46,3);
      for(let k=0;k<7;k++) bag(s*2.447,y+.05,-.756-k*.424,.342,.26+.032*(k%2),stock[(k+2*i+2*s+8)%8],s,i>0);
    }
  }
  for(let k=-3;k<=3;k++) box(black,k*.864,.04,-3.526,.025,2.19,.042);
  for(let k=0;k<9;k++) box('wood:#88654c',-2.606,.1,-.078-k*.066,.078,2.335,.033);
  // Freestanding rail behind the entrance, just clear of the main sightline.
  b.floor('#948c83',.12,-2.42,1.23,.66,.004);
  box(steel,.12,.005,-2.45,1.16,.058,.56);
  for(const s of sides) box(steel,.12+s*.46,.059,-2.45,.026,1.52,.026);
  line(steel,[-.42,1.574,-2.45],[.66,1.574,-2.45],.017);
  for(let i=0;i<8;i++) {
    const x=-.26+.108*i, m=i%3?jet:'#332d2c';
    line(steel,[x,1.58,-2.45],[x,1.463,-2.45],.008);
    b.lathe(m,x,-2.45,.54,[[.061,0],[.055,.44],[.064,.82],[.029,.938]],8,4);
    b.rod(m,[x,1.35,-2.63],[x-.025,.567,-2.74],.062,.041,7);
    if(i%3===0) box(sand,x,1.07,-2.74,.043,.071,.008);
  }
  // Tiered window islands, running shoes and the two jacket forms on turned stands.
  function shoes(x,y,z,m) {
    for(const s of sides) {
      const u=x+s*.055;
      b.disc(sand,u,z,y,.052,.125,.02,9);
      b.lathe(m,u,z,y+.02,[[.052,0],[.049,.033],[.04,.047]],9,2.4);
      b.rod(m,[u,y+.04,z+.026],[u,y+.085,z-.058],.043,.05,7);
      b.disc(jet,u,z-.064,y+.094,.03,.036,.007,8);
      for(let j=0;j<3;j++) box(steel,u,y+.073+j*.008,z+.023-j*.016,.058,.004,.006);
    }
  }
  for(const s of sides) {
    const x=s*1.708, a=s*1.02;
    box('plaster:#d2ccad',x,.216,-.561,.792,1.37,.04);
    for(const d of sides) box(black,x+.397*d,.22,-.407,.025,1.214,.264);
    for(let i=0;i<3;i++) {
      const y=.573+i*.354;
      box(white,x,y,-.406,.793,.048,.3);
      box(lamp,x,y-.008,-.304,.724,.008,.015);
    }
    if(s>0) for(let j=0;j<4;j++) {
      const y=j?.267+j*.354:.217, m=[jet,jet,wine,jet][j];
      bag(x,y,-.399,.34,.257,m,0,j===3||j===0);
      for(const d of sides) bag(x+.268*d,y,-.405,.15,.233,j===2||(!j&&d<0)?tan:jet,0,false);
      if(j>0) {
        disk(j===2?tan:jet,x-.107,y+.051,-.23,.051,.07,12);
        disk(black,x-.107,y+.051,-.228,.038,.004,12);
        box(gold,x-.052,y+.015,-.228,.028,.011,.026);
      }
    }
    else {
      bag(x,1.329,-.393,.383,.248,sand);
      bag(x-.285,1.329,-.39,.164,.225,tan);
      shoes(x,.975,-.39,jet); shoes(x-.26,.975,-.39,jet); shoes(x,.621,-.39,wine);
    }
    shoes(s*1.43,.217,-.141,s>0?navy:sand); shoes(s*2.068,.217,-.144,s>0?sand:jet);
    shoes(s*2.293,.217,-.142,s>0?jet:navy);
    box(black,x,.22,-.122,.286,.031,.173);
    for(let j=-1;j<2;j++) box(j?wine:steel,x+.088*j,.251,-.124,.068,.018,.137);
    b.disc(onyx,a,-.361,.217,.13,.115,.028,12);
    line('wood:#76442d',[a,.24,-.361],[a,1.51,-.361],.026);
    b.lathe(jet,a,-.361,.785,[[.197,0],[.181,.19],[.217,.39],[.203,.538],[.113,.597]],12,.6);
    for(const d of sides) {
      b.rod(jet,[a+.19*d,1.277,-.36],[a+.228*d,.774,-.331],.077,.052,8);
      line(steel,[a+.145*d,1.35,-.29],[a,1.17,-.223],.005);
    }
    line(steel,[a,.79,-.245],[a,1.174,-.223],.005);
    b.ball(s>0?jet:'#6c5842',a,1.477,-.363,.171,.172,.143,10);
    b.ball('#0d0e13',a,1.432,-.278,.14,.112,.08,9);
  }
  bag(2.421,.217,-.401,.41,.42,wine);
  for(const x of [2.354,2.488]) box(steel,x,.593,-.48,.014,.446,.016);
  box(black,2.42,1.031,-.48,.167,.022,.036);
  box('wood:#9a643c',1.208,.219,-.12,.183,.034,.161);
  box('wood:#b57642',1.208,.245,-.198,.183,.143,.012);
  line(jet,[1.212,1.299,-.283],[.894,.889,-.197],.012);
  bag(.906,.745,-.193,.17,.21,jet,0,false);
}
