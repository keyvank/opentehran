// https://www.openstreetmap.org/relation/15397322 — inside the eastern notch of the golf grounds.
// https://enghelabsportcomplex.ir/sport_places/?qn=7558110 — 13 holes, poppy banks, tree rows, pull carts.
// https://enghelabsportcomplex.ir/maps — practice apron and visitor pavilion are interpretations.
export const site = {
  name: 'Enghelab Golf Course', fa: 'زمین‌های گلف انقلاب', kind: 'stadium',
  x: -60, z: -9184, angle: 0.94, arrival: [0, 11, -0.038],
  caption: 'Practice green and clubhouse on the edge of Enghelab’s 13-hole course',
  aliases: 'Tehran Golf Club Enghelab Sports Complex باشگاه گلف انقلاب تهران زمین گلف پاتینگ گرین',
  extent: [-118, -83, 83, 72],
  lots: [[6, -22, 14, 10], [0, 0, 16, 11]],
  solids: [[-2, -24, 4, 5], [14, -24, 4, 5], [6, -27.5, 4, 1.5], [6, -23.6, 2.45, 0.54],
    [-2, -12, 1.25, 0.5], [14, -12, 1.25, 0.5], [-2.56, 6.96, 0.4, 0.38], [3.65, 5.84, 1, 0.15],
    [-7.6, -12, 1.23, 0.62], ...[-6, -2, 2, 10, 14, 18].map(x => [x, -15.1, 0.18, 0.18])],
};

const { sin, cos, PI } = Math;
const sides = [-1, 1];

function fairway(b) {
  // Cross sections follow the break between the two wooded fingers and the club buildings.
  const banks = [[-114,-70,-64], [-104,-80,-46], [-92,-79,-31], [-76,-72,-19], [-52,-58,1],
    [-32,-48,19], [-14,-35,31], [0,-33,38], [20,-33,55], [36,-37,65], [60,-32,71], [74,-18,48], [80,10,16]];
  let k = 0;
  for (let i = 1; i < banks.length; i++) {
    const [x,a,d] = banks[i-1], [u,e,f] = banks[i];
    const n = Math.ceil(Math.max(u-x, Math.abs(e-a), Math.abs(f-d)) / 5);
    const p = (t,j,h=0.078) => [x+(u-x)*t, h, (a+(e-a)*t)*(1-j/16)+(d+(f-d)*t)*j/16];
    for (let r = 0; r < n; r++, k++) {
      const t = r/n, v = (r+1)/n;
      for (let j = 0; j < 16; j++) {
        b.quad('leaf', p(t,j), p(t,j+1), p(v,j+1), p(v,j));
        if (k%2 && (x < -32 || x >= 36) && j >= 4 && j < 12)
          b.quad('clear', p(t,j,0.09), p(t,j+1,0.09), p(v,j+1,0.09), p(v,j,0.09));
      }
      for (const j of [0.7,15.3]) {
        const [tx,,tz] = p(t,j+0.54*sin(k*7));
        b.tree(tx,tz,7+2*cos(k)+k%5,k%4 ? 'plane' : 'cedar',0.08);
      }
    }
  }
  for (const s of sides) for (let i = 0; i < 7; i++)
    b.tree(6+s*(17+sin(i)), -25+i*2.7, 7+2*cos(i*4), 'cypress',0.08);
}

function putting(b) {
  // Lay the mower passes over the same small terrain facets as the turf.
  const p = (i,j,h=0.163,r=1) => {
    const a = i*PI/24, x = r*(1.15*cos(2*a) + j*1.94*sin(a)*(1+0.09*cos(4*a)));
    return [x-0.8,h,-1+7.25*r*cos(a)-x*0.09];
  };
  for (let i = 0; i < 24; i++) {
    for (let j = -5; j < 5; j++) {
      const pass = (key,h) => b.quad(key,p(i,j,h),p(i,j+1,h),p(i+1,j+1,h),p(i+1,j,h));
      pass('leaf',0.163);
      if (i%4 < 2) pass('clear',0.172);
    }
    for (const j of [-5,5]) {
      b.quad('leaf',p(i,j),p(i+1,j),p(i+1,j,0.074,1.13),p(i,j,0.074,1.13));
      b.quad('clear',p(i,j,0.176,1.01),p(i+1,j,0.176,1.01),p(i+1,j,0.152,1.05),p(i,j,0.152,1.05));
    }
  }
  for (const [x,z] of [[-1.42,4.21],[-0.86,4.66],[-0.61,4.49],[1.03,3.8],[3.77,-0.6],[-5.65,-1.7]])
    b.ball('white',x,0.197,z,0.033,0.033,0.033,6);
}

function pin(b,x,z,h,color,y=0.163) {
  b.disc('white',x,z,y,0.085,0.085,0.017,12);
  b.disc('iron',x,z,y+0.017,0.068,0.068,0.006,12);
  for (let i = 0; i < 5; i++)
    b.rod(i%2 ? 'iron' : 'white',[x,y+h*i/5,z],[x,y+h*(i+1)/5,z],0.021,0.021,6);
  const cloth = (t,j) => [x+0.36*h*t,y+h*(0.99-0.046*t-j*(0.235-0.074*t)),z+0.064*sin(t*8)];
  for (let i = 0; i < 10; i++) {
    const t = i/10, u = (i+1)/10;
    b.quad(i===1 ? 'white' : color,cloth(t,0),cloth(u,0),cloth(u,1),cloth(t,1));
  }
}

function bunker(b,x,z) {
  const p = (i,r,h) => {
    const t = i*PI/16, u = r*(3.45*cos(t)+0.63*sin(2*t));
    return [x+u,h,z+r*(1.92*sin(t)-0.58*cos(2*t))+0.29*u];
  };
  for (let i = 0; i < 32; i++) {
    b.quad('carved',p(i,1,0.12),p(i+1,1,0.12),[x,0.11,z],[x,0.11,z],1,2);
    b.quad('stoneRose',p(i,1,0.12),p(i+1,1,0.12),p(i+1,1.07,0.31),p(i,1.07,0.31));
    b.quad('leaf',p(i,1.07,0.31),p(i+1,1.07,0.31),p(i+1,1.32,0.06),p(i,1.32,0.06));
  }
}

// Two-wheel trolley with an inclined leather bag, pocket, grip and seven irons.
function trolley(b,x,z) {
  const p = (u,h,v=0) => [x+u,h,z+v];
  for (const s of sides) {
    b.ball('iron',...p(s*0.16,0.29,s*0.21),0.19,0.19,0.059,10);
    b.ball('steel',...p(s*0.16,0.29,s*0.21+0.046),0.119,0.119,0.029,8);
    b.rod('metal',p(s*0.16,0.29,s*0.21),p(-0.15,0.87),0.026);
  }
  b.rod('iron',p(0.26,0.14),p(-0.59,1.22),0.031);
  b.rod('iron',p(-0.59,1.22),p(-0.82,1.19),0.041);
  const shaft = t => p(0.29-t*0.53,0.22+t*0.93,0.07);
  for (const [a,c,key] of [[0,0.12,'iron'],[0.12,0.78,'cherry'],[0.78,0.84,'ivory'],[0.84,1,'umber']])
    b.rod(key,shaft(a),shaft(c),0.136,0.148,12);
  b.rod('earth',p(0.29,0.53,0.13),p(0.09,0.88,0.13),0.087,0.092,9);
  for (let i = -3; i <= 3; i++) {
    const tip = p(-0.42+0.094*i,1.5+0.1*sin(4*i),0.07+0.062*cos(i));
    b.rod('steel',p(-0.17+i*0.035,1.04,0.07),tip,0.012,0.009,5);
    b.box(i%3 ? 'steel' : 'iron',tip[0]-0.044,tip[1]-0.018,tip[2],0.124,0.065,0.052);
  }
}

function buggy(b,x,z) {
  b.box('iron',x,0.42,z,2.38,0.15,1.15);
  b.box('teal',x-0.69,0.56,z,0.91,0.46,1.17);
  b.box('teal',x+0.89,0.56,z,0.62,0.44,1.17);
  b.box('ivory',x-0.54,1.02,z,0.64,0.12,1.18);
  b.box('ivory',x-0.86,1.14,z,0.11,0.41,1.18);
  b.box('ivory',x-0.06,2.04,z,2.26,0.11,1.44);
  b.rod('iron',[x+0.61,0.73,z+0.31],[x+0.24,1.27,z+0.31],0.035);
  b.rod('iron',[x+0.12,1.19,z+0.31],[x+0.37,1.36,z+0.31],0.04);
  const screen = (s,h) => [x+0.73-0.22*h,1+h*1.04,z+s*0.53];
  b.quad('clear',screen(-1,0),screen(1,0),screen(1,1),screen(-1,1));
  for (const s of sides) {
    b.rod('iron',screen(s,0),screen(s,1),0.033);
    b.rod('iron',[x-0.97,1,z+s*0.54],[x-0.97,2.04,z+s*0.54],0.042);
    b.box('light',x+1.21,0.81,z+s*0.39,0.034,0.11,0.22);
    for (const c of sides) {
      b.ball('iron',x+c*0.83,0.431,z+s*0.55,0.267,0.267,0.146,10);
      b.ball('steel',x+c*0.83,0.431,z+s*0.682,0.144,0.144,0.026,8);
    }
  }
}

function clubhouse(b,sign) {
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++)
    b.floor(j===3 ? 'pavers' : 'porcelain',-6+i*6,-27.5+j*5,6,5,0.168,2.4);
  // A walk-in loggia, with a visitor desk recessed between glazed wings.
  b.box('earth',6,-0.4,-27.5,8,4.6,3);
  b.box('teal',6,0.16,-23.6,4.9,0.97,1.08);
  b.box('carved',6,1.13,-23.6,5.1,0.11,1.22);
  for (const x of [4,6,8]) {
    b.rod('iron',[x,3.2,-23.6],[x,4,-23.6],0.018);
    b.lathe('bronze',x,-23.6,3.16,[[0.31,0],[0.076,0.23]],12);
    b.ball('goldLight',x,3.15,-23.6,0.17,0.114);
    b.floor('lampPool',x,-22.4,6,7,0.192);
  }
  sign(6,2.44,-25.94,4,0.96,'پذیرش گلف','VISITOR RECEPTION','#18473d','#fff3cd');
  for (const x of [-2,14]) {
    b.box('brick',x,-0.5,-24,8,4.61,10);
    b.box('carved',x,0.2,-18.95,8,0.56,0.25);
    b.box('glass',x,0.76,-18.94,7.45,2.77,0.14);
    b.box('glass',x+(x<0?-4:4),1.27,-24,0.08,1.94,8.6);
    for (let j = -3; j <= 3; j++) b.box('umber',x+j,0.76,-18.82,0.074,2.78,0.12);
    b.box('bronze',x,2.87,-18.8,7.5,0.077,0.14);
    b.bench(x,-12,0);
    for (const s of sides) b.flowerBed(x+s*2.2,-12,0.89,0.51,'rose');
  }
  for (const x of [-6,-2,2,10,14,18]) {
    b.box('earth',x,0,-15.1,0.32,4.1,0.32);
    b.box('carved',x,0.14,-15.1,0.55,0.78,0.55);
    for (const s of sides) b.rod('earth',[x,3.03,-15.1],[x+s*0.92,4.04,-15.1],0.097);
    b.box('goldLight',x,2.43,-14.88,0.17,0.46,0.12);
    b.floor('lampPool',x,-15,6,7,0.19);
  }
  b.box('umber',6,3.95,-22.3,26,0.36,16);
  b.floor('earth',6,-22.3,26,16,3.945,3);
  b.box('ivory',6,4.23,-22.3,26.2,0.16,16.2);
  for (const s of sides) {
    const z = -22.3+s*8.15, x = 6+s*13.15;
    b.quad('teal',[-7.15,4.4,z],[19.15,4.4,z],[13,6.42,-22.3],[-1,6.42,-22.3]);
    b.quad('teal',[x,4.4,-30.45],[x,4.4,-14.15],[6+s*7,6.42,-22.3],[6+s*7,6.42,-22.3]);
    b.quad('teal',[6,7.4,-13],[6+s*5.2,5,-13],[6+s*5.2,5,-22.3],[6,7.4,-22.3]);
    b.box('earth',6+s*4.49,4.22,-17.8,0.13,1.1,8.94);
    b.rod('ivory',[6,7.4,-13],[6+s*5.2,5,-13],0.135);
    b.rod('bronze',[6-s*0.76,6.58,-13.18],[6+s*0.71,5.47,-13.18],0.047);
    b.box('bronze',6+s*0.81,5.4,-13.18,0.36,0.16,0.14);
  }
  b.box('earth',6,3.54,-16.2,9,1.67,5.8);
  b.floor('umber',6,-16.2,9,5.8,3.54);
  b.quad('earth',[1,5.04,-13.23],[11,5.04,-13.23],[6,7.35,-13.23],[6,7.35,-13.23]);
  b.quad('earth',[1,5,-22.3],[11,5,-22.3],[6,7.4,-22.3],[6,7.4,-22.3]);
  b.ball('white',6,5.58,-13.08,0.16);
  sign(6,4.38,-13.23,8.45,1.44,'باشگاه گلف انقلاب','ENGHELAB GOLF CLUB','#123d36','#ffe8ac');
}

export function draw(b,sign) {
  fairway(b);
  putting(b);
  pin(b,-1.67,3.72,2.32,'red');
  pin(b,-6.35,-2.14,1.35,'white');
  pin(b,4.56,-1.27,1.29,'lemon');
  pin(b,-42,-23,2.45,'red',0.09);
  for (const [x,z] of [[-13,-6.8],[18,-3],[-49,-32]]) bunker(b,x,z);
  // The cart walk curls round the green and meets the terrace.
  const point = (i,r) => i<0 ? [i,0.14,r-0.6+0.023*i*i] : [r*sin(PI*i/32),0.14,r*cos(PI*i/32)-0.6];
  for (let i = -22; i < 32; i++) for (const [a,d,key] of [[10.5,10.67,'ivory'],[10.67,13,'pavers'],[13,13.17,'ivory']])
    b.quad(key,point(i,a),point(i,d),point(i+1,d),point(i+1,a),0.55,0.5);
  for (const x of [-4.94,19.5]) b.lamp(x,-12,3.3);
  for (const z of [-5,2,9]) b.flowerBed(14.8,z,1.22,0.68,'red');
  for (const x of [-4.75,-4.06,5.52,6.27]) b.flowerBed(x,6.39+0.4*sin(5*x),0.59,0.5,'red');
  trolley(b,-2.56,6.96);
  buggy(b,-7.6,-12);
  for (const x of [2.83,4.47]) b.box('earth',x,0,5.84,0.091,1.32,0.12);
  b.box('bronze',3.65,0.67,5.84,2.05,0.62,0.15);
  sign(3.65,0.98,5.94,1.96,0.54,'گرین تمرینی','PUTTING GREEN','#164a40','#fff3cd');
  clubhouse(b,sign);
}
