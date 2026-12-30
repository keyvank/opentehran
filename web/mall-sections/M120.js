export const section = {
  title: 'Sana atrium café · six dining booths', fa: 'شش جفت نیمکت کافهٔ آتریوم سانا',
  photos: [
    // Balad, Sana Shopping Center, 7mhzdHWaOIV3J2. The tables are in place in the plan view.
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-356753c8a69b460b945674d8992fad58.jpg', // poi_photo-281977
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-73432d9c63484de4bf919bafabd2841b.jpg', // poi_photo-281976
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-38f62b850928449c8dbd71ff69e47105.jpg', // poi_photo-281975, Karnaval
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-85f26f19fad148c2bef44a728bf74aa3.jpg', // poi_photo-281986
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-da81c2a5c7024700b850de7ffae7f893.jpg'  // poi_photo-281985
  ],
  observed: 'Six pairs of black, buttoned benches sit on a timber deck edged with light. Brass-coloured lamp stems divide the pairs. Vines spill over the white partition below the open steel ribs. Separate two-seat tables follow the curve of the atrium.',
  estimated: 'Scaled from the seating and table spacing. Cushion profiles, feet, lamps, tabletop accessories and lettering on the round signs are approximations. The coffee bar and far gallery are cropped to the view from the dining aisle.',
  camera: [1.85, 1.65, 2.88], target: [.25, 1.12, -.06]
};

export function draw(b, sign) {
  const steel='metal:#28282b', brass='metal:#b88950', ivory='plaster:#f3e5d5', walnut='wood:#683b28';
  const hide='fabric:#28272b', welt='fabric:#393637', ebony='wood:#2b1d1b', light='glow:#fff2c9';
  const sides=[-1,1], pi=Math.PI, pitch=1.88, span=5.71;
  let seed=120;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const pick=a=>a[Math.floor(rand()*a.length)];

  // Brecciated stone aisle, recessed nosing, transverse boards.
  b.box('stone:#d8b888',0,-.12,-1,20,.12,13);
  for(let i=0;i<560;i++){
    const x=rand()*14-7,z=1+rand()*4,a=.011+.079*rand(),c=a*(rand()-.5);
    b.quad(pick(['#ab8256','#bf9966','#875b3b','#f2d9ab']),[x-a,.002,z],[x+c,.002,z-a*.6],[x+a,.002,z+c],[x-c,.002,z+a*.4]);
  }
  for(let x=-9;x<=9;x+=1.2) b.floor('#a38a67',x,-1,.005,13,.003);
  b.floor('stone:#a88460',0,-1.23,11.67,4.91,.004);
  b.box(steel,0,.005,-1.23,11.5,.1,4.68);
  b.box('glow:#cbfaff',0,.024,1.113,11.34,.052,.014);
  b.box(ebony,0,.085,-1.23,11.58,.033,4.78);
  for(let i=-30;i<=30;i++) b.floor(pick([walnut,'wood:#86573f','wood:#75503c','wood:#573528']),.189*i,-1.23,.186,4.76,.12);
  b.box(ivory,0,.12,-.752,11.38,1.55,.14);
  b.box(walnut,0,.12,-.664,11.38,.074,.04);
  b.box('wood:#3e2d24',0,1.66,-.752,11.44,.115,.24);

  // Extrude the padded seat cross sections, including the piping along the leading edge.
  function seat(x,y,z,d,width,depth){
    const rows=[[0,.025],[.019,.005],[.116,0],[.151,.013],[.165,.04]];
    const point=(h,inset,s,t)=>[x+d*(s>0?width-inset:inset),y+h,z+t*(depth/2-inset*.43)];
    for(let i=1;i<rows.length;i++){
      const band=i===3?welt:hide;
      const p=(s,t)=>point(...rows[i-1],s,t), q=(s,t)=>point(...rows[i],s,t);
      for(const s of sides){
        b.quad(band,p(s,-1),p(s,1),q(s,1),q(s,-1));
        b.quad(band,p(-1,s),p(1,s),q(1,s),q(-1,s));
      }
      if(i===4) b.quad(hide,q(-1,-1),q(1,-1),q(1,1),q(-1,1));
    }
  }
  function bench(x,d){
    const a=x+d*.302;
    b.floor('wood:#42291e',a,-.025,.61,1.35,.124);
    for(const z of [-.54,.48]) b.box(ebony,a,.124,z,.45,.146,.069);
    b.box(walnut,a,.26,-.03,.582,.137,1.29);
    b.box(ebony,a,.39,-.03,.573,.028,1.28);
    seat(x+.02*d,.415,-.03,d,.58,1.29);
    // Stagger the depressions in the raked back; bring its rolled crown back to the central spine.
    const rows=[[.56,.161],[.62,.175],[.71,.168],[.79,.16],[.88,.153],[.97,.145],[1.038,.132],[1.067,.095],[1.067,.009]];
    const v=(j,k)=>{
      const dent=(j===2&&k%3===2)||(j===4&&k%3===1);
      return [x+d*(rows[j][1]-(dent?.045:0)),rows[j][0],-.668+k*.1065];
    };
    for(let j=1;j<rows.length;j++){
      for(let k=0;k<12;k++) b.quad(j===7?welt:hide,v(j-1,k),v(j,k),v(j,k+1),v(j-1,k+1));
      for(const k of [0,12]) if(j<8) b.quad(hide,v(j-1,k),v(j,k),[x,rows[j][0],v(j,k)[2]],[x,rows[j-1][0],v(j,k)[2]]);
    }
  }
  for(let i=-3;i<=3;i++){
    const x=i*pitch;
    for(const d of sides) if(i*d<3) bench(x,d);
    if(Math.abs(i)===3) continue;
    b.box(ebony,x,.29,-.03,.023,.765,1.28);
    b.box(brass,x,.305,.625,.245,.042,.03);
    b.rod(brass,[x,.32,.639],[x,1.726,.639],.012,.012,8);
    b.disc(brass,x,.639,1.01,.026,.026,.086,10);
    b.lathe(brass,x,.639,1.65,[[.019,0],[.019,.056],[.048,.079],[.048,.096]],10);
    b.ball(light,x,1.808,.639,.081,.099,.081,8);
  }

  function table(x,z,y,depth){
    b.floor(y?'wood:#4d2e23':'stone:#af8c61',x,z,.475,.54,y+.006);
    b.box(steel,x,y+.006,z,.422,.026,.48);
    b.box(steel,x,y+.029,z,.095,.623,.095);
    b.box(ebony,x,y+.645,z,.495,.04,depth*.79);
    b.box(walnut,x,y+.684,z,.725,.044,depth);
    for(let j=-1;j<=1;j++) b.box(j?'wood:#b67b50':'wood:#ad704a',x+.24*j,y+.728,z,.239,.014,depth-.006);
    const h=y+.742, f=z-depth*.22;
    b.box(ebony,x,h,f,.145,.049,.097);
    b.box('#412426',x,h+.044,f-.018,.133,.123,.012);
    for(let i=0;i<3;i++) b.box(i?'#cc985d':'#fff0c8',x,h+.145-i*.022,f-.01,i?.09:.059,.008,.006);
    b.box('#f5ead5',x,h+.048,f+.015,.082,.049,.027);
  }
  for(let i=-3;i<3;i++) table((i+.5)*pitch,-.04,.12,1.095);
  for(let i=-2;i<=2;i++){
    const x=i*2.39,z=3.62-.195*i*i;
    table(x,z,0,.74);
    for(const d of sides){
      const a=x+d*.577;
      b.floor('stone:#bd996e',a,z,.457,.478,.005);
      for(const s of sides) for(const t of sides) b.rod(ebony,[a+s*.202,.006,z+t*.202],[a+s*.179,.32,z+t*.169],.013,.024,5);
      seat(a-.223,.307,z,1,.446,.474);
      for(let j=-3;j<3;j++){
        const p=(k,h)=>[a+d*(.199+.078*h-.007*k*k),.427+.507*h,z+k*.078];
        b.quad(hide,p(j,0),p(j+1,0),p(j+1,1),p(j,1));
      }
    }
  }

  // Four elliptical frames and continuous purlins over the service and seating sides.
  const arch=(x,t,r=0)=>[x,2.36+(1.51+r)*Math.sin(t),-1.22+(2.31+r)*Math.cos(t)];
  for(const x of [-span,-pitch,pitch,span]){
    for(let j=0;j<20;j++){
      const p=(u,v,k)=>arch(x+u*.069,(j+k)*pi/20,v*.047);
      for(const s of sides){
        b.quad(steel,p(s,-1,0),p(s,1,0),p(s,1,1),p(s,-1,1));
        b.quad(steel,p(-1,s,0),p(1,s,0),p(1,s,1),p(-1,s,1));
      }
    }
  }
  for(let j=0;j<=6;j++){
    const [,y,z]=arch(0,j*pi/6);
    b.box(steel,0,y-.045,z,11.42,.09,.087);
  }
  for(const d of sides){
    for(const z of [1.09,-3.53]) b.box(steel,span*d,0,z,.138,2.36,.102);
    b.box(ivory,span*d,.12,-.8,.14,1.697,2.93);
    b.box(steel,pitch*d,1.77,-.75,.096,2.068,.11);
    const x=d*5.58;
    b.box(steel,x,1.8,-1.19,.079,1.99,.073);
    for(const [r,len,k] of [[.552,0,steel],[.51,.018,'metal:#143630'],[.288,.024,'glow:#d6fffc'],[.262,.03,'#402222']]){
      b.rod(k,[x,2.475,-1.19],[x-d*(.07+len),2.475,-1.19],r,r,32);
    }
    for(const s of sides) sign(x-d*.102,2.475+s*.349,-1.19,.655,.131,'',s>0?'COFFEESHOP':'COMPANY','transparent','#f2fffc',-d*pi/2);
  }

  // A fringe of trailing foliage along the planter, the opposite eave and both returns.
  const greens=['#254324','#183425','#467143','#708542','#35562d'];
  function vine(x,y,z,n){
    for(let k=0;k<n;k++){
      const dx=rand()*.07-.035, dz=rand()*.074-.037;
      b.quad('#314924',[x-.006,y,z],[x+.006,y,z],[x+dx+.005,y-.064,z+dz],[x+dx-.005,y-.064,z+dz]);
      for(const d of sides){
        const a=d*(.049+rand()*.066),c=rand()*.2-.096;
        b.quad(pick(greens),[x,y,z],[x+a*.66,y+.008,z+c*.43],[x+a,y-.078,z+c],[x+a*.18,y-.065,z+c*.52]);
      }
      x+=dx; z+=dz; y-=.063;
    }
  }
  for(let i=0;i<120;i++){
    vine((i-60)*.094,1.865+rand()*.055,-.626+rand()*.114,2+Math.floor(rand()**2*7));
    vine((i-60)*.094,2.475,-3.435,2+Math.floor(rand()*6));
    if(i<54) vine(i%2?-5.602:5.602,3.54,.05-Math.floor(i/2)*.103,4+Math.floor(rand()*6));
  }

  // Back of the suspended menu screens and a shallow section through the bar.
  b.box(walnut,0,.12,-1.224,11.24,.975,.784);
  b.box(ivory,0,1.095,-1.224,11.24,.074,.816);
  for(let i=-2;i<=2;i++){
    b.box(steel,2.12*i,1.965,-3.154,2.075,.699,.079);
    for(const d of sides) b.box(steel,2.12*i+d*.52,2.19,-3.095,.055,1.088,.058);
    b.box('metal:#585359',2.12*i,2.14,-3.084,.78,.341,.098);
  }
  for(const x of [-1.4,1.4]){
    b.box('metal:#484442',x,1.169,-1.233,1.17,.502,.624);
    b.box('metal:#cebead',x,1.671,-1.233,1.211,.098,.65);
    for(let i=-3;i<=3;i++) b.lathe(ivory,x+i*.15,-1.364,1.769,[[.055,0],[.048,.086],[.035,.089]],8);
  }
}
