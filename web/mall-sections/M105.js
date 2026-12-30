export const section = {
  title: 'Tirajeh · splayed escalators at Gandu',
  fa: 'تیراژه · پله‌برقی‌های روبه‌روی گاندو',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948153.jpg', // Balad poi_photo-411315, landing
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg', // poi_photo-1884097, paving and galleries
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948093.jpg' // poi_photo-411314, gallery finishes
  ],
  observed: 'Two angled black entry plates flank the central aisle. Slim black handrails curl around greenish glass above polished skirt caps. Between them the view runs past a potted palm to the green Gandu lettering, three timber roof frames and the patterned glass-lift tower.',
  estimated: 'The photograph cuts off both flights partway up. Incline, tread grooves, upper landings and connection to the side galleries are reconstructed. Distances to the counter and lift are approximate; side stalls and background shop displays are simplified.',
  camera: [0, 1.63, 7.25], target: [0, 2.42, 0]
};

export function draw(b, sign) {
  const sides = [-1, 1], steel = 'metal:#a7b3b9', trim = 'metal:#d3dfe2', rubber = '#12151d';
  const glass = 'glass:#83c0b9', cream = 'plaster:#eadcc1', teak = 'wood:#54261b', dark = 'metal:#272733';
  const {sin, cos, PI, SQRT1_2:k} = Math;
  b.box('stone:#d4d0c3', 0,-.17,-4,24,.16,28);
  for (let i=-18; i<=18; i++) for (let j=-24; j<=13; j++) {
    const x=i*.35, z=j*.35, u=Math.abs(i), v=Math.abs(j-5), a=Math.abs(u-11);
    const shade=Math.abs(Math.abs(x)-1.77-z)<1.32 && z>-.5;
    const red=(Math.max(a,v)===1 || (a===2 && v===2) || (v>3 && (u+v)%6===0 && (u===3 || u===8 || u===13)));
    const key=red?'#aa5942':(u===6 && v%6===1)?'#c38d51':shade?'#aaa89c':['#e2dfd3','#dad9cf','#dbdbd5','#d8d5ca'][Math.abs(3*i+7*j+i*j)%4];
    b.floor('stone:'+key,x,z,.347,.347,0);
  }

  // S is the run measured from the centre of the bottom return, T across the comb.
  for (const d of sides) {
    const p=(s,y,t)=>[d*(1.77+(s+t)*k),y,(s-t)*k];
    const face=(m,...points)=>b.quad(m,...points.map(a=>p(...a)));
    const flat=(m,s,e,y,t=-.75,u=.75)=>face(m,[s,y,t],[e,y,t],[e,y,u],[s,y,u]);
    const end=(m,s,y,h,t,u)=>face(m,[s,y,t],[s,y+h,t],[s,y+h,u],[s,y,u]);
    const L=8.94, H=3.8;
    for (const [s,h] of [[-1.22,0],[L,H]]) {
      flat(dark,s,s+1.22,h+.008);
      for (let n=1;n<40;n++) flat('metal:#41474f',s+.025,s+1.195,h+.01,n*.0375-.75,n*.0375-.735);
      flat(rubber,s+.59,s+.605,h+.012);
      flat(steel,s<0?-.04:s,s<0?0:s+.04,h+.012,-.5,.5);
      end('metal:#424b54',s<0?0:s,h-.8,.8,-.75,.75);
      for (const r of sides) end('metal:#424b54',s<0?0:s,h,.302,.5*r,.75*r);
    }
    // Level approach, individual ribbed steps and level exit.
    const steps=[0,.445,.89,...Array.from({length:20},(_,i)=>1.335+i*.33),L-.89,L-.445,L];
    for (let i=0;i<steps.length-1;i++) {
      const s=steps[i], e=steps[i+1], y=Math.min(20,Math.max(0,i-2))*.19+.014, rise=i>=3 && i<=22;
      flat('metal:#636a71',s,e,y,-.5,.5);
      flat(steel,s,s+.013,y+.002,-.5,.5);
      if (rise) end('metal:#383e48',s,y-.19,.19,-.5,.5);
      for (let n=0;n<21;n++) {
        const t=(n-10)*.047;
        flat('metal:#939a9a',s+.014,e-.006,y+.001,t,t+.017);
        if (rise) end('metal:#525960',s-.001,y-.19,.184,t,t+.017);
      }
    }
    // Tangent transition curves lead into the constant-gradient truss.
    const lower=Array.from({length:7},(_,i)=>[.27+.3*i,(H/6.6)*(.3*i)**2/3.6]);
    const path=[[0,0],...lower,[3.45,(3.45-1.17)*H/6.6],[5.49,H-(3.45-1.17)*H/6.6],
      ...lower.slice().reverse().map(([s,y])=>[L-s,H-y]),[L,H]];
    for (let i=1;i<path.length;i++) {
      const [s,y]=path[i-1], [e,h]=path[i];
      const band=(m,t,u,a,c)=>face(m,[s,y+a,t],[e,h+a,t],[e,h+c,u],[s,y+c,u]);
      band('metal:#646b70',-.75,.75,-.8,-.8);
      for (const r of sides) {
        const t=.627*r;
        band('metal:#24272d',r*.75,r*.75,-.8,.28);
        band('metal:#4b5056',r*.5,r*.5,-.17,.28);
        band(steel,r*.5,r*.75,.28,.31);
        band(trim,r*.75,r*.75,.277,.31);
        band('#546769',t-.02,t+.02,.321,.321);
        band(glass,t,t,.295,1.055);
        if (i===8 || i===9 || i===10) face('#7d9e9a',[s,y+.3,t],[s,y+1.05,t],[s+.008,y+1.05,t],[s+.008,y+.3,t]);
      }
    }
    for (const t of [-.627,.627]) {
      const turn=(s,y,r)=>{
        const arc=Array.from({length:16},(_,i)=>[s+r*.375*sin(i*PI/15),y+.68+.375*cos(i*PI/15),t]);
        for(let i=0;i<7;i++) face(glass,arc[i],arc[i+1],arc[14-i],arc[15-i]);
        return arc;
      };
      const rail=[...turn(0,0,-1).reverse(),...path.slice(1,-1).map(([s,y])=>[s,y+1.055,t]),...turn(L,H,1)];
      // Continuous swept handrail, bevelled edges and a narrow stainless liner.
      const profile=[[-.032,-.023],[-.041,-.012],[-.041,.014],[-.031,.024],[.031,.024],[.041,.014],[.041,-.012],[.032,-.023]];
      let prev;
      rail.forEach(([s,y],i)=>{
        const [a,c]=rail[Math.max(0,i-1)], [e,h]=rail[Math.min(rail.length-1,i+1)], len=Math.hypot(e-a,h-c);
        const ring=profile.map(([u,v])=>p(s-v*(h-c)/len,y+v*(e-a)/len,t+u));
        if(prev) for(let j=0;j<8;j++) b.quad(j===7?steel:j===2||j===4?'#333744':rubber,prev[j],ring[j],ring[(j+1)%8],prev[(j+1)%8]);
        prev=ring;
      });
    }
  }

  // Ochre piers, stepped slab fascias and glazed gallery edges.
  b.box('#352e30',0,0,-18,24,14,.12);
  for (const d of sides) {
    b.box('#403638',11.92*d,0,-4,.16,14,28);
    for (const z of [-14.5,-8,-1.5,5]) b.box('stone:#ba7531',d*8.15,0,z,.62,14,.64);
    b.box('stone:#ad6826',d*3.18,0,-14.5,.54,14,.6);
    for (const y of [3.8,7.6,11.4]) {
      b.box(cream,9.95*d,y-.79,-4,4.1,.79,28);
      b.box(cream,3.95*d,y-.79,-16.35,7.9,.79,3.3);
      b.box('#c3af8f',9.99*d,y-1,-4,3.9,.21,28);
      b.box(steel,d*7.9,y-.03,-4,.08,.105,28);
      b.box(steel,3.95*d,y+.98,-14.7,7.9,.065,.065);
      b.quad(glass,[0,y,-14.7],[d*7.9,y,-14.7],[d*7.9,y+1,-14.7],[0,y+1,-14.7]);
      const x=7.9*d;
      for(const [a,c] of y===3.8?[[-14.7,5.02],[7.2,10]]:[[-14.7,10]]) {
        b.quad(glass,[x,y,a],[x,y,c],[x,y+1,c],[x,y+1,a]);
        b.box(trim,x,y+1,(a+c)/2,.07,.07,c-a);
        for(let z=a;z<c;z+=1.38) b.box(steel,x,y,z,.04,1.03,.04);
      }
      for(let j=0;j<18;j++) b.floor('glow:#fff3dc',9.25*d,-14.5+j*1.35,.16,.16,y-1.01);
    }
  }

  // Filmstrip-like flanks of the lift and its projecting, faceted car.
  b.box('#141822',0,0,-14.5,4.8,14,.95);
  for (const d of sides) {
    b.box('metal:#202c47',d*1.74,0,-13.95,1.19,14,.27);
    for(let i=0;i<21;i++) for(const r of sides) {
      const x=d*1.74+r*.29, y=2.96+i*.51;
      b.quad('#ccd4dc',[x-.155,y,-13.8],[x+.155,y,-13.8],[x+.155,y+.3,-13.8],[x-.155,y+.3,-13.8]);
    }
    for (const r of sides) b.rod('#299346',[d*1.74+r*.08,3,-13.76],[d*1.74+r*.25,13.63,-13.76],.087,.068,5);
    for (let i=0;i<4;i++) for(const r of sides) {
      const x=d*1.74+r*.21, h=4.2+i*2.35+r*.17;
      b.rod(r>0?'#f05313':'#be1e15',[x-r*.26,h-.2,-13.68],[x+r*.17,h+.21,-13.68],.27,.155,6);
    }
    for (const [y,h,m] of [[5.48,.49,steel],[5.97,1.87,glass],[7.84,.49,steel]]) {
      b.quad(m,[0,y,-12.47],[d*1.13,y,-13.65],[d*1.13,y+h,-13.65],[0,y+h,-12.47]);
      b.box(m,d*1.13,y,-13.84,.07,h,.39);
    }
    b.box(steel,d*1.115,5.48,-13.61,.09,2.85,.1);
    b.box(steel,d*1.04,0,-13.89,.05,14,.08);
  }
  b.box(steel,0,5.45,-12.47,.12,2.92,.1);
  b.box(dark,0,5.45,-13.59,2.1,.22,.85);

  // Open timber hips above the counters; sign languages follow the photograph.
  b.box(teak,0,2.74,-8.22,17.4,.15,.15);
  for (const x of [-5.8,0,5.8]) for(const r of sides) {
    for (const s of sides) b.rod(teak,[x,3.55,-10.04],[x+2.9*r,2.81,-10.04+s*1.82],.08,.08,4);
    for (let i=1;i<=4;i++) b.box(teak,x,3.52-i*.183,-10.04+r*.455*i,1.45*i,.078,.075);
  }
  for (const d of sides) {
    for (const x of [2.12,8.48]) b.box(teak,d*x,0,-8.37,.17,2.77,.17);
    b.box('#d0c997',d*5.31,0,-8.63,6.19,1.14,.73);
    b.box('stone:#403938',d*5.31,1.14,-8.63,6.27,.052,.78);
    b.box('wood:#3d271f',d*4.12,1.2,-9.22,3.28,1.57,.14);
    b.box(glass,d*5.32,1.19,-8.3,6.28,1.54,.014);
    sign(d*4.12,1.99,-9.12,2.42,.84,d<0?'گاندو':'',d>0?'Gandu':'','transparent','#16ff66');
    for (let i=0;i<10;i++) {
      b.box('glow:#ffedc3',d*(2.5+i*.61),2.72,-8.95,.09,.04,.09);
      b.box(['#5c5453','#a9a29e','#262225'][i%3],d*(2.64+i*.59),1.2,-8.73,.45,.065+.046*(i%3),.25);
    }
  }
  // Date palm on the central axis.
  const z=-4.7;
  b.disc('#847562',0,z,.003,.34,.29,.008);
  b.lathe('stone:#ab7045',0,z,.01,[[.21,0],[.21,.06],[.35,.32],[.388,.54],[.356,.64],[.39,.69],[.389,.74],[.33,.74]],16);
  b.disc('#423426',0,z,.71,.343,.343,.02);
  b.lathe('wood:#6e4327',0,z,.71,Array.from({length:31},(_,i)=>[i%2?.089:.115,i*.055]),8);
  for(let i=0;i<23;i++) {
    const a=2.4*i, l=1.52-.031*i, rise=.94+.016*i;
    const leaf=(t,w)=>[cos(a)*l*t-sin(a)*w,2.29+rise*t-(1.9-.068*i)*t*t-.54*Math.abs(w),z+sin(a)*l*t+cos(a)*w];
    for(let j=0;j<10;j++) {
      const t=j/10, w=.025+.108*sin(t*PI), m=['#344b21','#607637','#475f36','#86954b'][i%4];
      for(const r of sides) b.quad(m,leaf(t,0),leaf(t+.1,0),leaf(t+.19,r*w*.63),leaf(t+.075,r*w));
    }
  }
}
