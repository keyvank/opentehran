// Boostan, Punak — Balad poi_photo-990932, looking across the atrium.
export const section = {
  title: 'Boostan central void · globe lights above the play floor',
  fa: 'میان‌تالار بوستان؛ چراغ‌های کروی بالای محوطهٔ بازی',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/a8a329eeb7aa497db0dda14500569393-ei_1654353702803.jpg'],
  observed: 'Cream gallery fronts turn back at either side. Two tiers of silver rails sit below dark gridded glazing. White globes at many heights and broad suspended white blades hang over a fenced orange play floor, blue netted trampoline and black miniature road.',
  estimated: 'Sightline 1.65 m above the second gallery. Floor spacing, side returns, blade curves and pendant depths estimated from one view. Ceiling, displays and rides simplified; shop lettering is indistinct.',
  camera: [0, 10.05, 13.4], target: [0, 7.28, 0]
};

const steel = 'metal:#adb0ac', dark = 'metal:#383c3e', cream = 'stone:#e7d8be', light = 'glow:#fff3d4';
const red = '#bc3032', gold = '#ffb522', blue = '#214384', tau = Math.PI * 2;

function galleries(b) {
  const rim = [[-12,8],[-12,-5],[-5.7,-10],[5.7,-10],[12,-5],[12,8]];
  const fabrics = ['#253142','#c26577','#f4e3cd','#6f99b7','#292632','#dae2eb','#9b364a','#604337'];
  b.box('tile:#e3ddcf',0,-.25,-1,40,.25,32);
  b.box('plaster:#ded8cd',0,18,-1,40,.3,32);
  for (let i=0; i<5; i++) {
    const [x,z]=rim[i], dx=rim[i+1][0]-x, dz=rim[i+1][1]-z;
    const n=Math.ceil(Math.hypot(dx,dz)), bays=Math.ceil(n/5);
    // Same chord parametrisation for soffit, slab, parapet and recessed shop line.
    const p=(u,y,r=1)=>[(x+dx*u)*r,y,(z+dz*u)*r];
    const face=(m,y,h,r,a=0,c=1)=>b.quad(m,p(a,y,r),p(c,y,r),p(c,y+h,r),p(a,y+h,r));
    const deck=(m,y,r,s)=>b.quad(m,p(0,y,r),p(1,y,r),p(1,y,s),p(0,y,s));
    for (let l=0;l<3;l++) {
      const y=l*4.2, h=y+4.2;
      deck('plaster:#bfb5a7',h-.89,1,1.65);
      deck('stone:#d8d1c3',h,1,1.65);
      face(cream,h-.89,.89,1);
      face('stone:#cdbfa9',h-.89,.11,.999);
      face('#66594e',h-.044,.044,.998);
      for (let j=1;j<n;j+=2) face('#b3a68e',h-.88,.83,.9995,j/n,(j+.017)/n);
      if (l<2) {
        for (let j=0;j<n;j++) b.rod(steel,p(j/n,h,1.013),p(j/n,h+1.04,1.013),.029,.025,5);
        for (const a of [.15,.37,.59,.81,1.04]) b.rod(steel,p(0,h+a,1.013),p(1,h+a,1.013),a>1?.045:.016,a>1?.045:.016,6);
      }
      deck('stone:#b9afa2',y+.006,1.34,1.64);
      face('#514a43',y,3.31,1.65);
      for (let j=0;j<bays;j++) {
        const k=i*7+j+3*l, a=j/bays, c=(j+1)/bays, u=(a+c)/2;
        const [X,,Z]=p(a,y,1.39);
        b.box(cream,X,y,Z,.48,3.31,.48);
        if (j===0 && i===2 && l>0) b.box(red,X,y+1.18,Z+.26,.57,.65,.16);
        b.quad('plaster:#918477',p(a,y,1.39),p(a,y,1.65),p(a,y+3.3,1.65),p(a,y+3.3,1.39));
        face(['#f8eaca','#514e51','#b7a59a','#e8d8ba'][k%4],y+.15,2.77,1.64,a,c);
        face(['#262832','#885662','#392e26','#ebe5d6'][k%4],y+2.7,.55,1.39,a,c);
        face(k%3?light:'glow:#f4b0ab',y+2.67,.052,1.384,a,c);
        face('metal:#4a4540',y,.16,1.41,a,u+.02);
        face('glass:#c3dadf',y+.16,2.51,1.41,a,u+.02);
        face('#292429',y,2.67,1.63,u+.02,c-.11/bays);
        b.rod(steel,p(u+.02,y,1.41),p(u+.02,y+2.68,1.41),.028,.028,5);
        b.rod(dark,p(a,y+2.25,1.49),p(c,y+2.25,1.49),.03,.03,5);
        const shelf=k%4===1 || (l===2 && k%2===0);
        if (shelf) for (let r=0;r<4;r++) {
          const v=y+.32+.52*r;
          face('#c58457',v,.13,1.47,a,u+.03);
          face(light,v+.13,.041,1.469,a,u+.03);
          for(let f=0;f<5;f++){
            const t=a+(.085+f*.092)/bays;
            face(fabrics[(f+k+r)%8],v+.17,.13+.07*((k+r*f)%3),1.48,t,t+.06/bays);
          }
        }
        for (let f=0;f<8;f++) {
          if ((f<5 && shelf) || f===5 || (k%3===0 && f===6)) continue;
          const t=a+(.11+.107*f)/bays, w=.032/bays, m=fabrics[(k+f*(1+k%2))%8];
          const q=(s,v)=>p(t+s*w,y+v,1.49+(f%2)*.012-.007*s);
          const hem=.54+.28*((k+f)%4);
          b.quad(m,q(-.3,2.25),q(.3,2.25),q(1.2,2),q(-1.2,2));
          b.quad(m,q(-1.2,2),q(1.2,2),q(.85,hem),q(-.85,hem));
          for(const s of [-1,1]) b.quad(m,q(s*1.2,2),q(s*1.52,1.53),q(s*1.19,1.49),q(s*.91,1.91));
        }
        for (let t=0;t<3;t++) {
          const [sx,,sz]=p(a+(t+.5)/(3*bays),0,1.22);
          b.disc(light,sx,sz,h-.925,.096,.096,.034,7);
        }
      }
    }
    face('#363536',12.6,5.4,1.09);
    for(let j=0;j<n;j++) {
      if ((j+i)%3) face(j%2?'#4a4540':'#363d40',12.6,5.4,1.08,j/n,(j+1)/n);
      face(dark,12.6,5.4,1.04,j/n,(j+.062)/n);
    }
    face('glass:#5d7379',12.6,5.4,1.05);
    for(let j=1;j<7;j++) face(dark,12.6+j*.83,.055,1.035);
    if(i===2) for(let j=0;j<12;j++) face('#997857',14.15+j*.106,.064,1.06,.53,.78);
    if(i===1) for(let j=0;j<5;j++) face(j===2?red:'#edc84c',12.61,.71,1.029,.56+j*.085,.64+j*.085);
  }
  for (const x of [-5.1,5.1]) {
    b.box('#b5b3a8',x,12.6,-10.16,.85,.58,.32);
    b.rod(dark,[x,12.89,-10.02],[x,12.89,-9.98],.22,.22,12);
    for(let j=0;j<6;j++) b.box('#575956',x,12.71+.068*j,-9.975,.41,.035,.01);
  }
  for (const x of [-3.1,-1.65,2.4,3.82]) {
    b.box(dark,x,8.4,-10.85,1.29,.17,.7);
    b.box(x<0?'#f5efe5':'#252323',x,8.57,-10.85,1.36,1.34,.73);
    b.box(steel,x,9.91,-10.85,1.4,.046,.78);
  }
  for (const h of [8.52,9.12,9.62,10.05]) {
    b.box('#b6956d',.3,h,-11,2.5,.075,.68);
    b.box(light,.3,h-.025,-10.67,2.48,.028,.04);
  }
  for(const x of [-.88,1.47]) b.box(steel,x,8.4,-11,.065,1.72,.065);
}

function suspended(b) {
  const wire=(x,y,z)=>b.rod('metal:#77716c',[x,y,z],[x,18,z],.007,.007,4);
  const globes=[[-2.36,13.89,-1.54],[-2,13,0],[-1.28,15.2,-8,.19],[-1.18,15.56,-8,.16],
    [.54,14,-3.4],[2.28,14.55,-8,.19],[5.45,14.6,-5.8],[5.07,11.52,-7.29],[-3.68,11.05,-3.4],
    [-1.6,10.96,-8.4],[4.3,10.45,-9],[-4.36,9,-5.8],[.14,9.46,0],[.74,9.28,-7,.17],
    [1.74,9.59,0],[2.06,8.94,-5.81],[3.87,9,-3.41],[1.02,8.84,-3.4],[2.29,7.93,-7.3],
    [1.09,7.59,-7.3],[-.12,7.06,-7.6,.18],[-2.67,5.83,-5.8],[-.69,6.27,-3.4],
    [-.62,6.21,-2.42],[-2.63,4.07,-7.8,.21],[-1.03,4.04,-5,.21]];
  for (const [x,y,z,r=.25] of globes) {
    wire(x,y+r,z);
    b.ball('glow:#f5f4fa',x,y,z,r,r,r,9);
    b.disc(dark,x,z,y+.92*r,.43*r,.43*r,.14*r,8);
  }
  // Quadratic centre lines, with hanger pairs on the broad white blades.
  for(const [x,z,c,d,a,e,w] of [[-4.25,0,-3.52,-3.35,-1.57,-5.1,.69],
    [-1.17,-4.75,-.98,-6.27,.46,-5.94,.56],[1.04,-2.7,1.64,.72,1.55,4.04,.81],[2.2,-4.4,3.75,-2.32,4.36,.6,.62]]) {
    let prev;
    for(let j=0;j<=12;j++) {
      const t=j/12, u=1-t, X=u*u*x+2*t*u*c+t*t*a, Z=u*u*z+2*t*u*d+t*t*e;
      const ang=Math.atan2(u*(d-z)+t*(e-d),u*(c-x)+t*(a-c));
      const p=(s,h)=>[X+s*w*Math.sin(ang)/2,h,Z-s*w*Math.cos(ang)/2];
      const edge=[p(-1,6.66),p(1,6.66),p(1,7.14),p(-1,7.14)];
      if(prev) for(let f=0;f<4;f++) b.quad(f?'plaster:#fffdf3':'#d7cdbf',prev[f],edge[f],edge[(f+1)%4],prev[(f+1)%4]);
      if(j===0||j===12) b.quad('#f6f1e7',...edge);
      if(j===2||j===10) for(const s of [-.7,.7]) wire(...p(s,7.14));
      prev=edge;
    }
  }
}

function play(b) {
  const ring=(x,z,r,a,h)=>[x+r*Math.cos(a),h,z+r*Math.sin(a)];
  for(const [x,z] of [[-5.73,-10.1],[5.29,-10.8]]) {
    b.disc('#a79a87',x,z,.01,.68,.55,.01,12);
    b.lathe('#eddfcb',x,z,.02,[[.27,0],[.4,.51],[.38,.56],[0,.53]],12);
    b.rod('#5e442f',[x,.54,z],[x,2.3,z],.05,.021);
    for(let i=0;i<7;i++) b.ball(i%2?'#3f5535':'#647140',...ring(x,z,.29,i*2.39,1.55+i*.18),.34,.61,.35,5);
  }
  for (const [x,z,m] of [[7.24,-9.41,'#a5ad43'],[9.06,-10.69,'#e4723e'],[9.58,-7.64,'#acbf58']]) {
    b.box('#ec9663',x,.68,z,1.28,.071,.86);
    b.box(dark,x,0,z,.18,.69,.18);
    for(const s of [-1,1]) for(const q of [-1,1]) {
      b.box(m,x+s*.33,.04,z+q*.58,.44,.37,.45);
      b.box(m,x+s*.33,.4,z+q*.79,.44,.43,.075);
    }
  }
  b.disc('#ed8b41',0,0,.002,8.65,8.27,.026,48);
  for (const [x,z,r] of [[.25,-1.16,.83],[3.32,-3,1.2],[6.56,-3,1.13],[4,-5.24,1.11],[-4.25,-5.82,1.11]]) b.disc('#bb6829',x,z,.03,r,r*.84,.007,14);
  for(let j=0;j<40;j++) {
    const q=(k,h)=>[9.6*Math.cos(k*tau/40),h,9.2*Math.sin(k*tau/40)];
    b.quad('glass:#c1d9d4',q(j,.04),q(j+1,.04),q(j+1,1.04),q(j,1.04));
    b.rod(steel,q(j,0),q(j,1.08),.018,.018,5);
    b.rod(steel,q(j,1.04),q(j+1,1.04),.019,.019,5);
  }
  // Net enclosure and padded skirt of the blue trampoline.
  const tx=-.8,tz=-5.6;
  b.disc('#ae602b',tx,tz,.03,1.82,1.82,.012,24);
  b.disc('#b88336',tx,tz,.04,1.57,1.57,.82,24);
  b.disc(blue,tx,tz,.86,1.57,1.57,.07,24);
  b.lathe('glass:#7395bc',tx,tz,.9,[[1.54,0],[1.54,2.02]],24);
  for(let j=0;j<24;j++) {
    const q=(k,h)=>ring(tx,tz,1.58,k*tau/24,h);
    b.rod('#eabd70',q(j,.06),q(j+1,.86),.037,.037,5);
    b.rod(blue,q(j,2.92),q(j+1,2.92),.024,.024,5);
    if(j%3===0) b.rod(blue,q(j,.86),q(j,2.92),.049,.049,7);
  }
  for(let j=0;j<5;j++) b.box(dark,.92+j*.22,.035,tz,.23,.17*(5-j),.78);
  for(const z of [tz-.39,tz+.39]) {
    b.rod(dark,[.83,1.56,z],[1.94,.7,z],.028);
    for(const x of [.83,1.94]) b.rod(dark,[x,.14,z],[x,x<1?1.56:.7,z],.024);
  }
  for(const [x,z,roof,body] of [[-4.25,-5.84,red,'#f1dfbf'],[4,-5.26,gold,red]]) {
    b.box(body,x,.03,z,1.54,1.64,1.28);
    b.box('#532f2a',x,.04,z+.65,.92,1.26,.04);
    for(const s of [-1,1]) b.quad(roof,[x,2.04,z-.8],[x+s*.94,1.64,z-.8],[x+s*.94,1.64,z+.8],[x,2.04,z+.8]);
  }
  b.disc('#1664aa',6.55,-3,.03,1,1,1.56,16);
  b.box(red,6.55,.04,-2.06,.68,.91,.2);
  b.box('#3d3147',6.55,.04,-1.94,.48,.8,.05);
  b.lathe(red,6.55,-3,1.55,[[1.23,0],[1.25,.17],[.91,.56],[.46,.75],[0,.8]],16);
  for(let j=0;j<8;j++) b.ball(j%2?gold:blue,...ring(6.55,-3,1.1,tau*j/8,1.9),.139,.139,.139,6);
  // Road loop: two half turns with a straight run tangent to each.
  const road=(u,v,h)=>[-4+.75*u-.66*v,h,-2.23+.66*u+.75*v];
  for(let end=0;end<2;end++) {
    const q=(j,r,h)=>road(8*end+r*Math.cos(tau*(j/32+.25+end*.5)),r*Math.sin(tau*(j/32+.25+end*.5)),h);
    for(let j=0;j<16;j++) {
      b.quad('#242528',q(j,0,.048),q(j,2.17,.048),q(j+.5,2.18,.048),q(j+1,2.17,.048));
      b.quad(gold,q(j,2.17,.04),q(j+1,2.17,.04),q(j+1,2.17,.24),q(j,2.17,.24));
      if(j%2===0) {
        b.rod(red,q(j,2.17,.05),q(j,2.17,.77),.047);
        b.quad('#faf4dc',q(j,1.44,.055),q(j+1,1.44,.055),q(j+1,1.5,.055),q(j,1.5,.055));
      }
    }
    const v=end?2.17:-2.17;
    b.quad(gold,road(0,v,.04),road(8,v,.04),road(8,v,.24),road(0,v,.24));
    for(let j=0;j<10;j++) b.rod(red,road(j*.8,v,.07),road(j*.8,v,.76),.046);
    b.disc('#354a37',-4+6*end,-2.23+5.28*end,.05,.79,.79,.08,16);
  }
  b.quad('#242528',road(0,-2.17,.048),road(0,2.17,.048),road(8,2.17,.048),road(8,-2.17,.048));
  for(let j=0;j<10;j++) for(const s of [-1,1]) {
    const u=j*.8;
    b.quad('#fcfaf0',road(u,s*1.44,.055),road(u+.35,s*1.44,.055),road(u+.35,s*1.5,.055),road(u,s*1.5,.055));
  }
  b.disc(gold,-4,-2.23,.13,.31,.31,.95,12);
  for(const [x,z,m] of [[-4.54,-.74,red],[-3.1,.58,gold]]) {
    b.ball(m,x,.34,z,.4,.32,.73,8);
    b.ball('#243547',x,.62,z,.33,.23,.42,8);
  }
  b.disc('#365d3a',.19,-1.19,.04,.57,.57,.57,12);
  b.ball(gold,.19,1.12,-1.19,.71,.55,.92,9);
  b.ball('#64367d',.19,1.43,-1.1,.64,.53,.76,9);
  b.box(gold,.19,1.06,-.34,.093,.65,.1);
  for(const s of [-1,1]) b.rod(gold,[.19+s*.67,.95,-.74],[.19+s*.36,1.9,-1.19],.06);
  b.disc('#ffe8b5',3.31,-3,.03,1.06,1.06,.1,18);
  b.disc(red,3.31,-3,.13,.083,.083,1.83,8);
  for(let j=0;j<5;j++) {
    const [x,,z]=ring(3.31,-3,.89,tau*j/5,0);
    b.rod(gold,[3.31,1.96,-3],[x,1.51,z],.052);
    for(const s of [-1,1]) b.rod(gold,[x+.2*s,.5,z],[x,1.51,z],.021);
    b.box(red,x,.37,z,.51,.16,.41);
  }
}

export function draw(b) {
  galleries(b);
  suspended(b);
  play(b);
}
