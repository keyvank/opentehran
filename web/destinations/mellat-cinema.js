import * as T from '../vendor/three.module.min.js';
import { graphic } from '../scenery.js';
import { beam } from '../architecture.js';
import { edge, twins } from './mellat-plan.js';

const { cos, sin, PI } = Math;

// Original cut-paper cinema programme. The first design also plays on the
// screen; the cabins and foreground move at different speeds from the peaks.
function mountains(c, t, w, h) {
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#274171');
  sky.addColorStop(0.65, '#ff9473');
  sky.addColorStop(1, '#ffdf93');
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#ffeccb';
  c.beginPath();
  c.arc(0.72 * w, h * 0.32, 0.12 * h, 0, 2 * PI);
  c.fill();
  for (let i = 0; i < 5; i++) {
    const start = ((t * (i + 1) * 0.5) % 46) - 46;
    c.beginPath();
    c.moveTo(start, h);
    for (let x = start; x < w + 60; x += 23) {
      const u = x - t * (i + 1) * 0.5;
      const y = 0.43 + 0.115 * i + 0.093 * sin(u / 63 + i * 7) + 0.05 * cos(u / 20) + 0.056 * sin(u / 8);
      c.lineTo(x, h * y);
    }
    c.lineTo(w + 60, h);
    c.fillStyle = ['#ffdaab', '#c67b79', '#905866', '#393e62', '#132943'][i];
    c.fill();
  }
  c.strokeStyle = '#18223a';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(0, h * 0.47);
  c.lineTo(w, h * 0.07);
  c.stroke();
  for (let i = 0; i < 3; i++) {
    const u = (t / 28 + i * 0.47) % 1.41 - 0.17;
    const x = w * u, y = h * (0.47 - u * 0.4);
    c.fillStyle = '#1b263b';
    c.fillRect(x - 2, y, 4, 25);
    c.fillRect(x - 24, y + 23, 48, 41);
    c.fillStyle = '#ffbd68';
    c.fillRect(x - 19, y + 29, 15, 17);
    c.fillRect(x + 2, y + 29, 16, 17);
    c.fillStyle = '#ff4a42';
    c.fillRect(x - 22, y + 50, 44, 9);
  }
  c.textAlign = 'center';
  c.fillStyle = '#fff6db';
  c.font = 'bold 42px Vazir';
  c.fillText('فراز البرز', w * 0.5, h * 0.835);
  c.font = 'bold 17px Inter';
  c.fillText('A B O V E   T H E   A L B O R Z', w * 0.5, h * 0.905);
}

function posters() {
  const map = graphic(1024, 384, c => {
    mountains(c, 4, 256, 384);
    for (let i = 1; i < 4; i++) {
      c.save();
      c.translate(i * 256, 0);
      c.beginPath();
      c.rect(0, 0, 256, 384);
      c.clip();
      c.fillStyle = ['', '#07494c', '#9c2134', '#36437c'][i];
      c.fillRect(0, 0, 256, 384);
      c.translate(128, 136);
      for (let j = 0; j < 20; j++) {
        c.rotate(i === 1 ? 0.32 : i === 2 ? 0.47 : 0.75);
        c.fillStyle = ['#ffbc4c', '#ffecce', '#111e37', '#ff6a46'][j % 4];
        c.beginPath();
        if (i === 1) c.ellipse(0, 60 - j * 2, 14, 58 - j * 2, 0, 0, PI * 2);
        else if (i === 2) c.rect(-80 + 3 * j, -80 + 3 * j, 160 - 6 * j, 160 - 6 * j);
        else c.arc(0, 34, 89 - 4.1 * j, 0, PI * 2);
        c.fill();
      }
      c.restore();
      c.fillStyle = '#ffedca';
      c.textAlign = 'center';
      c.font = 'bold 45px Vazir';
      c.fillText(['', 'بهار', 'هزارتو', 'ماه نو'][i], i * 256 + 128, 311);
      c.font = 'bold 19px Inter';
      c.fillText(['', 'S P R I N G', 'L A B Y R I N T H', 'N E W   M O O N'][i], i * 256 + 128, 349);
    }
  });
  return new T.MeshBasicMaterial({ map, side: T.DoubleSide });
}
function print(b, x, z, y, w, i, a = 0) {
  const p = (u, h, v) => [x + u * cos(a) - v * sin(a), h, z + u * sin(a) + v * cos(a)];
  beam(b, 'ink', p(-0.54*w,y,0), p(0.54*w,y,0), 0.16, 1.57 * w);
  b.quad('posters', p(-w/2,y-w*0.75,0.091), p(w/2,y-w*0.75,0.091),
    p(w/2,y+w*0.75,0.091), p(-w/2,y+w*0.75,0.091));
  const u = i * 0.25;
  b.parts.posters.uv.splice(-8, 8, u+0.003,0.005,u+0.247,0.005,u+0.247,0.995,u+0.003,0.995);
}

function envelope(b) {
  // The reinforced-concrete underside rises as each auditorium approaches
  // the centre. Correct the upper parapet for the site's ~5% longitudinal fall.
  const base = x => 5.1 + 3.65 * (0.5 + 0.5 * cos(x * PI / 41)) ** 1.6;
  const top = x => 19.8 + x * 0.048 - 0.4 * cos(x / 12);
  const p = (x, s, t, d = 0, h = 0) =>
    [x, base(x) + (top(x) - base(x)) * t + h, edge(x, s) + s * d];
  for (let x = -60; x < 60; x += 3) {
    const u = x + 3, open = x >= -21 && x < 21;
    for (const s of twins) {
      b.quad('mirror', p(x,s,0), p(u,s,0), p(u,s,1), p(x,s,1));
      for (let j = 1; j < 10; j++) {
        const t = j / 10;
        const d = j % 3 === 0 ? 0.23 : 0.1;
        b.quad('zinc', p(x,s,t,d), p(u,s,t,d), p(u,s,t,d,0.094), p(x,s,t,d,0.094));
        if (j % 3 === 0) b.quad('slate', p(x,s,t), p(u,s,t), p(u,s,t,d), p(x,s,t,d));
      }
      b.rod('zinc', p(x,s,0,0.055), p(x,s,1,0.055), 0.059, 0.059, 4);
      for (const j of [0, 1]) {
        b.quad('chalk', p(x,s,j,0.28,-0.37), p(u,s,j,0.28,-0.37),
          p(u,s,j,0.28,0.55), p(x,s,j,0.28,0.55));
        b.quad('apricot', p(x,s,j,0.29,-0.33), p(u,s,j,0.29,-0.33),
          p(u,s,j,0.29,-0.22), p(x,s,j,0.29,-0.22));
      }
      if (open) continue;
      const lower = a => [a, -0.5, edge(a, s) - 0.34 * s];
      b.quad(s > 0 ? 'slate' : 'ink', lower(x), lower(u), p(u,s,0,-0.34), p(x,s,0,-0.34));
      b.rod('zinc', lower(x), p(x,s,0,-0.34), 0.091, 0.091, 4);
      if (x % 6 === 0) print(b, x + 1.5, edge(x + 1.5,s) + s * 0.14, 2.58, 2.52,
        ((x + 60) / 6) % 4, s > 0 ? 0 : PI);
    }
    b.quad('slate',p(x,-1,1,0,0.55),p(x,1,1,0,0.55),p(u,1,1,0,0.55),p(u,-1,1,0,0.55));
    b.quad(open ? 'sand' : 'ink', p(x,-1,0,0.28,-0.37), p(x,1,0,0.28,-0.37),
      p(u,1,0,0.28,-0.37),p(u,-1,0,0.28,-0.37));
    beam(b, open ? 'slate' : 'bulb', p(x,-1,0,0,-0.47), p(x,1,0,0,-0.47), open ? 0.35 : 0.105, 0.19);
    if (open) for (const z of [-5,0,5])
      beam(b,'bulb',[x,base(x)-0.58,z],[u,base(u)-0.58,z],0.13,0.076);
  }
  for (const s of twins) {
    const x = s * 60, w = edge(x, 1) - edge(x, -1);
    b.box('slate', x, -0.5, edge(x,-1) + w/2, 0.45, top(x)+1, w);
    for (let j = 0; j < 14; j++) {
      const v = edge(x,-1) + w * (j + 0.5) / 14;
      b.box('mirror', x+0.25*s, 1, v, 0.18, top(x)-1.2, w/14 - 0.095);
    }
    // Both ends are entered from under the arch.
    for (const k of twins) {
      const z = edge(21*s,k), d = Math.abs(z)-4;
      b.box('slate', 21.44*s, -0.5, z-k*d/2, 0.9, base(21)+0.27, d);
      b.box('apricot', 20.955*s, 0.11, k*4.08, 0.14, 5.1, 0.12);
    }
    b.box('ink', 21.25*s, 4.4, 0, 0.64, 1.65, 8.2);
    b.sign(20.88*s, 5.15, 0, 6, 1.45, s>0?'سالن یک':'نگارخانه ملت',
      s>0?'SCREEN  01':'MELLAT  GALLERY', s * PI/2, '#4c1d32');
  }
  // Illumination along the crown and two-sided lettering on the bridge.
  for (const s of twins) {
    const v = s < 0 ? -9.93 : 13.5;
    b.box('ink', 0, 9.65, v, 14.5, 3.85, 0.37);
    b.sign(0, 11.6, v+s*0.23, 14.3, 3.62, 'پردیس سینمایی ملت', 'M E L L A T   C I N E P L E X', s < 0 ? PI : 0, '#142935');
    for (const x of [-5.7,5.7]) beam(b, 'iron', [x,11,v],[x,11,edge(x,s)],0.24);
  }
}

function gallery(b) {
  b.box('chalk', -56.5, -0.38, 0.7, 3, 5.3, 29);
  b.sign(-54.93, 2.8, 0, 8.6, 2.1, 'سینما و هنر', 'CINEMA  &  ART', -PI/2);
  for (const s of twins) for (let j = 0; j < 4; j++) {
    const x = -50 + j * 7;
    const z = edge(x, s) - s * 1.1;
    if (x === -29 && s > 0) continue;
    b.box('chalk', x, -0.4, z, 6.5, 4.7, 0.25);
    print(b,x,z - s*0.2,2.25,2.1,(j+(s<0?1:0))%4,s < 0 ? 0 : PI);
    b.box('bulb', x, 4.12, z - s*0.34, 4.5, 0.09, 0.21);
  }
  b.box('redwood', -29, 0.1, 7.3, 8, 1, 2.38);
  b.box('blush', -29, 1.1, 7.3, 8.02, 0.07, 2.41);
  for (let j = 0; j < 24; j++) b.box(['saffron','claret','aqua','ink'][j%4],
    -32.3+j*0.28, 1.18, 7.36, 0.235, 0.34+0.14*sin(j), 0.67);
  // Folded brass ribbon casting a moving silhouette as the visitor circles it.
  b.disc('chalk', -39, 0, -0.16, 2, 2, 0.62, 24);
  const p = (i, k) => {
    const t = i * PI / 22;
    const r = 1.32 + 0.32 * sin(t*1.5) + k * 0.41 * cos(t*2);
    return [-39+r*sin(t), 0.6+i*0.043 + k*0.38*sin(t*2), r*cos(t)];
  };
  for (let j = 0; j < 88; j++) {
    b.quad('brass',p(j,-1),p(j,1),p(j+1,1),p(j+1,-1));
    b.rod('apricot',p(j,1),p(j+1,1),0.025,0.025,4);
  }
}
function screening(b, materials) {
  const screen = graphic(768, 384, c => mountains(c, 0, 768, 384));
  materials.screen = new T.MeshBasicMaterial({ map: screen, side: T.DoubleSide });
  b.box('ink', 57, -0.4, 0, 4, 5.8, 29);
  b.box('claret', 52.3, 0.1, 0, 0.75, 4.6, 18);
  b.wall('screen', [51.9,-4.18], [51.9,4.18], 0.395, 4.18);
  for (const s of twins) {
    for (let i = 0; i < 8; i++) {
      b.box('claret',51.6+0.19*sin(i*3),0.15,s*(4.4+i*0.58),0.6,4.53,0.55);
      b.box('apricot',29+i*2.35,0.19,s*1.36,0.48,0.05,0.12);
      for (let j = 0; j < 7; j++) {
        const x = 30 + i * 2.25, z = (2.03 + j * 0.87) * s;
        b.box('ink',x,0.09,z,0.63,0.42,0.64);
        b.box('claret',x,0.49,z,0.72,0.21,0.76);
        b.box('claret',x-0.31,0.65,z,0.17,0.63,0.74);
        b.box('rose',x-0.31,1.27,z,0.17,0.075,0.68);
      }
    }
  }
  let last = -Infinity;
  return t => {
    if (t - last < 80) return;
    mountains(screen.image.getContext('2d'), t / 1000, 768, 384);
    screen.needsUpdate = true;
    last = t;
  };
}
export function cineplex(q) {
  const b = q.site('cinema');
  q.materials.posters ??= posters();
  b.floor('/porcelain',0,0,122,40,0.105,3.8);
  b.floor('/pavers',0,-32,56,25,0.088,3);
  for (const s of twins) {
    b.strip('pavers', [s*55,-21], [s*12,-36], 4.8, 0.096);
    for (const x of [25,38,53]) {
      b.tree(s*x, -34, 10 + x%6, x===38 ? 'cedar' : 'plane');
      b.bench(s*x, -30, PI);
      b.lamp(s*(x-3), -30);
    }
    b.bed(s*12, -24, 4.1, 1.35, 'rose');
  }
  envelope(b);
  gallery(b);
  const project = screening(b,q.materials);
  // Ticket island and two poster pylons in the small mapped outbuildings.
  b.box('claret', -12, 0, -4.1, 7.2, 1.25, 3.1);
  b.box('glass', -12, 1.25, -4.1, 7.1, 1.8, 3.05);
  b.box('ink', -12, 3, -4.1, 7.4, 1.1, 3.32);
  for (const s of twins) {
    b.sign(-12,3.55,-4.1+s*1.7,3.55,0.96,'گیشه','BOX  OFFICE',s>0?0:PI,'#531f38');
    for (const x of [-15.5,-12,-8.5]) b.box('brass',x,1.21,-4.1+s*1.49,0.12,1.82,0.13);
  }
  for (const x of [-19,-49]) {
    b.box('ink',x,0,-21.45,4.1,5.98,3.6);
    print(b,x,-23.28,3,3.65,x===-19?0:2,PI);
    b.box('bulb',x,5.94,-21.45,4.12,0.14,3.65);
  }
  b.commit();
  return project;
}

export function motion(q) {
  const b = q.site('motion');
  q.materials.posters ??= posters();
  b.floor('/porcelain',0,3.8,29,34,0.09,3);
  b.box('ink',0,-0.6,-5.7,27.7,10.6,16.4);
  b.box('slate',0,5.4,7.3,27.7,4.6,10.3);
  b.box('ink',0,5.34,7.3,27.9,0.12,10.45);
  for (const s of twins) {
    b.box('peacock',s*10.9,0,7.3,5.8,5.4,9.7);
    print(b,s*10.9,12.25,2.72,3.05,s>0?2:3);
    for (let j=0;j<3;j++) b.box('led',s*(7.95-j*0.63),0.06,11.8-j*0.7,0.08,5.3,0.13);
    b.box('mirror',s*2.3,0.1,2.6,4.48,3.7,0.14);
    b.box('bulb',s*0.2,1.1,2.75,0.07,0.7,0.09);
    b.bed(s*10.8,15.2,2.88,1.27,'saffron');
    b.lamp(s*7,16);
  }
  b.sign(0,7.8,12.51,13.4,3.72,'سینمای چهار بعدی','M E L L A T    •    4 D',0,'#1d334c');
  for (const h of [5.4,9.94]) b.box('neon',0,h,12.53,28,0.093,0.11);
  b.commit();
}
