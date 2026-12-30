export const section = {
  title: 'Kourosh Mall · curved corner entrance canopy',
  fa: 'سایبان ورودی نبش کورش مال',
  photos: [
    'https://www.kouroshmall.com/assets/images/banner/K004.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3EAyWIaCgTSGQH-eccc1ecd9df34eef9cedbcc04eb4260c.jpeg',
    'https://cdn.balad.ir/crowd-images/all/original/3EAyWIaCgTSGQH-6bfbd95b59374ee294d894f80c2a00c2.jpeg',
    'https://www.kouroshmall.com/assets/images/banner/K001.jpg'
  ],
  observed: 'The black corner portal bows inwards. A line of recessed lamps separates two stepped frames above the coloured کورش emblem, white Kourosh Mall letters, pale stairs and silver-framed doors. A metal painter stands by an easel on the forecourt.',
  estimated: 'Permanent canopy as seen on Balad, without the temporary sale arch in K004. Curvature, recess depths, stair dimensions and vestibule behind the reflections are estimated. Flanking shops and upper glazing are cropped; the shop signs follow K004.',
  camera: [-4.1, 1.68, 18.6], target: [-.42, 6.68, 0]
};

const steel = 'metal:#b9c5cb', dark = 'metal:#23252b', light = 'glow:#fff3d4';

// Cross sections through the strokes of the projecting enamel emblem (K001).
function emblem(b) {
  const white = 'glow:#fff8e7';
  const back = ([x,y]) => [x,y,-.72];
  function stroke(col, cuts, z = -.51) {
    let a, c;
    for (const [u,v,s,t] of cuts) {
      const p = [(u-201)*.0098,9.52-v*.00925,z], q = [(s-201)*.0098,9.52-t*.00925,z];
      if (a) {
        b.quad(col,a,c,q,p);
        b.quad(steel,a,p,back(p),back(a)); b.quad(steel,q,c,back(c),back(q));
      } else b.quad(steel,p,q,back(q),back(p));
      a = p; c = q;
    }
    b.quad(steel,a,c,back(c),back(a));
  }
  stroke('#304b9a',[[75,163,75,165],[53,171,58,174],[34,186,41,191],[22,205,32,211],[18,230,28,232],[21,254,32,253],[31,277,43,275],[45,295,58,294],[61,307,70,305],[80,316,80,312]]);
  stroke('#cf353a',[[65,195,66,195],[78,179,81,184],[91,172,94,177],[105,170,105,175],[122,174,120,179],[135,184,132,188],[145,202,142,201]]);
  stroke('#ffc438',[[63,204,64,204],[74,189,76,195],[87,185,88,192],[99,185,98,194],[113,191,107,200],[121,199,113,209],[137,209,127,209],[134,197,122,198],[123,185,116,194],[110,179,109,188],[97,177,96,184],[85,181,86,184],[76,188,77,189]]);
  stroke(white,[[51,187,52,187],[39,202,44,205],[33,224,43,229],[39,250,51,249],[51,272,65,263],[73,290,74,249],[90,298,90,258],[104,300,104,260]]);
  stroke(white,[[78,170,79,171],[62,178,66,183],[50,193,58,200],[46,216,57,218],[51,239,63,236],[65,261,72,247],[74,267,83,254]],-.505);
  stroke(white,[[113,270,113,298],[128,268,131,294],[142,260,147,283],[154,246,159,264],[162,221,169,242],[164,197,173,207],[167,191,180,205],[182,191,186,199],[188,184,196,197],[198,181,201,187],[202,174,204,176]]);
  for (const [x,y] of [[189,76],[174,106],[203,103]])
    stroke(white,[[x,y,x+1,y],[x-8,y+12,x+11,y+9],[x-13,y+22,x+13,y+20],[x-9,y+29,x+9,y+31],[x-1,y+36,x+2,y+36]]);
  stroke(white,[[154,296,156,298],[161,290,176,293],[176,279,191,284],[187,267,198,272],[195,246,204,249],[202,228,206,230],[204,226,205,226]]);
  stroke(white,[[197,297,198,299],[214,285,218,292],[228,274,238,281],[235,258,246,265],[236,248,247,251]]);
  stroke(white,[[236,225,240,225],[225,234,246,231],[219,245,248,242],[217,254,246,254],[221,259,237,259]],-.508);
  stroke(white,[[244,240,246,253],[251,226,258,237],[255,204,266,205],[254,175,267,182],[259,154,267,159],[266,142,267,143]],-.502);
  stroke(white,[[267,139,269,139],[274,121,287,128],[315,85,330,91],[372,29,378,35],[385,13,386,14]]);

  // The canopy carries the Roman name in one line of raised serif letters.
  let x=-421;
  const letter = cuts => stroke(white,cuts.map(([a,b,c,d])=>[201+(x+a)*.96,450-b,201+(x+c)*.96,450-d]),-.546);
  const stem = (l,h=100) => letter([[l-10,0,l+30,0],[l-10,5,l+30,5],[l,8,l+20,8],[l,h-8,l+20,h-8],[l-9,h-5,l+20,h],[l-9,h,l+20,h]]);
  const oval = () => letter(Array.from({length:25},(_,i)=>{
    const a=i*Math.PI/12, c=Math.cos(a), s=Math.sin(a);
    return [36+34*c,33+34*s,36+14*c,33+29*s];
  }));
  stem(10);
  letter([[20,42,25,38],[69,92,79,92],[58,95,89,95],[58,100,89,100]]);
  letter([[32,51,48,65],[65,7,85,7],[56,5,92,5],[56,0,92,0]]);
  x+=93; oval(); x+=74;
  letter([[2,66,30,66],[2,61,30,61],[11,58,30,58],[11,16,30,20],[15,5,33,12],[25,0,40,9],[39,1,47,11],[57,13,55,17]]);
  stem(54,66); x+=84;
  stem(11,66);
  letter([[28,48,31,42],[39,63,41,54],[51,67,48,51],[60,63,52,47],[61,54,57,47]]);
  x+=63; oval(); x+=74;
  letter([[54,49,49,49],[54,66,47,60],[31,67,31,61],[13,62,20,58],[5,51,20,51],[7,38,28,47],[17,30,46,41],[35,23,56,33],[43,15,58,19],[38,8,51,5],[28,5,28,-1],[13,11,6,2],[9,20,4,20]]);
  x+=62; stem(11);
  letter([[28,49,31,43],[45,65,41,55],[59,67,49,55],[70,60,54,48],[73,50,54,43],[73,7,54,7],[81,5,45,5],[81,0,45,0]]);
  x+=120;
  letter([[1,0,31,0],[1,5,31,5],[13,8,21,8],[13,92,21,92],[1,95,38,95],[1,100,38,100]]);
  letter([[13,96,38,100],[53,0,60,31]]);
  letter([[53,0,61,0],[88,100,96,100]]);
  stem(86); x+=116;
  letter([[7,54,17,45],[8,62,23,46],[23,67,26,60],[45,67,36,60],[58,61,42,54],[63,51,43,47],[63,14,43,12],[65,8,48,3],[71,10,57,0],[72,6,67,2]]);
  letter([[44,42,45,36],[23,37,32,31],[8,29,25,26],[4,16,24,17],[10,4,29,10],[24,0,35,10],[45,9,44,15]]);
  x+=74; stem(10); x+=42; stem(10);
}

function portal(b) {
  const stone = ['stone:#393637','stone:#3a393c','stone:#363538','stone:#343335'];
  const bow = x => .022*x*x;
  const point = (x,y,z) => [x,y,z+bow(x)];
  // Twenty narrow stone bays, nine courses. The two deep reveals follow the bow in plan.
  for (let i=-10;i<10;i++) for (let j=0;j<9;j++) {
    const x=i*.71, r=x+.71, y=j*1.6, h=y+1.6, k=Math.abs(i+.5);
    if (k<6 && j<6) continue;
    const z = k>8 || j===8 ? 1.28 : k>7 || j===7 ? 1.14 : .035;
    const face = (key,l,r,y,h,z) => b.quad(key,point(l,y,z),point(r,y,z),point(r,h,z),point(l,h,z));
    face('metal:#676260',x,r,y,h,z-.021);
    face(stone[(i+2*j+12)%4],x+.006,r-.006,y+.009,h-.009,z);
    for (const l of [x,r]) b.quad('stone:#282529',point(l,y,z),[l,y,-.73],[l,h,-.73],point(l,h,z));
    for (const t of [y,h]) b.quad('metal:#26252a',point(x,t,z),point(r,t,z),[r,t,-.73],[x,t,-.73]);
    if (j===7 && k<7) {
      const mid=x+.355, d=bow(mid)+.575;
      b.disc(dark,mid,d,y-.026,.11,.11,.026,16);
      b.disc(light,mid,d,y-.03,.073,.073,.006,16);
    }
  }
  for (const s of [-1,1]) b.box('stone:#242327',s*5.68,0,-3.265,2.84,14.4,5.07);
  b.box(dark,0,5.1,-3.265,8.52,9.3,5.07);
  for (let i=0;i<6;i++) for (let j=0;j<2;j++)
    b.box(j?'metal:#28282b':'metal:#333235',(i-2.5)*1.42,5.11+j*2.24,-.725,1.407,2.225,.03);
  emblem(b);
}

function threshold(b) {
  const pale='stone:#e4d7bf', riser='stone:#8c8173';
  b.box(riser,0,0,-3.79,8.52,1.28,4.02);
  for(let i=0;i<8;i++) {
    const z=.695-.33*i, y=.16*i;
    b.box(riser,0,y,z,8.52,.12,.33);
    b.box('#554b41',0,y+.086,z+.166,8.5,.034,.006);
    for(let k=0;k<6;k++) b.box(pale,1.42*(k-2.5),y+.12,z+.018,1.415,.04,.364);
    for(const d of [.104,.13]) b.floor('metal:#897d6d',0,z+d,8.5,.009,y+.161);
  }
  b.floor('stone:#c1b29d',0,-2.36,8.5,1.16,1.282);
  b.floor('fabric:#424145',0,-2.54,7.88,.75,1.286);
  b.box('#19191b',0,1.28,-5.7,8.52,3.82,.2);
  for(let i=0;i<8;i++) {
    const x=(i-3.5)*1.06, fixed=i%4===0 || i%4===3, z=fixed?-3.15:-3.05;
    b.box(i%3?'#293332':'#3e4240',x,1.3,-5.56,1.03,3.42,.04);
    b.box('metal:#847967',x-.49,1.32,-5.38,.038,3.45,.058);
    b.box(light,x,5.08,-4.58,.73,.02,.1);
    b.quad('glass:#487681',[x-.5,1.31,z],[x+.5,1.31,z],[x+.5,3.68,z],[x-.5,3.68,z]);
    for(const d of [-.51,.51]) b.box(steel,x+d,1.29,z,.039,2.42,.071);
    for(const y of [1.29,3.65]) b.box(steel,x,y,z,1.05,.057,.071);
    b.box('metal:#243638',x,3.77,-3.16,1.044,1.28,.074);
    b.box(steel,x-.526,3.74,-3.1,.022,1.34,.1);
  }
  b.box(dark,0,3.71,-3.06,8.5,.155,.31);
  for(const x of [-2.12,2.12]) b.box('#111215',x,3.79,-2.87,.32,.073,.08);
  b.rod('#b61e31',[-1.59,2.91,-3.035],[-1.59,2.91,-3.017],.174,.174,24);
  b.box('#fffdf3',-1.59,2.88,-3.01,.26,.055,.01);
  for(const x of [-3,-1,1,3]) b.disc(light,x,-1.62,5.089,.07,.07,.013);
  b.box('metal:#111516',4.215,1.78,-1.84,.086,1.6,2.1);
  b.box('#278581',4.16,1.83,-1.84,.03,1.5,2);
  for(let i=0;i<3;i++) b.box(i?'#e7e4cc':'#202f40',4.135-i*.002,2.13+i*.11,-1.58-i*.25,.022,.78,.28);
}

function flanks(b,sign) {
  // Shortened returns of the podium, and a strip of the blue tower beyond its roof.
  b.box('#1b3842',0,10.8,-6.2,35.6,17,.7);
  for(let i=0;i<20;i++) for(let j=0;j<10;j++) {
    const x=(i-9.5)*1.78, y=10.8+1.7*j;
    b.box(['metal:#296177','metal:#32697a','metal:#205066'][j%3],x,y,-5.83,1.765,1.68,.04);
    for(const s of [-1,1]) b.box(steel,x+s*.8,y+.072,-5.79,.037,.037,.04);
  }
  for(const s of [-1,1]) {
    const x=12.45*s;
    b.box('stone:#c9b9a4',x,0,-3.39,10.7,13.04,4.8);
    for(let i=0;i<10;i++) {
      const a=s*(7.635+i*1.07);
      for(let j=0;j<12;j++) {
        if(j>=3 && j<=5) continue;
        b.box('stone:#e1d1bb',a,5.6+j*.62,-.375,1.057,.606,1.23);
      }
      b.box('metal:#244353',a,7.46,-.5,1.062,1.86,.97);
      b.box('glass:#5a8796',a,7.49,.004,1.06,1.81,.025);
      b.box(i>4?'#616a6a':s<0?'#dca947':'#9da4ac',a,.16,-.95,1.058,4.44,.09);
      b.box(dark,a-.515,.1,-.38,.038,4.59,.07);
      b.box('glass:#96adba',a,.15,-.41,1.054,4.47,.03);
      b.disc(light,a,-.095,5.578,.063,.063,.023,10);
    }
    for(const a of [7.4,12.38,17.54]) b.box('stone:#ecdfcd',a*s,0,-.465,.51,5.6,1.05);
    b.box(s<0?'stone:#f0e2c7':dark,9.9*s,4.62,-.475,4.5,.98,.99);
    b.box(steel,9.9*s,.04,-.43,4.5,.12,.2);
    b.box(s<0?'#ffe9b2':'#eee9df',9.9*s,1.11,-.74,4.42,2.55,.11);
  }
  sign(-10.45,5.05,.035,3,.43,'','Irancell Store','transparent','#42291a');
  sign(-8.37,5.18,.035,1.13,.53,'ایرانسل','','#32241a','#ffe695');
  sign(9.9,5.08,.035,3.38,.64,'','SAMSUNG','transparent','#ffffff');
}

export function draw(b,sign) {
  b.box('stone:#aca79f',0,-.22,4.5,36,.206,21);
  for(let i=-18;i<18;i++) for(let j=-5;j<15;j++) {
    const shade=Math.abs(i+.5)<7.3 && j<2;
    b.floor(shade?'stone:#928e8b':['stone:#d1d1ce','stone:#cfcfcd','stone:#d3d2cf'][(i*i+j+6)%3],i+.5,j+.5,.992,.992,0);
  }
  flanks(b,sign);
  portal(b);
  threshold(b);
  // Low cycad at the right edge of the approach.
  b.floor('stone:#957c59',8.5,4.5,1,1,.005);
  b.rod('wood:#846644',[8.5,0,4.5],[8.5,.6,4.5],.115,.16,10);
  for (let i=0;i<19;i++) {
    const a=2.4*i, c=Math.cos(a), s=Math.sin(a), r=.47+(i%3)*.07, y=.93+.085*(i%4);
    const p=(d,w,h)=>[8.5+c*d-s*w,h,4.5+s*d+c*w];
    for (const k of [-1,1]) {
      b.quad(k>0?'#68743e':'#42522e',p(0,0,.54),p(r*.6,0,y),p(r*.6,k*.058,y-.04),p(.03,k*.026,.57));
      b.quad(k>0?'#808844':'#536032',p(r*.6,0,y),p(r,0,y-.11),p(r,k*.006,y-.126),p(r*.6,k*.058,y-.04));
    }
  }
  // Sheet-metal painter and easel on a common black plinth.
  const leg = (a,c,r) => b.rod(steel,a,c,r,r,4);
  b.box('stone:#393638',-7.45,0,5.4,1.92,.17,.97);
  for (const x of [-7.06,-6.78]) leg([x,.17,5.34],[x-.05,1.04,5.36],.083);
  leg([-6.99,1,5.36],[-7.12,1.68,5.36],.245);
  leg([-7.14,1.65,5.36],[-7.23,1.97,5.36],.125);
  b.disc(steel,-7.2,5.36,1.899,.212,.2,.023);
  leg([-7.12,1.56,5.53],[-7,1.24,5.56],.061);
  leg([-7,1.24,5.56],[-7.49,1.48,5.47],.063);
  leg([-7.43,1.43,5.49],[-7.81,1.55,5.32],.013);
  for(const d of [-.18,.18]) leg([-7.91+d,.17,5.56],[-7.91+d,1.56,5.24],.024);
  leg([-7.91,.17,5.03],[-7.91,1.34,5.28],.028);
  b.box(steel,-7.91,.86,5.35,.72,.64,.048);
}
