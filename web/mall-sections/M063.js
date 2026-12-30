export const section = {
  title: 'Bamland · B2 covered promenade', fa: 'بام‌لند · گذر سرپوشیدهٔ ورودی B۲',
  photos: [
    // Balad poi_photo-2433917: from the steps through the passage to the branching light standard.
    'https://cdn.balad.ir/crowd-images/all/original/ead619c602a64db2961bf49d9c74f320-image_pickere9a34118-50cc-4f29-9b38-f33c24e6c3f5.jpg',
    // Balad poi_photo-2869645: detail of the court rail, capped wall and litter bin.
    'https://cdn.balad.ir/crowd-images/all/original/1bb84348496144abaa3901ffed0257d5-image_picker1ffb678e-b212-4f42-9f35-6f142b454f09.jpg',
  ],
  observed: 'Wet stone steps lead under red Entrance B2 letters, horizontal timber boards and a raised white shutter. The passage has recessed lights, a gold winged shop mark on the left and a Hayk Coffee window with black pendants and pink and amber tube lettering on the right. A branching metal light stands beyond the opening.',
  estimated: 'Opening sized from the shop doors. Passage depth, the cropped left return, glazing behind the signs and the spacing of the far court fittings are approximate. The poster beyond the passage is reduced to colour blocks.',
  camera: [1.58, 1.6, 10.1], target: [1.02, 2.48, 0],
};

export function draw(b, sign) {
  const iron = 'metal:#29292b', rim = 'metal:#494646', ink = '#191719', pane = 'glass:#92b1b8';
  const cream = 'plaster:#e1d6be', granite = 'stone:#928782', walnut = 'wood:#542d21';
  const box = (...args) => b.box(...args);
  const glaze = (x, y, z, w, h) => b.quad(pane, [x,y,z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z]);

  // Two projecting granite noses; thin reflective film on the exposed landing.
  box('concrete:#6b625d', 0,-.52,0, 15,.18,22);
  box('#433e3e', 0,-.34,-3, 15,.325,16);
  const paving = ['#a7a29a','#9d9891','#aba69d','#a39e96','#928983'];
  for (let j=0; j<32; j++) for (let i=0; i<12; i++) {
    const z = 4.75-j*.5, x = (i-5.5)*1.25;
    const shade = Math.abs(z)<3 && Math.abs(x)<3.2;
    b.floor('stone:'+(shade ? (i%2 ? '#7d7772' : '#817b75') : paving[(7*i+j*j+j)%5]), x,z,1.244,.494,0);
  }
  b.floor('glass:#a99c93',0,4.03,14.95,1.98,.004);
  for (let i=0; i<12; i++) for (let j=0; j<2; j++) {
    const x=(i-5.5)*1.25, y=-.17*j, z=5+.35*j;
    box(granite,x,y-.17,z-.018,1.245,.143,.08);
    box('stone:#685d57',x,y-.027,z+(j ? -.135 : .011),1.247,.027,j ? .37 : .075);
  }
  box('stone:#766f68',0,-.34,5.16,15,.14,.32);

  // The upper storey bridges the walkway. The reveal under its front edge holds the shutter.
  box('plaster:#d1b99f',0,3.55,0,13.2,.56,6.3);
  box(iron,0,4.11,-.16,13.2,4.12,5.98);
  box(cream,7.05,0,-.15,.9,9.42,7.06);
  box(iron,7.05,9.42,-.15,1.03,.095,7.25);
  for (const s of [-1,1]) {
    box(iron,3.5*s,0,2.9,.9,4.11,.57);
    box(rim,3.086*s,0,3.19,.041,4.11,.036);
    box(iron,3.32*s,0,-2.975,.54,3.55,.35);
    box(iron,3.095*s,0,0,.09,.062,5.64);
  }
  box(iron,0,3.29,-3.04,6.14,.26,.23);
  for (let k=0;k<9;k++) box(k%3 ? 'metal:#e4e0cf':'metal:#d1cdbc',0,3.552+k*.059,3.136,6.098,.055,.052);
  box(rim,0,3.523,3.14,6.1,.029,.075);
  for (const z of [-1.52,1.52]) for (const x of [-2,0,2]) {
    b.disc(rim,x,z,3.532,.076,.076,.02,16);
    b.disc('glow:#ffdfaf',x,z,3.527,.053,.053,.008,16);
  }
  b.disc(cream,-2.92,-3.03,3.235,.095,.095,.063);
  b.ball(iron,-2.92,3.24,-3.03,.072,.088,.072);

  // Twelve courses with the board ends aligned over the same fixings.
  const boards = ['#783a24','#86452a','#8e492c','#763822','#804025'];
  box(ink,0,4.11,3.014,13.2,1.38,.37);
  for (let j=0;j<12;j++) for (let i=0;i<4;i++)
    box('wood:'+boards[(i*3+j*2)%5],(i-1.5)*3.3,4.116+j*.115,3.213,3.291,.108,.053);
  for (const [dy,z,colour] of [[-.028,3.251,'#2b1410'],[0,3.29,'#e73634']])
    sign(0,4.8+dy,z,3.25,.51,'','Entrance B2','transparent',colour);
  for (const y of [5.49,8.15]) box(iron,0,y,3.025,13.29,.085,.47);
  box(iron,0,7.63,3,13.2,.52,.33);
  for (let i=0;i<10;i++) {
    const x=-6.6+i*1.32;
    box('fabric:#c6cfbf',x+.66,5.56,2.9,1.315,2.08,.04);
    glaze(x,5.56,3.084,1.32,2.08);
    box(iron,x,5.56,3.092,i%2 ? .017:.16,2.59,.16);
  }
  box(iron,6.52,5.56,3.09,.16,2.59,.16);

  // Return of the left-hand shop: glazed leaves, patch fittings, handles and wing tips.
  box(walnut,-3.3,2.69,-.08,.5,.86,5.65);
  box('plaster:#c6b7a5',-6.49,0,0,.22,3.55,6.29);
  box('plaster:#dacbb7',-5.25,0,-3.05,2.65,3.55,.2);
  glaze(-6.42,0,3.087,2.46,3.54);
  box(iron,-5.27,0,3.093,2.65,.094,.1);
  for (let i=0;i<5;i++) {
    const z=-2.8+1.08*i;
    b.quad(pane,[-3.1,.055,z],[-3.1,2.7,z],[-3.1,2.7,z+1.076],[-3.1,.055,z+1.076]);
    box(rim,-3.098,.045,z,.024,2.65,.014);
    for (const y of [.054,2.62]) box(iron,-3.09,y,z+.083,.055,.07,.155);
    if (i===2 || i===3) box(iron,-3.036,.76,z+(i===2 ? .99:.09),.055,1,.031);
  }
  sign(-3.018,3.05,.14,1.91,.54,'','ballinco','transparent','#ffce60',Math.PI/2);
  for (let i=0;i<4;i++) b.rod('glow:#ffb437',[-3.02,3.15,-.3],[-3.02,3.24+i*.055,-.68-i*.035],.017,.006,5);

  // The kiosk is transparent through to the courtyard. Black bell shades hang in file.
  box(iron,5.275,.12,3.08,2.65,.08,.14);
  box(iron,5.275,3.51,3.025,2.65,.6,.22);
  box(iron,6.529,0,3.055,.128,3.52,.17);
  box(iron,5.23,1.45,3.115,.014,2.07,.024);
  for (const x of [3.95,5.23]) glaze(x,.17,3.14,1.275,3.36);
  for (let i=0;i<17;i++) box(walnut,6.45,1.39+i*.12,.81,.072,.077,4.19);
  for (const z of [-2.76,-1.42,-.08,1.26,2.6]) box(iron,3.945,0,z,.068,3.56,.055);
  b.quad(pane,[3.95,0,-2.76],[3.95,0,2.61],[3.95,3.55,2.61],[3.95,3.55,-2.76]);
  box('wood:#9e6845',5.26,0,2.62,2.56,1.4,.74);
  box('stone:#3a312e',5.26,1.4,2.62,2.59,.044,.79);
  for (const z of [1.85,.27,-1.31]) {
    b.rod(iron,[4.47,2.16,z],[4.47,3.56,z],.007);
    b.lathe(iron,4.47,z,1.89,[[.196,0],[.19,.036],[.145,.136],[.072,.19],[.068,.24],[.03,.276],[0,.278]],16);
    b.disc('glow:#ffd89f',4.47,z,1.897,.165,.165,.012);
  }
  box('#ed8b48',5.225,.199,3.046,2.54,1.25,.055);
  sign(5.2,.92,3.084,2.04,.74,'','HAYK','transparent','#151e50');
  sign(5.235,.491,3.085,1.09,.25,'','COFFEE','transparent','#fff0d6');

  // Bent neon on a clear carrier. Points follow the three stacked lines in the photograph.
  const pink = 'glow:#ff1786', amber = 'glow:#ffb521';
  const tube = (m, points) => {
    const p = ([u,v]) => [5.22+(u-410)*.0033,1.47+(690-v)*.0033,3.098];
    for (let i=1;i<points.length;i++) b.rod(m,p(points[i-1]),p(points[i]),.011,.011,5);
  };
  glaze(4.715,2.54,3.076,1,.44);
  tube(pink,[[347,248],[332,242],[313,246],[289,264],[270,289],[267,307],[278,321],[303,323],[326,315],[349,299]]);
  const loop = [[0,0],[15,-14],[29,-16],[34,-10],[32,0],[21,13],[6,19],[-2,16],[-3,9],[0,0]];
  for (const [x,y,s] of [[354,297,1],[442,471,1.5],[477,611,1]]) tube(s>1 ? amber:pink,loop.map(([u,v])=>[x+u*s,y+v*s]));
  for (const x of [394,437]) {
    tube(pink,[[x,350],[x+5,302],[x+13,268],[x+23,247],[x+33,239],[x+45,241]]);
    tube(pink,[[x+74,301],[x+95,295],[x+108,285],[x+103,277],[x+90,280],[x+74,294],[x+70,307],[x+76,313],[x+88,312],[x+109,302]]);
  }
  tube(pink,[[393,277],[424,274],[477,273]]);
  tube(amber,[[353,400],[424,393],[504,392]]);
  tube(amber,[[424,393],[396,510]]);
  tube(pink,[[472,569],[467,555],[456,549],[438,550],[416,561],[392,583],[383,599],[385,615],[396,625],[414,626],[440,618],[464,604],[454,628],[446,676]]);

  // Inclined timber apron and the planted trough, on a soldier course with recessed lights.
  for (let j=0;j<11;j++) {
    const z=5-j*.165, h=.011*j;
    b.quad(walnut,[4.5,h,z],[6.62,h,z],[6.62,h+.01,z-.163],[4.5,h+.01,z-.163]);
  }
  box('brick:#a56345',6.95,-.34,4.16,1.09,.39,1.68);
  for (let i=0;i<10;i++) box('brick:#b47150',6.46+i*.109,.05,4.16,.101,.099,1.68);
  for (const x of [6.61,6.88]) {
    box(cream,x,-.195,5.014,.14,.18,.04);
    box(rim,x,-.169,5.04,.102,.127,.02);
    box('glow:#fff3d3',x,-.08,5.055,.096,.018,.02);
  }
  for (const x of [6.36,7.22]) box(iron,x,.122,4.08,.06,.65,.59);
  for (let j=0;j<3;j++) box(walnut,6.79,.289+j*.159,4.08,1.17,.146,.59);
  for (let i=0;i<28;i++) b.ball(i%3 ? '#37502d':'#5a7037',6.8+.46*Math.sin(i*8),.86+.23*Math.cos(i*3),4.08+.18*Math.cos(i*7),.155,.21,.153,6);

  // Daylight at the far end, past the poster recess and the court's branching light.
  box(cream,-3.9,0,-5.95,1.27,7.3,5.6);
  box(iron,-3.23,.39,-5.63,.105,3.84,3.04);
  box('#8d9ea2',-3.16,.46,-5.63,.039,3.7,2.9);
  box('#234678',-3.13,.46,-6.84,.025,3.7,.48);
  b.ball('#cd7335',-3.12,2.47,-6.39,.025,.78,.34);
  box(iron,-2.66,0,-5.79,.41,.69,.41);
  box(rim,-2.66,.94,-5.79,.44,.049,.44);
  for (const s of [-1,1]) for (const t of [-1,1]) box(iron,-2.66+s*.18,.69,-5.79+t*.18,.037,.25,.037);
  box(cream,3.9,0,-7.3,7.2,.295,.46);
  box(iron,3.9,.295,-7.3,7.2,.045,.51);
  for (let i=0;i<=6;i++) box(iron,.34+1.18*i,.34,-7.3,.048,.8,.046);
  for (const y of [.55,.81,1.1]) box(iron,3.9,y,-7.3,7.19,.04,.05);
  for (const x of [-2.36,2.36]) {
    box(iron,x,0,-9.41,.054,4.25,.054);
    b.rod(iron,[x,4.24,-9.41],[x,3.31,-3.14],.009);
  }
  const bark='metal:#603c2c', x=-.93, z=-8.68;
  for (const dx of [-.099,0,.099]) box(bark,x+dx,0,z,.084,4.13,.24);
  for (const side of [-1,1]) for (let tier=0;tier<3;tier++) {
    const y=1.56+tier*.78+side*.08, dx=side*(1.08-tier*.205);
    b.rod(bark,[x,y,z],[x+dx,y+.66,z],.062,.029,6);
    for (let i=0;i<6;i++) {
      const t=.43+i*.101, a=x+dx*t, h=y+.66*t, u=a+(i%2 ? 0:.28*side), v=h+(i%2 ? .28:.04);
      b.rod(bark,[a,h,z],[u,v,z],.023,.014,5);
      box(iron,u-.008,v-.03,z,.075,.075,.095);
      box('#d7b87e',u-.008,v-.02,z+.05,.052,.053,.01);
    }
  }
  for (let i=0;i<18;i++) {
    const h=1.6+.57*Math.cos(2.2*i);
    b.ball(i%2 ? '#5d733e':'#425d36',-6.5+.78*i,h,-10.51,.59,h,.48,7);
  }
  for (const x of [-2.17,3.64]) {
    b.rod(walnut,[x,0,-10.1],[x,4.2,-10.1],.1,.032);
    for (let i=0;i<14;i++) b.ball(i%3 ? '#6d8438':'#52632c',x+.81*Math.sin(7*i),3.7+.9*Math.cos(i*3),-10.1+.19*Math.sin(i),.71,.89,.53,7);
  }
}
