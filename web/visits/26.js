// OSM search.gz (2222,-10983); scene.pack garden edges and NW villa footprint.
// https://en.wikipedia.org/wiki/Iranian_Art_Museum_Garden — collection and 1931 house.
// https://fa.wikipedia.org/wiki/باغ_موزه_هنر_ایرانی — columns, roof and watercourses.
// Original studies of six monuments; display scales, paths and planting are interpretive.
const sides = [-1, 1];
const plinths = [[0,0,1.86,1.86], [5.5,0,2.52,1.24], [-5.3,0,1.26,1.26],
  [-6.4,-11,1.08,1.08], [0,27,2.65,2.1]];
const lamps = [[-8.6,4.8], [8.6,4.8], [-15,10.8], [17,10.8], [-3,23], [3,23]];
export const site = {
  name: 'Iranian Art Museum Garden', fa: 'باغ‌موزه هنر ایرانی', kind: 'museum', tour: 'Arts',
  x: 2222, z: -10983, angle: 0.49, arrival: [0.85,9.7,-0.025],
  caption: 'Elahieh · Count the 33 arches of miniature Si-o-se-pol below the turquoise dome of Soltaniyeh',
  aliases: 'Bagh Museum of Iranian Art Bagh Mozeh Honar Irani Sepahbod Elahiyeh باغ موزه هنر ایرانی باغ سپهبد حسابی',
  extent: [-47, -35, 35, 44],
  lots: [[-36.3,-21.5,10.5,9]],
  solids: [...plinths, [-36.3,-21.5,10,8.5], [0,4.85,5.8,1.78], [0,18.5,1.45,5.5],
    [32,5.6,0.6,0.6], [32,11.4,0.6,0.6], ...sides.map(s => [s*6.86,4.8,0.8,1.5]),
    ...lamps.map(([x,z]) => [x,z,0.16,0.16])],
};

function soltaniyeh(b) {
  b.disc('brick',0,0,0.62,1.56,1.56,1.97,8);
  for (const y of [0.72,1.92,2.52]) b.disc('stoneRose',0,0,y,1.61,1.61,0.08,8);
  for (let i=0; i<8; i++) {
    const a=i*Math.PI/4, x=1.48*Math.sin(a), z=1.48*Math.cos(a);
    b.lathe('stoneRose',x,z,2.48,[[0.13,0],[0.09,0.67],[0.12,0.72],[0.12,0.78]],8);
    b.lathe('teal',x,z,3.26,[[0.12,0],[0.075,0.055],[0,0.19]],8);
    const c=Math.cos(a+Math.PI/8), s=Math.sin(a+Math.PI/8);
    // One tall iwan and a triplet of pointed gallery openings on each face.
    for (const [u,y,w,h] of [[0,0.8,0.45,1.08],[-0.36,2,0.15,0.47],[0,2,0.15,0.47],[0.36,2,0.15,0.47]]) {
      for (const [key,r,d] of [['ivory',1,1.448],['teal',0.87,1.455],['umber',0.72,1.463]]) {
        const p=(j,k)=>[d*s+(u+j*w*r)*c,y+k*h*r,d*c-(u+j*w*r)*s];
        b.quad(key,p(-1,0),p(1,0),p(1,0.61),p(-1,0.61));
        for (const t of sides) b.quad(key,p(0,0.61),p(t,0.61),p(0.82*t,0.8),p(0,1));
      }
    }
  }
  b.disc('cobalt',0,0,2.6,1.37,1.37,0.14,24);
  b.lathe('azure',0,0,2.74,[[1.32,0],[1.3,0.38],[1.19,0.79],[0.96,1.14],
    [0.64,1.45],[0.21,1.72],[0,1.84]],48,1,0.023);
  b.lathe('honey',0,0,4.51,[[0.11,0],[0.04,0.1],[0.07,0.16],[0,0.32]],8);
}

function azadi(b) {
  // Four splayed feet close first across the short vault, then over the main arch.
  // Height, outer and inner radii in elevation, outer and inner half-depths.
  const sections = [[0,2.29,1.13,1,0.39],[0.34,1.94,1.05,0.87,0.32],
    [0.72,1.56,0.91,0.74,0.18],[1.04,1.29,0.74,0.63,0],[1.31,1.1,0.52,0.55,0],
    [1.52,0.99,0.26,0.49,0],[1.64,0.94,0,0.47,0],[1.95,0.86,0,0.44,0],
    [2.4,0.81,0,0.43,0],[2.95,0.82,0,0.46,0],[3.32,0.89,0,0.51,0]];
  for (const s of sides) for (const t of sides) {
    for (let j=1; j<sections.length; j++) {
      const p=(i,u,v)=>{
        const [h,a,r,d,k]=sections[i];
        return [5.5+s*(r+u*(a-r)),0.62+h,t*(k+v*(d-k))];
      };
      const strip=(key,u,v,w,d)=>b.quad(key,p(j-1,u,v),p(j-1,w,d),p(j,w,d),p(j,u,v));
      strip('carved',0,1,1,1);
      strip('ivory',1,1,1,0);
      if (j<=3) strip('steel',1,0,0,0);
      if (j<=6) strip('azure',0,0,0,1);
      for (const u of [0.09,0.36,0.69]) strip(u===0.09?'teal':'steel',u,1.009,u+0.022,1.009);
    }
    for (let k=0;k<4;k++) b.box('slate',5.5+s*(0.1+k*0.19),3.61,t*0.49,0.085,0.21,0.06);
  }
  b.box('ivory',5.5,3.94,0,1.79,0.07,1.04);
  b.lathe('teal',5.5,0,4.01,[[0.45,0],[0.32,0.09],[0,0.15]],16);
}

function bridge(b) {
  b.box('carved',0,0.03,4.8,11.6,0.26,3.5);
  b.floor('poolTile',0,4.8,11.3,3.2,0.305,2.5);
  for (const s of sides) {
    b.box('teal',0,0.28,4.8+s*1.67,11.6,0.11,0.16);
    b.box('teal',5.72*s,0.28,4.8,0.16,0.11,3.2);
  }
  // The waterways are open through the full depth of all thirty-three spans.
  const arch=[[-0.12,0.455],[-0.09,0.525],[0,0.587],[0.09,0.525],[0.12,0.455]];
  for (let i=-16; i<=16; i++) {
    const x=0.32*i;
    b.box('stoneRose',x-0.16,0.29,4.8,0.08,0.34,0.74);
    for (let j=1;j<arch.length;j++) {
      const p=(k,s,y=arch[k][1])=>[x+arch[k][0],y,4.8+s*0.32];
      b.quad('earth',p(j-1,-1),p(j-1,1),p(j,1),p(j,-1));
      for (const s of sides) b.quad('brick',p(j-1,s),p(j,s),p(j,s,0.63),p(j-1,s,0.63));
    }
    for (const s of sides) for (const u of [-0.08,0.08]) {
      const p=(a,y)=>[x+u+a,y,4.8+s*0.327];
      b.quad('umber',p(-0.049,0.67),p(0.049,0.67),p(0.049,0.776),p(-0.049,0.776));
      b.quad('umber',p(-0.049,0.776),p(0.049,0.776),p(0.01,0.82),p(-0.01,0.82));
    }
  }
  b.box('stoneRose',5.28,0.29,4.8,0.08,0.34,0.74);
  b.box('ivory',0,0.63,4.8,10.7,0.035,0.73);
  b.box('stoneRose',0,0.665,4.8,10.64,0.17,0.64);
  b.box('brick',0,0.835,4.8,10.7,0.038,0.68);
  for (const s of sides) b.box('brick',s*5.42,0.29,4.8,0.22,0.64,0.89);
}

function towers(b) {
  // Gonbad-e Qabus: ten projecting brick fins and two inscription belts.
  b.lathe('brick',-5.3,0,0.62,[[0.99,0],[0.83,3.32]],20,1,0.26);
  for (const y of [1.09,3.67]) {
    const r=1.02-(y-0.62)*0.05;
    b.lathe('earth',-5.3,0,y,[[r,0],[r,0.11]],20,1,0.26);
  }
  b.disc('stoneRose',-5.3,0,3.94,0.86,0.86,0.1,20);
  b.lathe('earth',-5.3,0,4.04,[[0.86,0],[0,1.18]],20);
  // Milad's observation basket, dark glazing, aerial and beacon.
  b.lathe('carved',-6.4,-11,0.62,[[0.44,0],[0.23,0.49],[0.13,3.7],[0.53,4.11]],12,1,0.19);
  b.disc('slate',-6.4,-11,4.73,0.54,0.54,0.37,12);
  for (const y of [4.73,4.93,5.1]) b.disc('steel',-6.4,-11,y,0.57,0.57,0.045,12);
  b.lathe('ivory',-6.4,-11,5.14,[[0.46,0],[0.12,0.26],[0.038,1.82]],12);
  b.disc('goldLight',-6.4,-11,6.96,0.056,0.056,0.09,6);
}

function chehelSotoun(b) {
  b.box('carved',0,0,18.5,2.9,0.31,11);
  b.floor('poolTile',0,18.5,2.55,10.65,0.33,2);
  for (const z of [14.5,18.5,22.5]) {
    b.disc('goldLight',0,z,0.32,0.13,0.13,0.075,10);
    b.ring('spray',0,z,0.344,0.92,0.92,0.02,20);
    for (const s of sides) for (const k of sides) {
      const arc=t=>[0.59*s*t,0.36+2.6*t*(1-t),z+0.59*k*t];
      for (let j=0;j<6;j++) b.rod('spray',arc(j/6),arc((j+1)/6),0.019,0.022,4);
    }
  }
  b.box('stoneRose',0,0.62,28,4.5,1.66,1.67);
  for (let i=-3;i<=3;i++) {
    b.box('teal',i*0.6,0.78,27.15,0.46,1.18,0.08);
    b.box('honey',i*0.6,1.69,27.1,0.31,0.14,0.04);
  }
  for (const z of [25.38,26.06,26.74]) for (let i=0;i<6;i++) {
    const x=(i-2.5)*0.72;
    b.lathe('earth',x,z,0.62,[[0.085,0],[0.047,0.14],[0.036,1.41],[0.1,1.5]],6);
  }
  b.box('umber',0,2.12,26.1,4.18,0.13,2.09);
  b.box('honey',0,2.25,26.1,4.08,0.035,2.09);
  b.box('earth',0,2.28,28,4.76,0.12,1.87);
}

function villa(b) {
  const x=-36.3;
  b.box('carved',x,-0.3,-21.5,20,1.03,17);
  b.box('brick',x,0.71,-22.8,19.4,7.92,14.4);
  for (const y of [0.94,4.68,8.45]) b.box('ivory',x,y,-22.8,19.64,0.19,14.62);
  for (const y of [1.32,5.16]) {
    for (let i=-3;i<=3;i++) {
      const u=x+i*2.7;
      b.box('umber',u,y,-15.58,1.73,2.83,0.15);
      b.box('glass',u,y+0.12,-15.48,1.5,2.58,0.09);
      b.box('ivory',u,y+0.12,-15.4,0.08,2.6,0.09);
      b.box('ivory',u,y+2,-15.4,1.56,0.08,0.09);
    }
    for (const s of sides) for (let j=-2;j<=2;j++) {
      b.box('ivory',x+9.74*s,y,-22.8+j*2.65,0.14,2.83,1.61);
      b.box('slate',x+9.82*s,y+0.14,-22.8+j*2.65,0.09,2.55,1.32);
    }
  }
  for (let i=0;i<8;i++) b.lathe('white',x+(i-3.5)*2.65,-13.68,0.73,
    [[0.43,0],[0.43,0.32],[0.29,0.45],[0.23,7.44],[0.42,7.62],[0.42,7.9]],10);
  b.box('ivory',x,8.62,-21.5,20.86,0.44,17.92);
  b.box('slate',x,9.06,-21.5,21.4,0.2,18.4);
  for (const s of sides) {
    b.quad('slate',[x-10.7,9.26,-21.5+9.2*s],[x+10.7,9.26,-21.5+9.2*s],
      [x+3,11.85,-21.5+0.15*s],[x-3,11.85,-21.5+0.15*s]);
    b.quad('metal',[x+10.7*s,9.26,-30.7],[x+10.7*s,9.26,-12.3],
      [x+3*s,11.85,-21.35],[x+3*s,11.85,-21.65]);
  }
  b.box('metal',x,11.85,-21.5,6.05,0.13,0.32);
}

export function draw(b, sign) {
  // Paved circuit from the Hesabi side gate, with a second walk down the rill.
  for (let i=0;i<12;i++) {
    const x=-35.25+i*6.1;
    b.floor('pavers',x,8.5,6.1,4,0.088,3);
    for (const s of sides) b.floor('stoneRose',x,8.5+s*1.88,6.1,0.12,0.103);
  }
  for (const [x,z,w,d] of [[0,0.5,20,12],[-36.3,-3.3,4,19.6],
    [-6.4,-9,5,7],[0,20.5,10,20]]) b.floor('pavers',x,z,w,d,0.088,3);
  for (const [x,z,a,d] of plinths) {
    b.box('patina',x,0,z,2*a-0.1,0.48,2*d-0.1);
    b.box('goldLight',x,0.48,z,2*a-0.08,0.036,2*d-0.08);
    b.box('carved',x,0.516,z,2*a,0.104,2*d);
  }
  soltaniyeh(b);
  azadi(b);
  towers(b);
  bridge(b);
  chehelSotoun(b);
  villa(b);
  b.box('bronze',0,0.085,6.52,2.53,0.68,0.22);
  sign(0,0.43,6.65,2.4,0.51,site.fa,site.name,'#133837','#ffe6ab',0);
  b.box('bronze',0,0.44,1.84,1.69,0.5,0.13);
  sign(0,0.7,1.93,1.58,0.33,'گنبد سلطانیه','Soltaniyeh Dome','#4b2417','#ffebc1',0);
  for (const s of sides) {
    b.disc('brick',s*6.86,4.8,0.065,0.89,1.66,0.17,16);
    b.flowerBed(s*6.86,4.8,0.8,1.57,s>0?'honey':'rose');
    for (let j=0;j<7;j++) {
      b.tree(s*(11.7+0.7*Math.sin(5*j)),j*9-19,10+j%4,'plane');
      b.tree(s*(23+j%2*4),j*11-29,12+2*Math.cos(j),'cedar');
      b.tree(s*(6+j*0.17),13+j*3,6+j%3,'cypress');
      b.tree(31,8.5+s*(5.2+j*4.4),6+j%4,'cypress');
    }
    for (const x of [3.3,9]) b.tree(s*x,-7,7.5,'cypress');
    for (let j=0;j<9;j++) b.tree(s*(3+j*1.26),-5.95,1.03,'hedge');
    b.box('brick',32,-0.2,8.5+s*2.9,1.13,4.51,1.13);
    b.box('carved',32,4.31,8.5+s*2.9,1.36,0.23,1.36);
  }
  b.box('earth',32,3.21,8.5,1.04,1.1,5.1);
  sign(32.55,3.77,8.5,4.55,1,site.fa,site.name,'#133837','#ffe6ab',Math.PI/2);
  for (const [x,z] of lamps) {
    b.lathe('iron',x,z,0,[[0.17,0],[0.16,0.31],[0.06,0.48],[0.05,2.53],[0.17,2.7]],8);
    b.disc('light',x,z,2.7,0.17,0.17,0.41,6);
    b.lathe('bronze',x,z,3.11,[[0.28,0],[0.06,0.18],[0,0.29]],8);
    b.floor('lampPool',x,z,7,7,0.125);
  }
}
