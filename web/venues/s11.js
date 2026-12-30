// Parseh, 68 Fajr. The two sides of the banquette meet at (4.1, -7.6).
const { sin, cos, PI } = Math;
const tables = [ // x, z, angle in plan, occupied chair positions (+z, -x, -z, +x)
  [2.79,-6.25,.69,3], [1.24,-5.51,.69,15], [3.12,-4.25,0,15], [1.32,-3.43,.69,15],
  [-.73,-5.61,.69,15], [-2.93,-6.19,0,15], [-2.93,-3.57,0,15], [3.03,-1.47,0,15],
];
export const venue = {
  name: 'Parseh Traditional Restaurant', fa: 'رستوران سنتی پارسه',
  photos: ['https://balad.ir/p/4dUwBowKX7nhIO/gallery'], // 368676 dining corner, 368678 room inset, 368677 place setting
  observed: 'Balad pin within 6 m; the Parseh flyer gives Motahari, Fajr St, no. 68. Diagonal buff stonework, red corner bench, rosette-bordered figural tiles, a winged bearded guardian built into a pier, glowing four-light coffers, mahogany and gold chairs, flowers and round patterned mats. The flyer also shows fluted columns and a blue animal panel.',
  estimated: 'Interior reconstruction from promotional views, not dated to the present. Scale, spacing beyond the photographed corner, position of the second mural and columns, and the relief details are approximated. Street side, doorway and name placement unpictured.',
  width: 8.44, depth: 7.72, entry: -1.2, eye: [-1.2,-1.52,-.093], aim: [3.78,-7.6],
  solids: [[0,-7.66,4.22,.06],[-4.16,-3.8,.06,3.8],[4.16,-3.8,.06,3.8],
    [-3.06,-.09,1.04,.09],[1.86,-.09,2.24,.09],[1.06,-6.86,.32,.74],[-1.95,-4.87,.28,.28],
    [-3.52,-7.44,.15,.15],[-.79,-7.44,.15,.15],[2.73,-7.26,1.35,.34],[3.77,-6.14,.33,.79],
    ...tables.map(([x,z,a]) => [x,z,a ? .86 : .916,a ? .86 : .916])],
};

const cream = 'plaster:#f5eadd', sand = 'stone:#cfaa7b', nut = 'wood:#783826', rim = 'wood:#ab5230';
const gold = 'metal:#ba793d', bronze = 'metal:#92512b', umber = 'metal:#673721';
const amber = 'glow:#ffdb88', silk = 'fabric:#deb568', milk = '#fff3d9';
const stone = ['stone:#d8b27f','stone:#ebc99a','stone:#d2a372','stone:#dfb887','stone:#c89462'];
const both = [-1,1];

export function draw(b, sign) {
  const box = (...args) => b.box(...args), q = (...args) => b.quad(...args);
  const panel = (p,k,x,y,w,h,d) => q(k,p(x,y,d),p(x+w,y,d),p(x+w,y+h,d),p(x,y+h,d));
  // Eight-pointed florets in the stone, the picture surrounds and the breastplate.
  function flower(p,x,y,d,r,k,edge,n=8) {
    const point = (a,l,h=0) => p(x+r*l*cos(a),y+r*l*sin(a),d+h);
    for (let i=0; i<n; i++) {
      const t=i*2*PI/n, u=PI/n;
      q(k, point(t-u,.62),point(t,1),point(t+u,.62),point(t,.13,.009));
    }
    panel(p,edge,x-r*.17,y-r*.17,r*.34,r*.34,d+.011);
  }
  box('stone:#b9a082',0,-.12,-3.86,8.44,.115,7.72);
  for (let i=0; i<22; i++) for (let j=0; j<20; j++) {
    const k=['#a77b54','#987051','#b58961','#b58f6e','#aa815f'][Math.floor(2.49+2.49*sin(i*8+j*35+i*j))];
    b.floor('stone:'+k,(i-10.5)*.38,-.19-.38*j,.377,.377,0);
  }
  box(cream,0,3.17,-3.86,8.44,.15,7.72);
  box(sand,0,0,-7.66,8.44,3.17,.12);
  for (const i of both) box(sand,4.16*i,0,-3.8,.12,3.17,7.6);
  for (const [x,w] of [[-3.075,2.05],[1.875,4.45]]) box(sand,x,0,-.09,w,3.17,.18);
  box(sand,-1.2,2.32,-.09,1.7,.85,.18);
  for (const x of [-2.02,-.38]) box(nut,x,0,-.095,.06,2.32,.19);
  box(nut,-1.2,2.26,-.095,1.58,.06,.19);
  sign(-1.2,2.76,.008,2.65,.45,'رستوران سنتی پارسه','','transparent','#622715',0);
  // Set diagonal fields, clipped half stones and straight soldier courses into the dado.
  function wall(x,z,dx,dz,length) {
    const p=(u,y,v)=>[x+dx*u-dz*v,y,z+dz*u+dx*v];
    const band=(k,y,h,d)=>box(k,...p(length/2,y,d/2),Math.abs(dx)*length+Math.abs(dz)*d,h,Math.abs(dz)*length+Math.abs(dx)*d);
    band('stone:#ad774e',.01,.115,.035);
    band('stone:#bb875e',1.045,.168,.026);
    for (const y of [1.025,1.218,1.418,2.84]) band('stone:#f1d8ac',y,.024,.046);
    panel(p,'#aa7851',0,1.44,length,1.4,.004);
    const count=Math.round(length/.29), a=length/count/2;
    for (let i=0; i<=2*count; i++) {
      const u=i*a, l=Math.max(0,u-a+.003), r=Math.min(length,u+a-.003);
      if (i<2*count) panel(p,stone[i%5],u,1.246,a-.005,.17,.011);
      for (let j=i%2; j<=10; j+=2) {
        const y=1.44+.14*j, k=stone[Math.floor(2.49+2.49*cos(i*13+j*4+i*j))];
        q(k,p(l,y,.009),p(u,Math.max(1.44,y-.137),.01),p(r,y,.009),p(u,Math.min(2.84,y+.137),.012));
      }
    }
    for (let i=3;i<2*count;i+=6) {
      flower(p,i*a,1.86,.018,.112,bronze,'#edc682',10);
      if (dx || dz>0) for(const offset of [-2,0,2]) {
        if (i+offset<2*count) flower(p,(i+offset)*a,1.132,.028,.047,sand,'#eed0a3',6);
      }
    }
    band(cream,2.89,.28,.38); band('plaster:#fff7e6',2.94,.054,.435);
    for(let i=.56;i<length-.36;i+=.78) {
      const [a,,c]=p(i,0,.24);
      b.lathe('metal:#cda777',a,c,2.869,[[.036,0],[.065,.017],[.068,.022]],7);
      b.floor('glow:#fff7da',a,c,.076,.076,2.871);
    }
  }
  wall(-4.1,-7.6,1,0,8.2); wall(4.1,-7.6,0,1,7.6); wall(-4.1,-.18,0,-1,7.42);
  // Four honey-coloured lights in each carved frame, with lobed translucent centres.
  for (const [x,z] of [[2.55,-5.02],[-1.04,-4.88],[.24,-1.78]]) {
    box(rim,x,3.09,z,1.9,.08,1.9);
    for (const i of both) for (const j of both) {
      const u=x+i*.46,v=z+j*.46;
      box(gold,u,3.065,v,.89,.036,.89); box(nut,u,3.04,v,.858,.03,.858);
      b.floor(amber,u,v,.787,.787,3.038);
      const t=(a,r,y)=>[u+cos(a)*r,y,v+sin(a)*r];
      for (let h=0;h<12;h++) {
        const a=h*PI/6;
        for (const [k,d,r,y] of [[bronze,.262,.376,3.035],['glow:#fff1b0',.242,.362,3.032]])
          q(k,t(a,.055,y),t(a-d,.291,y),t(a,r,y),t(a+d,.291,y));
      }
      b.lathe(gold,u,v,3.018,[[.006,0],[.073,.003],[.094,.019]],10);
    }
  }
  // Fluted stonework from the wider view in the menu.
  for (const [x,z] of [[-1.95,-4.87],[-3.52,-7.44],[-.79,-7.44]]) {
    const r=z<-7?.15:.235;
    b.lathe(stone[1],x,z,0,[[r,0],[r,.16],[r*.78,.24],[r*.78,2.46],[r,2.51],[r,2.66],[r*.82,2.7]],12);
    for (let i=0;i<12;i++) {
      const p=a=>[x+cos(a)*.79*r,z+sin(a)*.79*r];
      const [a,c]=p(i*PI/6);
      b.rod(stone[0],[a,.19,c],[a,2.5,c],.073*r,.073*r,4);
    }
    box(sand,x,2.67,z,2*r,.5,2*r);
  }
  // The pictures are modelled on shallow planes. Coordinates on the central fields
  // run left to right and down, independently of wall direction.
  function mosaic(p,w,cols,base) {
    panel(p,'#98622f',0,1.44,w,1.43,.033);
    const a=w/cols;
    for (let j=0;j<9;j++) for(let i=0;i<cols;i++) if (!j || j===8 || !i || i===cols-1) {
      panel(p,stone[(i+j)%3],i*a,1.44+j*.159,a-.004,.156,.036);
      flower(p,(i+.5)*a,1.52+j*.159,.038,.074,'#267265','#dfc068');
    }
    panel(p,'#513023',a,1.598,w-2*a,1.113,.04);
    const pt=(x,y,d)=>p(a+.015+(w-2*a-.03)*x/100,2.695-y*.00721,d);
    for (let j=0;j<12;j++) for(let i=j%2 ? -1 : 0;i<4;i++) {
      const x=25*i+12.5*(j%2), l=Math.max(x,0);
      panel(pt,base[(i+2*j+3)%3],l,j*12.5,Math.min(99,x+24)-l,11.4,.043);
    }
    let d=.045;
    return (k,...coords) => {
      for (let i=0;i<coords.length;i+=8) {
        d+=.00055;
        const a=j=>pt(coords[i+j],coords[i+j+1],d);
        q(k,a(0),a(2),a(4),a(6));
      }
    };
  }
  // Red-robed figure grasping the rearing animal. Ivory mane and girdle against green brick.
  const relief=mosaic((u,y,d)=>[4.1-d,y,-5.58+u],1.15,7,['#96a34d','#b6ad60','#869651']);
  const red='#a82e23', fire='#df5430', hide='#dc8f38', skin='#bf6c36', dark='#602e22', ivory='#ffe1a0';
  relief(dark, 10,80,31,76,33,145,5,148, 49,148,64,92,72,104,57,146, 81,147,82,91,94,96,88,146);
  relief(skin, 18,94,27,90,35,142,26,142, 7,111,15,113,12,143,5,143, 13,12,27,8,31,24,17,27);
  relief(red, 7,36,25,26,30,78,3,117, 4,75,26,71,23,103,4,137, 21,32,36,26,40,41,20,51);
  relief(fire, 6,60,11,45,7,96,4,113, 9,68,16,58,12,99,5,118, 18,64,23,68,21,89,13,108);
  relief(skin, 33,33,43,4,49,6,40,40, 12,45,20,43,31,77,24,80, 23,76,40,77,39,83,27,82);
  relief(ivory, 10,11,22,4,29,8,10,16, 37,77,63,76,57,79,37,81);
  relief(dark, 11,16,17,14,17,23,12,29, 13,23,29,21,29,36,17,31, 22,14,26,13,27,16,23,16);
  relief(hide, 62,14,80,15,72,34,52,40, 57,22,47,5,53,6,67,16, 69,17,83,3,83,11,76,23,
    70,28,84,24,80,80,63,89, 72,40,76,55,50,62,32,49, 65,92,81,76,91,92,59,114,
    61,111,71,108,57,142,52,142, 83,97,90,98,87,142,81,142);
  relief(ivory, 80,13,87,20,83,46,74,40, 74,40,82,39,83,85,78,81, 57,72,78,80,74,91,54,79, 63,110,85,91,88,96,66,117);
  relief(dark, 59,22,65,21,63,25,60,25, 53,35,61,32,58,36,52,38, 41,53,57,59,55,62,39,56);
  relief(dark, 23,141,36,141,44,146,23,148, 50,141,57,141,64,147,46,147, 80,139,89,139,91,146,77,145,
    70,37,77,32,80,35,73,40, 50,39,52,33,56,35,57,37, 64,31,69,11,71,16,69,27);
  relief(ivory, 57,18,65,16,66,21,61,20, 45,29,53,43,48,41,43,32, 83,59,87,52,92,72,89,88);
  for (let i=0;i<6;i++) relief(skin,75,23+3*i,86,20+3*i,86,21+3*i,75,24+3*i);
  const lion=mosaic((u,y,d)=>[-3.24+u,y,-7.6+d],2.2,13,['#526777','#667f8d','#496174']);
  lion(dark, 18,73,53,45,70,85,16,121, 51,67,94,20,96,87,70,106);
  lion(hide, 16,77,49,55,58,79,22,101, 42,58,60,32,69,66,49,88, 52,61,79,82,75,92,50,75,
    22,88,28,92,23,131,17,131, 22,91,26,96,11,135,6,133, 34,92,41,89,39,132,34,133);
  lion(skin, 62,63,93,26,93,76,72,99, 69,86,75,88,66,132,60,132, 82,81,88,75,90,128,85,128);
  lion(ivory, 14,79,50,51,50,58,16,84, 48,53,60,32,63,41,52,57, 78,43,69,15,74,19,83,42);
  lion(hide, 62,62,60,44,70,53,68,67, 87,40,95,28,98,30,95,46, 60,49,60,27,64,38,66,50,
    8,131,17,80,19,80,10,135, 8,131,11,132,9,142,4,138);
  lion(dark, 62,51,65,49,65,54,62,54, 88,44,91,45,91,49,88,49, 48,61,64,65,65,70,57,66);
  for(let i=0;i<5;i++) lion(ivory,46+i*3,49-i*3,55+i*2,64-i*3,53+i*2,53-i*3,47+i*3,47-i*3);
  guardian(b,flower);
  // L-shaped vermilion banquette, individual seat and back pads on a dark plinth.
  for (const [x,z,n,side] of [[1.4,-7.25,4,false],[3.76,-6.93,2,true]]) for(let i=0;i<n;i++) {
    const cushion=(k,y,w,h,d,v)=>side ? box(k,x-v,y,z+.77*(i+.5),d,h,w) : box(k,x+.67*(i+.5),y,z+v,w,h,d);
    const w=side ? .765 : .665;
    cushion('wood:#43261e',0,w,.38,.56,0);
    cushion('fabric:#bc3822',.375,w,.13,.57,.035);
    cushion('fabric:#8e251d',.5,w,.46,.165,-.22);
    cushion('fabric:#b53225',.735,w,.265,.19,-.205);
  }
  box('fabric:#b53225',3.965,.5,-7.146,.19,.498,.436);
  for (const t of tables) table(b,...t);
}

function guardian(b,flower) {
  const x=1.06, z=-6.435;
  const p=(u,y,v)=>[x+u,y,z+v];
  b.box('stone:#b7804e',x,0,-6.86,.6,.655,1.42);
  b.box(sand,x,.655,-6.86,.63,.036,1.45);
  b.box('stone:#c18c54',x,.691,-7.026,.46,1.61,1.047);
  b.box(cream,x,2.301,-7.03,.46,.869,1.04);
  b.box('glow:#fff3d4',x,2.31,z-.065,.426,.47,.03);
  b.box(cream,x,2.78,-6.41,.46,.39,.2);
  // Two ranks of swept bronze feathers on the side of the pier.
  for (const s of both) {
    const side=(a,y,d)=>p(s*(.23+d),y,-a);
    for (let j=0;j<2;j++) {
      const feather=(t,w)=>side(.149+.446*t-.134*sin(5*t)+w*.144,1.12+1.075*t-w*.036,.015+j*.009);
      for (let i=0;i<17;i++) {
        const t=i/17,e=(i+.94)/17;
        b.quad((i+j)%3 ? bronze : umber,feather(t,j),feather(e,j),feather(e-.09,j+1),feather(t-.09,j+1));
      }
    }
    const leg=(a,y)=>side(a,y,.012);
    b.quad(bronze,leg(.57,1.18),leg(.82,1.6),leg(.8,1.25),leg(.64,.85));
    b.quad(umber,leg(.76,1.1),leg(.72,.7),leg(.54,.7),leg(.61,1.07));
    b.lathe(gold,x+s*.126,z,.69,[[.085,0],[.087,.057],[.057,.135],[.062,.224],[.093,.44],[.097,.61]],9,1.24);
    for (const e of both) b.rod(umber,p(.126*s+.026*e,.699,.098),p(.126*s+.019*e,.759,.093),.006,.002,4);
  }
  b.lathe(gold,x,z,1.16,[[.05,0],[.21,.087],[.233,.295],[.196,.548],[.098,.671]],12,.93);
  flower(p,0,1.444,.218,.092,umber,gold,12);
  b.ball(gold,x,1.983,z+.032,.158,.2,.153,10);
  b.lathe(umber,x,z+.135,1.622,[[.073,0],[.114,.088],[.137,.254],[.116,.3]],10,.72);
  // Curls, profile, ear discs and ribbed crown.
  for (let j=0;j<6;j++) {
    const r=.084+.008*j, y=1.637+.046*j;
    b.lathe(bronze,x,z+.149,y,[[r,0],[r+.012,.016],[r,.033]],10,.74);
    for (let i=-3;i<=3;i++) {
      const t=i*.38;
      b.rod(gold,p(r*sin(t),y+.009,.152+.77*r*cos(t)),p(r*sin(t+.08),y+.026,.155+.796*r*cos(t)),.006,.009,4);
    }
  }
  for (const s of both) {
    b.rod(gold,p(.12*s,1.916,.08),p(.203*s,2.079,.035),.069,.012,6);
    b.ball(bronze,x+.145*s,1.93,z+.12,.041,.046,.032,6);
    b.rod(umber,p(.026*s,2.002,.188),p(.115*s,2.019,.14),.019,.01,5);
    b.rod('#40241b',p(.03*s,1.978,.181),p(.088*s,1.983,.158),.008,.011,5);
    b.rod(umber,p(0,1.93,.222),p(.072*s,1.892,.214),.022,.013,6);
  }
  b.rod(gold,p(0,2.017,.157),p(0,1.932,.208),.016,.028,6);
  b.lathe(bronze,x,z+.022,2.053,[[.157,0],[.141,.053],[.147,.175],[.16,.205],[0,.205]],14);
  for(let i=0;i<18;i++) {
    const a=PI*i/9;
    b.rod(gold,p(.15*sin(a),2.235,.022+.15*cos(a)),p(.16*sin(a),2.29,.022+.16*cos(a)),.016,.012,4);
  }
  for (const s of both) for(let j=0;j<3;j++)
    b.rod(gold,p(0,2.126+j*.039,.172),p(.136*s,2.066+j*.038,.082),.013,.009,5);
}

function table(b,x,z,a,chairs) {
  const orient=t=>(u,y,v)=>[x+u*cos(t)-v*sin(t),y,z+v*cos(t)+u*sin(t)];
  const p=orient(a);
  // Splayed feet and rails. Start and end are x, height, z, width, thickness.
  function timber(f,k,start,end,caps=false) {
    const corners=([x,h,z,w,d])=>[f(x-w/2,h,z-d/2),f(x+w/2,h,z-d/2),f(x+w/2,h,z+d/2),f(x-w/2,h,z+d/2)];
    const l=corners(start),r=corners(end);
    for(let i=0;i<4;i++) b.quad(k,l[i],l[(i+1)%4],r[(i+1)%4],r[i]);
    if(caps) { b.quad(k,...l); b.quad(k,...r); }
  }
  for (const i of both) for(const j of both)
    timber(p,nut,[.44*i,0,.44*j,.049,.049],[.432*i,.68,.432*j,.072,.072]);
  timber(p,nut,[0,.64,0,.932,.932],[0,.746,0,.932,.932]);
  timber(p,rim,[0,.746,0,.98,.98],[0,.78,0,1,1],true);
  timber(p,'wood:#44251d',[0,.78,0,1,1],[0,.79,0,.992,.992],true);
  for(let j=0;j<4;j++) {
    const f=orient(a+j*PI/2);
    if (chairs & (1<<j)) {
      for (const s of both) {
        timber(f,nut,[.193*s,0,.437,.027,.027],[.187*s,.403,.465,.041,.045]);
        timber(f,nut,[.191*s,0,.882,.029,.03],[.18*s,.42,.807,.041,.043]);
        timber(f,nut,[.18*s,.42,.807,.041,.043],[.21*s,1.01,.896,.041,.038]);
      }
      timber(f,nut,[0,.392,.63,.424,.416],[0,.443,.63,.441,.424],true);
      timber(f,silk,[0,.443,.63,.436,.42],[0,.495,.63,.414,.408],true);
      // The crest dips and bows out, the upholstered inset widens toward the top.
      const back=(u,h,d)=>f(u*(.176+.071*(h-.52)),h+.016*u*u,.818+.155*(h-.52)+.029*(1-u*u)+d);
      for (const s of both) for(const j of [0,.5]) {
        const face=(k,w,l,r,d)=>b.quad(k,back(w*j,l,d),back(w*(j+.5),l,d),back(w*(j+.5),r,d),back(w*j,r,d));
        face(rim,s,.535,1.012,0);
        for(const e of both) {
          face('#f5cf82',s*.905,.565,.873,.003*e);
          face(silk,s*.866,.575,.864,.006*e);
        }
      }
    }
    // Brocade chargers, green and ivory crockery and paired silverware.
    const [u,,v]=f(0,0,.308), [r,,t]=f(.115,0,.142);
    b.disc('fabric:#af8666',u,v,.79,.174,.174,.006,10);
    const rimPoint=(a,r)=>[u+r*cos(a),.797,v+r*sin(a)];
    for(let i=0;i<10;i++) {
      const w=i*PI/5;
      b.quad('metal:#dfba89',rimPoint(w,.12),rimPoint(w-.206,.148),rimPoint(w,.17),rimPoint(w+.206,.148));
    }
    b.lathe(j===2 ? '#accc89' : milk,u,v,.796,[[.078,0],[.116,.022],[0,.016]],9);
    for (const m of [.13,.148]) b.quad('metal:#c7bcac',f(m,.798,.24),f(m+.018,.798,.24),f(m+.011,.798,.411),f(m,.798,.411));
    const cup=j%2 ? '#68a344' : milk;
    b.lathe(cup,r,t,.79,[[.027,0],[.042,.089],[.034,.089]],7);
    const handle=(l,h)=>f(.115+l,.79+h,.142);
    b.quad(cup,handle(.03,.065),handle(.067,.07),handle(.061,.08),handle(.031,.075));
    b.quad(cup,handle(.06,.076),handle(.067,.07),handle(.031,.009),handle(.027,.018));
  }
  if(a) {
    timber(p,'wood:#482618',[.012,.79,-.077,.129,.058],[.012,.86,-.077,.128,.063],true);
    b.quad(milk,p(-.034,.86,-.078),p(.05,.86,-.078),p(.057,.908,-.088),p(-.036,.91,-.071));
  }
  b.lathe('glass:#a0bf83',x,z,.79,[[.05,0],[.038,.14],[.045,.17]],8);
  for (let i=0;i<6;i++) {
    const t=i*2.4+x, c=cos(t),s=sin(t), h=1.11+.047*sin(i*7+z);
    const stem=(r,y,w=0)=>[x+c*r-s*w,y,z+s*r+c*w];
    b.rod('#70963a',stem(0,.8),stem(.092,h),.004,.003,3);
    b.quad('#85a835',stem(.03,.946),stem(.11,1.024,-.023),stem(.16,.971),stem(.11,1.026,.018));
    for (const e of both)
      b.quad(['#be3660','#ffa0a1','#b37cb6',milk][i%4],stem(.092,h),stem(.104,h+.043,-.043*e),
        stem(.081,h+.065,-.029*e),stem(.072,h+.047,.016*e));
    b.quad(i%2 ? '#f97089' : '#f7d3de',stem(.092,h),stem(.127,h+.046,.016),stem(.134,h+.04,-.015),stem(.107,h+.029,-.027));
  }
}
