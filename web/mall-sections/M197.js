export const section = {
  title: 'Tirajeh 2 · Stepped trainer window',
  fa: 'تیراژه ۲ · ویترین پلکانی کفش ورزشی',
  photos: [
    // Balad, Tirajeh 2, poi_photo-283705 (window) and poi_photo-283703 (gallery finishes).
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-f1224b20b4854e0ab39be344bf3250a7.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d8983b53330049dda36378ad1f82db2c.jpg'
  ],
  observed: 'Tall butt-jointed glass over a dark sill; a striped sports mannequin stands beside red and white descending blocks and a second line of shoes at the glass. Behind are a perforated screen, red shelf dividers and cream overhead panels. An open steel bin sits against the tiled pier.',
  estimated: 'Scaled from the mannequin and shoes. The last step, pane widths, shelf returns and depth beyond the display are extrapolated from the oblique view. Footwear is simplified; no legible shop name in the crop.',
  camera: [2.12, 1.6, 2.94], target: [.17, 1.075, -.08]
};

export function draw(b) {
  const white = 'plaster:#faf6ed', steel = 'metal:#c6c4bd', black = 'metal:#29252a';
  const wine = '#921f1b', pane = 'glass:#c3e2e4', warm = 'glow:#fff2d6';
  const light = (x,y,z) => {
    b.lathe(steel,x,z,y,[[.064,0],[.083,0],[.083,.022]],12);
    b.disc(warm,x,z,y,.064,.064,.006,12);
  };
  // Cream paving, offset square inlays and the narrow line beside the window.
  b.box('stone:#b9ab99',-3.5,-.116,2.8,16,.11,5.6);
  for (let i=-14;i<6;i++) for (let j=0;j<7;j++)
    b.floor(['#eee4d3','#f1e7d7','#ebdfce'][(28+i+j*j)%3],i*.8-.3,j*.8+.4,.796,.796,0);
  for (let i=-6;i<=2;i++) {
    b.floor('stone:#966450',i*1.6-.42,2.54,.235,.275,.002);
    b.floor('stone:#765247',i*1.6-.18,2.265,.235,.27,.002);
  }
  b.floor('stone:#b4795c',.48,.865,1.3,.13,.002);
  b.floor('stone:#805846',1.27,.94,.276,.28,.002);
  b.box('stone:#e7dac6',-3.5,-.12,-2.5,16,.12,5);
  b.box(white,-3.5,3.2,.3,16,.16,10.6);
  for (let i=0;i<32;i++) b.box('wood:#483328',-3.5,3.13,1.15+i*.073,16,.074,.052);
  for (let i=-7;i<=2;i++) light(1.46*i,3.18,.55);
  b.box('wood:#4d372e',-3.5,2.96,0,16,.24,.14);
  b.box(steel,-3.5,2.925,.025,16,.035,.095);

  // A trainer last, swept from heel to raised toe. The aisle row gets collars, facings and laces.
  const colors = ['#27242a','#dfccad','#c9cab6','#e4edf5','#35363a','#b0252c','#285461','#f9f0e5','#d58e79','#523a32'];
  function shoe(x,y,z,a,k,shade) {
    const c=Math.cos(a), s=Math.sin(a), p=(u,h,v)=>[x+c*u-s*v,y+h,z+s*u+c*v];
    const skin=colors[k], rubber=k===0?'#4b4546':'#f3eddf';
    const rows=[[-.14,.026,.107,.002],[-.103,.045,.122,0],[-.04,.046,.128,0],
      [.055,.054,.072,.001],[.113,.046,.063,.004],[.149,.021,.049,.014]];
    let prev;
    for (let i=0;i<rows.length;i++) {
      if (!shade && (i===1 || i===4)) continue;
      const [u,w,h,l]=rows[i], r=[p(u,l,-w),p(u,l+.027,-w),p(u,h,-w*.61),p(u,h,w*.61),p(u,l+.027,w),p(u,l,w)];
      if (prev) for (let j=0;j<6;j++) {
        const t=(j+1)%6;
        b.quad(j===0||j>=4?rubber:skin,prev[j],r[j],r[t],prev[t]);
      }
      if (!i || i===5) {
        b.quad(rubber,r[0],r[1],r[4],r[5]);
        b.quad(skin,r[1],r[2],r[3],r[4]);
      }
      prev=r;
    }
    if (!shade) return;
    b.quad(shade,p(-.145,-.001,-.043),p(.14,-.001,-.056),p(.154,-.001,.05),p(-.131,-.001,.051));
    b.quad('#30292b',p(-.118,.119,-.017),p(-.056,.129,-.021),p(-.056,.129,.021),p(-.118,.119,.017));
    for (let j=0;j<4;j++) {
      const u=-.034+.02*j,h=.127-.0118*j;
      b.quad(k===3?'#3673ae':rubber,p(u,h,-.029),p(u+.007,h-.004,-.029),p(u+.01,h-.006,.029),p(u+.003,h-.002,.029));
    }
    for (const d of [-1,1]) b.quad(k===3?'#316eb4':rubber,p(-.066,.042,d*.046),p(-.036,.042,d*.047),p(.02,.089,d*.037),p(-.002,.102,d*.036));
  }

  // Shoe wall turns away from the glass: painted flared fins, bright pelmets, glass shelf edges.
  function shelves(side,count) {
    const pos=(u,y,v)=>side?[-1.85+v,y,-.8-u]:[u-1.42,y,-4.88+v];
    const block=(key,u,y,v,w,h,d)=>b.box(key,...pos(u,y,v),side?d:w,h,side?w:d);
    block('#e8dcca',count/2,0,-.045,count,3.2,.09);
    for (let i=0;i<=count;i++) {
      block(wine,i,0,.2,.125,3.2,.4);
      for (const d of [-1,1]) {
        const arch=t=>pos(i+d*(.062+.17*(1-Math.cos(t))),2.62+.52*Math.sin(t),.4);
        for (let j=0;j<7;j++) {
          const a=arch(j*Math.PI/14),c=arch((j+1)*Math.PI/14);
          b.quad(wine,a,c,[c[0],3.2,c[2]],[a[0],3.2,a[2]]);
        }
      }
      if (i===count) break;
      block(white,i+.5,.04,.18,.875,.206,.36);
      block(white,i+.5,1.96,.18,.875,1.24,.36);
      block('#b8a892',i+.5,2.685,.361,.875,.008,.003);
      block(black,i+.5,1.929,.18,.875,.031,.36);
      light(...pos(i+.5,1.909,.214));
      for (let j=0;j<4;j++) {
        const h=.26+j*.424;
        block(pane,i+.5,h-.014,.176,.874,.012,.352);
        block('metal:#807367',i+.5,h-.015,.352,.874,.015,.009);
        for (let k=0;k<3;k++) {
          const a=(side?0:1.57)+.46*((k+j+i)%3-1);
          shoe(...pos(i+.25+.25*k,h,.18),a,(i*3+j*7+k*2)%10);
        }
      }
    }
  }
  shelves(true,4);
  shelves(false,5);
  b.box('#dbcab3',3.65,0,-2.4,.15,3.2,4.9);
  for (const z of [-1.54,-3.34]) for (const x of [-.68,1.04,2.82]) light(x,3.18,z);

  // Slim glazing channels, polished butt edges and a genuine open lattice behind the plinths.
  b.box('#62584d',.255,0,-.42,4.11,.064,.84);
  b.box(black,.255,0,0,4.11,.059,.055);
  b.box(steel,.255,.059,0,4.11,.008,.047);
  b.box(black,.255,2.855,0,4.11,.07,.07);
  for (let i=0;i<3;i++) {
    const x=-1.8+i*1.37;
    b.quad(pane,[x,.066,0],[x+1.366,.066,0],[x+1.366,2.855,0],[x,2.855,0]);
    if (i) b.box('metal:#749291',x-.002,.066,-.006,.005,2.79,.012);
    light(x+.68,3.18,-.34);
  }
  b.box(black,-1.8,0,-.39,.06,2.96,.85);
  b.box(black,2.31,0,0,.036,2.96,.058);
  b.box(black,.57,.064,-.795,3.46,.27,.062);
  b.box(black,.57,.506,-.795,3.46,.047,.07);
  for (let i=0;i<7;i++) b.box(black,.57,.334+i*.025,-.795,3.46,.014,.026);
  for (let i=0;i<139;i++) {
    const x=-1.16+i*.025;
    b.quad(black,[x,.334,-.79],[x+.014,.334,-.79],[x+.014,.506,-.79],[x,.506,-.79]);
  }
  for (let i=0;i<6;i++) {
    const x=-.82+i*.506, h=.59-i*.083;
    b.box(i%2?'#c73b30':white,x,.064,-.475,.503,h-.064,.432);
    const pair=i===1||i===2;
    for (const d of pair?[-1,1]:[0]) shoe(x+d*.08,h+.002,-.47,i===4?.23:1.26+d*.065,i,i%2?'#a4332c':'#d7cdbf');
    shoe(x,.066,-.127,.21,[6,7,8,9,0,1][i],'#43372f');
  }

  // Sleeveless striped kit on the glossy ivory form at the end of the run.
  const mx=-1.435, mz=-.36, ivory='#ffeed2', dark='fabric:#302e32', red='fabric:#e02c3c', grey='fabric:#82807b';
  b.disc('metal:#958371',mx,mz,.064,.247,.199,.012,20);
  b.lathe(dark,mx,mz,0,[[.15,.914],[.174,1.03],[.15,1.18],[.17,1.29]],16,.69);
  for (const [y,r,h,t,m] of [[1.29,.17,.045,.18,grey],[1.335,.18,.07,.191,red],[1.405,.191,.042,.195,grey],[1.447,.195,.093,.203,dark],[1.54,.203,.045,.07,dark]])
    b.lathe(m,mx,mz,y,[[r,0],[t,h]],16,.69);
  b.rod(ivory,[mx,1.56,mz],[mx,1.68,mz],.067,.06,12);
  b.lathe(ivory,mx,mz+.012,1.624,[[.038,0],[.077,.058],[.093,.165],[.075,.226],[.033,.252],[0,.257]],16,1.1);
  b.ball(ivory,mx+.068,1.728,mz+.087,.021,.032,.021,7);
  for (const d of [-1,1]) {
    const x=mx+d*.099, z=mz-d*.046, arm=mx+d*.275;
    b.ball(ivory,mx+d*.07,1.732,mz-d*.052,.019,.03,.019,7);
    b.ball(ivory,x,.113,z+.052,.054,.037,.119);
    b.lathe(ivory,x,z,.097,[[.046,0],[.037,.124],[.059,.298],[.05,.411],[.069,.56]],12,1.12);
    for (const [y,m] of [[.562,dark],[.609,grey],[.656,red],[.703,grey],[.75,dark]])
      b.lathe(m,x,z,y,[[.085,0],[y===.75?.092:.085,y===.75?.258:.047]],12,1.21);
    b.ball(ivory,mx+d*.195,1.49,mz,.064,.078,.073);
    b.rod(ivory,[mx+d*.195,1.51,mz],[arm,1.244,mz],.064,.043,10);
    b.rod(ivory,[arm,1.254,mz],[arm,1.012,mz+.06],.049,.029,10);
    b.ball(ivory,arm,.977,mz+.067,.032,.076,.044,8);
    b.ball(ivory,arm-d*.029,.976,mz+.099,.014,.035,.017,7);
  }

  // Pier, hinged bin and luminous uprights of the neighbouring window.
  b.box('#776d64',-2.085,0,-.19,.51,2.96,.5);
  for (let i=0;i<5;i++) b.box('stone:#d0c6bb',-2.085,i*.59,.071,.502,.583,.027);
  const bx=-2.085;
  b.disc('#ac9986',bx,.293,.002,.221,.209,.002,24);
  b.disc(black,bx,.29,.004,.191,.191,.044,24);
  b.lathe(steel,bx,.29,.048,[[.18,0],[.176,.565],[.182,.586]],24);
  b.lathe(black,bx,.29,.627,[[.182,0],[.19,.034],[.172,.052],[.145,.052],[.145,0]],24);
  b.disc('#16151a',bx,.29,.58,.164,.164,.017,24);
  b.ball(black,bx,.819,.119,.177,.177,.03,18);
  b.box('#527497',bx,.462,.467,.084,.055,.006);
  b.box(white,-11.39,0,-.8,.1,3.2,1.6);
  b.box(white,-6.85,0,-1.64,9.04,3.2,.09);
  for (let i=0;i<6;i++) {
    const x=-3.09-i*1.5;
    b.quad(pane,[x-.75,.035,0],[x+.75,.035,0],[x+.75,2.925,0],[x-.75,2.925,0]);
    b.box(steel,x-.75,0,0,.02,2.93,.035);
    b.box('glow:#e3fcff',x+.648,.32,-1.24,.064,1.95,.05);
    b.box(white,x,0,-1.413,1.49,.31,.36);
    for (let j=0;j<5;j++) {
      b.box(steel,x,.32+j*.354,-1.41,1.25,.022,.34);
      for (let k=0;k<4;k++) b.box(colors[(i+j*3+k)%10],x-.465+k*.31,.342+j*.354,-1.392,.23,.12+.03*((j+k)%3),.19);
    }
  }
  b.box(steel,-6.85,0,0,9.02,.04,.06);
}
