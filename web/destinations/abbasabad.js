import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { graphic, lambert, mesh } from '../scenery.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { Garden, palette, picnic } from './abbasabad-kit.js';
import { gazebos } from './abbasabad-plan.js';
import { firePark, ports, terraces } from './abbasabad-west.js';
import { mina, nowruz } from './abbasabad-south.js';

const { cos,sin,PI } = Math;

// Keep the wood trails walkable at grade, with gaps for branching paths.
function trail(p, route, kind) {
  p.path(route,4.4);
  for (let i=1; i<route.length; i++) {
    const [x,z] = route[i-1], [u,v] = route[i];
    const t = Math.atan2(v-z,u-x), length = Math.hypot(u-x,v-z);
    const pt = (d,w,h) => [x+cos(t)*d-sin(t)*w,h,z+sin(t)*d+cos(t)*w];
    if (length>12) {
      for (const s of [-1,1]) {
        const n = Math.ceil((length-8)/4);
        for (let j=0; j<=n; j++) {
          const d = 4+j*(length-8)/n;
          p.rod('earth',pt(d,2.14*s,0.06),pt(d,2.14*s,1.04),0.085,0.073,5);
          if (j) {
            const prev = d-(length-8)/n;
            beam(p,'earth',pt(prev,2.14*s,0.97),pt(d,2.14*s,0.97),0.113,0.135);
            beam(p,'bronze',pt(prev,2.14*s,0.48),pt(d,2.14*s,0.48),0.075);
          }
        }
        const [a,,b] = pt(length*0.52,5.75*s,0);
        p.tree(a,b,8.5+2.7*sin(i*3.1+s),kind);
      }
    }
    const [a,,b] = pt(length*0.45,3.3*(i%2 ? 1 : -1),0);
    if (i%2) p.lantern(a,b);
    else p.bench(a,b,t);
  }
}

function court(p) {
  const b = p.paving, x = 2054, z = -6093;
  b.floor('teal',x,z,19.5,32.5,0.069);
  b.floor('brick',x,z,15.2,28.2,0.078);
  for (const s of [-1,1]) {
    const v = z+s*14.9;
    b.floor('ivory',x,z+s*14.02,15.13,0.086,0.112);
    b.floor('ivory',x+s*7.52,z,0.086,28,0.112);
    b.floor('teal',x,z+s*11.03,4.96,5.9,0.087);
    b.ring('ivory',x,z+s*8.15,0.101,1.8,1.8,0.087,28);
    b.ring('ivory',x,z+s*12.39,0.101,6.75,6.75,0.084,36,s>0 ? PI:0,PI);
    for (const side of [-1,1]) b.floor('ivory',x+side*2.48,z+s*11.03,0.076,5.85,0.111);
    p.rigid(x,v,b => {
      b.box('slate',0,-0.28,0,0.32,3.82,0.36);
      b.rod('steel',[0,2,0],[0,3.41,-s*1.9],0.105);
      b.box('ivory',0,2.92,-s*1.92,1.92,1.24,0.12);
      b.box('cherry',0,3.07,-s*2,0.76,0.56,0.056);
      b.box('ivory',0,3.13,-s*2.03,0.63,0.43,0.06);
      b.ring('orange',0,-s*2.33,3.08,0.277,0.277,0.049,14);
      for (let j=0; j<12; j++) {
        const pt = (i,h,r) => [cos(i*tau/12)*r,h,-s*2.33+sin(i*tau/12)*r];
        b.rod('white',pt(j,3.08,0.25),pt(j+2,2.62,0.16),0.012,0.012,4);
      }
    });
    for (const d of [-1,1]) {
      p.lantern(x+s*10.4,z+d*12.8,6.9);
      p.bench(x+s*11,z+d*4.8,PI/2*s);
    }
  }
  b.floor('ivory',x,z,15.04,0.087,0.088);
  b.ring('ivory',x,z,0.098,1.83,1.83,0.083,28);
  p.post('hoops',2050,-6076,0.4,4);
}

function northWoods(p) {
  const path = [[2077,-6378],[2065,-6350],[2049,-6312],[2050,-6303],[2062,-6308],
    [2080,-6312],[2087,-6322],[2098,-6325],[2111,-6305],[2121,-6284],[2111,-6266]];
  trail(p,path,'plane');
  trail(p,[[2050,-6273],[2051,-6258],[2047,-6240],[2048,-6225]],'cedar');
  p.path([[2050,-6303],[2049,-6294],[2050,-6288]],4.4,'plank',0.103);
  p.path([[2057,-6212],[2090,-6193],[2079,-6181],[2071,-6160],[2078,-6138],
    [2102,-6117],[2113,-6096],[2096,-6070],[2088,-6057],[2080,-6030]],4.5,'plank',0.086);
  for (const [x,z,r] of gazebos.north) {
    p.paving.disc('pavers',x,z,0.035,9.52,9.52,0.048,28);
    picnic(p,x,z,r);
    p.bed(x-6,z,1.46,3.38,'plum');
  }
  for (let i=0; i<9; i++) {
    const x = 2041+6*i, z = -6300+5*cos(PI*i)-i*1.48;
    p.rigid(x,z,b => {
      b.rod('earth',[0,-0.36,0],[0,2.3,0],0.164,0.094);
      for (let j=0; j<4; j++) {
        const a = i+j*2.4, u = cos(a)*1.32, v = sin(a)*1.38, y = 2.76+j*0.35;
        b.rod('earth',[0,1.31,0],[u,y,v],0.093,0.056);
        b.ball(j%3 ? 'plum':'rose',u,y,v,1.08,0.72,0.88,6);
      }
    });
  }
  p.post('arghavan',2056,-6299,-0.04,3.5);
  court(p);
  // Mixed copses, separated by the actual clearings. Feed Grove rather
  // than creating a separate set of tree meshes for this destination.
  for (const [x,z] of [[2023,-6340],[2024,-6260],[2133,-6279],[2066,-6177],
    [2144,-6218],[2016,-6162],[2035,-6120],[2086,-6094],[2017,-6075],[2132,-6054]]) {
    for (let i=0; i<7; i++) {
      const t = i*2.4, r = 7+2.41*i;
      p.tree(x+cos(t)*r,z+sin(t)*r,8.7+4*sin(x+i*7),['cedar','oak','plane'][i%3]);
    }
  }
}

function woods(p) {
  // Start beyond the end of the east bridge ramp.
  trail(p,[[1988,-6030],[2011,-6033],[2036,-6035],[2050,-6032],[2072,-6023],
    [2079,-6020],[2089,-6004],[2091,-5990],[2090,-5976],[2086,-5958],[2080,-5943]],'cypress');
  p.path([[1984,-6014],[2011,-5998],[2030,-5974],[2036,-5962],[2040,-5955],[2038,-5932]],4,'plank',0.085);
  p.path([[2079,-6020],[2066,-6005],[2059,-5994],[2046,-5968],[2044,-5967],
    [2047,-5960],[2053,-5939],[2053,-5928]],4.6,'plank',0.082);
  p.path([[2044,-5967],[2063,-5964],[2087,-5960]],5,'plank',0.074);
  p.path([[2080,-5943],[2088,-5938],[2092,-5925],[2093,-5915],[2083,-5901],
    [2073,-5903],[2065,-5908],[2062,-5917],[2063,-5930],[2069,-5940],[2080,-5943]],4,'plank',0.088);
  trail(p,[[2091,-5896],[2105,-5876],[2108,-5859],[2105,-5842],[2104,-5801]],'oak');
  for (const site of gazebos.forest) picnic(p,...site);
  p.post('forest',2054,-5960,1.45,4.3);
  p.post('nature',1992,-6024,-1.47,3.7);
  p.post('sarv',2066,-6022,1.18,3.56);
  for (const s of [-1,1]) {
    for (let i=0; i<4; i++) p.tree(2049+i*7,-6032+i*2.82+6.6*s,8.8,'cypress');
    p.bed(2056,-5964+s*5.7,2.7,1.17,'honey');
    p.bed(2065,-5964+s*7.3,3.6,1.35,'rose');
    p.lantern(2056,-5964+s*3.62);
    p.lantern(2070,-5964+s*4.73);
  }
  for (const [x,z] of [[2021,-6016],[2042,-5996],[2010,-5954],[2068,-5985],
    [2010,-5907],[2040,-5879],[2116,-6028],[2112,-5945],[2135,-5888],[2071,-5853]]) {
    for (let i=0; i<10; i++) {
      const a = i*2.4+x, r = 6.7*Math.sqrt(i);
      const u = x+r*cos(a), v = z+r*sin(a);
      if (Math.abs(v+5966)<9 && u>2038 && u<2091) continue;
      p.tree(u,v,8.7+4.4*sin(i*3.8+z),i%2 ? 'cedar':'plane');
    }
  }
}

function tricolour(p) {
  const x = 2100, z = -5782;
  p.paving.disc('porcelain',x,z,0.045,16,16,0.067,40);
  p.paving.ring('teal',x,z,0.129,14.2,14.2,0.62,40);
  p.paving.ring('brick',x,z,0.129,12.3,12.3,0.47,40);
  p.rigid(x,z,b => {
    b.disc('slate',0,0,-0.3,3.46,3.46,1.2,20);
    b.disc('steel',0,0,0.88,2.81,2.81,0.91,20);
    b.lathe('white',0,0,1.79,[[1.54,0],[1.27,43],[0.92,108],[0.65,148]],18);
    for (const h of [6,21,41,61,81,101,121,141]) {
      const r = 1.65-h*0.0061;
      b.lathe('steel',0,0,h,[[r,0],[r,0.3]],18);
    }
    b.ball('ruby',0,150,0,0.67,0.91);
  });
  const texture = graphic(768,432,c => {
    ['#189546','#fff','#cd212e'].forEach((col,j) => {
      c.fillStyle = col; c.fillRect(0,144*j,768,144);
    });
    c.fillStyle = 'white';
    c.textAlign = 'center';
    c.font = 'bold 15px Vazir';
    for (const h of [140,304]) for (let i=0; i<11; i++) c.fillText('الله اکبر',(i+0.5)*768/11,h,68);
    c.translate(384,216);
    c.strokeStyle = '#cc1c29';
    for (const s of [-1,1]) {
      c.save(); c.scale(s,1);
      c.lineWidth = 8;
      c.beginPath(); c.moveTo(-24,43); c.bezierCurveTo(24,62,54,-7,8,-45); c.stroke();
      c.beginPath(); c.moveTo(38,33); c.bezierCurveTo(67,7,48,-34,22,-39); c.stroke();
      c.restore();
    }
    c.beginPath(); c.moveTo(0,-50); c.lineTo(0,57); c.stroke();
  });
  const flag = mesh(p.group,new T.PlaneGeometry(43,24,24,9),lambert(0xffffff,texture,
    { emissive:0xffffff, emissiveMap:texture, emissiveIntensity:0.16 }),x,height(x,z)+135,z);
  const { position: pos, uv } = flag.geometry.attributes;
  pos.setUsage(T.DynamicDrawUsage);
  p.effects.push(t => {
    for (let i=0; i<pos.count; i++) {
      const u = uv.getX(i), v = uv.getY(i), wave = 9*u-2.56*t + v*0.63;
      pos.setXYZ(i,0.39+42*u,(v-0.5)*24+u*(1.46*sin(wave)-2.5),u*(3.46*cos(wave)+1.55*sin(wave*2.13)));
    }
    pos.needsUpdate = true;
    flag.geometry.computeVertexNormals();
    return true;
  });
  p.post('flag',2093,-5772,0,4.52);
  for (let i=0; i<8; i++) {
    const t = (i+0.5)*tau/8;
    p.floor('lampPool',x+6*cos(t),z+6*sin(t),12,12,0.158);
    p.lantern(x+15*cos(t),z+15*sin(t),5.41);
  }
}

function southWoods(p) {
  tricolour(p);
  p.path([[2071,-5766],[2074,-5754],[2083,-5741],[2092,-5738],[2109,-5736],
    [2120,-5737],[2131,-5744],[2135,-5756],[2128,-5771],[2116,-5786]],5,'pavers');
  p.path([[2105,-5737],[2111,-5710],[2125,-5678],[2122,-5665],[2113,-5654],
    [2106,-5651],[2113,-5646],[2112,-5618],[2114,-5600]],4,'plank');
  p.path([[2100,-5766],[2104,-5738],[2104,-5622]],5.3,'pavers',0.072);
  trail(p,[[2147,-5613],[2152,-5592],[2144,-5585]],'oak');
  const spiral = [];
  for (let i=0; i<=48; i++) {
    const t = i*tau/24, r = 4+i*0.355;
    spiral.push([2144+sin(t)*r,-5626+cos(t)*r]);
    if (i%6===0) p.bed(2144+sin(t)*(r+2.5),-5626+cos(t)*(r+2.5),1.57,1.48,'honey');
  }
  p.path(spiral,2.89,'plank',0.107);
  p.post('elm',2141,-5617,0,3.2);
  p.tree(2144,-5626,11.8,'oak');
  p.disc('brick',2144,-5626,0.04,1.52,1.52,0.49,12);
  for (const site of gazebos.elm) picnic(p,...site);
  for (const s of [-1,1]) for (let i=0; i<9; i++) {
    const z = -5752+i*17.5, x = 2104+s*(33+10*sin(i*2));
    p.tree(x,z,9+i%3,'oak');
    if (s<0 || i<5) p.tree(x+s*13,z+4,10+i%4,'plane');
    if (i%2) p.lantern(2104+s*4.5,z);
  }
}

export function build(game) {
  // Separate visibility circles stop a visit to one park constructing the
  // whole 1.35 km walk. The twin ridges can still be seen across the valley.
  const zones = [
    [1620,-6280,326,firePark], [1631,-6020,333,ports], [1672,-5811,298,terraces],
    [1648,-5548,340,mina], [1674,-5257,384,nowruz],
    [2062,-6220,360,northWoods], [2068,-5960,340,woods], [2100,-5715,377,southWoods],
  ].map(([x,z,r,make]) => ({ x, z, r, make }));
  let paint, lastSky;
  return (x,z,timeMs) => {
    const sky = game.scene.userData.sky || 'day';
    let animated = false;
    for (const zone of zones) {
      const visible = (x-zone.x)**2+(z-zone.z)**2 < zone.r**2;
      if (visible && !zone.group) {
        const park = new Garden(paint ??= palette());
        zone.make(park);
        park.compile();
        zone.effects = park.effects;
        zone.group = park.group;
        game.scene.add(zone.group);
      }
      if (!zone.group) continue;
      zone.group.visible = visible;
      if (visible) for (const tick of zone.effects)
        if (tick(timeMs*0.001,sky,x,z)) animated = true;
    }
    if (paint && sky !== lastSky) {
      paint.setSky(sky);
      lastSky = sky;
    }
    return animated;
  };
}
