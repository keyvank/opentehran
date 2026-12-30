export const section = {
  title: 'Bamland waterfront terrace · lanterns and inset benches',
  fa: 'نیمکت‌ها و فانوس‌های تراس رو به دریاچهٔ بام‌لند',
  photos: [
    // Balad, Bamland: poi_photo-2869645 (occupied seats), 905807 (end detail), 851501 (lake).
    'https://cdn.balad.ir/crowd-images/all/original/1bb84348496144abaa3901ffed0257d5-image_picker1ffb678e-b212-4f42-9f35-6f142b454f09.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/0830b95c6620435d85224052c7a2516b-ei_1648552429937.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c0a9abd015cc420ab433e3b62fd3f2c5-9AA7E1DA-0416-4D83-A1B8-80BAFF8250E9.jpeg',
    // Kojaro: view over the stepped parapet and close view of the lantern ironwork.
    'https://api2.kojaro.com/media/2021-9-3325cc40-d24e-490d-a676-603c7cca6cd7-67c4610cc1067c5ba76789e0?w=1080&q=75',
    'https://api2.kojaro.com/media/2020-9-216e6be1-0f66-4707-88cd-33e6a1c6ad68-67c46106c1067c5ba766cbe7?w=1080&q=75'
  ],
  observed: 'At the stair landing people sit on long black copings over white walls. Three horizontal rails run behind the seats. Lit piers divide the bays; a square open-sided bin stands beside the middle pier. Hanging lanterns have diamond grilles and curled brackets.',
  estimated: 'These are terrace benches, not seats at the waterline. Heights scaled from seated visitors; dark stone finish, fixings, lamp spacing and rear planting inferred. The lower garden, lake and distant skyline are compressed into the backdrop.',
  camera: [-3.36,1.62,4.14], target: [-1.63,1.15,0]
};

export function draw(b) {
  const iron='metal:#28272a', edge='metal:#514e4a', white='plaster:#f3ecdb', cap='stone:#333338';
  const light='glow:#ffdf92', sides=[-1,1];
  let seed=69;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const box=(...a)=>b.box(...a);
  const bar=(a,c,r=.009)=>b.rod(iron,a,c,r,r,5);

  // Pale sawn flags, staggered butt joints and the darker skirting at the wall.
  box('concrete:#978c80',0,-1.23,2.2,12,1.218,5.2);
  const flags=['stone:#d8cab6','stone:#d1c5b6','stone:#d6ccbf','stone:#ddd0ba'];
  for(let j=0;j<10;j++) for(let i=0;i<10+(j%2);i++) {
    const a=Math.max(-6,-6+1.2*i-.6*(j%2)), c=Math.min(6,-4.8+1.2*i-.6*(j%2));
    box(flags[Math.floor(4*rand())],(a+c)/2,-.012,j*.52-.14,c-a-.005,.012,.516);
  }
  b.floor('stone:#b9aa94',0,.31,9.6,.19,.002);
  b.floor('stone:#978a7b',0,.26,9.6,.086,.003);
  box('concrete:#9e9589',0,0,-.045,9.6,.052,.57);
  for(const x of [-2.22,2.22]) {
    box('plaster:#c2b9a7',x,.052,-.06,3.76,.28,.562);
    box('plaster:#d2c8b7',x,.302,.225,3.76,.03,.01);
    box('stone:#403c39',x,.332,-.046,3.76,.018,.58);
    // Thick slab caps, with a narrow polished arris turning over the nose.
    for(let i=-1;i<=1;i++) {
      const m=x+i*1.25, a=m-.623, c=m+.623;
      box(white,m,.052,.225,1.246,.25,.012);
      box(cap,m,.35,-.04,1.246,.087,.62);
      box('stone:#29282b',m,.355,.274,1.246,.074,.008);
      b.quad('stone:#5b5855',[a,.429,.278],[c,.429,.278],[c,.437,.27],[a,.437,.27]);
    }
    for(const dx of [-1.68,-.57,.57,1.68]) {
      const u=x+dx;
      box(iron,u,.437,-.234,.117,.013,.124);
      for(const s of sides) b.disc(edge,u+.038*s,-.193,.45,.009,.009,.006,6);
      box(iron,u,.45,-.234,.049,.65,.049);
    }
    for(const y of [.64,.846]) box(iron,x,y,-.235,3.76,.023,.024);
  }
  box(iron,0,1.098,-.234,9.64,.045,.066);
  box(edge,0,1.143,-.234,9.64,.004,.064);
  for(const x of [-4.44,0,4.44]) {
    const brick=x>0;
    box(brick?'brick:#b27652':white,x,0,-.004,.7,.782,.71);
    if(brick) {
      for(let i=0;i<8;i++) box(i%3?'stone:#ac704b':'stone:#c28661',x-.308+i*.088,.782,0,.081,.099,.722);
    } else {
      box(cap,x,.782,0,.753,.075,.756);
      box('stone:#bbb0a0',x,.002,.354,.696,.045,.012);
      // Recessed pier light, bezel, opal lens and short reflections on the flags.
      box('metal:#918269',x,.38,.352,.163,.163,.012);
      b.ball(light,x,.462,.363,.077,.077,.015,16);
      for(let i=0;i<8;i++) {
        const w=.051+.113*Math.sin(Math.PI*(i+1)/9), z=.382+i*.052;
        b.floor(i<4?'#efdab3':'#e2cfb1',x,z,w*2,.054,.005+i*.0001);
        b.floor(i<4?'#ffe6ac':'#f6deb3',x,z,w,.049,.007);
      }
    }
    box(iron,x,brick?.881:.857,-.234,.048,brick?.217:.241,.048);
  }
  // Square bin, four inset panels around the liner, open throat and screened lid.
  const bx=.85, bz=.59;
  b.floor('stone:#938678',bx+.042,bz+.032,.6,.54,.002);
  box('metal:#323437',bx,.035,bz,.432,.574,.432);
  for(const s of sides) for(const t of sides) box(iron,bx+s*.219,.014,bz+t*.219,.041,.866,.041);
  for(const y of [.012,.598,.862]) box(edge,bx,y,bz,.49,.038,.49);
  b.floor('#17171a',bx,bz,.414,.414,.637);
  for(let i=-6;i<=6;i++) box(iron,bx+i*.031,.9,bz,.016,.005,.387);

  function lantern(x,z) {
    const u=x+.42;
    b.lathe(iron,x,z,.52,[[.15,0],[.15,.048],[.123,.067],[.119,.16],[.09,.189],[.065,.51],
      [.09,.52],[.09,.554],[.062,.58],[.045,.65],[.045,2.708],[.073,2.73],[.074,2.93],[.016,2.99],[.002,3.08]],12);
    for(const y of [.69,1.04,1.17,3.27,3.44]) b.disc(edge,x,z,y,y<1.17?.115:.078,y<1.17?.115:.078,.018,12);
    box(iron,x+.235,3.36,z,.48,.032,.039);
    b.rod(iron,[u,3.205,z],[u,3.51,z],.024,.007,8);
    for(const s of sides) {
      let a=[x+.064,3.34,z];
      for(let i=0;i<18;i++) {
        const t=i*.38,r=.095-.0043*i;
        const p=[x+.16-r*Math.cos(t),3.29+s*r*Math.sin(t),z];
        bar(a,p,.011); a=p;
      }
    }
    box(light,u,2.73,z,.336,.365,.336);
    for(const y of [2.713,3.095]) box(iron,u,y,z,.369,.021,.369);
    for(const s of sides) {
      for(const t of sides) box(iron,u+s*.17,2.72,z+t*.17,.018,.384,.018);
      // Clip the two sets of crossed glazing bars to each face of the lamp.
      for(const front of [true,false]) {
        const pt=(d,y)=>front?[u+d,y,z+s*.172]:[u+s*.172,y,z+d];
        const hip=(a,r,y)=>front?[u+a*r,y,z+s*r]:[u+s*r,y,z+a*r];
        b.quad(iron,hip(-1,.218,3.12),hip(1,.218,3.12),hip(1,.019,3.22),hip(-1,.019,3.22));
        for(const t of sides) for(let i=-2;i<=2;i++) {
          const a=Math.max(-.17,-.17-i*.122), c=Math.min(.17,.17-i*.122);
          bar(pt(a,2.912+t*(a+i*.122)),pt(c,2.912+t*(c+i*.122)),.0055);
        }
      }
    }
    box(edge,u,3.108,z,.436,.012,.436);
    b.disc(iron,u,z,3.21,.041,.041,.036,8);
  }
  // Matching row of lanterns over the lower walk, behind the seat backs.
  box(white,-2.27,-1.23,-2.12,5.28,1.687,.56);
  box(cap,-2.27,.457,-2.12,5.32,.063,.6);
  for(const x of [-4.44,-2.27,-.1]) lantern(x,-2.12);
  bar([-4.44,3.26,-2.12],[-.1,3.26,-2.12],.006);
  box('stone:#b9ac9c',0,-1.39,-5.7,30,.16,10.6);
  box('brick:#b77b57',0,-1.23,-5,23,.66,1.65);
  box('stone:#925c43',0,-.57,-5,23,.054,1.7);
  for(let i=0;i<40;i++) b.ball(i%3?'#626943':'#81814a',i*.57-11.3,-.48,-4.85,.54,.3+rand()*.28,.63,5);
  const autumn=['#9c552d','#ba7435','#d09244','#9a7837','#a04726','#dbad59'];
  for(const x of [-6.4,-4.35,1.67,4.7,6.1,8.5,11]) {
    const z=-5.4+rand()*.65, h=3+rand()*2.2;
    b.rod('wood:#78513b',[x,-.52,z],[x,h,z],.092,.014,7);
    for(let i=0;i<12;i++) {
      const t=i*2.4, y=h*(.18+i*.072), r=.47-.022*i, u=x+r*Math.cos(t), v=z+r*Math.sin(t);
      b.rod('wood:#6a4b35',[x,y-.85,z],[u,y+.26,v],.035,.007,5);
      const length=.41+rand()*.43;
      b.ball(autumn[Math.floor(rand()*5)],u,y+.22,v,.259,length,.259,5);
      for(let j=0;j<23;j++) {
        const a=rand()*6.28, d=rand()*2-1, radius=.28*Math.sqrt(1-d*d)+rand()*.081;
        const X=u+radius*Math.cos(a), Z=v+radius*Math.sin(a), Y=y+.22+d*length;
        const w=.035+rand()*.069, tilt=.075*Math.cos(a);
        b.quad(autumn[Math.floor(rand()*6)],[X,Y-w,Z],[X-w,Y,Z+tilt],[X+tilt,Y+w*1.6,Z],[X+w,Y,Z-tilt]);
      }
    }
  }
  // Narrow glimpse of Chitgar beyond the gardens, with broken horizontal glints.
  for(const x of [-24,24]) b.floor('#62939d',x,-21.8,48,22.4,-1.43);
  for(let i=0;i<390;i++) b.floor(['#7baeb1','#518493','#bad2c8'][i%3],
    rand()*55-21,-11-rand()*21,.14+rand()*1.08,.04+rand()*.14,-1.425+rand()*.003);
  box('#6b7973',0,-1.46,-33.5,96,.57,1);
  for(let i=0;i<28;i++) {
    const x=6+i*.91, h=.36+rand()*2.27;
    box(i%3?'#a1a5a4':'#c3b9ab',x,-.89,-33.5,.87,h,.76);
    box('#889393',x+.27,-.89,-33.1,.15,h*.96,.05);
  }
}
