// CafeYab: -2456.jpg (courtyard looking up the steps), 2--586 and 3--458
// (pool and its coping), 1--583 and -2457 (table, chairs and planter details).
export const venue = {
  name: 'Cafe Film Classic', fa: 'کافه فیلم کلاسیک',
  photos: ['https://www.cafeyab.com/guide/cafe-film-classic'],
  observed: 'CafeYab matches the Persian name, no. 254 at Somayeh and Nejatollahi, Tehran, and the pin within 5 m. Brick court with a raised loggia, emerald openings, glazed door, film posters, green rails with three bowl planters, six flower-lined steps, orange banquette and lace-covered tables. Turquoise fountain with blue coping and geraniums.',
  estimated: 'Scaled from the door and stair perspective. The courtyard is the walkable level; position of the pool relative to the steps, the open approach and room depth are inferred. Street elevation unseen. Poster graphics are abstracted.',
  width: 9.6, depth: 12.6, entry: -2.35,
  eye: [-3.18, -2.67, -0.024], aim: [0.25, -8.95],
  solids: [
    [-4.71,-6.3,0.09,6.3],[4.71,-6.3,0.09,6.3],[0,-9.8,4.62,2.8],
    [-0.22,-6.13,0.89,0.87],[-2.1,-6.11,0.82,0.84],[2.12,-6.16,1.38,0.84],
    [4.16,-5.24,0.46,1.76],[0.27,-4.29,0.79,0.54],[2.73,-4.94,0.09,0.09],
    [0.72,-1.55,0.9,1.26],[2.53,-1.51,0.67,0.91],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI, abs} = Math, tau = PI * 2, both = [-1, 1];
  const box = (...p) => b.box(...p), rod = (m,a,c,r,t=r,n=6) => b.rod(m,a,c,r,t,n);
  const brick = 'brick:#ae785a', chalk = 'plaster:#e2d6d1', ash = 'stone:#aba098';
  const green = 'wood:#00764c', rail = 'metal:#164535', room = 'plaster:#048054';
  const iron = 'metal:#29252a', glass = 'glass:#c5f4ec', lamp = 'glow:#fff7de';
  const honey = 'wood:#ab642e', walnut = 'wood:#532e20', linen = 'fabric:#eadbd4';

  // Staggered paving, stucco plinth and the brick soffit carried on pale ribs.
  box('concrete:#776c64',0,-0.13,-6.3,9.6,0.123,12.6);
  for (let j=0;j<14;j++) for (let i=0;i<13;i++) {
    const x = -4.62 + (i-(j%2)*0.5)*0.77;
    const l = Math.max(x,-4.62), r = Math.min(x+0.77,4.62);
    if (r-l>0.006) b.floor(['stone:#a3968d','stone:#a99b93','stone:#a29489'][(i*7+j*j)%3],(l+r)/2,-0.25-j*0.5,r-l-0.006,0.494,0);
  }
  for (const s of both) box(brick,s*4.71,-0.01,-6.3,0.18,4.36,12.6);
  box(chalk,0,-0.01,-9.8,9.24,0.885,5.6);
  box(ash,0,0.875,-9.79,9.24,0.025,5.62);
  box(room,0,0.9,-12.51,9.24,3.45,0.18);
  box(brick,0,4.35,-9.8,9.6,0.17,5.6);
  box(chalk,0,3.64,-11.08,9.24,0.71,2.68);
  for (let x=-4.5;x<4.6;x+=0.9) box('metal:#cfc6ba',x,4.305,-8.25,0.05,0.045,2.5);
  for (const z of [-7,-9.48]) box('metal:#ded8ce',0,4.27,z,9.24,0.055,0.055);
  // Striped, part-folded fabric under the front edge of the porch.
  for (let j=0;j<=4;j++) rod(iron,[1.52,4.13,-6.97+j*0.31],[4.61,4.13,-6.97+j*0.31],0.023);
  for (let i=0;i<36;i++) {
    const m=['fabric:#b9a593',linen,'fabric:#574f4d','fabric:#cfbda9'][i%4];
    const p=(u,v) => [1.52+u*0.086,4.135-0.115*(v%2),-6.97+v*0.155];
    for (let j=0;j<8;j++) b.quad(m,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
    const hem=u=>[1.52+u*0.086,3.98+0.035*cos(u*tau/3),-5.73];
    b.quad(m,p(i,8),p(i+1,8),hem(i+1),hem(i));
  }

  // Deep green box reveals around the two unequal bays and the taller door surround.
  let end = -4.62;
  for (const [x,w,h,t] of [[-2.53,2.14,3.16,0.14],[0,1.66,3.72,0.23],[2.61,2.82,3.18,0.14]]) {
    const top = x ? h-0.15 : 3.08;
    box(brick,(x-w/2+end)/2,0.9,-9.62,x-w/2-end,3.45,0.24);
    box(brick,x,h,-9.62,w,4.35-h,0.24);
    for (const s of both) box(green,x+s*(w-t)/2,0.9,-9.6,t,top-0.9,0.42);
    box(green,x,top,-9.6,w,h-top,0.42);
    box('wood:#12382d',x,top-0.044,-9.66,w-2*t,0.044,0.14);
    end = x+w/2;
    const y = x ? 4.01 : 3.58, z = x ? -9.05 : -9.17;
    rod(iron,[x,y,z],[x,4.35,z],0.009);
    b.lathe(iron,x,z,y-0.14,[[0.014,0],[0.08,0.07],[0.04,0.125]],10);
    b.ball(lamp,x,y,z,0.086,0.104,0.086,10);
    b.lathe(iron,x,z,y+0.075,[[0.106,0],[0.046,0.05],[0.01,0.06]],10);
  }
  box(brick,(end+4.62)/2,0.9,-9.62,4.62-end,3.45,0.24);
  box(iron,0,3.075,-9.19,1.24,0.055,0.51);
  for (const s of both) {
    box(glass,s*0.574,0.93,-9.74,0.013,2.08,0.68);
    for (const y of [0.99,2.94]) box('metal:#baae91',s*0.575,y,-9.46,0.042,0.06,0.078);
    rod(iron,[s*0.545,1.76,-9.96],[s*0.545,2.18,-9.96],0.017);
  }
  box(green,-2.53,0.9,-9.61,1.86,0.51,0.24);
  box(glass,-2.53,1.41,-9.65,1.86,1.55,0.009);
  box(room,4.59,0.9,-11.08,0.06,2.74,2.68);
  box(room,-1.53,0.9,-10.71,0.27,2.74,1.96);
  for (let i=0;i<12;i++) box('fabric:#d6e8d9',-3.85+i*0.073,1.26,-12.34+i%2*0.04,0.074,1.57,0.08);
  for (const x of [-3.16,-2.27]) {
    rod(iron,[x,3.64,-11.2],[x,3.15,-11.2],0.008);
    b.lathe(iron,x,-11.2,3.04,[[0.123,0],[0.04,0.105]],12);
    b.disc(lamp,x,-11.2,3.026,0.107,0.107,0.018,12);
  }
  box(brick,0.28,0.9,-11.66,5.4,0.72,0.63);
  box(honey,0.28,1.62,-11.66,5.51,0.07,0.72);
  box(iron,-2.04,1.69,-11.5,0.49,0.39,0.35);
  box('metal:#d3d5ca',-2.04,1.89,-11.31,0.5,0.17,0.04);
  // Framed cinema bills and the smaller gallery grid beyond the right opening.
  function print(x,y,z,w,side,red) {
    const p = (u,v,d) => side ? [x-d,y+w*v,z+w*u] : [x+w*u,y+w*v,z+d];
    const panel = (m,u,v,a,h,d) => b.quad(m,p(u,v,d),p(u+a,v,d),p(u+a,v+h,d),p(u,v+h,d));
    panel('wood:#dab57c',-0.55,-0.83,1.1,1.66,0);
    panel('#20232e',-0.5,-0.78,1,1.56,0.009);
    for (const u of red ? [-0.23,0.22] : [0.2]) {
      b.quad('#d6b7a3',p(u-0.08,0.22,0.012),p(u-0.13,0.49,0.012),p(u+0.1,0.56,0.012),p(u+0.05,0.29,0.012));
      b.quad('#e1d6be',p(u-0.27,-0.41,0.013),p(u-0.12,0.17,0.013),p(u+0.17,0.29,0.013),p(u+0.21,0.08,0.013));
      b.quad('#323447',p(u-0.21,-0.46,0.014),p(u+0.04,0.16,0.014),p(u+0.18,0.22,0.014),p(u+0.25,-0.39,0.014));
    }
    if (red) panel('#b72f25',-0.5,-0.61,1,0.64,0.016);
    for (let i=0;i<5;i++) panel('#efe7cd',-0.44,(red?-0.14:0.64)-i*0.088,0.29+0.07*cos(i),0.032,0.02);
  }
  for (let i=0;i<2;i++) {
    print(0.9+i*0.84,2.48,-12.36,0.65,false,i);
    print(4.54,2.52,-11.37+i*0.93,0.72,true,i);
  }
  box(chalk,3.81,1.64,-12.36,1.46,1.48,0.04);
  for (let i=0;i<6;i++) print(3.38+0.43*(i%3),2.08+0.61*(i%2),-12.31,0.32,false,i%2);
  box('fabric:#84625b',3.89,0.96,-10.95,1.05,0.46,2.17);
  for (let i=0;i<3;i++) box('fabric:#6b6b32',4.05,1.42,-10.25-i*0.66,0.41,0.39,0.6);

  // Each flowerpot has a flared lip, soil, a spray of leaves and optional umbels.
  function plant(x,y,z,r,m,flower,stem=0) {
    const h = r*(r>0.2?1.26:1.52);
    b.lathe(m,x,z,y,[[r*0.68,0],[r*0.95,h*0.81],[r,h*0.83],[r,h]],10);
    b.disc('#493523',x,z,y+h-0.014,r*0.96,r*0.96,0.012,10);
    y += h;
    if (stem) rod(honey,[x,y,z],[x,y+stem,z],0.026,0.015);
    y += stem;
    const shrub=m===brick, palm=stem&&!shrub;
    for (let i=0;i<(shrub?87:38);i++) {
      const a=i*2.4+x, l=r*(palm?2.25:shrub?1.83:1.43), k=i%11/11;
      const p=(u,v,w) => [x+l*(cos(a)*u-sin(a)*w),y+l*v,z+l*(sin(a)*u+cos(a)*w)];
      const t=palm?0.034:0.16, v=shrub?2.25*k-1.42:k, d=0.71+0.4*sin(i*8);
      b.quad(['#274d22','#417135','#628437','#1e4927'][i%4],p(0,0,0),p(d*0.68,v,-t),p(d,v-(palm?0.48:0.12),0),p(d*0.67,v+0.05,t));
    }
    if (flower) for (let i=0;i<3;i++) {
      const u=x+r*cos(i*2.1), v=z+r*sin(i*2.1), a=y+r*(2+i*0.42);
      rod('#4e7327',[x,y,z],[u,a,v],0.006,0.004,4);
      for (let j=0;j<7;j++) {
        const px=u+0.32*r*sin(j*2.4), pz=v+0.32*r*cos(j*2.4), py=a+r*0.22*sin(j);
        const dx=r*0.32*cos(j*2.71), dz=r*0.32*sin(j*2.71);
        b.quad(flower,[px-dx,py,pz-dz],[px,py+r*0.36,pz-0.19*r],[px+dx,py,pz+dz],[px,py-0.27*r,pz+0.12*r]);
      }
    }
  }
  plant(-4.15,0.9,-8.9,0.18,'#8e8f91',null,1.26);
  plant(1.02,0.9,-8.95,0.135,chalk,null,0.84);
  plant(-1.11,0.9,-9.05,0.175,chalk);
  b.disc(iron,-3.78,-9.08,0.9,0.147,0.147,0.61);
  function balustrade(l,r) {
    for (const y of [0.908,1.515]) box(rail,(l+r)/2,y,-7.03,r-l,0.037,0.046);
    const n=Math.ceil((r-l)/0.123);
    for (let i=0;i<=n;i++) box(rail,l+i*(r-l)/n,0.94,-7.03,0.022,0.58,0.024);
  }
  balustrade(-4.61,-0.99); balustrade(0.55,4.61);
  for (const x of [-3.13,-2.36,-1.54]) {
    box(rail,x,1.27,-6.89,0.29,0.036,0.34);
    plant(x,1.306,-6.88,0.238,'#9b4b37');
  }
  for (let i=0;i<6;i++) {
    const y=i*0.15, z=-5.48-i*0.31;
    if (i<5) {
      box(chalk,-0.22,0,z-0.155,1.54,y+0.122,0.31);
      box(ash,-0.22,y+0.122,z-0.14,1.552,0.028,0.34);
    }
    box('#786b63',-0.22,y+0.117,z+0.014,1.552,0.009,0.016);
    for (const s of both) {
      const x=-0.22+s*0.77;
      if (i<5) for (const dz of [0,0.155]) box(rail,x,y+0.128,z-dz,0.029,0.635+dz*0.484,0.031);
      if (i>0 && i<5) plant(x-0.123*s,y+0.15,z-0.116,0.082,'#b08a54',[null,'#f9ebe9','#ee958d','#d96763',null][i]);
    }
  }
  for (const x of [-0.99,0.55]) {
    for (const y of [0.17,0.764]) rod(rail,[x,y,-5.48],[x,y+0.75,-7.03],0.031,0.031,4);
    plant(x,0,-5.365,0.11,'#899873','#bc6545');
  }
  // Wall rack, with the paired blue ceramic rosettes over three rows of pots.
  for (const z of [-9.28,-8.24,-7.2]) box(rail,4.54,0.9,z,0.042,3.43,0.036);
  for (let i=0;i<5;i++) {
    box(rail,4.44,1.45+i*0.56,-8.24,0.25,0.025,2.12);
    if (i<3) for (let j=0;j<3;j++) plant(4.38,1.475+i*0.56,-8.7+j*0.46,0.108,
      ['#b64874','#cbac42','#a13e66','#bc5641','#b8966b','#b35a45','#97424e','#008d90','#b04b38'][3*i+j]);
  }
  box(iron,4.46,3.16,-8.24,0.09,0.32,0.69);
  for (const z of [-8.39,-8.09]) {
    box('#2051a1',4.404,3.18,z,0.024,0.269,0.28);
    for (let i=0;i<8;i++) {
      const a=i*PI/4, p=(r,t) => [4.386,3.314+r*sin(a+t),z+r*cos(a+t)];
      b.quad('#82d7e6',p(0.027,0),p(0.08,-0.34),p(0.13,0),p(0.08,0.34));
    }
  }

  // Bent ladder backs at the left table, dark spindle and pierced backs by the pool.
  function chair(x,z,a,kind,y=0) {
    const m=kind?walnut:honey, p=(u,h,v) => [x+cos(a)*u+sin(a)*v,y+h,z+cos(a)*v-sin(a)*u];
    for (const s of both) {
      for (const t of both) rod(m,p(s*0.186,0,t*0.21),p(s*0.158,0.435,t*0.153),0.014,0.025);
      rod(m,p(s*0.158,0.41,0.153),p(s*0.19,0.879,0.237),0.022,0.017);
      rod(m,p(s*0.158,0.39,0.153),p(s*0.158,0.39,-0.153),0.026);
    }
    b.disc('fabric:#35271f',x,z,y+0.408,0.223,0.216,0.054,12);
    if (kind===1) for (let i=-2;i<=2;i++) rod(m,p(i*0.049,0.45,0.16),p(i*0.057,0.84,0.246),0.012);
    for (let i=-4;i<4;i++) {
      const q=(j,h,d=0) => p(j*0.053,h,0.101+h*0.191-j*j*0.0025+d);
      const strip=(h,k,l) => b.quad(m,q(i,h),q(i+1,h),q(i+1,l),q(i,k));
      const cap=j=>kind?0.906:0.96-0.006*j*j;
      strip([0.72,0.804,0.67][kind],cap(i),cap(i+1));
      if (!kind) for (let j=0;j<3;j++) strip(0.49+j*0.079,0.532+j*0.079,0.532+j*0.079);
      if (kind===2) b.quad('#bab7a5',q(i+0.24,0.697,-0.004),q(i+0.5,0.711,-0.004),q(i+0.76,0.697,-0.004),q(i+0.5,0.683,-0.004));
    }
  }
  function table(x,z,y,shape) {
    const square=shape===1, wood=shape===2, r=square?0.62:0.423;
    for (const s of both) for (const t of both)
      rod(honey,[x+s*r*0.78,y,z+t*0.32],[x+s*r*0.63,y+0.72,z+t*0.233],0.019,0.034);
    if (square) box(honey,x,y+0.71,z,2*r,0.051,0.86);
    else b.disc(wood?walnut:honey,x,z,y+0.71,r,r,0.051,32);
    if (wood) return;
    const p=(j,f,trim=0) => {
      const a=j*PI/16, fold=0.053+0.034*sin(a*12), d=square?Math.max(abs(cos(a)),abs(sin(a))):1;
      const l=1/d+f*fold+trim;
      return [x+l*r*cos(a),y+0.765-f*(0.223+0.24*(abs(sin(a*2))**8)+fold),z+l*(square?0.43:r)*sin(a)];
    };
    for (let i=0;i<32;i++) {
      b.quad(linen,p(i,0),p(i+1,0),p(i+1,1),p(i,1));
      b.quad('fabric:#ceb9b1',p(i,0.87,0.012),p(i+1,0.87,0.012),p(i+1,0.915,0.012),p(i,0.915,0.012));
    }
    if (square) box('stone:#afb7b7',x,y+0.761,z,1.24,0.022,0.86);
    else b.disc('stone:#bec5c4',x,z,y+0.761,r,r,0.022,32);
  }
  table(-2.1,-6.11,0,0); table(0.29,-4.34,0,0); table(2.15,-5.79,0,1); table(3.6,-7.95,0.9,1);
  for (const a of [-1.57,-0.24,2.21]) chair(-2.1+0.55*sin(a),-6.11+0.55*cos(a),a,0);
  chair(-0.2,-4.04,-0.95,1); chair(0.82,-4.49,1.82,1); chair(-3.13,-8.92,0.25,0,0.9);
  // Tufted burnt-orange backrest against the landing.
  box(brick,1.97,0,-6.59,2.37,0.365,0.77);
  box('fabric:#503b2b',1.97,0.365,-6.59,2.37,0.1,0.77);
  box('fabric:#ad451b',1.97,0.465,-6.907,2.37,0.586,0.143);
  for (let j=0;j<8;j++) for (let i=0;i<32;i++) {
    const q=(u,v) => [0.785+0.074*u,0.465+0.073*v,-6.803+0.029*cos(u*PI/2)*cos(v*PI/2)];
    b.quad('fabric:#cf561c',q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1));
    if ((i+j)%4===0 && !(i%2)) rod('#742f1c',q(i,j),[0.785+0.074*i,0.465+0.073*j,-6.756],0.012);
  }
  box(chalk,4.15,0,-5.24,0.92,0.31,3.52);
  box(brick,4.15,0.31,-5.24,0.93,0.14,3.52);
  for (let i=0;i<9;i++) plant(4.15,0.45,-6.69+i*0.36,0.223,brick,null,0.45+0.36*(1+sin(i*4)));
  rod(iron,[2.73,0,-4.94],[2.73,2.89,-4.94],0.028);
  for (let i=0;i<8;i++) {
    const p=(j,r,y) => [2.73+r*cos(j*PI/4),y,-4.94+r*sin(j*PI/4)];
    b.quad('fabric:#b49e8c',p(i,0.04,2.89),p(i,1.84,2.2),p(i+1,1.84,2.2),p(i+1,0.04,2.89));
    rod(iron,p(i,0,2.85),p(i,1.84,2.19),0.011);
  }
  // Turquoise basin, individual cobalt caps and a small upright spray head.
  box('tile:#84b6b5',0.72,0,-1.55,1.8,0.345,2.52);
  box('tile:#318e9f',0.72,0.345,-1.55,1.79,0.023,2.51);
  b.floor('glass:#79e3ec',0.72,-1.55,1.48,2.2,0.412);
  for (let i=0;i<10;i++) for (let j=0;j<14;j++) if (!i || !j || i===9 || j===13) {
    const x=0.18*i-0.09,z=-0.38-j*0.18;
    box('#ab9881',x,0.345,z,0.18,0.092,0.18);
    box(['stone:#484779','stone:#383565','stone:#45467c'][(i+j)%3],x,0.437,z,0.174,0.018,0.174);
  }
  for (const [x,z,m] of [[-0.09,-0.38,'#833c2d'],[1.53,-0.38,'#235d85'],[1.53,-1.99,'#763825'],[-0.09,-2.72,'#285478'],[0.62,-2.72,'#943832']])
    plant(x,0.455,z,0.098,m,'#db1b21');
  rod(iron,[0.72,0.36,-1.55],[0.72,0.694,-1.55],0.021,0.014);
  b.disc('metal:#dad8bc',0.72,-1.55,0.693,0.032,0.032,0.038,10);
  for (let i=0;i<17;i++) {
    const r=0.39+0.137*cos(i*7), p=t=>[0.72+r*cos(i*2.4)*t,0.731+0.18*(t-t*t)-0.318*t*t,-1.55+r*sin(i*2.4)*t];
    for (let j=0;j<6;j++) rod('glass:#d5ffff',p(j/6),p((j+1)/6),0.004,0.003,4);
    b.disc('#a8dadd',p(1)[0],p(1)[2],0.415,0.019,0.013,0.002,6);
  }
  table(2.53,-1.51,0,2); chair(2.48,-0.91,0.04,2); chair(2.54,-2.11,PI,2);
  box('#37201a',2.52,0.762,-1.51,0.29,0.021,0.164);
  b.lathe('#f9e3ca',2.47,-1.51,0.783,[[0,0],[0.047,0.002],[0.07,0.016]],18);
  b.lathe('metal:#b99643',2.47,-1.51,0.798,[[0.068,0],[0.071,0.004]],18);
  b.lathe('#8c3012',2.47,-1.51,0.786,[[0.026,0],[0.031,0.025],[0.024,0.073],[0.03,0.094],[0,0.094]],16);
  b.lathe(glass,2.47,-1.51,0.786,[[0.029,0],[0.034,0.024],[0.026,0.073],[0.035,0.108]],16);
  rod('#efbb4e',[2.564,0.794,-1.47],[2.618,0.795,-1.536],0.011,0.007);
}
