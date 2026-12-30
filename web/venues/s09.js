// Balad poi_photo-3975503/3975502: day/night fascia; 3975500/3975549:
// pavement and door; 3975501/3975499: shop floor looking along it both ways.
export const venue = {
  name: 'Stella Coffee Family · Motahari', fa: 'خانواده قهوه استلا شعبه مطهری',
  photos: ['https://balad.ir/p/2I1SDxYXNhkX7A/gallery'],
  observed: 'The Persian fascia matches the roster; Balad places Stella at 37 Fajr near Motahari, Sanaei, Tehran, 8 m from the pin. Black ribbed fascia, striped blinds, pavement stools, white glazed door with menu, pet shelter and bowls. Inside: green wall of lamps and packets, black steel tables, pale tiles and the dark cashier counter with cake case.',
  estimated: 'Scaled from the door and tiles. Left windows and pavement compressed, door swung open; the end of the right bay, depth, cashier alignment and stock counts are inferred. Day and night photos differ in outdoor seating and window displays.',
  width: 12, depth: 8, entry: 2.86, eye: [3.7, 6.85, .061], aim: [1.12, -.55],
  solids: [[0,-7.92,6,.08],[-5.92,-4.6,.08,3.4],[5.92,-4.6,.08,3.4],
    [-1.88,-1.34,4.12,.13],[4.74,-1.34,1.26,.13],[-2.47,-.68,3.23,.56],
    [1.78,-.91,.29,.39],[2.2,-.68,.04,.64],[4.74,-.69,1.15,.56],
    [-3.65,-6.53,2.19,1.32],[2.19,-7.64,3.65,.2],[1.68,-6.55,2.57,.66],
    [5.4,-6.6,.44,.8],[2.5,-3.9,1.82,.58],[1.53,-1.7,.53,.26],[4.53,-1.71,.31,.29],
    [5.32,-1.75,.52,.33],[-5.58,-3.2,.26,1.61],[5.72,-3.32,.12,1.16]],
};

const ink = 'metal:#1b1a20', white = 'metal:#eeeae1', steel = 'metal:#b9b8b2';
const light = 'glow:#fff9e8', wall = 'plaster:#ede6dc', table = 'stone:#322f34';
const sides = [-1,1];

// Raised channel letters, in signwriter's coordinates, with black returns.
// خانواده قهوه استلا — keep the two long joins, chisel tips and low bowls.
function fascia(b) {
  const p = (x,y,z=.084) => [(x-740)*.00588,4.19-y*.006,z];
  function ribbon(x,y,sections) {
    const at = (u,v,z) => p(u+x,v+y,z);
    let prev;
    for (const [a,c,d,e] of sections) {
      const q = [at(a,c),at(d,e),at(d,e,-.08),at(a,c,-.08)];
      if (!prev) b.quad(ink,...q);
      else for (const i of [0,1,3]) {
        const j=(i+1)%4;
        b.quad(i ? ink : 'glow:#fffefd',prev[i],prev[j],q[j],q[i]);
      }
      prev=q;
    }
    b.quad(ink,...prev);
  }
  const bar = (a,c) => ribbon(a,106,[[0,0,0,30],[c-a,0,c-a,30]]);
  for (const x of [539,1094]) ribbon(x,45,[[23,0,25,1],[0,20,29,12],[19,82,36,65],[27,91,32,89]]);
  for (const [x,y] of [[1373,52],[1266,55],[873,42],[897,42],[413,70],[437,70]])
    ribbon(x,y,[[-13,-1,-13,1],[0,-12,0,12],[13,-1,13,1]]);
  for (const x of [613,958]) ribbon(x,77,[[0,33,17,25],[6,6,21,24],[19,0,26,25],[42,8,35,28],
    [56,22,40,32],[56,46,34,35],[42,60,24,34],[16,59,17,32],[1,48,17,28],[0,33,17,25]]);
  for (const x of [685,1145]) ribbon(x,85,[[0,29,15,23],[6,9,20,21],[19,0,25,22],[36,4,29,25],
    [45,21,31,31],[48,46,28,51],[46,65,16,57],[39,79,-5,75],[24,84,-3,81],[0,84,-3,81]]);
  for (const x of [685,1145]) ribbon(x,85,[[0,29,15,23],[1,43,17,31],[10,51,31,31],[30,51,31,43]]);
  bar(730,894); bar(1190,1275);
  ribbon(1268,74,[[9,0,10,1],[-5,18,19,8],[9,32,27,28],[7,32,24,49],[7,32,7,62]]);
  ribbon(1299,44,[[0,15,27,0],[8,72,36,61],[19,88,41,62],[36,92,60,62],[79,92,94,67],
    [114,73,71,55],[128,70,53,54],[135,51,65,33],[104,40,77,28]]);
  ribbon(1027,67,[[24,0,27,1],[13,21,38,7],[44,40,55,26],[18,40,60,50],
    [4,31,51,63],[0,52,31,69],[7,64,15,68]]);
  ribbon(871,62,[[23,44,23,74],[34,44,42,67],[33,41,49,45],[20,42,32,26],[2,34,18,25],
    [3,19,17,21],[9,6,24,19],[18,1,29,22],[33,5,34,25],[44,21,34,32],[49,45,33,41]]);
  for (const s of sides) ribbon(807,121,[[0,15*s,17,15*s],[7,26*s,21,20*s],[20,35*s,27,21*s],
    [33,36*s,29,19*s],[42,31*s,27,16*s],[42,22*s,25,15*s],[38,15*s,24,15*s]]);
  bar(332,427);
  ribbon(416,93,[[4,13,9,43],[10,0,21,40],[24,12,39,44],[51,13,60,44],[58,0,69,39],
    [74,13,81,44],[81,0,93,40],[99,14,106,44],[101,0,121,36],[112,-6,121,15]]);
  ribbon(249,42,[[0,21,10,0],[35,48,30,11],[68,80,54,51],[83,94,90,64]]);
  ribbon(264,42,[[0,93,25,98],[29,65,45,94],[43,26,72,64],[55,1,68,10]]);
  // Two opposed striped quadrants at the left of the wordmark.
  for (const s of sides) for (let i=0;i<9;i++) {
    const w=.43*Math.sqrt(1-(i/9)**2);
    b.box('metal:#c6c1af',-3.54+s*w/2,3.61-s*(i+.5)*.05,.006,w,.031,.18);
  }
}

export function draw(b,sign) {
  const box=(...a)=>b.box(...a), rod=(a,c,r=.013,k=ink,n=5)=>b.rod(k,a,c,r,r,n);
  function face(k,x,y,z,w,h) {
    b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  }
  // A shallow forecourt in pink aggregate, then much larger cream floor tiles.
  box('concrete:#79736d',0,-.116,-4,12,.11,8);
  for (let i=0;i<20;i++) for (let j=0;j<15;j++) {
    const outside=j<4, z=outside ? -.175-j*.35 : .7-j*.6;
    b.floor(outside ? 'concrete:#baa9a1' : 'stone:#ebdfcd',-5.7+i*.6,z,.595,outside?.344:.596,0);
  }
  for (const s of sides) box(wall,5.92*s,0,-4.66,.16,2.86,6.68);
  box(wall,-3.7,0,-7.92,4.56,2.84,.16);
  box('plaster:#2f4d2b',2.28,0,-7.92,7.44,2.84,.16);
  box(wall,0,2.8,-4.65,12,.18,6.7);
  box('metal:#2c2b2c',0,2.86,-.72,12,1.55,1.28);
  box(white,0,2.705,-.7,11.99,.16,1.26);
  for (let i=0;i<60;i++) box(ink,i*.2-5.9,2.87,-.065,.017,1.53,.036);
  for (const s of sides) {
    box('glow:#f2f6ec',0,3.603+.579*s,-.022,8.74,.026,.026);
    box('glow:#f2f6ec',4.36*s,3.05,-.022,.026,1.132,.026);
    box(ink,0,3.62+.73*s,-.063,12,.047,.05);
  }
  fascia(b);
  // Hinged arms under a gently bowed striped awning and its straight valance.
  for (let i=0;i<48;i++) {
    const k=i%2 ? 'fabric:#34313a' : 'fabric:#eee4d6', x=-6+i/4;
    const hem=[[2.895,-.08],[2.69,.55],[2.586,1.11],[2.34,1.115]];
    for (let j=1;j<hem.length;j++) b.quad(k,[x,...hem[j-1]],[x+.25,...hem[j-1]],[x+.25,...hem[j]],[x,...hem[j]]);
  }
  box(steel,0,2.559,1.118,12,.028,.034);
  for (const x of [-5.7,-2.35,1.17,4.4,5.8]) {
    const elbow=[x*.92,2.646,.49];
    rod([x,2.795,-.07],elbow,.025); rod(elbow,[x,2.542,1.09],.025);
    b.disc(steel,elbow[0],.49,2.617,.05,.05,.062,8);
  }
  for (const [x,w] of [[-5.84,.32],[-2.35,.48],[1.17,.6],[4.38,.28],[5.91,.18]]) {
    box(white,x,0,-1.33,w,2.706,.235);
    for (const s of sides) box('metal:#d1cabf',x+s*w*.32,.09,-1.205,.013,2.53,.021);
  }
  for (const [x,w] of [[-4.135,3.09],[-.62,2.98],[2.855,2.77],[5.17,1.3]]) {
    rod([x-w/2,2.568,-1.125],[x+w/2,2.568,-1.125],.104,steel,12);
    box(light,x,2.673,-.7,.25,.033,.1);
    box(ink,x,2.41,-1.334,w,.072,.118);
    if (x===2.855) continue;
    face('glass:#c3dfdf',x,.067,-1.34,w,2.35);
    box(ink,x,0,-1.28,w,.082,.39);
    for (const s of sides) box(ink,x+s*(w/2-.025),.08,-1.34,.05,2.35,.1);
    if (x!==-.62) box(ink,x,.07,-1.327,w,1.04,.065);
  }
  box(ink,-4.13,1.11,-1.34,.056,1.32,.105);
  for (const x of [1.505,2.2,3.52,4.205]) box(white,x,0,-1.33,.072,2.435,.1);
  for (const y of [2.192,2.405]) box(white,2.855,y,-1.326,2.77,.061,.118);
  face('glass:#d1e4e6',2.85,2.25,-1.34,2.68,.16);
  for (const x of [1.85,3.86]) {
    box(ink,x,0,-1.245,.694,.072,.47); box(white,x,.074,-1.33,.69,.067,.14);
    face('glass:#d1e4e6',x,.129,-1.34,.69,2.08);
  }
  // Open white leaf, bent pull and lock. The printed menu stays in the sidelight.
  for (const z of [-1.27,-.071]) box(white,2.2,.018,z,.065,2.162,.066);
  for (const y of [.019,2.117]) box(white,2.2,y,-.67,.064,.061,1.15);
  b.quad('glass:#cbdfdc',[2.2,.07,-1.25],[2.2,.07,-.09],[2.2,2.13,-.09],[2.2,2.13,-1.25]);
  rod([2.08,.62,-.119],[2.08,1.46,-.119],.019,steel,8);
  for (const y of [.62,1.46]) rod([2.08,y,-.119],[2.2,y,-.075],.019,steel,8);
  sign(2.21,1.52,-.65,.31,.135,'','OPEN','#17342b','#fffaea',Math.PI/2);
  box(ink,1.17,1.99,-.941,.091,.388,.552);
  sign(1.219,2.18,-.94,.466,.15,'','COFFEE','transparent','#faf5e8',Math.PI/2);
  function menu(x,y,z) {
    box('#ece9de',x,y,z,.498,1.023,.018);
    sign(x+.14,y+.956,z+.013,.164,.067,'','Menu','transparent','#202125');
    for (let j=0;j<20;j++) for (let s of sides)
      face(j%5 ? '#817970' : ink,x+s*.116,y+.055+j*.045,z+.011,j%5?.15+.013*(j%4):.218,j%5?.008:.023);
    for (let j=0;j<5;j++) face('#c49352',x-.15,y+.06+j*.09,z+.014,.119,.067);
  }
  menu(3.865,.9,-1.304);
  box('fabric:#775942',2.86,0,-.83,.878,.014,.446);
  b.floor('fabric:#a58158',2.86,-.83,.812,.39,.016);
  // Felt cat cave: peaked, padded lip with a deep, dark opening and two bowls.
  const cave = (i,r,z) => [1.805+r*Math.cos(i*Math.PI/12),.087+1.84*r*Math.sin(i*Math.PI/12)**1.25,z];
  for (let i=0;i<12;i++) {
    b.quad('fabric:#ded3bf',cave(i,.238,-.74),cave(i+1,.238,-.74),cave(i+1,.18,-1.19),cave(i,.18,-1.19));
    b.quad('fabric:#eee2cb',cave(i,.23,-.739),cave(i+1,.23,-.739),cave(i+1,.133,-.733),cave(i,.133,-.733));
    b.quad('#251f25',cave(i,.219,-.785),cave(i+1,.219,-.785),cave(i+1,0,-.785),cave(i,0,-.785));
    rod(cave(i,.232,-.739),cave(i+1,.232,-.739),.013,white,4);
  }
  box('fabric:#c2b49d',1.805,0,-.957,.47,.091,.452);
  for (const x of [1.68,1.937]) b.lathe(steel,x,-.575,.004,[[.108,0],[.09,.06],[.074,.062],[.062,.019],[0,.016]],12);

  function foliage(x,y,z,trailing) {
    b.lathe(white,x,z,y,[[0,0],[.086,0],[.142,.15],[.155,.172],[0,.172]],10);
    for (let i=0;i<16;i++) {
      const a=i*2.4, end=trailing ? -.055+.081*Math.sin(i) : .24+.117*Math.cos(i);
      const v=(r,h,t)=>[x+r*Math.cos(a)-t*Math.sin(a),y+.17+h,z+r*Math.sin(a)+t*Math.cos(a)];
      for (const s of sides) b.quad(i%3?'#64813d':'#9da957',v(0,0,0),v(.106,.092,s*.042),v(.19,end,0),v(.116,.067,0));
    }
  }
  for (const x of [-2.35,4.38]) foliage(x,1.81,-1.13,true);
  foliage(-1.25,0,-5.7,false); foliage(4.5,0,-1.79,false);

  // Splayed pressed-steel stools with a low back plate and a foot rail.
  function stool(x,z,h,k=ink,dir=1) {
    box(k,x,h-.039,z,.346,.039,.34);
    b.floor('#100f12',x,z,.09,.028,h+.002);
    for (const s of sides) {
      for (const t of sides) b.rod(k,[x+s*.2,0,z+t*.2],[x+s*.13,h-.025,z+t*.13],.017,.032,4);
      box(k,x+s*.18,h*.31,z,.021,.022,.365);
      box(k,x,h*.31,z+s*.18,.353,.021,.02);
      rod([x+s*.159,h,z+dir*.127],[x+s*.145,h+.22,z+dir*.193],.014,k,4);
    }
    box(k,x,h+.112,z+dir*.19,.279,.112,.021);
    box(k,x,h+.218,z+dir*.193,.328,.017,.025);
  }
  function slab(x,z,w,d,h) {
    box(table,x,h-.05,z,w,.05,d);
    for (const s of sides) {
      const u=x+s*(w/2-.078);
      for (const t of sides) box(ink,u,0,z+t*(d/2-.047),.048,h-.05,.048);
      box(ink,u,.005,z,.046,.026,d-.104);
    }
  }
  slab(-4.15,-1.017,2.95,.426,1.04); slab(-.62,-1.017,2.84,.426,1.04);
  for (const x of [-5.07,-4.18,-3.29]) stool(x,-.553,.745,white);
  for (const x of [-1.66,-.97,-.28,.41]) stool(x,-.553,.745);
  // Crossover pedestal, hoop chairs and olive cushions to the right of the mat.
  b.disc(table,4.51,-.725,.735,.377,.377,.041,20);
  for (const s of sides) {
    const x=4.51+s*.593;
    for (const t of sides) {
      rod([4.51+s*.233,0,-.725+t*.19],[4.51-s*.218,.736,-.725-t*.158],.021);
      for (const u of sides) rod([x+u*.199,0,-.723+.19*t],[x+u*.142,.44,-.723+.13*t],.016);
    }
    b.disc(ink,x,-.723,.411,.22,.21,.03,14);
    b.disc('fabric:#c9c390',x,-.723,.442,.206,.198,.052,14);
    const hoop=a=>[x+s*(.184+.075*Math.cos(a)),.493+.344*Math.cos(a),-.723+.209*Math.sin(a)];
    for (let j=-5;j<5;j++) {
      const a=j*Math.PI/10;
      rod(hoop(a),hoop(a+Math.PI/10),.011,ink,4);
      rod([x,.434,-.723+.174*Math.sin(a)],hoop(a),.006,ink,4);
    }
  }
  // Shop fittings. The large square light at the till hangs below the spots.
  for (const x of [-4.56,-2.05,.51,2.93,5.08]) for (const z of [-2.3,-4.64,-7.16]) {
    box(white,x,2.75,z,.245,.05,.245); box(light,x,2.741,z,.234,.009,.234);
  }
  for (const s of sides) {
    box(light,-.45+s*.53,2.55,-4.1,.05,.068,1.1); box(light,-.45,2.55,-4.1+s*.53,1.012,.068,.05);
    rod([-.45+s*.53,2.6,-4.1+s*.53],[-.45+s*.53,2.8,-4.1+s*.53],.007,steel,4);
  }
  for (const [x,w,z,h] of [[-.065,1.63,-6.69,1.02],[3.07,2.18,-6.69,1.02],[1.584,1.78,-3.672,.764],[3.386,1.8,-3.672,.764]]) {
    slab(x,z,w,.672,h);
    const count=Math.floor(w/.5), dir=h>1 ? 1 : -1;
    for (let j=0;j<count;j++) stool(x+w*((j+.5)/count-.5),z+dir*.537,h-.293,ink,dir);
    const u=x+(x<2?1:-1)*(w/2-.181);
    box(ink,u,h,z,.162,.117,.127); box('#fff6de',u,h+.117,z,.103,.034,.029);
    rod([u,h,z+.095],[u,h+.197,z+.09],.007,'#6c8139',4);
    b.ball('#e8b698',u,h+.201,z+.09,.047,.036,.049,6);
  }
  slab(5.5,-6.71,.56,1.28,1.033); stool(5.36,-5.93,.735);
  box(ink,1.35,0,-6.67,1.086,1.012,.72);
  for (const [x,h,r] of [[1.05,.66,.077],[1.4,.51,.144],[1.718,.747,.08]]) {
    box('stone:#b2a689',x,1.012,-6.68,.301,h,.23);
    b.ball('glow:#ffcb6e',x,1.012+h*.588,-6.56,r,r,.018,10);
  }
  // A low mesh display with coloured candles just behind the left sidelight.
  slab(1.55,-1.697,1.05,.427,.925);
  box('wood:#b29471',1.55,.563,-1.699,1.025,.036,.41);
  for (let i=0;i<24;i++) face(ink,1.1+i*.039,.016,-1.499,.006,.847);
  for (let i=0;i<20;i++) face(ink,1.545,.025+i*.042,-1.495,.91,.006);
  ['#cb432f','#222126','#dc6527','#224480','#ebb928','#a82225'].forEach((k,i)=>{
    const x=1.162+i*.15;
    b.lathe(ink,x,-1.71,.923,[[.055,0],[.025,.052],[.036,.138]],7);
    b.disc(k,x,-1.71,1.049,.021,.021,.162+.054*(i%3),7);
  });

  // Retail wall, including the folded pouches, little price strips and jars.
  for (let i=0;i<=7;i++) {
    const x=-1.31+i*.869;
    box(ink,x,.004,-7.482,.032,2.026,.038);
    if (i===7) break;
    for (const y of [.12,.69,1.013,1.343,1.679,2.006]) box(ink,x+.435,y,-7.642,.867,.029,.36);
    for (let j=0;j<5;j++) for (let m=0;m<2;m++) {
      const u=x+.109+.162*j, y=m?1.708:1.372, h=.249+.018*((i+j+m)%3);
      const k=(i+j+3*m)%9 ? 'fabric:#e6ded2' : ink;
      box(k,u,y,-7.56,.141,h-.045,.092);
      b.quad(k,[u-.071,y+h-.045,-7.513],[u+.071,y+h-.045,-7.513],[u+.063,y+h,-7.552],[u-.063,y+h,-7.552]);
      face('#f4eeee',u,y+.053,-7.511,.089,.129);
      face(['#505a66','#a77042','#48543b'][i%3],u,y+.119,-7.509,.059,.042);
      face(white,u,y-.022,-7.46,.06,.014);
    }
    for (let j=0;j<6;j++) {
      const u=x+.092+j*.137;
      b.disc(i===4?'#a03427':'#392724',u,-7.566,1.042,.059,.059,.181,6);
      b.disc(ink,u,-7.566,1.223,.06,.06,.028,6);
      face('#efe6d4',u,1.068,-7.506,.074,.102);
    }
    box(i%2 ? '#a68862' : '#65422d',x+.433,.719,-7.613,.677,.197,.193);
    face(ink,x,1.765,-7.451,.111,.213); face('#fff3db',x,1.919,-7.449,.081,.013);
  }
  const bases=['#657045','#a06248','#283559','#346e88','#5692ac','#39404c','#bd994a','#3e735b','#b23940'];
  const shades=['#983038','#d4beae','#71717c','#ce7c39','#be9873','#ede0ca','#686553','#b3815d','#ecbf94'];
  for (let j=0;j<18;j++) {
    const x=-1.16+j*.34, h=.22+.043*((j*7)%4), r=.14+.009*(j%3), i=Math.floor(j/2);
    const profile=j%3 ? [[.064,0],[.134,h*.35],[.127,h*.61],[.045,h*.91],[.036,h]] : [[.121,0],[.043,h]];
    b.lathe(bases[i],x,-7.632,2.035,profile,10);
    b.lathe('fabric:'+shades[i],x,-7.632,2.035+h,[[r,0],[r-.025,.187]],12);
    b.disc(j%3?'#ffe9c3':'glow:#ffda8a',x,-7.632,2.037+h,r-.012,r-.012,.018,10);
  }
  // The far end of the green wall turns into a dark corner with small display
  // panels; a narrow open rack runs back towards the window.
  box('plaster:#2f4d2b',5.816,0,-6.11,.048,2.8,3.456);
  for (let row=0;row<3;row++) for (let col=0;col<4;col++) {
    const z=-7.55+col*.381, y=1.275+row*.43;
    box(ink,5.752,y,z,.063,.323,.34);
    box(['#293239','#564136','#354743','#5d4840'][(row+col)%4],5.714,y+.028,z,.01,.267,.296);
  }
  for (let j=0;j<10;j++) box('fabric:#211f27',5.721+.04*(j%2),0,-5.86+j*.148,.118,2.8,.151);
  for (const s of sides) box(ink,5.627,0,-3.3+s*.96,.026,2.36,.038);
  for (let j=0;j<5;j++) {
    const y=.328+j*.444;
    box(ink,5.723,y,-3.3,.227,.028,1.958);
    for (let i=0;i<6;i++) {
      const z=-4.064+i*.304;
      box(i%3?'#b39d80':'#dfd7c8',5.708,y+.029,z,.136,.284,.224);
      b.quad('#f3e8d6',[5.637,y+.088,z-.06],[5.637,y+.088,z+.06],
        [5.637,y+.225,z+.06],[5.637,y+.225,z-.06]);
    }
  }
  // Dark machine and metal fittings behind the right-hand half panel.
  box(ink,5.336,0,-1.753,.972,1.03,.568);
  box(steel,5.336,1.03,-1.741,.854,.053,.507);
  box(ink,5.336,1.08,-1.86,.836,.369,.27);
  box(steel,5.336,1.393,-1.747,.872,.113,.44);
  for (const x of [5.137,5.49]) {
    b.disc(ink,x,-1.615,1.322,.082,.084,.074,8);
    rod([x,1.33,-1.61],[x+.154,1.313,-1.542],.021,steel);
    b.lathe('#efe2c7',x,-1.64,1.083,[[.048,0],[.079,.116]],9);
  }
  // Service opening, black case, projecting timber merchandise ledges and till.
  box(wall,-3.636,2.33,-5.49,4.42,.482,.29); box(wall,-1.538,0,-6.634,.156,2.8,2.387);
  box('wood:#272027',-5.581,0,-3.2,.519,1.072,3.19);
  for (const z of [-4.6,-3.22,-1.82]) {
    box(ink,-5.8,1.072,z,.07,.921,.917);
    box('#564e46',-5.76,1.116,z,.02,.816,.828);
    box('#d1b28c',-5.74,1.723,z,.025,.04,.55);
  }
  box('wood:#272027',-3.655,0,-5.874,4.317,1.19,.644);
  box(ink,-3.655,1.19,-5.874,4.342,.04,.68);
  for (const y of [.294,.681]) {
    box('wood:#97663d',-4.104,y,-5.411,3.319,.043,.282);
    for (let j=0;j<12;j++) {
      const x=-5.603+.273*j;
      box(y>.5?'#644337':'#f1e2c6',x,y+.043,-5.4,.19,.093+.025*(j%3),.15);
      face(ink,x,y+.002,-5.267,.1,.036);
    }
  }
  for (const x of [-5.68,-4.014,-2.51]) box(ink,x,.18,-5.287,.017,.71,.023);
  sign(-3.015,1.045,-5.545,.405,.18,'صندوق‌دار','Cashier','transparent','#faf0d9');
  menu(-1.887,1.257,-5.495);
  for (const x of [-4.831,-4.24,-3.649,-3.058,-2.467,-1.876]) {
    box(ink,x,1.638,-7.812,.446,.641,.039);
    face('#ddcfb3',x,1.679,-7.788,.387,.568); face('#81694c',x,2.036,-7.785,.268,.052);
  }
  box(ink,-4.531,1.23,-5.872,2.137,.071,.584);
  box('glass:#c5d9db',-4.531,1.303,-5.872,2.103,.502,.558);
  for (const s of sides) box(ink,-4.531+s*1.05,1.295,-5.599,.031,.51,.038);
  for (const y of [1.31,1.546,1.798]) {
    box(ink,-4.531,y,-5.872,2.13,.027,.577);
    if (y<1.79) for (let j=0;j<6;j++) {
      const x=-5.373+j*.335;
      b.disc(j%2?'#b37b44':'#744438',x,-5.874,y+.032,.125,.12,.099,9);
      b.disc('#eed299',x,-5.874,y+.13,.13,.122,.025,9);
    }
    if (y>1.5) box(light,-4.531,y-.013,-5.619,2.044,.011,.016);
  }
}
