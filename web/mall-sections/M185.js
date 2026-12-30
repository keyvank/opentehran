// Ghaem, Tajrish — Balad poi_photo-280026 (window) and poi_photo-280027 (gallery finishes).
export const section = {
  title: 'Handbags and heels in the illuminated twin windows',
  fa: 'ویترین‌های نورپردازی‌شدهٔ کیف و کفش پاساژ قائم',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54f.png'
  ],
  observed: 'A dark mullion divides two warm cases. A long-handled russet bag stands between black bags above thick ivory shelves, pools of downlight and tightly grouped heels. A pale hanging hoop appears at the far right.',
  estimated: 'Shelf spacing scaled from the shoppers. Depth, risers, individual shoe and bag designs and stock behind the railing are approximations. Only the visible NAZ fragment is lettered.',
  camera: [-1.25, 1.63, 2.77], target: [-.52, 1.33, 0]
};

export function draw(b, sign) {
  const dark = 'metal:#25232a', nickel = 'metal:#babec0', gold = 'metal:#e2af62', lamp = 'glow:#fff3ce';
  const black = ['#231f23','#453941'], ink = ['#292b35','#13161d'], red = ['#af3e20','#cf582b'];
  const cream = ['#f5dfbd','#ceae89'], tan = ['#895035','#603425'], sides = [-1,1];
  const box = (...args) => b.box(...args), quad = (...args) => b.quad(...args);
  const line = (k,a,c,r) => b.rod(k,a,c,r,r,6);

  // Gusseted bags with a pinched mouth, folded flap, clasp and looped straps.
  function bag(x,y,z,width,h,[body,trim],rise,flare) {
    const w=width/2, d=width*.19, p=(u,v,t)=>[x+w*u,y+h*v,z+d*t];
    b.floor('#a6845e',x,z-.008,width*.98,d*2.15,y+.001);
    const ring=(v,a,c)=>[[-.77,1],[.77,1],[1,.64],[1,-.64],[.77,-1],[-.77,-1],[-1,-.64],[-1,.64]]
      .map(([u,t])=>p(u*a,v,t*c));
    const rows=[ring(.008,.91,.85),ring(.18,1,1),ring(1,flare,.65)];
    for(let i=1;i<3;i++) for(let j=0;j<8;j++){
      const k=(j+1)%8, a=rows[i-1], c=rows[i];
      quad(j%4===0 ? body : trim,a[j],a[k],c[k],c[j]);
    }
    for(const a of [rows[0],rows[2]]) for(let j=0;j<3;j++)
      quad(trim,a[j],a[j+1],a[6-j],a[7-j]);
    const f=body===red[0] ? .84 : flare>.95 ? .7 : .51;
    quad(trim,p(-.72,f,1),p(.72,f,1),p(.76*flare,1,.66),p(-.76*flare,1,.66));
    quad(trim,p(-.72,f,1),p(-.26,f-.09,1),p(.26,f-.09,1),p(.72,f,1));
    box(gold,x,y+h*(f-.13),z+d,w*.29,.015,.008);
    if(!rise) return;
    for(const s of sides){
      if(flare>1){
        const band=(u,v,t)=>p(s*(.55+u),v,t);
        quad(body,band(-.04,.18,1.015),band(.04,.18,1.015),band(0,.82,1.018),band(-.08,.82,1.018));
        box(gold,x+s*w*.56,y+.22*h,z+d,.008,.009,.005);
      }
      const arc=(i,r,t)=>p(.49*r*Math.cos(i),.88+rise/h*r*Math.sin(i),s*t);
      for(let j=0;j<10;j++){
        const a=j*Math.PI/10, c=(j+1)*Math.PI/10;
        const strap=rise>.3 ? (j===0||j===9 ? gold : '#5e3022') : body;
        quad(strap,arc(a,1,.82),arc(c,1,.82),arc(c,.86,.82),arc(a,.86,.82));
        quad(trim,arc(a,1,.82),arc(a,1,.67),arc(c,1,.67),arc(c,1,.82));
      }
      box(body===ink[0]?nickel:gold,x+s*w*.455,y+.81*h,z+d*.86,.019,h*.09,d*.32);
      if(rise>.3) for(let j=0;j<7;j++) box(gold,x+s*w*.773,y+.046+j*.026,z+d*(.999-.045*j),.006,.007,.006);
    }
  }

  // Loft a pump along its curved sole. The vamp ends before the open, lined heel cup.
  const leather=['#211c20','#ddc396','#73322a','#302932','#f6e5c4','#aa7456','#1c1c23','#b28747'];
  function pump(x,y,z,angle,id) {
    const a=Math.cos(angle), s=Math.sin(angle), color=leather[id%8], lift=.068+.011*(id%4);
    const p=(u,v,w)=>[x+u*a+w*s,y+v,z-u*s+w*a];
    const profile=[[-.134,.014,.014,.009],[-.103,.003,.045,.034],[-.068,0,.054,.043],
      [-.046,.003,.046,.041],[.014,lift*.38,.026,.031],[.068,lift,.038,.029],[.101,lift,.066,.023]];
    const sole='#372423';
    const steps=profile.map(([u,v,r,w])=>[
      p(u,v,-w),p(u,v,w),p(u,v+.007,w),p(u,v+r,w*.9),p(u,v+r,-w*.9),p(u,v+.007,-w)
    ]);
    for(let i=1;i<steps.length;i++){
      const l=steps[i-1], r=steps[i];
      for(const j of [0,1,2,4,5]) quad(j===2||j===4?color:sole,l[j],r[j],r[(j+1)%6],l[(j+1)%6]);
      if(i<=3) quad(i===1&&id%4===0?black[0]:color,l[3],r[3],r[4],l[4]);
      else {
        quad('#d3a773',l[2],r[2],r[5],l[5]);
        const edge=q=>[q[0],q[1]-.005,q[2]];
        for(const n of [3,4]) quad(id%3?sole:gold,l[n],r[n],edge(r[n]),edge(l[n]));
      }
    }
    for(const q of [steps[0],steps[6]]) quad(color,q[0],q[1],q[3],q[4]);
    b.rod(id%5===1?gold:color,p(.077,0,0),p(.082,lift+.003,0),.005,.014,6);
    if(id%3===0) quad(gold,p(-.06,.051,-.039),p(-.06,.051,.039),p(-.052,.049,.039),p(-.052,.049,-.039));
    if(id%3===1){
      for(const d of sides) quad(color,p(.011,.05,d*.029),p(.022,.056,d*.029),p(-.003,.094,d*.023),p(-.018,.09,d*.023));
      quad(gold,p(-.018,.09,.023),p(-.003,.094,.023),p(-.003,.094,-.023),p(-.018,.09,-.023));
    }
    quad('#aa8e6d',p(-.123,.001,-.034),p(.093,.001,-.03),p(.093,.001,.025),p(-.112,.001,.044));
  }

  // Thin stone joints, gallery soffit and the black-anodised outer frame.
  box('stone:#b9ac9f',0,-.17,.82,5.3,.168,2.56);
  box('stone:#ba9e7f',0,-.002,.277,5.12,.002,.058);
  for(let i=0;i<10;i++) for(let j=0;j<5;j++)
    b.floor('stone:'+['#e3dbcf','#e7dfd6','#e1d9ce'][(i+j*2)%3],(i-4.5)*.53,.48+j*.35,.527,.347,0);
  box('plaster:#eee8df',0,2.76,.86,5.3,.21,2.64);
  for(const x of [-2.56,0,2.56]){
    box(dark,x,0,-.06,.14,2.76,.73);
    box('metal:#4b4746',x-.053,.02,.307,.009,2.72,.006);
    box('#141419',x+.047,.02,.307,.014,2.72,.006);
  }
  // Soft scallops cast by the recessed spots onto the two case linings.
  function wash(x,y,size,n){
    const tones=['#d1ab7b','#d5b080','#d9b685','#deb989','#e2bf8e','#e6c594','#ebcb99','#efcf9e','#f2d5a5','#f6dbaa'];
    for(let i=0;i<n;i++){
      const r=size*(1-.88*i/n);
      const p=(j,s)=>[x+s*r*Math.cos(j*.46),y+r*Math.sin(j*.46)*1.22,-.318+i*.0008];
      for(let j=-3;j<3;j++) quad(tones[i],p(j,-1),p(j,1),p(j+1,1),p(j+1,-1));
    }
  }
  for(const side of sides){
    const x=1.28*side;
    b.disc('metal:#a2998d',x,1.33,2.743,.115,.115,.017);
    b.disc('glow:#fffcf3',x,1.33,2.74,.092,.092,.004);
    box('wood:#cda777',x,0,-.379,2.42,2.76,.12);
    box('#49382b',x,0,-.05,2.42,.065,.51);
    box('wood:#90613c',x,.055,-.028,2.42,.162,.565);
    box('metal:#c09f72',x,.06,.258,2.42,.011,.008);
    for(const s of sides) box('wood:#dfc397',x+s*1.196,.216,-.04,.028,2.54,.56);
    for(const dx of [-.79,0,.79]){
      wash(x+dx,2.19,.385,10);
      b.disc(nickel,x+dx,.045,2.716,.072,.072,.044,12);
      b.disc(lamp,x+dx,.045,2.712,.058,.058,.005,12);
    }
    for(const [j,y] of [.28,.74,1.19,1.65].entries()){
      box('#f9e3be',x,y-.068,-.04,2.37,.068,.554);
      box('metal:#ffefd3',x,y-.012,.239,2.37,.01,.006);
      if(j===0) box('metal:#af8d5b',x,.205,.251,2.42,.022,.015);
      else {
        box('#976f49',x,y-.098,-.312,2.37,.03,.016);
        box(lamp,x,y-.072,.139,2.31,.006,.034);
        for(let l=-2;l<=2;l++){
          wash(x+l*.46,y-.27,.16,6);
          b.disc(lamp,x+l*.46,.2,y-.073,.033,.033,.005,8);
        }
      }
      if(j===3) continue;
      box('wood:#dcbd91',x,y,-.192,2.34,.097,.238);
      for(let l=0;l<6;l++){
        const u=x+(l-2.5)*.385, id=l+5*j+(side+1)*3;
        if(id%3===0) bag(u,y+.097,-.19,.318,.19,[red,black,tan,cream,ink][(id/3)%5],j===0?.092:0,.89);
        else pump(u,y+.097,-.19,l%2?.32:2.73,id);
      }
      for(let l=0;l<8;l++){
        const id=l+3*j+(side+1)*2;
        pump(x+(l-3.5)*.291,y,.073,[.68,.22,.52,2.3,.93,2.86,.28,.84][id%8],id+j);
      }
    }
    quad('glass:#f2e7d8',[x-1.21,.23,.265],[x+1.21,.23,.265],[x+1.21,2.76,.265],[x-1.21,2.76,.265]);
  }
  const totes=[[-2.26,tan,.13],[-1.87,cream,.08],[-1.49,black,.11],[-1.11,ink,.18],[-.72,red,.327],[-.32,black,.17],
    [.31,ink,.135],[.71,black,.22],[1.09,cream,.09],[1.46,ink,.12],[1.86,black,.14]];
  totes.forEach(([x,k,r],i)=>bag(x,1.65,i%2?.038:-.04,.351+.009*(i%3),.25+.026*(i%3),k,r,i%2?.84:1.04));

  box('#171923',.213,2.15,.202,.358,.43,.042);
  sign(.23,2.268,.228,.292,.115,'','NAZ','transparent','#e2f5ff');
  line('glow:#bce5ff',[.119,2.37,.227],[.313,2.37,.227],.004);
  line(gold,[2.27,2.76,.248],[2.27,2.22,.248],.003);
  const hoop=t=>[2.27+.166*Math.cos(t),2.055+.166*Math.sin(t),.248];
  for(let i=0;i<24;i++) line(gold,hoop(i*Math.PI/12),hoop((i+1)*Math.PI/12),.006);
  for(let i=-2;i<=2;i++){
    const y=1.52+.103*Math.abs(i);
    line(gold,hoop(-Math.PI/2+i*.45),[2.27+i*.074,y,.248],.003);
    b.ball(i?'#e4b780':'#283154',2.27+i*.074,y,.248,.024,.044,.009,6);
  }

  // A glimpse of the gallery edge below the cases.
  for(let i=-2;i<=2;i++){
    const x=i*1.27;
    box(nickel,x,0,2.024,.055,1.03,.072);
    box('metal:#83766a',x,0,2.024,.102,.052,.114);
    if(i<2) quad('glass:#896953',[x+.032,.086,2.024],[x+1.238,.086,2.024],[x+1.238,.83,2.024],[x+.032,.83,2.024]);
  }
  for(const y of [.08,.846,1.01]) line(nickel,[-2.65,y,2.024],[2.65,y,2.024],y>1?.037:.018);
}
