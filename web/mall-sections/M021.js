// Kourosh Mall, official gallery K004 (southwest corner), K001 (west elevation).
// Street alignment: Kasir, Shahid Sattari Expressway 2, 17 Aug 2016, Wikimedia Commons, CC BY-SA 4.0.
export const section = {
  title: 'Sattari Expressway · Kourosh’s stepped stone frontage',
  fa: 'نمای پلکانی کورش مال رو به بزرگراه شهید ستاری',
  photos: [
    'https://www.kouroshmall.com/assets/images/banner/K004.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K001.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/e/e7/Shahid_Sattari_Expressway_2.jpg'
  ],
  observed: 'A broad taupe panel with a raised کورش emblem wraps the corner over two ivory bands. Dark blue glazing gives way to a recessed turquoise glass wing. Two black portals interrupt the ribbon windows above Sattari’s shop awnings.',
  estimated: 'Scaled from the panel courses, doors and steps. Returns, tower depths, roof profiles and glass tints are approximate; the study stops along Payambar. Shop displays and planting are abbreviated, temporary event arches omitted.',
  camera: [54, 14, 52], target: [19.5, 21, 0]
};

export function draw(b, sign) {
  const ivory=['stone:#efdeca','stone:#f4e4d3','stone:#f1e0cf'], sand=['stone:#beaa9a','stone:#c1ac9c','stone:#c4af9f'];
  const cream=['stone:#ddc8b3','stone:#e2ccb7','stone:#dfcbb9'], basalt=['stone:#312e30','stone:#353132','stone:#393534'];
  const dark='#1a2026', rail='metal:#b9c3c4', mull='metal:#263944', shine='glass:#7abbd2', light='glow:#ffe5ba';
  const box=(...v)=>b.box(...v), rod=(k,a,c,r)=>b.rod(k,a,c,r,r,5);
  // Distances along a facade, height above pavement, then offset towards the street.
  function face(x,z,angle=0) {
    const u=Math.cos(angle), v=Math.sin(angle), p=(s,y,d=0)=>[x+s*u+d*v,y,z-s*v+d*u];
    const rect=(k,s,y,w,h,d=0)=>b.quad(k,p(s,y,d),p(s+w,y,d),p(s+w,y+h,d),p(s,y+h,d));
    function slab(k,s,y,w,h,d,t) {
      const a=p(s,y,d), c=p(s+w,y,d), e=p(s+w,y+h,d), f=p(s,y+h,d);
      const A=p(s,y,d-t), C=p(s+w,y,d-t), E=p(s+w,y+h,d-t), F=p(s,y+h,d-t);
      for(const q of [[a,c,e,f],[C,A,F,E],[A,a,f,F],[c,C,E,e],[f,e,E,F],[A,C,c,a]]) b.quad(k,...q);
    }
    function grid(keys,s,y,w,h,n,m,d=.025,g=.025) {
      for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
        const k=typeof keys==='function'?keys(i,j):keys[(i*13+j*7+i*j)%keys.length];
        rect(k,s+i*w/n+g/2,y+j*h/m+g/2,w/n-g,h/m-g,d);
      }
    }
    return {p,rect,slab,grid};
  }
  const front=face(0,0), right=(x,z)=>face(x,z,Math.PI/2);
  // The main curtain wall is nearly black below the overhang, reflecting sky above it.
  function mirror(f,s,y,w,h,n,m) {
    const blue=['#132734','#1b3646','#214458','#254b61','#2a526a','#325f79'];
    f.grid((i,j)=>blue[Math.min(5,Math.floor(j*5/m)+(i%7===2?1:0))],s,y,w,h,n,m,.025,.048);
    f.rect(shine,s,y,w,h,.043);
  }
  box(dark,-10.6,13,-8.7,63.2,32.5,15);
  box('#283b4b',-10.6,13,-25.1,63.2,26.8,17.8);
  mirror(face(0,-1.2),-42.2,13,63.2,32.5,22,31);
  mirror(right(21,-1.2),0,13,15,32.5,6,31);
  box('#9e9186',-44.85,13,-5.95,7.3,33.6,10.6);
  front.grid(ivory,-48.5,13,7.3,33.6,6,28,-.62);
  box(dark,-46.3,13,-5.8,4.4,35,11.3);
  mirror(face(0,-.15),-48.5,13,4.4,35,2,17);
  mirror(right(-44.1,-.15),0,46.6,11.3,1.4,6,1);
  box('#9d8976',-5.45,17,-8.32,54.1,19.5,15.76);
  for(const y of [17,34.25]) {
    front.grid(ivory,-32.5,y,54.1,2.25,45,4,-.413);
    right(21.6,-.44).grid(ivory,0,y,15.76,2.25,13,4);
  }
  box('#867364',-6.8,19.25,-8.1,57.6,15,16.2);
  front.grid(sand,-35.6,19.25,57.6,15,48,24);
  right(22,0).grid(sand,0,19.25,16.2,15,14,24);
  for(let i=1;i<12;i++) front.rect('#ecdacc',-35.6,19.23+1.25*i,57.6,.04,.034);
  box('#533e32',-6.8,19.18,-.23,57.6,.07,.45);

  // The sign is a set of built-up channels. Each station pairs the two edges of a pen stroke.
  function emblem(f,x,y,d,scale) {
    const pt=(u,v,t)=>f.p(x+u*scale,y-v*scale,d+t*scale);
    function stroke(stations,k='#fffaf1') {
      let a,c,A,C;
      for(const [u,v,r,s] of stations) {
        const e=pt(u,v,14), g=pt(r,s,14), E=pt(u,v,0), G=pt(r,s,0);
        if(a) {
          b.quad(k,a,e,g,c); b.quad(dark,A,E,e,a); b.quad(dark,c,g,G,C);
        } else b.quad(dark,E,e,g,G);
        a=e;c=g;A=E;C=G;
      }
      b.quad(dark,a,A,C,c);
    }
    stroke([[178,347,185,349],[128,367,146,370],[90,404,110,412],[68,452,90,456],[66,504,91,501],[79,556,105,549],[110,602,135,593],[148,635,166,624],[187,653,190,645]],'#1b56a3');
    stroke([[190,356,192,361],[155,381,172,379],[130,421,150,415],[123,464,145,459],[132,502,155,490],[159,545,181,525],[184,573,205,537],[236,603,238,542]]);
    stroke([[131,399,135,401],[105,441,117,445],[100,488,121,483],[111,528,133,511],[133,564,157,539],[168,594,190,546],[207,613,213,544],[237,619,238,545]]);
    stroke([[158,420,163,420],[181,384,187,392],[213,365,217,376],[248,363,246,375],[282,375,275,385],[308,398,298,402],[320,424,314,424]],'#b52233');
    stroke([[164,420,167,421],[186,392,191,395],[216,378,218,389],[245,377,241,396],[274,386,259,405],[294,405,273,418],[305,438,284,438]],'#fbc334');
    stroke([[163,424,166,425],[186,402,191,408],[215,396,212,406],[241,403,234,414],[265,418,248,425],[285,438,257,438]],'#fbc334');
    stroke([[256,561,255,618],[289,555,299,604],[322,535,331,577],[341,501,352,539],[353,456,369,485],[358,411,376,435],[369,403,393,430],[390,403,403,417],[405,388,416,418],[419,385,428,401],[432,368,436,371]]);
    stroke([[338,614,341,618],[352,600,370,612],[383,578,398,600],[403,549,416,580],[419,508,433,531],[434,474,441,476]]);
    stroke([[424,614,429,618],[439,602,460,609],[472,580,495,589],[494,553,513,564],[506,521,524,534],[514,489,534,512],[523,484,547,491],[531,457,558,457],[536,416,562,418],[537,370,562,373],[544,341,563,344],[562,304,565,305]]);
    stroke([[464,536,472,543],[469,510,493,543],[483,484,507,536],[499,469,521,510],[508,469,524,489]]);
    stroke([[562,299,567,299],[573,269,609,269],[595,245,668,219],[671,172,721,166],[747,100,777,99],[801,45,803,48]]);
    for(const [a,c] of [[406,172],[376,231],[435,225]])
      stroke([[-2,1,1,0],[-18,23,20,20],[-25,45,22,44],[-11,61,11,63],[0,71,4,71]].map(([i,j,r,s])=>[a+i,c+j,a+r,c+s]));
  }
  emblem(front,7.8,33.66,.044,.01636);
  sign(13.08,22.14,.24,7.45,1.54,'','Kourosh','transparent','#fffaf1');
  sign(13.24,20.86,.24,2.82,1.34,'','Mall','transparent','#fffaf1');

  // Recessed wing: floor-edge spandrels, tall lights and metal pressure caps.
  box('#133a4a',30.95,13,-25.1,19.9,26.8,17.8);
  for(const [f,w,n] of [[face(21,-16.2),19.9,11],[right(40.9,-16.2),14.5,8]]) {
    for(let i=0;i<n;i++) for(let j=0;j<5;j++) {
      const s=i*w/n, y=13+j*5.36;
      f.rect((i+j)%4?'#225467':'#356d7d',s,y,w/n,4.08,.04);
      f.rect('#458a98',s,y+4.08,w/n,1.28,.04);
      f.rect(mull,s,y+1.94,w/n,.074,.08);
      f.rect(mull,s,y+4.06,w/n,.1,.08);
      f.rect(mull,s,y,w/n,.084,.08);
      if((j+2*i)%5===0) f.rect(light,s+.48,y+3.69,.32,.045,.099);
    }
    f.rect(shine,0,13,w,26.8,.12);
    for(let i=0;i<=n;i++) f.slab(mull,i*w/n-.044,13,.088,26.8,.174,.165);
  }
  box('#9b8a7a',45.8,13,-32.35,10,26,3.3);
  front.grid(ivory,40.8,13,10,26,9,24,-30.67);
  box(mull,51.25,13,-32.37,1.2,26.55,3.7);
  for(const [x,y,z] of [[36.8,39.8,-16.6],[-4,45.5,-6]]) {
    for(const s of [-4,0,4]) box('metal:#754e3f',x+s,y,z-4,.12,1.3,8);
    const arc=(i,t)=>[x+i,y+1.17+.85*(1-i*i/16),z-t];
    for(let i=-4;i<4;i++) b.quad('metal:#787c7c',arc(i,0),arc(i+1,0),arc(i+1,8),arc(i,8));
  }

  // Podium folds twice towards the Payambar entrance. Each bay has its own local normal.
  box(dark,-9.6,0,-17.9,79.2,13,32.2);
  box(dark,39.4,0,-24,18.8,13,20);
  box(dark,50.2,0,-28.3,2.8,13,11.4);
  b.floor('concrete:#a69d91',50.5,-28,3,12,13.01);
  const path=[[-49,1.7],[-15.5,1.7],[-2.5,1.7],[30.35,1.7],[36.4,-1.55],[44.45,-10.45],[49,-13.35],[49,-22],[52,-22],[52,-34]];
  const shops=[[5.1,7,6.6,5.3,5.1,4.4],[],[3.9,4.9,5.1,5,4.1,5.5,4.35],[6.87],[],[5.39],[4,4.65],[3],[6,6]];
  for(let i=0;i<path.length-1;i++) {
    const [x,z]=path[i], [X,Z]=path[i+1], angle=Math.atan2(z-Z,X-x), w=Math.hypot(X-x,Z-z);
    const f=face(x,z,angle), {p,rect,slab,grid}=f;
    if(i<6) b.quad('concrete:#a69d91',p(0,13.01),p(w,13.01),[X,13.01,-34],[x,13.01,-34]);
    if(i===1||i===4) {
      const steps=i===4?7:1, rise=steps*.15;
      slab(dark,0,0,w,13.35,-2.61,.8);
      for(const s of [0,w-1.85]) {
        slab(basalt[0],s,0,1.85,13.35,.35,3.2);
        grid(basalt,s,0,1.85,13.35,2,9,.38);
      }
      slab(dark,1.85,10.3,w-3.7,3.05,.35,3.1);
      grid(basalt,1.85,10.3,w-3.7,3.05,9,2,.38);
      slab(basalt[1],1.85,5.8,w-3.7,4.5,-.28,2.5);
      rect('#142731',1.85,rise,w-3.7,5.8-rise,-2.56);
      for(let j=0;j<=8;j++) slab(rail,1.85+j*(w-3.7)/8,rise,.055,4.9-rise,-2.48,.06);
      rect(shine,1.85,rise,w-3.7,4.85-rise,-2.45);
      slab(light,2,4.94,w-4,.055,-2.43,.1);
      for(let j=0;j<steps;j++) slab(ivory[1],1.86,.15*j,w-3.72,.15,.25-j*.33,3-j*.33);
      if(i===4) {
        emblem(f,w/2-1.58,8.85,-.27,.0038);
        sign(...p(w/2,6.07,-.19),3.7,.56,'','Kourosh','transparent','#fff9ec',angle);
      }
      continue;
    }
    slab('#192630',0,0,w,12.99,-.22,3.4);
    const n=Math.round(w/1.2);
    for(const [y,h,r] of [[5.25,1.9,3],[9.2,3.8,6]]) {
      slab('#a99884',0,y,w,h,0,.36); grid(cream,0,y,w,h,n,r);
    }
    grid(['#1c3038','#1f333c','#172d38'],0,7.15,w,2.05,Math.round(w/2.5),1,-.18,.065);
    rect(shine,0,7.15,w,2.05,-.16);
    let s=0;
    for(const [j,l] of shops[i].entries()) {
      const a=Math.min(l,w-s), awning=i===0&&j>=3?'fabric:#285249':i===2&&(j===2||j===5)?'fabric:#b58570':null;
      const blind=i===0&&(j===1||j===2)||i===2&&(j===3||j===4), gold=i===2&&j===2;
      slab(ivory[0],s,0,.32,5.25,-.02,.37);
      slab(i>=5?dark:ivory[1],s+.32,4.18,a-.32,1.07,-.07,.23);
      rect(blind?'#dfdcd2':gold?'#9e6538':'#3e4544',s+.32,0,a-.32,4.18,-.17);
      if(!blind) {
        for(let t=1;t<=3;t++) slab(rail,s+.32+t*(a-.32)/4,0,.047,4.18,-.1,.08);
        rect(shine,s+.32,0,a-.32,4.18,-.08);
        rect(light,s+.44,3.72,a-.57,.07,-.054);
        rect(gold||i===3?'#edba41':'#959697',s+.32,.1,a-.32,.78,-.056);
      }
      if(awning) {
        b.quad(awning,p(s+.25,2.78,1.76),p(s+a,2.78,1.76),p(s+a,3.81),p(s+.25,3.81));
        rect(awning,s+.25,2.6,a-.25,.18,1.76); rect(ivory[0],s+.25,2.63,a-.25,.05,1.77);
        for(const t of [s+.25,s+a/2,s+a]) rod(rail,p(t,2.78,1.76),p(t,3.81),.036);
      }
      if(gold) rect('#eebc44',s+.32,3.97,a-.32,.96,.04);
      s+=a;
    }
    if(i===2) sign(...p(w-2.1,4.77,.035),2.72,.64,'ایرانسل','','#292226','#ffcf37');
    if(i===3) sign(...p(w/2,4.7,.035),4.35,.55,'','Irancell Store','transparent','#251d19',angle);
    if(i===5) sign(...p(w/2,4.7,.035),4.08,.59,'','SAMSUNG','transparent','#ffffff',angle);
  }
  for(const [x,n] of [[-16.5,2],[-3.4,2],[22,9]]) {
    for(let i=0;i<=n;i++) rod(rail,[x+i,13,1.42],[x+i,13.74,1.42],.031);
    rod(rail,[x,13.74,1.42],[x+n,13.74,1.42],.035);
  }
  // Sattari pavement, striped curb, planting beds and forked lamp standards.
  box('tile:#c3bdb5',0,-.21,-12.5,109,.21,43);
  box('concrete:#46494f',0,-.32,17.7,124,.15,17.4);
  box('concrete:#515457',58.25,-.32,-12.5,7.5,.15,43);
  for(let i=0;i<43;i++) box(i%2?'#deded5':'#3e4242',54.5,-.17,8.5-i,.22,.192,1);
  for(let i=0;i<6;i++) b.floor('#dddcd4',55+i*1.22,-7,.56,2.4,-.16);
  for(let i=-54;i<54;i++) box(i%2?'#e4e3d6':'#439992',i+.5,-.17,9.02,1,.194,.23);
  for(let i=-9;i<=9;i++) for(const z of [13,16.6,20.2,23.8]) b.floor('#bababa',i*6,z,2.6,.105,-.162);
  for(let x=-44;x<22;x+=3.8) {
    b.lathe('#d44e32',x,11.93,-.17,[[.15,0],[.15,.06],[.071,.1],[.058,.7],[0,.7]],6);
    b.disc('#fff4dd',x,11.93,.36,.069,.069,.092,6);
  }
  for(const x of [-42,-30,-20,-1,7,15,23]) {
    box('stone:#b9ac9d',x,0,6.56,5.35,.35,1.86);
    box('#494137',x,.35,6.56,5.12,.025,1.65);
    for(let j=0;j<7;j++) b.ball(j%3?'#596839':'#707c47',x+(j-3)*.715,.58,6.54,.59,.31+.11*Math.sin(j*x),.66,6);
  }
  for(const x of [-39,-24,-9,6,21,36]) {
    rod(rail,[x,0,8.3],[x,5.26,8.3],.068);
    for(const t of [-1,1]) {
      rod(rail,[x,5.22,8.3],[x+t*.66,5.68,8.3],.047);
      box(mull,x+t*.73,5.63,8.3,.52,.11,.26);
      box(light,x+t*.73,5.61,8.3,.43,.026,.22);
    }
  }
}
