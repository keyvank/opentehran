// Balad, Rosha, Dezashib: poi_photo-856514 (aisle, 25 Feb 2022), poi_photo-856513 (lighting beyond).
export const section = {
  title: 'Rosha Home · open sales floor by the kilims',
  fa: 'سالن فروش روشا هوم کنار گلیم‌ها',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/51f310d5786c467da214a9b8d2774647-ei_1645813777200.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2ffb507d9b9a4f118c7e0b57f48995a6-ei_1645813769850.jpg'
  ],
  observed: 'On the grey tiled floor, low pallets of folded rugs face stepped white displays of gilt dishes. An open white rack carries ceramics below cushions. Beyond the sling chairs a timber sideboard backs onto the screened ROSHA HOME till.',
  estimated: 'Scaled from the rack and standing figures. Weaves, glazed ware and the luminous emblem are simplified. The far end and the continuation of the pendant display past the till are compressed.',
  camera: [3.7, 1.55, 5.24], target: [-.39, .62, 0]
};

export function draw(b, sign) {
  const box = b.box.bind(b), rod = b.rod.bind(b), floor = b.floor.bind(b);
  const chalk = 'metal:#f2eee3', bone = 'plaster:#e7e0d3', black = 'metal:#242020', gold = 'metal:#d3a154';
  const oak = 'wood:#b67d50', ash = 'wood:#dcad79', walnut = 'wood:#684434', warm = 'glow:#fff1d5';
  const wool = ['#b54734','#23202b','#f4ddaf','#3d807d','#d39646','#803534','#273c4c','#cca68e'].map(c => 'fabric:' + c);
  const shadow = (x,z,w,d) => {
    floor('stone:#978d80',x,z,w+.14,d+.12,.003);
    floor('stone:#756e66',x,z,w,d,.005);
  };
  box('stone:#817b76',2.1,-.12,-2,9.6,.118,16.8);
  for (let i=0;i<12;i++) for (let j=0;j<21;j++)
    floor(['stone:#c1b9ae','stone:#bdb5a8','stone:#c6bdb0'][(i*7+j*j+i*j)%3],-.0-2.3+i*.8,6-j*.8,.796,.796,0);
  box('plaster:#484442',-2.77,0,-2,.14,3.7,16.8);
  box('plaster:#645952',2.1,0,-10.47,9.6,3.7,.14);
  box(black,2.1,3.65,-2,9.6,.1,16.8);
  for (let i=0;i<105;i++) box('wood:#966e54',2.1,3.5,6.32-i*.16,9.6,.15,.049);
  for (const x of [-2.32,-.06,2.58,5.25]) {
    box(black,x,3.46,-2,.086,.04,16.8);
    for (let i=0;i<9;i++) {
      const z=5.56-i*1.83;
      b.disc(black,x,z,3.31,.055,.055,.15,8);
      b.disc(warm,x,z,3.305,.047,.047,.009,8);
    }
  }

  // Border lozenges are woven in the YZ plane on the wall and the XZ plane on the stack.
  function diamond(k,x,y,z,w,h,wall=false) {
    const p=(u,v)=>wall?[x,y+v,z+u]:[x+u,y,z+v];
    b.quad(k,p(-w,0),p(0,h),p(w,0),p(0,-h));
  }
  for (const [z,w,y,h] of [[3.31,1.21,.84,2.47],[2.06,.93,1.32,2],[-3.06,1.48,.81,2.42]]) {
    rod(chalk,[-2.615,y+h,z-w/2-.05],[-2.615,y+h,z+w/2+.05],.014);
    box(wool[0],-2.61,y,z,.021,h,w);
    box(wool[1],-2.595,y+.038,z,.012,h-.076,w-.075);
    box(wool[0],-2.586,y+.16,z,.01,h-.32,w-.32);
    for (const s of [-1,1]) {
      for (let j=0;j<15;j++) {
        const v=y+.105+j*(h-.21)/14, u=z+s*(w/2-.095);
        diamond(wool[2],-2.576,v,u,.047,.063,true);
        diamond(wool[j%2?0:4],-2.573,v,u,.028,.039,true);
      }
      for (let j=-4;j<=4;j++) diamond(wool[2],-2.576,y+h/2+s*(h/2-.1),z+j*(w-.35)/9,.037,.048,true);
    }
    if (w>1) for (const j of [-1,0,1]) {
      for (const [i,c] of [2,6,4,0,1].entries())
        diamond(wool[c],-2.577+i*.003,y+h/2+j*.59,z,(j?.32:.51)*(1-.18*i),(j?.28:.4)*(1-.18*i),true);
    }
    for (let i=0;i<36;i++) box(wool[2],-2.61,y-.031,z+w*(i-17.5)/36,.009,.032,w/44);
  }
  // Fire equipment cabinet between hangings.
  box('metal:#343331',-2.63,0,.32,.14,2.51,1.05);
  box('metal:#504e49',-2.55,.14,.32,.04,1.78,.9);
  box(chalk,-2.548,1.9,.32,.066,.059,.91);
  for (const z of [.14,.39]) {
    box(chalk,-2.677,2.97,z,.05,.27,.249);
    box('#a02c24',-2.648,2.982,z,.01,.247,.223);
    box(chalk,-2.64,3.04,z,.011,.13,.06);
    box(chalk,-2.64,3.17,z-.02,.012,.022,.1);
  }
  for (const [x,z,w,d] of [[.7,2.62,2.22,1.63],[-2.23,1.86,.8,1.05]]) {
    shadow(x,z,w,d);
    for (const j of [-1,0,1]) {
      const u=x+j*(w/2-.073);
      box(ash,u,.006,z,.145,.024,d);
      for (const s of [-1,0,1]) box(oak,u,.03,z+s*(d/2-.08),.139,.091,.159);
    }
    for (let i=0;i<8;i++) box(ash,x,.121,z+(i-3.5)*d/8,w,.025,d/8-.017);
    const t=w>1?.026:.048;
    for (const [i,c] of [4,5,1,3,2,6,2,5,0].entries())
      box(wool[c],x+.012*Math.sin(2*i),.146+t*i,z,w-i*.014,t,d-i*.012);
  }
  // Rust field, dark stepped flowers and the multicolour folded piece over its right half.
  for (let i=0;i<3;i++) for (let j=0;j<5;j++) {
    const x=-.13+.293*i, z=2.04+.287*j;
    for (const [l,c] of [2,1,4,0].entries()) {
      const r=[.122,.107,.068,.047][l];
      diamond(wool[c],x,.381+l*.0015,z,r,r);
      if (l<2) for (const s of [-1,1]) diamond(wool[c],x+s*.059,.381+l*.0015,z,r*.55,r*.57);
    }
  }
  box(wool[4],1.151,.38,2.635,1.12,.025,1.36);
  for (let i=0;i<24;i++) for (let j=0;j<39;j++)
    diamond(wool[(i*3+j*5+(i*j%7))%8],.616+i*.045+(j%2)*.021,.407,1.98+j*.034,.0224,.0339);
  for (let i=0;i<62;i++) {
    const x=-.36+i*.034;
    b.quad(wool[i%2?2:1],[x-.017,.19,3.431],[x,.214,3.431],[x+.017,.19,3.431],[x,.166,3.431]);
  }
  b.lathe('wood:#724a34',-2.27,.97,0,[[.2,0],[.263,.42],[.27,.49]],12);
  b.lathe('metal:#37552d',-2.27,.97,.45,[[.268,0],[.294,.2],[.276,.2],[.246,.02]],12);
  b.ball(wool[6],-2.27,.656,.97,.26,.115,.15,8);

  // A walk-around six-tier rack. Separate outer, lip and inside profiles on the bowls.
  const glaze=['#e8e1d0','#d98983','#194847','#29436b','#f5b52d','#68b9ad','#79392a'];
  function bowl(x,y,z,r,c,gilt=false) {
    b.lathe(c,x,z,y,[[r*.54,0],[r*.83,r*.24],[r,r*.73],[r*.89,r*.73],[r*.69,r*.25],[0,r*.18]],10);
    if (gilt) b.lathe(gold,x,z,y,[[r*.987,r*.675],[r*1.006,r*.744],[r*.88,r*.744]],10);
  }
  shadow(-1.39,0,1.33,.94);
  for (const x of [-2.04,-.74]) for (const z of [-.46,0,.46]) box(chalk,x,.006,z,.022,2.385,.022);
  for (const z of [-.46,.46]) box(chalk,-1.39,2.37,z,1.28,.021,.022);
  for (const x of [-2.04,-.74]) box(chalk,x,2.37,0,.022,.021,.9);
  for (const [j,y] of [.05,.435,.813,1.17,1.54,1.93].entries()) {
    box(chalk,-1.39,y-.025,0,1.31,.025,.928);
    if (j<5) for (let i=0;i<8;i++) {
      const x=-1.87+(i%4)*.32,z=i<4?.251:-.21;
      bowl(x,y,z,.104+.018*((i*2+j)%3),glaze[(i+2*j+j*i)%7],(i+j)%5===0);
      if (!(i%3)) box(bone,x,y+.015,z+.117,.042,.024,.004);
    }
  }
  for (const [i,c] of [6,3,0,5,2].entries()) {
    const x=-1.91+.26*i, p=(v,u)=>[x+v*.119,2.14+u*.205,.16+u*.035];
    for (const s of [-1,1]) {
      const m=[x,2.14,.16+.114*s];
      b.quad(wool[c],p(-1,-1),p(1,-1),p(1,1),m);
      b.quad(wool[c],p(1,1),p(-1,1),p(-1,-1),m);
    }
  }
  // Timber sling chair from behind, its turned side table and a lighter chair on wire skids.
  shadow(-.26,-1.46,.76,.8);
  for (const s of [-1,1]) {
    const x=-.26+s*.36;
    for (const [a,h,z,k] of [[-1.07,0,-1.84,.64],[-1.88,0,-1.06,1],[-1.81,.59,-1.23,.59],[-1.77,.25,-1.13,.25]])
      rod(walnut,[x,h,a],[x,k,z],.029,.025,7);
    const u=.19+s*.312;
    for (const [a,h,z,k] of [[-3.66,0,-2.94,0],[-2.94,0,-3.18,.43],[-3.18,.43,-3.78,.77],[-3.78,.77,-3.66,0]])
      rod(black,[u,h,a],[u,k,z],.012,.012,5);
  }
  const leather='fabric:#49322c';
  box(leather,-.26,.352,-1.61,.69,.085,.54);
  b.quad(leather,[-.6,.39,-1.48],[.08,.39,-1.48],[.08,.924,-1.081],[-.6,.924,-1.081]);
  for (const [z,y] of [[-1.081,.924],[-1.44,.45],[-1.18,.235]]) rod(walnut,[-.62,y,z],[.1,y,z],.027);
  b.quad(walnut,[-.12,.43,-3.18],[.5,.43,-3.18],[.5,.77,-3.78],[-.12,.77,-3.78]);
  box(wool[6],.19,.416,-3.26,.59,.056,.5);
  b.lathe(ash,-1.14,-1.31,0,[[.14,0],[.14,.085],[.087,.17],[.113,.26],[.071,.35],[.144,.411]],9);
  b.disc(oak,-1.14,-1.31,.41,.243,.243,.034,14);
  // Freestanding stepped plinths at the other side of the aisle.
  for (const [x,z,h] of [[3.33,.41,.43],[2.48,-.64,.35],[3.32,-.64,.58],[2.86,-1.7,.74],[3.7,-1.7,.48]]) {
    shadow(x,z,.8,1.03);
    box(bone,x,.009,z,.8,h-.009,1.03);
    for (const s of [-1,1]) {
      bowl(x+s*.188,h,z+.25,.153,s===1?'#e4d8c5':'#b3382a',true);
      for (let i=0;i<5;i++) b.disc(i%2?gold:chalk,x+s*.188,z-.206,h+.018*i,.16,.16,.018,10);
    }
  }

  // Till canopy, inset strip and side screen, with console on the public face.
  box(bone,-2.61,0,-7.42,.18,3.13,5.85);
  box(bone,-1.12,2.85,-7.42,3.12,.31,5.85);
  box(warm,-.46,2.836,-7.42,.081,.017,5.23);
  for (const z of [-5.13,-9.6]) b.ball(black,-1.19,2.83,z,.065,.09,.065,8);
  box(bone,-1.21,0,-4.65,2.65,1.43,.133);
  box('stone:#292323',-.25,0,-6.47,.74,1.06,3.5);
  for (const z of [-5.53,-6.99]) {
    box(black,-.31,1.06,z,.067,.2,.11);
    box(black,-.31,1.195,z,.069,.29,.45);
    b.disc('#d9b672',.76,z,.003,.17,.17,.005,16);
  }
  const ice='glow:#b8eeff';
  for (const [a,h,u,v] of [[-.35,.51,-.47,.07],[-.47,.07,.29,.21],[-.12,.142,.27,.033],[-.03,.438,.374,.582],[-.04,.45,.008,.684],[.008,.684,.13,.47]])
    rod(ice,[-2.48,1.74+h,-7.16-a],[-2.48,1.74+v,-7.16-u],.083,.076,8);
  sign(-2.478,1.553,-7.16,1.19,.19,'','ROSHA HOME','transparent','#cbecff',Math.PI/2);
  shadow(-1.24,-4.284,1.78,.53);
  box(walnut,-1.24,.088,-4.284,1.78,.831,.53);
  for (const s of [-1,1]) box(oak,-1.24+s*.658,.215,-4.002,.441,.686,.041);
  for (let i=-1;i<=1;i++) box(ash,-1.24+i*.293,.329,-4.003,.282,.242,.043);
  for (const [i,c] of [4,5,3].entries()) b.lathe(glaze[c],-1.99+.145*i,-4.23,.919,[[.05,0],[.06,.122],[.021,.169],[.021,.216]],9);
  // A through-view past the register to the dark open shelving and pendant samples.
  for (let i=0;i<=4;i++) box(black,.34+i*.507,0,-8.71,.024,2.41,.4);
  for (let i=0;i<5;i++) {
    box(walnut,1.354,.08+i*.51,-8.71,2.032,.024,.4);
    bowl(.59+i%4*.507,.104+i*.51,-8.71,.14,glaze[i]);
  }
  for (const [i,c] of [gold,black,chalk,walnut,black,gold].entries()) {
    const x=2.1+i*.49,z=-6.1+i%2*.5,y=2.07+(i*3%5)*.11;
    rod(black,[x,y+.24,z],[x,3.5,z],.008);
    b.lathe(c,x,z,y,[[.16,0],[.12,.18],[.05,.25],[.023,.32]],12);
    b.disc(warm,x,z,y+.002,.151,.151,.008,12);
  }
}
