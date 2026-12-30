// Balad poi_photo-2815512: the view back across the yard at the glass hall.
// 2815513: checks and seating; 2815514/2815511: earlier gate. 3983006–8:
// Hall One gallery, replacement gateway and courtyard coffee counter.
export const venue = {
  name: 'Homa Theater', fa: 'تماشاخانه هما',
  photos: ['https://balad.ir/p/1D31iquTGNx3Fr/gallery'],
  observed: 'Homa, No. 1 Ziba off Neauphle-le-Château, Tehran: the place pin is within 10 m, with تماشاخانه هما on both gates. Tiwall /p/oldwomen3 also places the glass hall in this courtyard. Ten-light steel gable, folding doors, gathered curtains, checked floor, tree and easel, roped queue posts, wall painting, lanterns and coloured casements above the yard.',
  estimated: 'The walk turns back towards the glass hall. Compressed court and inferred alignment of the wings, stairs, gate and café from separate views. Combines the daylight pavilion with the later gate and counter. Roof grid, portable benches, planting and unseen outer walls approximate; mural and playbill simplified. Upper rooms not modelled.',
  width: 12, depth: 15, entry: 4.18,
  eye: [-5.1, -12.98, 0.082], aim: [-2.16, -8.35],
  solids: [
    [-1.59,-0.13,4.41,0.13], [5.77,-0.13,0.23,0.13], [2.77,-0.48,0.21,0.24], [5.61,-0.48,0.21,0.24],
    [-5.87,-7.5,0.13,7.5], [5.91,-7.5,0.09,7.5], [0,-14.88,6,0.12], [-5,-3.45,0.74,3.2],
    [-0.75,-0.65,3.56,0.07], [-4.25,-4.5,0.06,3.85], [2.75,-4.5,0.06,3.85],
    [-3.9,-8.35,0.35,0.06], [0.37,-8.41,2.44,0.13], [-3.47,-3.65,0.72,2.22],
    [2.58,-9.12,0.38,0.76], [1.84,-9.92,0.58,0.4], [0.59,-9.22,0.46,0.55],
    [3.15,-13.93,2.56,0.85], [-0.42,-11.72,0.23,0.23],
  ],
};

const steel = 'metal:#3c3942', black = 'metal:#24202a', pane = 'glass:#92a3ae';
const white = 'plaster:#f3eadd', pine = 'wood:#cf995f', lamp = 'glow:#ffdf9a';
const { sin, cos, PI } = Math;

function lantern(b, x, y, z, alongX = false) {
  b.box(black,x-(alongX ? 0.1 : 0),y-0.09,z+(alongX ? 0 : 0.1),alongX ? 0.2 : 0.035,0.04,alongX ? 0.035 : 0.2);
  b.lathe(black,x,z,y,[[0,-0.17],[0.033,-0.08],[0.069,-0.055],[0.066,-0.03]],6);
  b.lathe(lamp,x,z,y,[[0.064,-0.03],[0.089,0.14]],6);
  b.lathe(black,x,z,y,[[0.096,0.13],[0.108,0.16],[0.026,0.225],[0,0.285]],6);
  for (let i=0;i<6;i++) {
    const u=cos(i*PI/3), v=sin(i*PI/3);
    b.rod(black,[x+u*0.066,y-0.04,z+v*0.066],[x+u*0.092,y+0.14,z+v*0.092],0.006,0.006,4);
  }
}

function gate(b, sign) {
  b.box(white,-1.59,0,-0.13,8.82,6.85,0.26);
  b.box(white,5.77,0,-0.13,0.46,3.12,0.26);
  b.box(white,4.18,2.4,-0.14,2.72,0.27,0.24);
  for (const x of [2.82,5.54]) {
    b.box(steel,x,0,-0.16,0.044,2.4,0.14);
    const a=x<4 ? 2.85 : 5.51;
    b.lathe('stone:#b0aaa0',a,-0.48,0,[[0.112,0],[0.16,0.31],[0.17,0.33],[0.17,0.36],[0,0.36]],10);
    b.disc('wood:#534337',a,-0.48,0.36,0.028,0.028,0.36,6);
    for(let i=0;i<8;i++) b.ball(i%2?'#34553a':'#49683d',a+0.05*cos(i*4),0.66+i*0.102,-0.48+0.05*sin(i*4),0.15-i*0.009,0.24,0.14-i*0.008,6);
  }
  for(let i=0;i<25;i++) b.box(steel,2.48+i*0.14,2.67,-0.15,0.019,1.43,0.019);
  b.box(black,4.13,2.65,-0.048,3.72,1.36,0.109);
  b.box('metal:#727986',4.13,2.67,0.017,3.68,1.29,0.034);
  b.box(black,4.14,4.02,-0.16,0.12,0.1,0.22);
  sign(5.17,3.51,0.053,1.14,0.29,'تماشاخانه','','transparent','#f4ffff');
  sign(5.17,3.145,0.053,1.16,0.44,'هما','','transparent','#ff1967');
  // Two roundels and the interlaced bent tubes on the illuminated fascia.
  const ice='glow:#d7faff', pink='glow:#ff165a';
  function tube(key, points, r, z) {
    points.slice(1).forEach(([x,y],i)=>b.rod(key,[...points[i],z+0.039],[x,y,z+0.039],r,r,5));
  }
  tube(pink,[[3.64,3.7],[3.77,3.57],[4.25,3.36],[4.31,3.29],[4.19,3.23],[3.78,3.16],[3.98,3.48],[3.7,2.81]],0.035,0.037);
  tube(ice,[[3.68,3.885],[3.49,3.745],[3.42,3.59],[3.43,3.41],[3.54,3.23],[3.83,2.98],[3.93,2.77],[3.63,2.77],[3.69,2.84]],0.027,0.069);
  for(const y of [3.05,3.58]) tube(ice,Array.from({length:17},(_,i)=>[2.81+0.195*cos(i*PI/8),y+0.195*sin(i*PI/8)]),0.014,0.029);
  tube(ice,[[2.7,3.11],[2.76,3.01],[2.85,3.01],[2.93,3.11],[2.7,3.11]],0.017,0.029);
  tube(ice,[[2.69,2.97],[2.93,2.97]],0.015,0.029);
  tube(ice,[[2.7,3.64],[2.79,3.52],[2.89,3.57],[2.93,3.64],[2.7,3.64]],0.02,0.029);
}

function hall(b) {
  const front=-8.35, back=-0.65, crest=x=>4.35-0.34*Math.abs(x+0.75);
  b.box('stone:#c4b8aa',-0.75,-0.035,-4.7,7.16,0.047,8.26);
  b.floor('stone:#ede9dd',-0.75,-4.5,7,7.7,0.016);
  for(let j=0;j<22;j++) for(let i=j%2;i<20;i+=2)
    b.floor('stone:#27232a',-4.075+i*0.35,-8.175+j*0.35,0.349,0.349,0.02);
  for(const x of [-4.25,2.75]) {
    b.quad(pane,[x,0,front],[x,0,back],[x,3.145,back],[x,3.145,front]);
    b.quad('glass:#c7c7bf',[x,3.16,front],[x,3.16,back],[-0.75,4.35,back],[-0.75,4.35,front]);
    for(let i=1;i<11;i++) b.box(steel,x,0.04,front+i*0.7,0.055,3.12,0.043);
    for(const y of [0.025,2.24,3.07]) b.box(steel,x,y,-4.5,0.082,0.09,7.68);
    for(let i=0;i<=11;i++) {
      const z=front+i*0.7;
      b.rod(i===0||i===11?steel:'metal:#b4ad9e',[x,3.116,z],[-0.75,4.306,z],i===0?0.094:0.036,i===0?0.094:0.036,4);
    }
    b.box('metal:#aca89d',(x-0.75)/2,3.68,-4.5,0.04,0.05,7.68);
    for(const z of [-6.95,-3.45]) {
      b.rod('metal:#b4ad9e',[x,3.1,z],[-0.75,3.1,z],0.032,0.032,4);
      b.rod('metal:#b4ad9e',[(x-0.75)/2,3.68,z],[-0.75,3.1,z],0.024,0.024,4);
      for(const u of [0.8,1.8,2.8]) {
        const a=x+(x<0?u:-u);
        b.disc(black,a,z,2.96,0.062,0.062,0.14,8);
        b.disc(lamp,a,z,2.953,0.047,0.047,0.012,8);
      }
    }
  }
  b.box(steel,-0.75,4.303,-4.5,0.14,0.09,7.92);
  for(const z of [front,back]) {
    b.box(steel,-0.75,2.222,z,7.08,0.099,0.088);
    for(let i=0;i<=10;i++) {
      const x=-4.25+0.7*i, end=i===0||i===10, sill=z===front && i===2 ? 2.26 : 0.02;
      b.box(steel,x,sill,z,end?0.107:0.055,crest(x)-sill-0.035,end?0.113:0.071);
      if(i===10) continue;
      b.quad(pane,[x,2.27,z],[x+0.7,2.27,z],[x+0.7,crest(x+0.7),z],[x,crest(x),z]);
      if(z===front && (i===1 || i===2 || i===8)) continue;
      b.quad(pane,[x,0.04,z],[x+0.7,0.04,z],[x+0.7,2.26,z],[x,2.26,z]);
      for(const h of [0.026,0.768]) b.box(steel,x+0.35,h,z,0.696,0.078,0.064);
      if(z===front && [0,4,5].includes(i)) {
        const a=x+(i===5?0.028:0.672);
        b.box(black,a,1.01,z-0.066,0.035,0.14,0.046);
        b.box(black,a+(i===5?0.05:-0.05),1.116,z-0.097,0.13,0.02,0.022);
      }
    }
    // Narrow horizontal light just under the ridge.
    b.box(steel,-0.75,3.4,z,1.39,0.04,0.063);
  }
  // Folded leaves project from one jamb, the other is closed against a navy curtain.
  for(const y of [0.065,0.81,2.18])
    b.rod(steel,[-2.15,y,front],[-1.485,y,front-0.205],0.049,0.049,4);
  b.box(steel,-1.485,0.04,front-0.205,0.055,2.18,0.075);
  b.quad(pane,[-2.15,0.07,front],[-1.485,0.07,front-0.205],[-1.485,2.18,front-0.205],[-2.15,2.18,front]);
  function drape(x,w,z,h,red=false) {
    const p=(i,y)=>[x+i*w/24,y,z+0.034*cos(i*PI)];
    for(let i=0;i<24;i++) b.quad(red?'fabric:#a71932':i%2?'fabric:#191d32':'fabric:#30324a',p(i,0.037),p(i+1,0.037),p(i+1,h),p(i,h));
  }
  drape(-2.31,0.36,-8.25,2.27); drape(1.33,0.74,-8.26,2.27);
  b.box(steel,-0.75,3.073,-0.86,3.49,0.043,0.071);
  for(const x of [-2.42,0.92]) b.box(steel,x,3.11,-0.86,0.023,0.624,0.023);
  for(const x of [-2.4,0.06]) { drape(x,0.87,-0.86,3.08); drape(x+0.17,0.36,-0.95,3.07,true); }
  // Raked portable seating beside the checks, open underneath.
  for(let i=0;i<3;i++) {
    const x=-2.99-i*0.49, h=0.44+i*0.31;
    for(const z of [-5.73,-3.65,-1.57]) {
      for(const a of [-0.145,0.145]) b.box(black,x+a,0.02,z,0.031,h,0.037);
      b.box(black,x,h-0.025,z,0.36,0.044,0.04);
    }
    for(const a of [-0.089,0.089]) b.box('wood:#9e683d',x+a,h,-3.65,0.168,0.041,4.29);
  }
}

// Recessed segmental heads, coloured lights either side of two pale blinds.
function casement(b,z,y,h) {
  const red='wood:#8b423a', sash='wood:#e5ded2', t=y+h;
  b.box(red,-5.725,y,z,0.036,h,1.22);
  b.box(sash,-5.697,y,z,0.03,h,1.088);
  b.box('stone:#ede7df',-5.65,y-0.058,z,0.19,0.059,1.29);
  const glass=['#734035','#18363a','#312333','#835536'];
  for(let j=0;j<4;j++) {
    const a=z+0.259*(j-1.5);
    for(let i=0;i<4;i++) b.box(glass[(i+5*j)%4],-5.679,[y+0.04,y+0.315,t-0.575,t-0.268][i],a,0.01,0.244,0.23);
  }
  for(const s of [-1,1]) {
    b.box('fabric:#bcb5aa',-5.67,y+0.585,z+s*0.257,0.018,h-1.206,0.479);
    const u=z+s*0.257;
    b.quad(pane,[-5.65,y,u-0.25],[-5.65,t,u-0.25],[-5.65,t,u+0.25],[-5.65,y,u+0.25]);
  }
  b.box(sash,-5.652,y,z,0.055,h,0.046);
  for(let i=0;i<10;i++) {
    const edge=(u,k)=>[-5.7,t+k+0.108*(1-u*u),z+u*0.61], a=(i-5)/5, c=a+0.2;
    b.quad(sash,[-5.7,t-0.013,z+a*0.61],[-5.7,t-0.013,z+c*0.61],edge(c,-0.01),edge(a,-0.01));
    b.quad(red,edge(a,-0.01),edge(c,-0.01),edge(c,0.053),edge(a,0.053));
  }
  lantern(b,-5.52,t+0.317,z,true);
}

function wings(b,sign) {
  b.box(white,-5.87,0,-7.51,0.26,6.47,14.5);
  b.box(white,5.91,0,-7.51,0.18,3.54,14.5);
  b.box(white,0,0,-14.88,12,5.6,0.24);
  for(const y of [2.78,6.44]) b.box('stone:#e5ddcd',-5.79,y,-7.51,0.37,0.07,14.46);
  for(const z of [-7.87,-10.51,-13.15]) { casement(b,z,0.125,1.91); casement(b,z,3.14,2.44); }
  b.rod('metal:#c7c1af',[-5.635,0,-14.33],[-5.635,6.4,-14.33],0.045);
  // Narrow upper landing and striped, timber-lined cover of Hall One.
  b.box(steel,-5.063,2.77,-1.23,1.319,0.11,1.88);
  b.box(black,-5.72,2.885,-1.25,0.08,2.18,1.18);
  for(let i=0;i<16;i++) b.box(steel,-5.064,i*0.18+0.129,-5.735+0.23*i,1.06,0.052,0.239);
  for(const x of [-5.59,-4.54]) {
    for(const h of [0.05,0.98]) b.rod(black,[x,h,-5.84],[x,h+2.88,-2.16],h===0.05?0.065:0.03);
    for(let i=0;i<5;i++) b.box(black,x,0.72*i+0.05,-5.84+0.92*i,0.041,0.945,0.041);
  }
  for(const y of [3.32,3.85]) b.box(steel,-4.474,y,-1.25,0.053,0.045,1.85);
  b.box(pine,-5.029,5.246,-1.315,1.407,0.075,2.069);
  for(let i=0;i<30;i++) {
    const x=-5.74+i*0.0475, drop=0.134+0.028*sin(i*1.07);
    b.box(i%2?'fabric:#a43832':'fabric:#fff1ce',x+0.02375,5.32-drop,-2.37,0.0475,drop,0.025);
  }
  b.box(steel,-4.487,2.88,-0.37,0.044,2.37,0.044);
  b.box(black,-4.77,4.6,-2.27,0.762,0.348,0.044);
  b.box(steel,-5.07,4.782,-2.27,1.354,0.027,0.027);
  sign(-4.77,4.77,-2.301,0.685,0.241,'سالن یک','','transparent','#f7f0dc',PI);
  lantern(b,-5.52,4.326,-2.065,true);
  // Framed bills between the stair foot and the first window.
  b.box(pine,-5.703,0.86,-6.49,0.08,1.38,1.859);
  for(let i=0;i<3;i++) {
    const z=-7.085+0.597*i;
    b.box(['#932d36','#302731','#332937'][i],-5.644,0.931,z,0.049,1.232,0.561);
    for(let j=0;j<3;j++) {
      const u=z+0.126*(j-1), y=1.415+0.119*cos(j*5+i*2);
      b.quad(i===1?'#ac3f44':'#e6d5bd',[-5.614,y,u-0.068],[-5.614,y+0.368,u-0.021],[-5.614,y+0.419,u+0.082],[-5.614,y+0.103,u+0.065]);
      b.box('#ead7be',-5.614,1.033+j*0.056,z,0.01,0.024,0.449-j*0.059);
    }
  }
  // Round light and entrance of the lower return beyond the three bays.
  b.box('wood:#805645',-4.11,0,-14.689,1.56,2.356,0.134);
  for(const x of [-4.47,-3.75]) b.box('#3e3639',x,0.092,-14.597,0.638,2.183,0.077);
  b.rod('wood:#b59e89',[-4.11,3.314,-14.74],[-4.11,3.314,-14.646],0.473,0.473,18);
  b.rod('#493f42',[-4.11,3.314,-14.641],[-4.11,3.314,-14.621],0.422,0.422,18);
  b.box(pine,-4.11,2.885,-14.61,0.142,0.85,0.038);
  lantern(b,-4.11,4.049,-14.494);
  b.box('wood:#885844',-1.674,1.395,-14.68,1.14,2.311,0.124);
  b.box('#3d3843',-1.674,1.46,-14.606,0.981,2.181,0.044);
  b.box(pine,-1.674,1.425,-14.553,0.052,2.247,0.046);
  lantern(b,-1.674,4.049,-14.494);
  for(const x of [1.73,4.58]) {
    b.box('plaster:#85392e',x,3.06,-14.72,2.09,1.55,0.09);
    b.box('wood:#ebe2cd',x,3.062,-14.65,1.95,1.472,0.08);
    for(let j=0;j<6;j++) for(const y of [3.136,4.164])
      b.box('#302b2f',x+(j-2.5)*0.313,y,-14.6,0.281,0.298,0.013);
    b.box('#bcb7aa',x,3.48,-14.58,1.83,0.638,0.03);
    lantern(b,x,4.93,-14.43);
  }
  // The large, muted portrait on the return above the glass roof.
  let layer=0;
  function paint(c, ...uv) {
    const d=-0.272-0.0015*layer++;
    b.quad('plaster:#'+c,...[0,2,4,6].map(i=>[-1.41-3.28*uv[i]/100,6.56-3.21*uv[i+1]/100,d]));
  }
  paint('443845',0,0,100,0,100,100,0,100);
  paint('953f41',3,62,34,41,95,96,0,100);
  paint('b0514e',9,66,21,51,60,78,43,89);
  paint('b15b51',39,99,77,70,100,78,100,100);
  paint('9f4943',89,34,98,73,81,75,71,39);
  paint('bdb29a',26,19,44,5,50,73,15,51);
  paint('e0cba6',40,6,56,4,64,15,27,22);
  paint('65554f',27,22,44,16,57,99,33,66);
  paint('c6b89a',27,24,44,34,53,98,37,67);
  paint('e2bfa5',41,16,59,12,66,23,42,37);
  paint('e7c7ae',41,28,64,22,57,44,47,45);
  paint('f6dcc0',48,17,60,14,57,32,51,35);
  for(const u of [45,57]) paint('564244',u,24,u+3,23,u+5,24,u+2,25);
  paint('984f4d',51,38,61,36,59,38,55,39);
  paint('f1d2b7',58,35,66,28,80,29,79,34);
  paint('dcc1a7',76,29,81,29,89,37,80,40);
  paint('d6c498',77,41,90,35,92,37,79,43);
}

function court(b,sign) {
  // Broken joints in the pale flags outside the smooth threshold.
  const flag=(i,j)=>[-6+i*0.75+(i%16?0.087*sin(i+6*j):0),0.004,-j*0.75+(j%20?0.093*cos(7*i+j):0)];
  for(let i=0;i<16;i++) for(let j=0;j<20;j++) {
    if(i>2&&i<11&&j<10&&j>0) continue;
    const points=[flag(i,j),flag(i+1,j),flag(i+1,j+1),flag(i,j+1)];
    for(const v of points) {
      v[0]+=(i*0.75-5.625-v[0])*0.017;
      v[2]+=(-j*0.75-0.375-v[2])*0.017;
    }
    b.quad(['stone:#c4bcb2','stone:#d2c8bc','stone:#cfc6bc','stone:#bcb3a8'][(i*3+j*j+i*j)%4],...points);
  }
  b.box('plaster:#294865',2.58,0,-9.12,0.76,1.997,1.52);
  b.rod('metal:#78362e',[2.129,2.18,-9.982],[3.046,1.995,-9.982],0.044,0.044,4);
  b.quad('metal:#543539',[2.13,2.18,-9.98],[3.045,1.998,-9.98],[3.045,1.998,-8.32],[2.13,2.18,-8.32]);
  b.quad(black,[2.15,1.99,-9.887],[3.01,1.99,-9.887],[3.01,2,-9.887],[2.15,2.18,-9.887]);
  lantern(b,2.039,1.757,-9.60,true);

  // Polished posts nested together, their two burgundy velvet ropes slack.
  for(let i=0;i<6;i++) {
    const x=1.42+i*0.139, z=i%2?-9.72:-10.071;
    b.lathe('metal:#d4d8db',x,z,0.005,[[0.126,0],[0.126,0.016],[0.065,0.045],[0.036,0.068],[0.018,0.108],[0.018,0.928],[0.032,0.942],[0.032,0.959],[0.021,0.966],[0.039,1.004],[0.028,1.032],[0,1.044]],10);
    if(i===2||i===4) {
      const p=t=>[x-0.278*t,0.932-0.815*sin(PI*t),z];
      for(let j=0;j<8;j++) b.rod('fabric:#af1530',p(j/8),p((j+1)/8),0.018,0.018,5);
    }
  }
  // Playbill tipped towards the queue on a pine tripod.
  const q=(u,y,v=0)=>[0.53-0.538*u-0.843*v,y,-9.41+0.843*u-0.538*v];
  for(const s of [-1,1]) b.rod(pine,q(0.319*s,0.008,-0.015),q(0.054*s,1.52,-0.095),0.031,0.023,4);
  b.rod(pine,q(0,0.008,-0.42),q(0,1.49,-0.08),0.024,0.024,4);
  b.rod(pine,q(-0.334,0.5),q(0.334,0.5),0.034,0.034,4);
  b.quad('#302635',q(-0.32,0.526),q(0.32,0.526),q(0.32,1.456),q(-0.32,1.456));
  b.quad('#b58d69',q(-0.19,0.54,0.004),q(0.26,0.54,0.004),q(0.309,1.151,0.004),q(0.089,1.318,0.004));
  b.quad('#694a3d',q(-0.106,1.002,0.01),q(0.081,1.019,0.01),q(0.043,1.39,0.01),q(-0.145,1.293,0.01));
  b.quad('#d6b38b',q(0,1.088,0.013),q(0.106,1.117,0.013),q(0.102,1.353,0.013),q(0,1.385,0.013));
  for(let j=0;j<3;j++) b.rod('#fff3da',q(-0.267,0.602+j*0.03,0.017),q(0.224+0.027*j,0.602+j*0.03,0.017),0.005,0.005,4);
  sign(...q(0,0.801,0.023),0.63,0.162,'آواز می‌خوانند','','transparent','#fffdf5',-2.139);

  // Forked tree immediately behind the playbill. Dry drooping sprays.
  const bark='wood:#73564b', fork=[0.588,2.61,-8.978];
  b.rod(bark,[0.61,0,-8.91],fork,0.152,0.108,10);
  for(let j=0;j<5;j++) {
    const tip=[0.61+(j-2)*0.68,4.97+0.76*cos((j-2)*1.5),-9.31-0.67*sin(j*4)];
    b.rod(bark,fork,tip,0.061,0.025,7);
    for(let i=0;i<7;i++) {
      const a=i*4.68+j*2.7;
      const t=0.43+0.077*i, p=tip.map((v,k)=>v*t+fork[k]*(1-t));
      const r=[tip[0]+cos(a),tip[1]+0.72*sin(a*3.1),tip[2]+0.57*sin(a)];
      const s=[r[0]+0.45*cos(a),r[1]-0.36,r[2]+0.4*sin(a)];
      b.rod(bark,p,r,0.027,0.012,4); b.rod(bark,r,s,0.014,0.005,4);
      const end=[s[0]+0.116*cos(i),s[1]-0.42,s[2]+0.14*sin(a)];
      b.rod(bark,s,end,0.008,0.003,4);
      for(let k=0;k<9;k++) {
        const [x,y,z]=s.map((v,j)=>v+(end[j]-v)*k/9);
        const h=0.106+0.051*sin(3*a+5*k), u=h*cos(k*4+a), v=h*sin(k*4+a);
        b.quad(k%3?'#94814f':'#a26434',[x,y,z],[x+u*0.7,y-0.019,z+v*0.53],[x+u,y-h,z+v],[x+u*0.24,y-0.081,z+v*0.31]);
      }
    }
  }
}

function counter(b,sign) {
  const wine='wood:#783039', edge='wood:#923f43', chrome='metal:#bcbac1';
  b.box(wine,3.15,0,-13.41,5.08,1.04,0.598);
  b.box('stone:#393031',3.15,1.04,-13.41,5.14,0.054,0.655);
  for(let i=0;i<8;i++) {
    const x=0.934+i*0.633;
    for(const d of [-0.245,0.245]) b.box(edge,x+d,0.136,-13.09,0.046,0.766,0.044);
    for(const y of [0.136,0.86]) b.box(edge,x,y,-13.09,0.45,0.042,0.044);
  }
  b.box(steel,3.15,0,-14.635,5.11,2.733,0.215);
  b.box('glow:#ffdfae',3.15,1.051,-14.497,4.87,0.547,0.017);
  b.box(black,3.15,0.942,-14.319,5.04,0.103,0.417);
  b.box(black,3.15,1.61,-14.408,4.97,0.049,0.25);
  sign(2.82,1.983,-14.506,0.582,0.199,'','BURGER','transparent','#ffcf87');
  // Lit pastry case, stacked takeaway cups, hopper and espresso machine.
  b.box(pane,1.569,1.115,-13.4,1.588,0.299,0.464);
  for(const x of [0.774,2.364]) for(const z of [-13.155,-13.644]) b.box(chrome,x,1.1,z,0.018,0.333,0.018);
  b.box(chrome,1.57,1.1,-13.4,1.615,0.027,0.502);
  for(let i=0;i<4;i++) {
    const x=0.99+i*0.379;
    b.disc('#fff0d9',x,-13.38,1.129,0.143,0.144,0.021,10);
    b.disc(i%2?'#a23c33':'#a9673c',x,-13.38,1.15,0.117,0.111,0.068,10);
    b.disc('#efdbab',x,-13.38,1.218,0.119,0.112,0.017,10);
  }
  b.box(black,4.75,1.096,-13.45,0.85,0.465,0.45);
  b.box(chrome,4.75,1.35,-13.207,0.829,0.125,0.054);
  b.lathe(black,4.067,-13.418,1.095,[[0.112,0],[0.085,0.305],[0.037,0.34],[0.114,0.415],[0.139,0.637],[0,0.637]],12);
  for(let i=0;i<7;i++) b.lathe('#42322c',3.78,-13.299,1.094+i*0.026,[[0.037,0],[0.054,0.097],[0.057,0.105],[0.052,0.108]],8);

  b.box(pine,3.15,2.686,-12.985,5.417,0.18,0.079);
  b.box('wood:#a67142',3.15,2.845,-13.854,5.417,0.038,1.774);
  for(let i=0;i<21;i++) b.box(pine,0.51+0.264*i,2.743,-13.876,0.05,0.099,1.734);
  for(const x of [0.687,3.15,5.59]) {
    b.box(pine,x,1.095,-13.23,0.092,1.649,0.091);
    for(const d of [-1,1]) b.rod(pine,[x,2.365,-13.23],[x+0.306*d,2.732,-13.23],0.044,0.044,4);
  }
  for(let i=0;i<15;i++) {
    const x=0.903+i*0.316, z=-13.528-0.321*(i%2), y=2.286+0.127*sin(7*i), r=[0.06,0.031,0.075][i%3];
    b.box(black,x,y+0.068,z,0.009,2.77-y-0.068,0.009);
    b.disc(black,x,z,y+0.051,0.026,0.026,0.057,6);
    b.lathe(i%6===1?'glow:#e29aff':lamp,x,z,y,[[0,-0.096],[r,-0.028],[r*0.85,0.014],[0.02,0.054]],8);
  }
  // Sand-coloured canvas parasol with scalloped edge and a brass runner.
  b.disc(steel,-0.42,-11.72,0.009,0.232,0.232,0.042,10);
  b.rod(pine,[-0.42,0,-11.72],[-0.42,2.634,-11.72],0.036,0.03);
  const p=(u,r,y)=>[-0.42+r*cos(PI*u/4),y,-11.72+r*sin(PI*u/4)];
  for(let j=0;j<8;j++) {
    const a=p(j,1.48,2.126), c=p(j+1,1.48,2.126), m=p(j+0.5,1.377,2.168);
    b.rod(steel,p(j,0.02,2.081),p(j,0.797,2.357),0.012,0.012,4);
    b.rod(steel,p(j,0.016,2.566),a,0.012,0.012,4);
    b.quad('fabric:#c3b5a3',a,m,c,p(j,0,2.571));
  }
  b.disc('metal:#c49455',-0.42,-11.72,2.034,0.063,0.063,0.078,8);
}

export function draw(b, sign) {
  b.box('concrete:#978c84',0,-0.13,-7.5,12,0.13,15);
  gate(b,sign);
  wings(b,sign);
  hall(b);
  court(b,sign);
  counter(b,sign);
}
