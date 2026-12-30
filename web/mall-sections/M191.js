export const section = {
  title: 'Tirajeh 2 · East Tehran street frontage', fa: 'نمای خیابانی تیراژه ۲ در شرق تهران',
  photos: [
    // Balad, Tirajeh 2 (6IQSwag0LcGhui): poi_photo-283696, 283701, 283700, 257708, 256961.
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a3588d9cad6b45fe8acded72f60b1548.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-ea30ab494d864285ae46d0eb6cb8ec2e.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a4f2412686ef4f82b581ffa0bd98a309.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-835e65adf18c4cdb895d57934a1c575f.heic',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5d4d6ccb6e284ee69c263f03767067a9.heic'
  ],
  observed: 'Three bays of point-fixed glass project from terracotta wings. Above the orange lettering, a strip of clerestory windows sits in front of a cut-out in the dark louvres. Note the silver fins and X-bracing on the right, and the large framed screen on the left.',
  estimated: 'Proportions scaled from the doors and pedestrians. Projection depth, louvre spacing, planting and paving are approximate. The display is shown blank as in the oblique views; the model stops just behind the frontage.',
  camera: [1.2, 2.45, 35], target: [0, 12.35, -1.2]
};

// Paired outlines of the built-up orange lettering, in a rectified 960-unit elevation.
function emblem(b) {
  function ribbon(...sections) {
    let last;
    for (const [u,v,w,h] of sections) {
      const p = (x,y,z) => [(x-480)/32,24.2-y*.029,z];
      const a=p(u,v,.41), c=p(w,h,.41), d=p(u,v,.11), e=p(w,h,.11);
      if (last) {
        const [l,r,s,t] = last;
        b.quad('glow:#ff853b',l,r,c,a);
        b.quad('#91431f',l,a,d,s); b.quad('#803620',r,c,e,t);
      } else b.quad('#864120',a,c,e,d);
      last=[a,c,d,e];
    }
    b.quad('#864120',last[0],last[1],last[3],last[2]);
  }
  for (const [x,y,w] of [[655,40,47],[572,155,49],[465,39,57],[487,15,28]])
    ribbon([x,y,x+w,y],[x-8,y+18,x+w-8,y+18]);
  ribbon([549,21,578,21],[522,75,553,76],[506,104,535,108],[486,131,511,135],[463,154,486,151],[463,154,468,155]);
  ribbon([566,77,592,77],[544,111,569,125],[520,139,545,151],[494,159,520,166],[465,177,492,177],[465,177,469,179]);
  for (const x of [0,54]) ribbon([589+x,81,567+x,99],[572+x,112,561+x,119],[579+x,118,572+x,132],[589+x,117,589+x,137],[600+x,107,608+x,131],[614+x,78,629+x,110],[614+x,78,643+x,78]);
  ribbon([458,38,458,57],[421,46,418,69],[393,59,398,78],[365,80,378,95],[346,104,359,116],[336,130,349,137],[337,152,348,154],[346,172,355,166],[364,182,368,172],[386,181,383,169],[415,171,405,157],[444,151,430,138],[475,121,451,114],[506,76,477,76]);
  ribbon([371,90,359,107],[383,110,371,125],[399,115,390,135],[415,111,414,132],[429,99,436,120],[430,85,450,102],[423,74,451,82],[409,68,435,58]);
  ribbon([322,44,389,44],[317,57,383,57]);
  for (const x of [0,19]) ribbon([336+x,54,352+x,54],[315+x,78,329+x,82],[301+x,105,315+x,105]);
  ribbon([298,102,337,102],[292,114,330,114]);
}

export function draw(b,sign) {
  const box=b.box.bind(b), dark='metal:#252b34', edge='metal:#b9c3c4', ice='metal:#b4d2d7';
  const panel=(m,x,y,z,w,h)=>b.quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const stone='stone:#dbc9b3', iron='metal:#29272a', lamp='glow:#fff1c8', sides=[-1,1];
  // Set-back wings, recessed mechanical bay and the open slot across the crown.
  box('brick:#b26c48',0,0,-8.6,68,15.6,5);
  box('stone:#b9aa96',0,0,-6.06,68,1.05,.17);
  box('#6e4536',0,15.33,-6,68,.27,.25);
  for(let i=-16;i<=16;i++) panel('#905436',i*2,1.05,-6.08,.035,14.3);
  for (const [x,y,w,h] of [[-18.5,15.6,27,17.6],[13.5,15.6,17,17.6],[0,15.6,10,9],[0,31.35,10,1.85]])
    box('#1c242c',x,y,-8.9,w,h,4.4);
  for(let i=-19;i<=13;i++) if(Math.abs(i)>2) box(dark,i*1.65,15.6,-6.45,.115,17.6,.55);
  for(let i=0;i<38;i++) {
    const y=15.65+i*.46;
    for(const [a,c] of y>24.5&&y<31.3 ? [[-32,-5],[5,22]] : [[-32,22]]) {
      b.quad('metal:#49545d',[a,y,-5.64],[c,y,-5.64],[c,y+.3,-6.64],[a,y+.3,-6.64]);
      panel('metal:#78858a',(a+c)/2,y-.048,-5.64,c-a,.05);
    }
  }
  box('concrete:#d7cdbf',-33,15.6,-8.5,2.1,17.55,5.1);
  for(let i=0;i<10;i++) box(edge,-33,33.15+i*.165,-7.65,2,.095,2.9);
  box('metal:#646673',27,15.6,-9.6,10,15.8,3);
  for(let i=0;i<=6;i++) box(edge,22+i*1.5,15.6,-8,.14,15.8,.22);
  for(let i=0;i<4;i++) {
    box(edge,27,15.65+i*3.86,-7.7,10,.26,.45);
    for(const s of sides) b.rod('metal:#959694',[27.1-1.6*s,15.9+i*3.86,-7.6],[27.1+1.6*s,19.5+i*3.86,-7.6],.17,.17,4);
  }
  for(let i=0;i<5;i++) box(edge,29+i*.78,15.6,-7.12,.34,17,1.8);
  box(dark,30.55,32.6,-7.1,3.8,.24,2.2);
  box('#72412c',-24.8,4,-6,12.95,8.35,.27);
  box(edge,-24.8,4.35,-5.74,12.9,8.3,.57);
  box('#232329',-24.8,4.99,-5.45,11.65,7.03,.12);
  for(const x of [-21,20]) {
    for(const s of sides) b.quad(s<0?'#ab3534':'#147450',[x+1.58*s,13.89,-5.85],[x+.69*s,14.78,-5.85],[x+.96*s,13.89,-5.85],[x+.69*s,13,-5.85]);
    for(const s of sides) box('#146c4a',x+s*.43,13.25,-5.88,.29,1.28,.2);
    box('#146c4a',x,13.75,-5.88,.92,.28,.2);
  }
  sign(-26.05,14.35,-5.86,7,1.52,'','Hyperstar','transparent','#087650');
  sign(-24.9,13.21,-5.86,4.5,1.03,'','market','transparent','#a5342c');
  sign(26.65,14.35,-5.86,9.3,1.75,'هایپراستار','','transparent','#087650');
  sign(24.4,13.11,-5.86,4.5,1.2,'مارکت','','transparent','#a5342c');
  sign(20.8,10.48,-5.86,6,3,'فودکورت','Food Court','transparent','#ffc847');
  sign(26.23,10.48,-5.86,4.75,3,'سینما','Cinema','transparent','#a32527');

  // Suspended fascia, clerestory and the long, fine baseline under the logotype.
  box(dark,0,17,-3.08,30.1,7.2,6.32);
  for(let i=0;i<12;i++) box('metal:#666674',0,17.04+i*.6,-3.05,30.15,.565,6.34);
  box('metal:#9ca6a8',0,24.2,-3.3,29.3,1.5,5.85);
  for(let i=-5;i<=5;i++) panel(i%3?'#d4d3c4':'#839195',i*2.64,24.24,-.35,2.55,1.31);
  box(edge,0,25.55,-3.32,29.8,.23,6.28);
  emblem(b);
  const copper='metal:#e59b69';
  box(copper,1.1,17.82,.21,10.8,.087,.15);
  for (const [x,h] of [[-4.28,.33],[-3.72,.38],[-3.35,.51],[.84,.32],[1.35,.49],[4.95,.49],[5.45,.53],[6.02,.37],[6.5,.37]])
    box(copper,x,17.82,.21,.095,h,.15);
  for(const x of [.84,6.02]) box(copper,x+.24,18.14,.21,.54,.08,.15);
  for(const x of [-3.88,-3.65,1.31,5.45]) box(copper,x,17.58,.21,.1,.11,.15);
  b.rod(copper,[4.96,17.88,.22],[4.52,18.25,.22],.066,.066,5);

  // Recessed gallery edges showing through the three-storey glass lantern.
  box('#223139',0,.52,-5.93,30,16.5,.22);
  for (const y of [5.74,11.36,16.97]) {
    box(ice,0,y-.61,-.37,29.83,.65,.59);
    box('metal:#92b0b8',0,y-.82,-4.76,29.9,.8,2.4);
    box('metal:#4a6571',0,y-.9,-4.75,29.8,.12,2.45);
    box(lamp,0,y-.77,-3.5,22,.046,.09);
    for (let x=-12;x<=12;x+=3) box('#778991',x,y-.62,-3.1,.35,.55,5.2);
    if(y<16) {
      box('glass:#80aaa8',0,y,-3.63,29,.97,.04);
      box(edge,0,y+.95,-3.63,29,.066,.074);
    }
  }
  for(const s of sides) {
    for (const x of [6.32,14.7]) box(ice,s*x,.52,-.41,.63,16.5,.63);
    for(const y of [5.74,11.36,16.97]) box(ice,s*14.68,y-.61,-3,.58,.64,6);
    for(let i=0;i<=4;i++) box(edge,s*14.99,.52,-1.5*i,.055,16.5,.045);
    box('glass:#728da1',s*15,.52,-3,.01,16.49,6);
    for(let j=0;j<5;j++) box(edge,5.4*s,.58+j*.55,-.21,1.24,.069,.17);
  }
  for(let i=0;i<19;i++) {
    const x=(i-9)*30/19;
    for(let j=0;j<6;j++) {
      const y=.52+2.75*j;
      if(j===0&&Math.abs(x)<6.1) continue;
      panel(j>3?'glass:#549bc7':'glass:#7bbbc7',x,y,-.01,1.576,2.74);
      panel('metal:#7c9fa7',x-.79,y,.012,.024,2.75);
      panel('#719097',x,y,.013,1.58,.031);
      if(j&&i) for(const t of sides) for(const u of sides)
        panel(edge,x-.79+t*.108,y+u*.104-.035,.027,.07,.07);
    }
  }
  box(ice,0,3.15,-.15,12.5,.46,.35);
  for(let i=-6;i<=6;i++) box(edge,i,.53,-.26,.072,2.63,.18);
  panel('glass:#416373',0,.55,-.2,12,2.59);
  for(const s of sides) box(edge,s*.12,1.28,-.06,.044,.88,.13);
  plaza(b,box,stone,iron,edge,lamp);
}

function plaza(b,box,stone,iron,edge,lamp) {
  box('tile:#c9c1b6',0,-.17,10,84,.17,42);
  box(stone,0,0,-2.36,16,.52,9.36);
  for(let i=0;i<4;i++) box('stone:#cbbcb0',0,i*.13,2.48+(3-i)*.37,17.8-i*.33,.13,.38);
  for(const z of [15.4,15.65,21.8]) for(let i=-20;i<20;i++) {
    const p=(j,d)=>[j*2,.011,z-.008*j*j+d];
    b.quad('stone:#97786c',p(i,.16),p(i+1,.16),p(i+1,0),p(i,0));
  }
  for(const s of [-1,1]) {
    box(stone,s*11.54,0,-3.03,7.1,.52,6.06);
    b.quad(stone,[8*s,.52,0],[16*s,.01,0],[16*s,.01,2.25],[8*s,.52,2.25]);
    for(let i=0;i<7;i++) box(edge,s*(8+i*1.33),.52-i*.085,2.2,.055,.94,.055);
    b.rod(edge,[8*s,1.45,2.2],[16*s,.94,2.2],.043);
    for(let i=0;i<4;i++) {
      const x=s*(9.6+i*.54),z=4.2+i*3.25;
      b.lathe(iron,x,z,0,[[.28,0],[.24,.13],[.15,.23],[.075,.65],[.043,3.48],[.16,3.58]],8);
      b.lathe(lamp,x,z,3.58,[[.12,0],[.25,.37],[.21,.43]],6);
      b.lathe(iron,x,z,4,[[.29,0],[.23,.09],[.04,.18],[0,.26]],6);
    }
    box(stone,s*18.7,0,5.8,9.6,.45,7.5);
    box('#48542b',s*18.7,.45,5.8,9.3,.12,7.16);
    for(let i=0;i<9;i++) {
      const x=s*(14.9+i),z=4.3+(i*3%5),h=1+(i*7%5)*.51;
      b.ball(i%2?'#53692e':'#758c55',x,.55+h*.48,z,.94,h*.57,.93,8);
      b.ball(i%3?'#78933f':'#a2a446',x,.83,8.75,.85,.58,.73,7);
    }
    b.rod('wood:#594233',[15.4*s,.53,7],[15.4*s,2.6,7],.115,.067);
    b.ball('#526f2c',15.4*s,2.89,7,1.4,1.19,1.47,9);
    for(const z of [10.4,12.1]) box(edge,13*s,0,z,.62,.44,.11);
    for(let i=0;i<5;i++) {
      box('wood:#b9804c',s*(12.74+i*.114),.44,11.25,.103,.057,2.22);
      box('wood:#c58d55',s*(13.27+.019*i),.57+i*.093,11.25,.05,.083,2.22);
    }
    b.disc(iron,12.68*s,9.46,.17,.29,.29,.72,12);
    for(let i=0;i<12;i++) {
      const t=i*Math.PI/6;
      box('wood:#d2a16b',12.68*s+.292*Math.sin(t),.19,9.46+.292*Math.cos(t),.115,.65,.115);
    }
  }
}
