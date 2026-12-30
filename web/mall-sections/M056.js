// FlyToday, https://www.flytoday.ir/blog/megamall-tehran/ — wp-image-71164, 71151, 71148.
// Ground-floor branch confirmed by https://jeanswest.ir/branches (تهران مگامال).
export const section = {
  title: 'Red-stripe retail concourse · Jeanswest',
  fa: 'راهروی نوار قرمز همکف مگامال، روبه‌روی جین وست',
  photos: [
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/برندهای-عرضه-شده-در-مرکز-خرید-مگامال-3-1.jpg',
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/امکانات-مرکز-خرید-مگامال.jpg',
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/راه_ها-و-روش_های-دسترسی-به-مگامال-1.jpg'
  ],
  observed: 'A red floor band turns at the open shopfront. Five white security fins stand under a suspended turquoise Persian wordmark. Staggered blonde ceiling strips and rows of small lights lead past white garment islands to a rust-coloured winter panel.',
  estimated: 'Scaled from the security gates. The window returns, stock, rear depth and campaign lettering are approximate. The gallery edge uses the round, banded piers and bowed rail posts seen elsewhere around the same atrium; its curve is straightened here.',
  camera: [.71,1.62,4.43], target: [.05,1.56,-.1]
};

// The square-cut جین وست letters are themselves the light boxes. Slanted ends
// and the two rows of dots use the same local grid, measured down from the hangers.
function letters(b) {
  const X = u => u*.0225-.55, Y = v => 3.19-v*.0225, edge = 'metal:#133247';
  for (const x of [.21,1.22]) b.box('metal:#91877b',x,2.66,-.018,.027,.8,.034);
  for (const y of [2.68,3.01]) b.box('metal:#ab9e8d',.72,y,0,2.5,.018,.026);
  const stroke = (l,t,r,d,T=t,D=d) => {
    const path = [[l,d],[r,D],[r,T],[l,t]].map(([u,v])=>[X(u),Y(v),.103]);
    const back = path.map(([x,y])=>[x,y,.014]);
    b.quad(l%3 ? 'glow:#68e0ef' : 'glow:#18bbd8', ...path);
    b.quad(edge,...back);
    for (let i=0;i<4;i++) b.quad(edge,path[i],back[i],back[(i+1)%4],path[(i+1)%4]);
  };
  stroke(0,21,50.5,24); stroke(0,6.6,5,21,4.8);
  for (const x of [23,32,38.8,45.5]) stroke(x,6,x+5,21);
  stroke(54,7,66,9.5); stroke(54,9.5,59,22); stroke(54,22,61,24.5);
  stroke(61,9.5,66,26); stroke(54,26,61,28,26,28); stroke(61,26,66,28,26,26.2);
  stroke(74,7,79,26,5.5); stroke(85.5,7,90.5,26);
  stroke(74,26,79,26.1,26,28); stroke(79,26,85.5,28); stroke(85.5,26,90.5,28,26,26.1);
  stroke(90.5,22,107.5,24.5); stroke(94.5,7,99.5,22);
  stroke(101,7,112.5,9.5); stroke(101,9.5,106,16,9.5,19); stroke(107.5,9.5,112.5,25,9.5,28);
  for (const [u,v] of [[11,2.5],[16.8,2.5],[83,2.5],[92.4,29],[98.4,29],[104.5,29]]) {
    b.box(edge,X(u),v<3?3.01:Y(v),.005,.014,.134,.02);
    b.rod(edge,[X(u),Y(v),.012],[X(u),Y(v),.101],.055,.055,12);
    b.rod('glow:#69e0f6',[X(u),Y(v),.101],[X(u),Y(v),.108],.05,.05,12);
  }
}

export function draw(b,sign) {
  const pearl = '#fff9ee', silver = 'metal:#bfbab1', dark = 'metal:#514a47', ivory = 'stone:#ede6d7';
  const box = (...args) => b.box(...args);
  box('concrete:#a69c90',0,-.17,-.9,10.8,.164,12.6);
  for (let i=-6;i<6;i++) for (let j=-8;j<6;j++)
    b.floor(j<0 ? 'stone:#f3e8d2' : ivory,(i+.5)*.9,(j+.5)*.9,.896,.896,0);
  for (let i=-6;i<6;i++) b.floor('stone:#c72419',(i+.5)*.9,.58,.898,.42,.004);
  for (let i=0;i<5;i++) b.floor('stone:#b52015',-3.15,1.251+i*.922,.42,.919,.004);
  b.floor(silver,0,.06,6.46,.36,.006);
  box('plaster:#fffaee',0,3.46,-.9,10.8,.22,12.6);
  const lamp = (x,z,r) => {
    b.lathe(silver,x,z,3.439,[[r*1.25,0],[r,.012]],8);
    b.lathe('glow:#fff3d4',x,z,3.451,[[0,0],[r,0]],8);
  };
  // The cut ends of the gallery include the paired metal reveals on each pier.
  for (const s of [-1,1]) {
    const x = s*4.43;
    b.lathe(ivory,x,3.8,0,[[.46,0],[.46,.14],[.44,.15],[.44,3.36],[.55,3.45]],24);
    for (const y of [.15,.28,2.92,3.04,3.34]) b.disc(silver,x,3.8,y,.449,.449,.025,20);
    b.disc(silver,x,3.8,3.425,.64,.64,.035,24);
    box('plaster:#f3ecdc',s*4.9,0,-3.6,.18,3.46,7.2);
    box(ivory,s*5.1,0,0,.6,3.46,.52);
    box(silver,s*5.1,0,.02,.608,.105,.52);
    for (const y of [.01,3.39]) box(silver,s*4,y,.01,1.62,.06,.105);
    b.quad('glass:#cfe8e9',[s*3.2,.07,0],[s*4.8,.07,0],[s*4.8,3.4,0],[s*3.2,3.4,0]);
    box(silver,s*3.2,0,0,.024,3.43,.05);
  }
  for (let i=-4;i<=4;i++) {
    const x=i*1.27;
    box(silver,x,0,5.05,.1,.07,.22);
    const p = [[x,.065,5.04],[x,.52,5.05],[x,.82,5.12],[x,1.09,5.26]];
    for(let k=0;k<3;k++) b.rod(silver,p[k],p[k+1],.042,.042,6);
    if (i<4) b.quad('glass:#b6dae4',[x,.08,5.06],[x+1.27,.08,5.06],[x+1.27,.74,5.13],[x,.74,5.13]);
  }
  for (const [y,z,r] of [[.76,5.13,.013],[.92,5.17,.012],[1.09,5.26,.034]])
    b.rod(silver,[-5.4,y,z],[5.4,y,z],r,r,10);
  for(let i=-3;i<=3;i++) for (const z of [1.18,3.05]) lamp(i*1.48,z,.103);
  box(silver,0,3.425,.04,9.6,.035,.067);
  letters(b);
  for (let i=-2;i<=2;i++) {
    const x=i*1.53;
    box(dark,x,.007,.06,.131,.04,.45);
    box('metal:#a09388',x,.047,.06,.114,.19,.425);
    box('#e2dcd4',x,.237,.06,.055,1.42,.352);
    box(pearl,x,.26,.06,.068,1.34,.318);
    box(silver,x,1.657,.06,.055,.012,.34);
    for(const s of [-1,1]) for(const y of [.56,1.19,1.24])
      box('#ca4736',x+s*.035,y,.06,.004,.03,y<1?.04:.19);
  }

  // Staggered slats, downlights and the inset panel beyond the merchandise.
  const slats = ['wood:#edddba','wood:#f5eace','wood:#e1cba5'];
  for (let i=-16;i<=16;i++) for (let z=.04,j=0;z<7.01;j++) {
    const d=Math.min(7.02-z,.82+((i+16)*7+j*3)%9*.22);
    b.floor(slats[(i+16+j)%3],i*.29,-z-d/2,.29,d,3.456);
    z+=d;
  }
  for(let i=-5;i<=5;i++) for (let j=0;j<8;j++) lamp(i*.828,-.44-.88*j,.064);
  box('plaster:#e7dfce',0,0,-7.11,9.66,3.46,.18);
  for (let i=-6;i<=6;i++) box(pearl,i*.74,0,-7,.732,3.46,.04);
  for (let j=1;j<=12;j++) box('#bdb297',0,j*.25,-6.976,9.6,.01,.01);
  box('wood:#48251e',-1.41,.63,-6.9,3.55,2.82,.12);
  box('plaster:#9e482d',-1.41,.69,-6.826,3.44,2.7,.035);
  sign(-1.41,2.06,-6.8,1.69,.258,'','BrightWinter','transparent','#ffb54e');
  box(ivory,3.94,0,-5.1,.85,3.46,.85);

  const tones = ['#b52f45','#292338','#fc816e','#41728f','#9cc9ce','#8684b5','#d7d776','#516051','#ebe2d3','#913851'];
  const cloth = k => 'fabric:'+tones[k%tones.length];
  const fold = (x,y,z,k,count) => {
    for (let i=0;i<count;i++) {
      const a = x+.01*Math.sin(k+i), h=y+.047*i, m=cloth(k+(i===0?1:0));
      box(m,a,h,z,.324,.045,.346);
      if (i===count-1) b.rod(m,[a-.162,h+.022,z+.173],[a+.162,h+.022,z+.173],.022,.022,6);
    }
    b.floor('#ede2c9',x+.092,z+.097,.04,.065,y+.047*count-.001);
  };
  function island(x,z,n,k) {
    const w=n*.405+.1;
    box('#40332d',x,.012,z,w-.12,.056,.69);
    for(const h of [.068,.357,.639,.926]) box(pearl,x,h,z,w,.045,.82);
    for(const d of [-1,1]) box(pearl,x+d*(w-.065)/2,.113,z,.065,.813,.818);
    box(pearl,x+(n%2)*.2025,.113,z,.05,.813,.81);
    for(let i=0;i<n;i++) {
      const u=x+(i-(n-1)/2)*.405;
      for (const [j,h] of [.113,.402,.684,.971].entries())
        if(j>1 || (i+j)%3) fold(u,h,z+.17,k+i+3*j,2+(i+j)%3);
      fold(u,.971,z-.212,k+i+2,2);
    }
  }
  island(.49,-1.45,6,2); island(-2.31,-1.5,3,1); island(3.39,-1.45,4,4);
  for (const x of [-4.02,1.88]) for (let j=0;j<4;j++) {
    const y=.86+j*.45;
    box(pearl,x,y,-6.72,x<0?1.52:2.79,.047,.47);
    for(let i=0;i<(x<0?3:6);i++) fold(x+(i-(x<0?1:2.5))*.425,y+.047,-6.71,2*j+i,3);
  }
  for (const s of [-1,1]) {
    for (let j=1;j<=12;j++) box('#bdb297',s*4.805,j*.25,-3.6,.012,.009,6.85);
    for (const y of [2.08,2.52]) {
      box(pearl,s*4.57,y,-2.61,.48,.048,4.61);
      for (let i=0;i<7;i++) fold(s*4.58,y+.048,-.71-i*.612,i+(s<0?1:6),2);
    }
    box(silver,s*4.56,1.83,-3.71,.033,.05,2.02);
    for (const z of [-2.8,-4.62]) box(silver,s*4.56,1.85,z,.027,.24,.026);
    for (let j=0;j<19;j++) {
      const z=-2.81-j*.097;
      box(cloth(31+Math.floor(j/4)+s),s*4.56,.64,z,.398,1.12,.087);
      box(silver,s*4.56,1.76,z,.012,.064,.013);
    }
  }
  // Face-out knits, a low rail behind the front tables, and the forms at left.
  const shirt = (x,y,z,k) => {
    b.lathe(cloth(k),x,z,y,[[.216,0],[.196,.35],[.231,.54],[.088,.62],[.073,.602]],10,.44);
    b.disc(cloth(k+1),x,z,y+.6,.094,.061,.019,10);
    for (const s of [-1,1]) b.rod(cloth(k),[x+s*.19,y+.484,z],[x+s*.297,y+.315,z],.081,.078,7);
    for (let i=0;i<3;i++) b.lathe(cloth(k+2),x,z,y+.35+i*.053,[[.199+i*.01,0],[.202+i*.01,.018]],10,.44);
  };
  for (const x of [-1.26,1.51]) {
    const z = x<0 ? -3.13 : -4.92, y = x<0 ? 1.39 : 2.09;
    for (const s of [-1,1]) box(silver,x+s*.873,0,z,.035,y,.05);
    b.rod(silver,[x-.9,y,z],[x+.9,y,z],.022);
    for (let i=-8;i<=8;i++) box(cloth(24+i),x+i*.097,y-.89,z,.089,.776,.315);
    for(const i of [-1,0,1]) {
      const u=x+i*.586;
      b.rod(silver,[u,y,z],[u,y-.11,z+.225],.012);
      shirt(u,y-.73,z+.225,(x<0?11:4)+2*i);
    }
  }
  box(pearl,-3.91,.01,-1.5,1.49,.19,2.8);
  for (const [x,z,k] of [[-4.1,-.64,6],[-3.56,-1.56,8],[-3.52,-2.36,2]]) {
    for(const s of [-1,1]) {
      b.rod(cloth(k+3),[x+s*.105,.97,z],[x+s*.123,.293,z],.096,.062,8);
      b.ball(pearl,x+s*.123,.266,z+.055,.07,.069,.136,7);
      b.rod(pearl,[x+s*.284,1.246,z],[x+s*.293,.957,z+.088],.048,.03,7);
      b.ball(pearl,x+s*.293,.929,z+.089,.031,.062,.036,6);
    }
    b.disc(pearl,x,z,1.46,.063,.061,.16,8);
    b.ball(pearl,x,1.714,z,.102,.136,.096,9);
    shirt(x,.91,z,k);
  }
}
