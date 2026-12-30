// Kourosh Mall directory, floor 7, unit 6: https://kouroshmall.com/shop.php?id=283
export const section = {
  title: 'Seventh-floor food hall · Bursa Kebap Evi',
  fa: 'فودکورت طبقه هفتم کورش · رستوران ترکیه‌ای بورسا',
  photos: ['https://kouroshmall.com/uploads/shop/666_1780134581.jpg'],
  observed: 'A red bilingual fascia and a strip of plated dishes span two brick-framed openings. On the left are the grill, takeaway boxes and till; on the right, two table flags above a chilled drinks case, a circular rack and a switch panel.',
  estimated: 'Scaled from the counter, drink cans and floor joints. Kitchen depth, cropped left end and ceiling layout are approximate. The menu pictures and badge are simplified; the view covers the serving line, not the unseen seating area.',
  camera: [0.07, 1.65, 4.68], target: [-0.18, 1.64, 0],
};

export function draw(b, sign) {
  const box = b.box.bind(b), {sin, cos, PI} = Math;
  const black = 'metal:#222229', inox = 'metal:#b6b9b8', dark = 'metal:#55575b', white = '#f9f2df';
  const lamp = 'glow:#fff7e2', blue = 'glow:#9aeaff', red = '#b92030', trim = '#e6dbc4';
  const rect = (c,x,y,z,w,h) => b.quad(c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]);
  // Filled ellipses in the plane of the printed menu; pair the two halves in strips.
  function oval(c,x,y,z,a,d,t=0,n=12) {
    const p = i => { const u=a*cos((2*i+1)*PI/n), v=d*sin((2*i+1)*PI/n);
      return [x+u*cos(t)-v*sin(t),y+u*sin(t)+v*cos(t),z]; };
    for(let i=0;i<n/2-1;i++) b.quad(c,p(i),p(i+1),p(-i-2),p(-i-1));
  }

  // The buff paving continues to a black recessed kick; only the right ceiling bay has gold fins.
  box('stone:#a99c8b',0,-.11,1.6,12.8,.107,9.6);
  for(let i=-8;i<8;i++) for(let j=-4;j<8;j++)
    b.floor(['stone:#d8cebb','stone:#d3c8b6','stone:#dbd1c0'][Math.abs(7*i+11*j)%3],i*.8+.4,j*.8+.4,.795,.795,0);
  b.floor('stone:#a39480',-.2,.09,8.52,.23,.002);
  box('plaster:#ede5dc',0,3.45,3.08,12.8,.18,6.64);
  for(const z of [.45,3.85]) for(let i=-3;i<=3;i++) {
    box(inox,i*1.76,3.43,z,.207,.02,.207); box(lamp,i*1.76,3.425,z,.177,.009,.177);
  }
  for(const x of [-.6,.74]) {
    b.disc(white,x,.92,3.409,.065,.065,.043); b.ball(x>0?black:inox,x,3.408,.92,.043,.039,.043);
  }
  for(let j=0;j<4;j++) b.floor(dark,3.32,.68+j*.045,3.24,.018,3.445);
  for(let j=0;j<10;j++) box('metal:#c28a31',1.8+j*.33,3.275,3.4,.059,.175,5.08);

  // Stagger the real half-bricks at the pier edges, including the returns into the pass.
  const bricks = ['#984a2b','#85472d','#b56b40','#79412f','#aa5d30','#945732','#5e3d32'];
  for(const x of [-4.08,.17,3.47]) {
    box('stone:#c49b74',x,0,-.16,.68,2.044,.56); box('stone:#715040',x,0,-.16,.7,.048,.58);
    for(let j=0;j<27;j++) for(let i=0;i<4;i++) {
      const a=i-.5*(j%2), l=Math.max(0,a*.227), r=Math.min(.68,(a+1)*.227), y=.05+j*.074;
      if(r<=l) continue;
      const c=bricks[(i*3+j*j+2*j+Math.round(x+5))%7];
      rect(c,x-.34+(l+r)/2,y+.034,.122,r-l-.006,.067);
      if(l<.56) for(const side of [-1,1]) {
        const u=x+.342*side, z=.12-l, w=.126-Math.min(.56,r);
        b.quad(c,[u,y,z],[u,y,w],[u,y+.067,w],[u,y+.067,z]);
      }
    }
    for(const s of [-1,1]) box(inox,x+s*.345,.03,.107,.015,2.01,.035);
  }
  for(const x of [-5.39,4.80]) box('stone:#635650',x,0,-.18,1.98,3.45,.42);
  box(black,-.31,2.034,-.085,8.25,1.416,.5);
  box('#850316',-.04,2.574,.172,7.61,.737,.028);
  for(const [x,fa,en,color] of [[-2.16,'','Bursa Kebap Evi','#a9eaff'],[2.02,'رستوران ترکیه ای بورسا','','#fff4d8']]) {
    sign(x+.022,2.925,.192,3.12,.47,fa,en,'transparent','#300e12');
    sign(x,2.96,.222,3.12,.47,fa,en,'transparent',color);
  }
  for(const [i,r,c] of [[0,.307,black],[1,.293,blue],[2,.269,'#326491'],[3,.258,blue],[4,.205,lamp]])
    oval(c,-.08,2.943,.192+i*.004,r,r,0,40);
  for(const s of [-1,1]) {
    const arc=t=>[-.08+s*.113*cos(t),2.946+.114*sin(t),.212];
    for(let i=1;i<7;i++) b.rod('#77414a',arc(i*PI/14),arc((i+1)*PI/14),.005,.005,5);
    b.rod('#77414a',[-.08,2.88,.212],[-.08+s*.11,2.88,.212],.004);
  }
  sign(-.08,2.939,.22,.21,.091,'','BKE','transparent','#603559');
  sign(-.825,3.142,.224,.117,.11,'','®','transparent','#c5f6ff');

  // The wide photographic strip and the small upright light box repeat long skewers and round plates.
  rect('#ded3c7',-.04,2.266,.168,7.62,.407);
  box(black,-3.53,1.05,-.094,.47,.984,.16);
  rect('glow:#3da8ec',-3.53,1.54,-.011,.427,.923);
  for(let i=0;i<23;i++) {
    const upright=i>=20, x=upright?-3.53:-3.66+i*.381, y=upright?1.245+(i-20)*.304:2.29, z=upright?-.007:.171;
    const long=[1,2,8,9,10,16,17,18].includes(i), angle=long ? .44 : .08;
    oval('#968574',x,y-.012,z,.183,long ? .067 : .121,angle);
    oval(i%5===1&&!long?'#433838':white,x,y,z+.002,.18,long ? .063 : .115,angle);
    oval(i<5?'#dca35b':'#804126',x,y,z+.004,.155,long ? .042 : .088,angle);
    for(let j=-2;j<=2;j++) oval(['#4d271b','#ce8746','#e7b45b'][(i+j+3)%3],x+j*.046,y+j*(long ? .021 : .005),z+.006,.021,long ? .03 : .053,-.32,8);
    if(!long) for(let j=-1;j<2;j++) oval(['#52742b',red,'#f3c84c'][j+1],x+j*.05,y+.047,z+.008,.026,.023,0,8);
    if(!upright) rect('#604538',x,2.104,z,.093+.018*(i%4),.012);
  }
  for(const x of [-2.33,1.48]) for(const y of [2.14,2.394]) rect('#dbb928',x,y,.18,.029,.119);

  // Four raised doors, small return, cooler plinth and swing gate. Each bevel catches a different light.
  function door(x,w,y,h) {
    box(white,x,y,-.365,w-.005,h,.73);
    const corners=(m,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*(w/2-m),y+h/2+v*(h/2-m),z]);
    const a=corners(.054,.002), d=corners(.125,.038);
    for(let k=0;k<4;k++) b.quad(['#c2b399',trim,'#fff9e7','#dbceb4'][k],a[k],a[(k+1)%4],d[(k+1)%4],d[k]);
    b.quad('#f6efdb',...d);
  }
  for(const [x,w] of [[-1.955,3.55],[1.405,1.79],[2.71,.78]]) {
    box(black,x,.008,-.4,w,.15,.69); b.floor('#695d50',x,.031,w,.115,.004);
  }
  for(let i=0;i<4;i++) door(-3.73+.8875*(i+.5),.8875,.15,.794);
  door(.695,.37,.15,.794); door(1.59,1.42,.15,.375); door(2.71,.755,.046,.986);
  for(const [x,w] of [[-1.955,3.56],[.695,.39]]) box('stone:#252329',x,.944,-.364,w,.096,.835);

  // Cold case: silver rails, backlighting, bands of cans and the white cartons on the top shelf.
  box(dark,1.59,.525,-.674,1.39,.747,.06);
  for(const x of [.908,2.272]) {
    box(inox,x,.525,-.022,.028,.747,.03); box('glass:#a0c9cd',x,.525,-.35,.012,.747,.62);
  }
  box('glass:#b3d6dc',1.59,.525,-.028,1.33,.75,.009);
  for(let j=0;j<4;j++) {
    const y=.526+.246*j;
    box(inox,1.59,y,-.344,1.384,.017,.64); box(blue,1.59,y-.012,-.48,1.26,.009,.028);
    if(j===3) break;
    for(let i=0;i<(j===2?6:17);i++) {
      const x=.985+i*.075, c=j===2?white:i<(j?9:6)?red:i<12?(j?'#da7534':'#098879'):i<14?'#779488':'#337daf';
      b.lathe(c,x,-.135,y+.017,[[.031,0],[.035,.012],[.035,.157],[.029,.17]],8);
      b.disc(inox,x,-.135,y+.187,.03,.03,.007,8);
      oval(j===2?dark:white,x,y+.119,-.099,.02,j===2 ? .017 : .009,.26,8);
    }
  }
  // Miniature standards on turned feet, flanking the cup of cutlery.
  for(const [x,s] of [[1,-1],[1.89,1]]) {
    b.lathe(inox,x,-.15,1.281,[[.045,0],[.045,.011],[.015,.026],[.008,.06]],10);
    b.rod(inox,[x,1.317,-.15],[x+s*.083,1.567,-.15],.005);
    const p=(u,v)=>[x+s*(.08-.057*v-.129*u),1.565-.137*v-.079*u,-.15+.056*u];
    if(s<0) ['#178152',white,red].forEach((c,i)=>b.quad(c,p(0,i/3),p(1,i/3),p(1,(i+1)/3),p(0,(i+1)/3)));
    else {
      b.quad(red,p(0,0),p(1,0),p(1,1),p(0,1));
      oval(white,x,1.467,-.111,.031,.031); oval(red,x-.01,1.473,-.108,.026,.026); oval(white,x-.043,1.453,-.092,.009,.009);
    }
  }
  b.disc(trim,1.44,-.32,1.281,.049,.049,.098);
  for(let i=-4;i<=4;i++) b.rod(i%2?inox:red,[1.44,1.345,-.32],[1.44+i*.013,1.463-.004*Math.abs(i),-.32],.005);
  b.lathe('metal:#b37c41',1.235,-.52,1.28,[[.085,0],[.106,.108],[.09,.12],[.106,.13],[.052,.172],[.02,.185],[.02,.216],[0,.22]],16);

  // Service alcove: tiled cook line, extractor, vertical spit and the tall stacks of flat takeaway cartons.
  box('plaster:#efece4',-.3,2.42,-1.44,7.44,1.03,2.32);
  box('tile:#c0c8ce',-2,0,-2.548,4.1,2.42,.11); box('brick:#a45a39',1.58,0,-2.548,3.06,2.42,.11);
  for(const x of [-3.88,3.18]) box('brick:#985132',x,0,-1.44,.14,2.42,2.1);
  for(let i=-3;i<4;i++) box(lamp,i,2.408,-1.51,.155,.018,.155);
  box(dark,-2.91,0,-2.05,1.78,.924,.855); box(inox,-2.91,.924,-2.05,1.78,.065,.906);
  box(black,-2.91,1.78,-2.19,1.79,.366,.552); box(inox,-2.91,2.019,-1.947,1.796,.401,1.079);
  for(let j=0;j<24;j++) box(dark,-3.75+.073*j,1.79,-1.91,.034,.22,.037);
  box(inox,-3.625,.989,-1.902,.29,.88,.39); box(dark,-3.265,1.018,-2.116,.43,.839,.11);
  for(let i=0;i<9;i++) box('#7a4233',-3.265,1.097+i*.082,-2.044,.37,.043,.033);
  b.disc('metal:#99734a',-2.345,-2.13,1.012,.107,.107,.104);
  b.rod(inox,[-3.29,.989,-1.77],[-3.29,1.947,-1.77],.011);
  b.lathe('#854e32',-3.29,-1.77,1.12,[[.071,0],[.132,.48],[.127,.534],[.015,.56]],14);
  for(let j=0;j<13;j++) box(black,-2.97+j*.068,.99,-2.02,.024,.021,.633);
  for(let j=0;j<5;j++) oval(black,-2.94+.186*j,.895,-1.616,.034,.034);
  for(let i=0;i<4;i++) {
    const x=-2.03+.493*i;
    box(inox,x,0,-1.382,.022,2.284,.026);
    if(i===3) break;
    for(let j=0;j<3;j++) {
      const y=.851+j*.467;
      box(dark,x+.247,y,-1.617,.49,.032,.5);
      for(let k=0;k<7-(i+j)%3;k++) {
        const h=y+.032+k*.061;
        box('#b59566',x+.247,h,-1.609,.453,.053,.434); box('#75533d',x+.247,h+.043,-1.386,.453,.011,.018);
      }
    }
  }
  box(black,-.68,1.04,-.247,.31,.028,.184); box(dark,-.68,1.066,-.26,.055,.168,.075);
  box(black,-.68,1.124,-.243,.327,.236,.055); rect('#303239',-.68,1.242,-.214,.288,.2);
  box(trim,-1.104,1.04,-.083,.219,.31,.015);
  for(let i=0;i<6;i++) rect(dark,-1.104,1.073+.045*i,-.073,.176,.01);
  for(const x of [-2.4,-1.718]) b.floor(white,x,-.218,.593,.382,1.042);

  // Black circular shelf over the back bench, with little pyramids of portion cups.
  box(inox,1.752,0,-2.064,2.667,.943,.782);
  for(const x of [1.777,3.025]) box(black,x,.943,-2.128,.035,1.177,.39);
  for(const y of [1.277,1.667,2.086]) box(black,2.401,y,-2.128,1.248,.035,.39);
  const ring=t=>[2.4+.371*cos(t),1.67+.371*sin(t),-1.903];
  for(let i=0;i<28;i++) b.rod(black,ring(i*PI/14),ring((i+1)*PI/14),.015,.015,5);
  for(const [x,y] of [[1.995,1.312],[2.398,1.312],[2.814,1.312],[2.112,1.702],[2.692,1.702]])
    for(let j=0;j<3;j++) for(let k=0;k<3-j;k++) {
      const u=x+(k-1+j/2)*.079, h=y+j*.071;
      b.lathe(white,u,-2.014,h,[[.025,0],[.036,.068]],7);
      b.disc(j%2?'#639366':'#8c567c',u,-2.014,h+.064,.038,.038,.007,7);
    }
  box(inox,3.056,.945,-1.093,.138,1.242,.976);
  for(let j=0;j<5;j++) for(let k=0;k<5;k++) b.rod([red,'#368259','#29262a'][j%3],[2.99,2.05-j*.147,-1.42+k*.153],[2.955,2.05-j*.147,-1.42+k*.153],.02,.024,7);
}
