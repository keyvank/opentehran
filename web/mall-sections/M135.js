export const section = {
  title: 'Atlas Mall — the atrium under the triangular skylight',
  fa: 'آتریوم اطلس مال زیر نورگیر مثلثی',
  photos: [
    // Balad PA6WKTk59oVjhz: poi_photo-374957, @marco_polo.ir, 2021-07-09
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377077.jpg',
    // poi_photo-2862826, poi_photo-3566433 and poi_photo-3566432: arcade finishes and lettering
    'https://cdn.balad.ir/crowd-images/all/original/9a654601e8ff4c71b62c87b2e1f0c8b8-image_picker4452061d-1011-4ba5-b6e6-c9986e94010a.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/e71d5812a47f48c1b9976fdb992d0873-image_pickera152dbfb-fe5c-46da-8daf-3b083f26f99a.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ad093a725e884bac8329277ee5e0c2f5-image_picker2bd48ffe-f290-4274-9b30-ad8e56c591fa.jpg'
  ],
  observed: 'Two bowstring trusses cross the triangular roof grid above a curved blue clerestory. White drum columns, black-striped floor edges and staggered escalators frame the light well. The grid casts triangles of sun across the landing.',
  estimated: 'Span, floor heights, roof camber and returns estimated from the July 2021 view. The lower well is truncated; shop lighting and lettering from later arcade photos are placed approximately.',
  camera: [4.8, 1.65, 17.7], target: [.35, 7.95, -3.1]
};

export function draw(b, sign) {
  const H = 4.8, ivory = 'plaster:#f3f0e9', nickel = 'metal:#b4bdbe', ink = '#182027';
  const glass = 'glass:#92cabb', lamp = 'glow:#fff1d2', stone = 'tile:#c2b9ac';
  const at = ([x,z], y) => [x,y,z];
  const wall = (m,a,c,l,h) => b.quad(m,at(a,l),at(c,l),at(c,h),at(a,h));
  const mix = (a,c,t) => [a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t];

  // Shallow camber; each T section has a silver web and a darker underside.
  function rib([x,y,z],[X,Y,Z],w=.052,h=.185) {
    const r=w/Math.hypot(X-x,Z-z), dx=(Z-z)*r, dz=(x-X)*r;
    b.quad(nickel,[x,y,z],[X,Y,Z],[X,Y-h,Z],[x,y-h,z]);
    b.quad('metal:#55636d',[x-dx,y-h,z-dz],[X-dx,Y-h,Z-dz],[X+dx,Y-h,Z+dz],[x+dx,y-h,z+dz]);
  }
  const crown = x => 17.42-.0065*x*x;
  const sky = ['#89abc7','#9cbcd2','#afcdda','#c1d9e3','#cde4ea','#d8ebef','#e1eef2'];
  let prev;
  for (let j=0;j<=24;j++) {
    const z=-14.4+j*1.3, odd=j%2;
    const row=Array.from({length:15-odd},(_,i)=>{
      const x=-10.5+(i+odd/2)*1.5;
      b.floor('metal:#77868b',x,z,.18,.18,crown(x)-.194);
      return [x,crown(x),z];
    });
    for (let i=1;i<row.length;i++) rib(row[i-1],row[i]);
    if (j) for (let i=0;i<14;i++) {
      const apex=(odd?row:prev)[i], base=odd?prev:row, x=-10.5+i*1.5;
      rib(base[i],apex); rib(apex,base[i+1]);
      const pane=(u,v)=>[u,crown(u)+.015,v];
      b.quad('glow:'+sky[Math.min(6,Math.floor(j/3)+(i*7+j)%2)],pane(x,z),pane(x+1.5,z),pane(x+1.5,z-1.3),pane(x,z-1.3));
    }
    if (j===4 || j===10) {
      let end=[-10.5,16.6,z];
      for (let i=0;i<14;i++) {
        const x=-9.75+i*1.5, foot=[x,15.46+.0102*x*x,z];
        rib(end,foot,.085,.22);
        for (const p of [row[i],row[i+1]]) b.rod(nickel,p,foot,.09,.09,4);
        b.quad('glass:#64a0cc',row[i],row[i+1],foot,end);
        end=foot;
      }
      rib(end,[10.5,16.6,z],.085,.22);
    }
    prev=row;
  }

  // Slab outlines, from the left return around to the right. The top sweep
  // supports a second, gridded skin of blue glass rather than a handrail.
  const bend=Array.from({length:11},(_,i)=>[3+7.5*Math.sin(i*Math.PI/20),-6.9-7.5*Math.cos(i*Math.PI/20)]);
  const decks=[
    [[-9.6,-10.7],[.25,-10.7],[1,-9.9],[6.3,-9.9]],
    [[-10.5,-11.2],[0,-11.2],[1,-10],[3.6,-10],[5.5,-9.7],[6.4,-8.8],[6.8,-7.35],[10.5,-7.35]],
    [[-10.5,-11.2],[.4,-11.2],[.4,-8.05],[1.7,-8.05],[2.5,-9.1],[13.6,-9.1]],
    [[-10.5,-14.4],...bend]
  ];
  function edge(a,c,y,open=false) {
    const len=Math.hypot(c[0]-a[0],c[1]-a[1]), n=Math.ceil(len/1.55);
    const p=(t,s=1)=>mix(a,c,t/n).map(v=>v*s), top=y===3*H;
    wall(ink,a,c,y-.38,y-.27);
    wall(ivory,a,c,y-.27,y+.025);
    if (!open) {
      wall(nickel,a,c,y+.025,y+.09);
      if (top) {
        wall(ink,a,c,y+.09,y+.48);
        wall('#38648d',a,c,y+.48,16.7);
        wall(nickel,a,c,16.7,17.44);
        wall('glass:#539ada',p(0,.996),p(n,.996),y+.48,16.7);
        for (const h of [.48,1.44,2.24]) wall(nickel,p(0,.994),p(n,.994),y+h,y+h+.055);
      } else {
        wall(nickel,a,c,y+1.1,y+1.145);
        b.quad(nickel,at(a,y+1.145),at(c,y+1.145),at(p(n,.994),y+1.145),at(p(0,.994),y+1.145));
      }
    }
    for (let i=0;i<n;i++) {
      wall(ivory,p(i),p(i+.99),y-1.06,y-.38);
      wall('#acaaa4',p(i+.99),p(i+1),y-1.06,y-.38);
      if (open) continue;
      if (top) {
        const u=p(i,.998),v=p(i+1,.998),l=i%2?15:16.34,r=i%2?16.34:15;
        b.quad('#142e4a',at(u,l),at(v,r),at(v,r+.21),at(u,l+.21));
        wall(nickel,p(i,.993),p(i+.046,.993),y,16.7);
        wall('#404450',p(i+.26,.998),p(i+.74,.998),y+.21,y+.34);
      } else {
        wall(glass,p(i),p(i+.992),y+.09,y+1.1);
        wall('glass:#3c7872',p(i+.992),p(i+1),y+.09,y+1.1);
      }
    }
  }
  function downlight(x,y,z) {
    for (const s of [-1,1]) b.quad(lamp,[x-.095,y,z],[x+.095,y,z],[x+.048,y,z+s*.082],[x-.048,y,z+s*.082]);
  }
  b.floor('tile:#877f76',0,0,34,36,-H);
  decks.forEach((path,k)=>{
    const y=k*H, left=path[0], right=path[path.length-1];
    function slab(a,c,d,e) {
      for (const h of [y,y-1.06]) b.quad(h===y?stone:'plaster:#dedad3',at(a,h),at(c,h),at(d,h),at(e,h));
    }
    for (const v of [left,right]) {
      const x=v[0], end=x<0?-17:17;
      slab([x,-18],[end,-18],[end,18],[x,18]);
      const gap=k===1&&x<0;
      if (gap) edge(v,[x,-8.05],y,true);
      edge([x,gap?-8.05:v[1]],[x,k?16.8:6.3],y);
    }
    for (let i=1;i<path.length;i++) {
      const a=path[i-1],c=path[i];
      if (a[0]!==c[0]) slab(a,c,[c[0],-18],[a[0],-18]);
      edge(a,c,y,(k===1&&i===7)||(k===2&&i===2));
    }
    if (!k) {
      slab([-9.6,6.3],[6.3,6.3],[6.3,18],[-9.6,18]);
      edge([-9.6,6.3],[6.3,6.3],0);
    } else {
      b.box(ivory,(right[0]+left[0])/2,y-1.06,17.4,right[0]-left[0],1.06,1.2);
      if (k===3) wall(nickel,[left[0],16.8],[right[0],16.8],y,17.44);
      for (let i=-7;i<=7;i++) {
        const h=y-1.079;
        downlight(i*2.1,h,k===3?-14.91:-12.25);
        for (const s of [-1,1]) {
          downlight(s*15.7,h,i*2.1);
          downlight(s*(s>0?right[0]+.72:11.22),h,i*2.1);
        }
      }
    }
  });

  // Brushed collars, joints in the tall drums and the two-storey reveal.
  function pier(x,z,tall) {
    b.disc(ivory,x,z,-H,.445,.445,4*H-1,16);
    for (let k=-1;k<3;k++) {
      const y=k*H;
      for (const h of [y,y+H-1.23]) {
        const joint=tall && (h===2*H || h===2*H-1.23);
        const start=joint?(h===2*H?10.42:7.6):h;
        b.lathe(joint?ink:nickel,x,z,start,[[.45,0],[.45,joint?.034:.18]],16);
      }
    }
    wall('#9e9d99',[x-.012,z+.445],[x+.012,z+.445],-H,3*H-1.06);
  }
  for (const s of [-1,1]) for (const z of [-6,0,6,12]) pier(s*11.4,z,s>0);
  for (const x of [-9,-3,3,9]) pier(x,x>6?-13:-15.25,false);

  // Backlit arcade bays seen through the well.
  const bays=['#343133','wood:#bd8b5a','#59493e','#c5b59f','stone:#867368','#292d30'];
  for (let k=-1;k<=2;k++) for (const s of [-1,0,1]) {
    const y=k*H, map=(t,d=0)=>s?[s*(17-d),t]:[t,-18+d];
    wall(ink,map(-18),map(18),y,y+H-1.06);
    for (let i=0;i<6;i++) {
      const x=(i-2.5)*(s?6:5.66), a=x-2.7,c=x+2.7;
      const kind=(i+2*k+s+6)%6;
      wall(bays[kind],map(a,.04),map(c,.04),y+.08,y+3.38);
      if (kind===1 || kind===3) {
        for (const h of [.75,1.4,2.05]) {
          wall('wood:#794a34',map(x-.6,.33),map(c-.3,.33),y+h,y+h+.085);
          for (let g=0;g<5;g++) {
            const t=x-.5+g*.6;
            wall(g%2?'#724833':'#f6edd6',map(t,.28),map(t+.38,.28),y+h+.085,y+h+.43);
          }
        }
        wall('#bfaa8e',map(a+.28,.66),map(x-.5,.66),y+.05,y+.94);
      } else if (kind===2) {
        for (let j=0;j<12;j++) {
          const arch=(i,r)=>at(map(x+r*Math.cos(i*Math.PI/12),.51),y+1.43+r*Math.sin(i*Math.PI/12));
          b.quad('#f6e1bf',arch(j,1),arch(j,1.23),arch(j+1,1.23),arch(j+1,1));
        }
        for (const d of [-1,1]) wall('#f6e1bf',map(x+d,.51),map(x+d*1.23,.51),y,y+1.43);
      } else if (kind===4) {
        for (const d of [-1,1]) wall('glow:#ffda9d',map(x+d*1.88,.5),map(x+d*1.94,.5),y+.16,y+3.1);
      }
      if (kind>0 && kind<5) wall(lamp,map(a+.28,.5),map(c-.28,.5),y+3.15,y+3.22);
      wall('glass:#94adb6',map(a,.8),map(c,.8),y+.04,y+3.4);
      for (const p of [a,x-.8,x+.8,c]) wall(ink,map(p,.81),map(p+.052,.81),y,y+3.4);
    }
  }
  sign(4.53,2.64,-17.1,2.4,.63,'','SAMSUNG','transparent','#f2fdff');
  sign(16.09,2.6,-14.8,2.6,.68,'شانا','','transparent','#f9ffff',-Math.PI/2);
  b.box('glow:#ede884',16.12,.15,-12.1,.07,3.1,1.5);
  sign(16.07,2.86,-12.1,1.39,.38,'کارسان سفر','','transparent','#363125',-Math.PI/2);
  // The split picture board behind the upper flight; its small print is illegible.
  b.box('#dbd9d5',-6.1,9.78,-17.05,6.65,3.19,.08);
  for (const s of [-1,1]) {
    const p=(u,v)=>[-6.1+s*u,9.85+v,-16.99];
    b.quad('#424554',p(.08,0),p(3.21,0),p(3.21,3.05),p(.08,1.92));
    b.quad('#c54d1f',p(0,2.04),p(2.77,3.01),p(2.77,3.05),p(0,3.05));
    for (let i=0;i<6;i++) {
      const x=-6.1+s*(.28+i*.5);
      wall(i%2?'#828c96':'#aa9280',[x-.16,-16.97],[x+.16,-16.97],10.14,10.48+i*.16);
    }
  }

  // Two escalator banks at right angles, flanking the lower light well.
  function pair(cross) {
    const pt=(t,w,h)=>cross?[-10.5+t,H+h,-9.62+w]:[8.65+w,h,3.55-t];
    const strip=(m,u,v,h,H2,l,r)=>b.quad(m,pt(u,l,h),pt(u,r,h),pt(v,r,H2),pt(v,l,H2));
    const path=[[0,0],[1.25,0],[9.65,H],[10.9,H]];
    for (let i=1;i<path.length;i++) {
      const [u,h]=path[i-1], [v,r]=path[i];
      strip(nickel,u,v,h-.82,r-.82,-1.55,1.55);
      const drop=i===2?.22:.012;
      strip(ink,u,v,h-drop,r-drop,-1.54,1.54);
      for (const w of [-1.52,-.08,.08,1.52]) {
        for (const [m,l,d] of [[nickel,-.82,.12],[glass,.12,.92],[ink,.92,1]])
          b.quad(m,pt(u,w,h+l),pt(v,w,r+l),pt(v,w,r+d),pt(u,w,h+d));
        strip(ink,u,v,h+1,r+1,w-.052,w+.052);
      }
    }
    for (const w of [-1.52,-.08,.08,1.52]) for (const s of [-1,1]) {
      const t=s>0?10.9:0,y=s>0?H:0;
      b.quad(ink,pt(t,w,y+1),pt(t+s*.25,w,y+.76),pt(t+s*.19,w,y+.72),pt(t,w,y+.92));
      b.quad(ink,pt(t+s*.25,w,y+.76),pt(t,w,y+.11),pt(t,w,y+.28),pt(t+s*.19,w,y+.72));
      b.quad(glass,pt(t,w,y+.28),pt(t+s*.19,w,y+.72),pt(t+s*.15,w,y+.76),pt(t,w,y+.92));
    }
    for (const w of [-.8,.8]) for (let i=0;i<24;i++) {
      const t=1.25+.35*i, h=i*.2;
      strip('#51555a',t,t+.33,h,h,w-.61,w+.61);
      strip('#42464a',t+.35,t+.35,h,h+.169,w-.61,w+.61);
      strip('#86888a',t+.35,t+.35,h+.169,h+.2,w-.61,w+.61);
      strip(nickel,t+.33,t+.35,h,h,w-.61,w+.61);
    }
  }
  pair(false); pair(true);

  // Warm pools of sunlight separated by the cooler shadows of the lattice.
  for (let j=-2;j<5;j++) for (let i=j<0?5:-6;i<=6;i++) {
    const z=6.32+j*1.32, x=1.5*i+.75*(j%2);
    for (const d of [-1,1]) {
      const u=x+(d<0?.75:0), v=z+(d<0?1.32:0);
      b.quad('tile:#eadbc2',[u-.63,.007,v+d*.05],[u+.63,.007,v+d*.05],[u+.035,.007,v+d*1.18],[u-.035,.007,v+d*1.18]);
    }
  }
}
