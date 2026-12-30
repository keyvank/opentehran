// Iran Mall, G2, Haj Ali Akbar Timcheh: https://www.iranmall.com/branch/510
export const section = {
  title: 'Traditional bazaar · Sangab at the Chaharsu',
  fa: 'بازار سنتی · سنگاب چهارسوی تیمچه حاج علی‌اکبر',
  photos: [
    'https://panel.iranmall.com/uploads/2026-05-09-00-53-03.webp',
    'https://panel.iranmall.com/uploads/2026-04-26-04-06-41.jpg'
  ],
  observed: 'A dark, fluted stone bowl stands on a fourteen-point marble inlay beneath a tiered chandelier. The vault has a windowed crown, turquoise-edged ribs and gilded lozenges. Rows of little pointed cells rise over recessed panels, marble dados and pierced vents. The shop screens combine honey-coloured wood and coloured glass borders.',
  estimated: 'Scaled from the bowl and door leaves. The octagon, vault curvature and adjoining arcade lengths are approximations. The near bays repeat the far ones. Floral painting, muqarnas and crystal drops are simplified; the small plaques are illegible.',
  camera: [0, 1.65, 8.7], target: [0, 3.07, 0]
};

export function draw(b, sign) {
  const {sin,cos,PI,abs,sqrt} = Math, tau = 2*PI, A = 2.8, R = A*(1+sqrt(2));
  const ivory='plaster:#ffefd9', cream='plaster:#efdbc1', shade='plaster:#d5b999', gilt='#c88b42', ochre='#9c6332';
  const marble='stone:#e4d8c6', foot='stone:#c4b199', walnut='wood:#713416', pear='wood:#c37939';
  const silver='metal:#c7c4c0', crystal='#eee9e4', light='glow:#fff9ee', brown='stone:#945f42';
  const q=(...args)=>b.quad(...args), mix=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
  const radial=(t,r,y)=>[r*sin(t),y,r*cos(t)];
  const frame=(t,d,x=0,z=0)=>(u,y,v=0)=>[x+u*cos(t)+(v-d)*sin(t),y,z-u*sin(t)+(v-d)*cos(t)];
  const face=(p,k,l,r,y,h,v=0)=>q(k,p(l,y,v),p(r,y,v),p(r,h,v),p(l,h,v));
  const arch=t=>sqrt(Math.max(0,1-abs(t)**1.44)), height=u=>2.24+1.53*arch(u/A);
  const stone=['stone:#ede0cd','stone:#ebddc9','stone:#efe2cf'];
  b.floor(foot,0,-4,26,28,-.005);
  for(let i=-11;i<11;i++) for(let j=-15;j<8;j++)
    if(abs(i+.5)<2.5 || abs(j+.5)<2.5 || (abs(i+.5)<5.5 && abs(j+.5)<5.5))
      b.floor(stone[abs(i*7+j*j)%3],(i+.5)*1.2,(j+.5)*1.2,1.196,1.196,0);

  // Interlocked, alternately offset kites of the marble compass.
  for(let i=0;i<14;i++) for(let j=0;j<4;j++) {
    const r=[2.76,2.24,1.82,1.47,1.16,.83], pt=(s,k)=>radial((i+s+j/2)*tau/14,r[j+k],.004);
    q([brown,'stone:#b28765',brown,'stone:#c69975'][j],pt(0,0),pt(.487,1),pt(0,2),pt(-.487,1));
  }
  b.disc('stone:#af9780',0,0,.005,.32,.32,.003,24);
  b.lathe('stone:#54463a',0,0,0,[[.245,0],[.239,.13],[.187,.276],[.113,.302],[.145,.355]],24);
  // The fluting continues through the scalloped lip into the hollow.
  const bowl=[[.14,.35],[.29,.43],[.407,.59],[.46,.8],[.49,1],[.451,.992],[.374,.65],[.21,.48],[0,.46]];
  function lip(i,j) {
    const [r,y]=bowl[j], f=abs(sin(i*PI/3));
    return radial(i*tau/48,r*(1+.052*f),y+(j===4||j===5?.031*f:0));
  }
  for(let i=0;i<48;i++) for(let j=0;j<8;j++)
    q(j===4?'stone:#b19b7e':j>4?'stone:#43352c':i%3===1?'stone:#796654':'stone:#54463a',
      lip(i,j),lip(i+1,j),lip(i+1,j+1),lip(i,j+1));

  // Staggering successive rings by half a cell lets the lozenges terminate on all eight arches.
  function vault(j,i) {
    const side=Math.round(i/4), u=(i-4*side)*A/2, f=(j/8)**4;
    const h=[6.23,6,5.71,5.49,5.25,4.99,4.66,4.31,3.77][j]-f*(3.77-height(u));
    const r=[1.17,1.57,2.15,2.95,3.85,4.76,5.58,6.25,R][j];
    return mix(radial(PI-i*PI/16,r,h),frame(-side*PI/4,R)(u,h),f);
  }
  for(let j=1;j<8;j++) for(let k=0;k<32;k++){
    const i=k+(j%2?0:.5), a=vault(j-1,i), c=vault(j+1,i), o=mix(a,c,.5);
    const rim=[a,vault(j,i+.5),c,vault(j,i-.5)];
    const inset=rim.map(v=>mix(v,o,.037));
    for(let n=0;n<4;n++) q(j<3?'#97704f':'#ba9b7a',rim[n],rim[(n+1)%4],inset[(n+1)%4],inset[n]);
    q(j%2?ivory:cream,...inset);
    const tip=(n,s)=>{const v=mix(o,rim[n],s); v[1]-=.015; return v;};
    if(j===3||j===6) {
      q('#38918e',tip(0,.94),tip(1,.26),tip(2,.94),tip(3,.26));
      q(gilt,tip(0,.84),tip(1,.17),tip(2,.84),tip(3,.17));
    } else for(const n of [1,3]){
      q(gilt,tip(0,.77),mix(tip(0,.27),tip(n,.66),.51),tip(2,.75),tip(n,.09));
      q('#ab4825',tip(0,.32),tip(n,.21),tip(2,.27),tip(n,.055));
    }
  }
  for(let i=0;i<32;i++){
    const a=vault(0,i), c=vault(0,i+1), w=(v,y)=>[v[0],y,v[2]];
    q(ivory,a,c,vault(1,i+.5),a);
    q(pear,a,c,w(c,6.85),w(a,6.85));
    for(const y of [6.29,6.55]){
      const pane=(s,h)=>mix(w(a,h),w(c,h),s).map((v,n)=>n===1?v:v*.995);
      q('metal:#69554a',pane(.09,y),pane(.91,y),pane(.91,y+.21),pane(.09,y+.21));
    }
    q(cream,w(a,6.85),w(c,6.85),[0,7.14,0],w(a,6.85));
    for(let j=0;j<4;j++){
      const s=i+j/4, t=s+.25, apex=vault(7,i+.5), l=vault(8,s), r=vault(8,t);
      q(j%2?ivory:cream,l,r,apex,l);
      q(ochre,l,r,mix(r,apex,.024),mix(l,apex,.024));
    }
  }

  function dado(p,l,r){
    for(const [y,h,v,k] of [[0,.09,.11,foot],[.09,.15,.08,marble],[.15,.81,.04,marble],[.81,.87,.1,foot],[.87,.91,.12,marble]]){
      face(p,k,l,r,y,h,v);
      q(k,p(l,h),p(r,h),p(r,h,v),p(l,h,v));
    }
  }
  function flower(p,x,y,w,h,d){
    const petal=(t,r)=>p(x+w*r*sin(t),y+h*r*cos(t),d);
    for(let j=0;j<8;j++){
      const t=j*PI/4;
      q(j%2?gilt:'#d5a555',petal(t,1),petal(t+.39,.51),petal(t,.22),petal(t-.39,.51));
    }
    q('#a84226',p(x-w*.25,y,d),p(x,y-h*.25,d),p(x+w*.25,y,d),p(x,y+h*.25,d));
  }
  for(let k=0;k<8;k++){
    const p=frame(-k*PI/4,R);
    if(k%2===0){
      const depth=k===0?11.24:k===4?2.84:6.44;
      for(let j=0;j<16;j++){
        const x=A*(j/8-1), u=x+A/8, rail=(v,h)=>p(v,height(v)+h[0],-h[1]);
        const stops=[[0,0],[-.015,.15],[0,.19],[0,1.66],[0,1.71],[0,depth]];
        for(let n=0;n<5;n++) q([ivory,ochre,cream,gilt,ivory][n],rail(x,stops[n]),rail(u,stops[n]),rail(u,stops[n+1]),rail(x,stops[n+1]));
      }
      for(const s of [-1,1]){
        const jamb=(u,y,v=0)=>p(s*(A-v),y,-u);
        face(jamb,cream,0,depth,0,2.24);
        dado(jamb,0,depth);
        flower(jamb,.84,1.54,.35,.53,.01);
      }
      continue;
    }
    dado(p,-A,A);
    for(let j=-8;j<8;j++){
      const u=j*A/8, v=u+A/8;
      q(ivory,p(u,.91),p(v,.91),p(v,height(v)),p(u,height(u)));
    }
    // Recesses with stepped returns, then four tiers of folded muqarnas cells.
    for(let j=-3;j<3;j++){
      const x=(j+.5)*A/3;
      face(p,cream,x-.37,x+.37,.91,1.85,.012);
      for(const s of [-1,1]){
        const a=x+s*.37;
        q(shade,p(a,.91,.012),p(a,.91,.14),p(a,1.85,.14),p(a,1.85,.012));
        face(p,ivory,Math.min(a,x+s*A/6),Math.max(a,x+s*A/6),.91,2.24,.14);
        for(let n=0;n<3;n++){
          const v=(i,d)=>p(x+s*.37*i/3,1.85+.36*arch(i/3),d);
          q(cream,p(x+s*.37*n/3,1.85,.012),p(x+s*.37*(n+1)/3,1.85,.012),v(n+1,.012),v(n,.012));
          q(shade,v(n,.012),v(n+1,.012),v(n+1,.14),v(n,.14));
        }
      }
      flower(p,x,1.48,.29,.43,.018);
    }
    for(let row=0;row<4;row++) for(let j=row-6;j<6-row;j++){
      const x=(j+.5)*A/6,y=2.27+.337*row;
      for(const s of [-1,1]){
        const a=x+s*A/12, v=p(a,y,.034), u=p(a,y+.2,.105), top=p(x,y+.317,.16);
        q(s===1?cream:ivory,p(x,y,.034),v,u,top);
        q(ochre,u,top,mix(top,v,.059),mix(u,v,.059));
        q(shade,u,top,p(x,y+.317),p(a,y+.2));
      }
    }
    const x=k===1||k===5?-1.4:1.4;
    face(p,'#352e29',x-.28,x+.28,.25,.68,.054);
    for(let i=-2;i<3;i++) for(const y of [.365,.555])
      q(marble,p(x+.11*i-.055,y,.06),p(x+.11*i,y+.084,.06),p(x+.11*i+.055,y,.06),p(x+.11*i,y-.084,.06));
  }

  // Five-leaf orsi screens. Unlit brass placards flanking the distant screen.
  function orsi(p){
    face(p,walnut,-1.92,1.92,.025,2.16,.17);
    for(let j=-6;j<6;j++){
      const x=j*.32, h=i=>2.16+1.28*arch(i/6);
      q(pear,p(x,2.16,.17),p(x+.32,2.16,.17),p(x+.32,h(j+1),.17),p(x,h(j),.17));
      face(p,walnut,x,x+.024,2.16,h(j),.18);
    }
    for(let i=1;i<=3;i++) face(p,walnut,-1.92*(1-(i/4)**2)**.7,1.92*(1-(i/4)**2)**.7,2.14+i*.32,2.17+i*.32,.18);
    for(let j=-2;j<=2;j++){
      const x=j*.75;
      face(p,pear,x-.348,x+.348,.13,2.07,.19);
      face(p,'#38241c',x-.29,x+.29,.25,1.99,.2);
      face(p,'metal:#948579',x-.246,x+.246,.33,1.86,.203);
      face(p,'glass:#c3dfda',x-.246,x+.246,.33,1.86,.21);
      for(let i=-2;i<=2;i++){
        const a=x+i*.12;
        face(p,pear,a-.011,a+.011,.31,1.87,.223);
        q(['#07735c','#bb3130','#f2b628','#25478c','#bb3130'][i+2],p(a-.055,1.927,.22),p(a,1.87,.22),p(a+.055,1.927,.22),p(a,1.988,.22));
      }
      for(let i=0;i<=10;i++) face(p,pear,x-.26,x+.26,.316+i*.153,.339+i*.153,.224);
    }
  }
  for(const s of [-1,1]){
    for(const z of [-1,1]) orsi(frame(z<0?0:PI,A,10.64*s));
    const p=frame(-s*PI/2,R+6.44);
    face(p,cream,-A,A,0,3.78);
    dado(p,-A,A);
    b.disc('metal:#ac9056',s*2.15,-17.35,0,.14,.14,.045,8);
    b.rod(gilt,[s*2.15,.04,-17.35],[s*2.15,.98,-17.35],.022);
    b.box(gilt,s*2.15,.95,-17.35,.43,.29,.035);
  }
  face(frame(0,18),cream,-A,A,0,3.78);
  orsi(frame(0,18));

  // Radial glass arms, crystal pendants and candles, also used on the two standing fixtures.
  function tier(x,y,z,r,n,lit=true){
    for(let i=0;i<n;i++){
      const t=tau*i/n, point=(a,h,v=0)=>[x+r*(a*sin(t)+v*cos(t)),y+r*h,z+r*(a*cos(t)-v*sin(t))];
      b.rod(silver,point(.14,.02),point(.82,-.16),r*.025,r*.017,4);
      b.rod(crystal,point(.82,-.16),point(1,.11),r*.023,r*.042,4);
      b.rod(lit?light:silver,point(1,.1),point(1,.36),r*.055,r*.032,5);
      for(const s of [-1,1]) q(s<0?silver:crystal,point(.82,-.14),point(.82,-.23,.047*s),point(.82,-.36),point(.86,-.23));
    }
  }
  b.lathe(silver,0,0,2.69,[[0,0],[.1,.12],[.06,.21],[.29,.36],[.48,.83],[.27,1.03],[.14,1.12],[.06,2.95],[.025,4.45]],16);
  for(const [y,r,n] of [[3.79,1.08,24],[4.18,.79,16],[4.95,.52,14],[5.87,.34,10]]) tier(0,y,0,r,n);
  for(const k of [-1,1]){
    const [x,,z]=frame(k*PI/4,R)(0,0,.62);
    b.lathe(silver,x,z,0,[[.24,0],[.17,.07],[.049,.2],[.03,1.04],[.15,1.17],[.04,1.94]],10);
    tier(x,1.39,z,.62,10,false);
    tier(x,1.78,z,.41,7,false);
  }
  b.rod(silver,[0,2.84,-11.6],[0,3.77,-11.6],.042);
  tier(0,2.93,-11.6,.57,12);
  b.disc('metal:#423934',-7.5,-2.5,0,.205,.205,.74,12);
  b.disc(silver,-7.5,-2.5,.74,.211,.211,.045,12);
}
