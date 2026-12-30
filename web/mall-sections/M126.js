// Charsou, ground floor. mobile.ir opening report 1689, 21 Bahman 1395:
// https://www.mobile.ir/news/view-1689-samsung-opens-largest-experience-store-in-tehran-iran.aspx
// Image 05 is also Balad poi_photo-836298, gallery 1MyZuCOW2WCTLz.
export const section = {
  title: 'Charsou · Samsung Galaxy S7 demonstration counters, 2017',
  fa: 'چارسو · میزهای نمایش گلکسی اس ۷ در فروشگاه سامسونگ، ۱۳۹۵',
  photos: [
    'https://s.mobile.ir/Static/upload/articles/1689/samsung-opens-largest-experience-store-in-tehran-iran_05.jpg',
    'https://s.mobile.ir/Static/upload/articles/1689/samsung-opens-largest-experience-store-in-tehran-iran_04.jpg',
    'https://s.mobile.ir/Static/upload/articles/1689/samsung-opens-largest-experience-store-in-tehran-iran_06.jpg',
    'https://s.mobile.ir/Static/upload/articles/1689/samsung-opens-largest-experience-store-in-tehran-iran_02.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/9f672a0596f1448ab054bbab6980704a-ei_1644679528105.jpg'
  ],
  observed: 'At the opening, the phones stood in clear angled cradles on luminous black pads. Two rows face away from a Gear S3 / Galaxy S7 edge card. A silver leaflet bin and tent display sit to its left. The next white island advertises Galaxy A 2017; white stools line the counter beyond.',
  estimated: 'Scaled from the handsets. The ends of the islands, spacing, floor inset, wall bays and lighting layout are approximate. Screen art and printed illustrations are simplified. This is the opening fit-out.',
  camera: [-.235,1.59,1.035], target: [-.19,1.045,.04]
};

export function draw(b,sign) {
  const top = .98, silver = 'metal:#abb7ca', bright = 'metal:#e2e8ee', ink = '#111724';
  const white = '#eceef2', pearl = '#cfd5df', led = 'glow:#e2f5ff', clear = 'glass:#c4e7ff';
  const box = (...args) => b.box(...args), {cos,sin,PI} = Math;
  const label = (x,y,z,w,h,text) => sign(x,y,z,w,h,'',text,'transparent','#0b0e1a');
  const rect = (key,p,x,y,w,h,d) => b.quad(key,p(x-w/2,y-h/2,d),p(x+w/2,y-h/2,d),p(x+w/2,y+h/2,d),p(x-w/2,y+h/2,d));

  // Rounded rectangles in the local planes of the counter, placards and tilted handsets.
  function plate(key,p,w,h,r,face,back) {
    const ring = d => Array.from({length:12},(_,i) => {
      const k = Math.floor(i/3), a = (2*k+i%3)*PI/4;
      return p((k===0||k===3?1:-1)*(w/2-r)+r*cos(a),(k<2?1:-1)*(h/2-r)+r*sin(a),d);
    });
    const cap = a => { for(let i=0;i<5;i++) b.quad(key,a[i],a[i+1],a[10-i],a[11-i]); };
    const f = ring(face);
    cap(f);
    if(back===undefined) return;
    const s = ring(back);
    for(let i=0;i<12;i++) b.quad(key,s[i],s[(i+1)%12],f[(i+1)%12],f[i]);
    cap(s.reverse());
  }

  // Two-sided white islands, brushed plinths, removable access panels and acrylic sign clips.
  for(const z of [0,-2.25]) {
    b.floor('#333743',0,z,2.24,1.12,.003);
    box(silver,0,.004,z,2.03,.076,.92);
    box(pearl,0,.08,z,2.16,.871,1.04);
    box(silver,0,.951,z,2.158,.006,1.038);
    box(white,0,.957,z,2.17,.023,1.05);
    b.floor('#bdc4d2',0,z,1.92,.454,top+.0004);
    b.floor('#e6e9f1',0,z,1.916,.45,top+.0008);
    for(const x of [-.128,.237]) {
      box(bright,x,top+.001,z,.121,.005,.052);
      box(clear,x,top+.006,z,.12,.016,.047);
      box(silver,x,top+.006,z,.113,.002,.048);
    }
    // Leaflets step back in a silver bin; a white tent on the end faces across the aisle.
    b.floor('#b6bfcd',-.425,z,.136,.145,top+.0011);
    box(silver,-.432,top+.001,z,.128,.145,.131);
    label(-.432,top+.08,z+.067,.111,.022,'SAMSUNG');
    for(let i=0;i<7;i++) box(z?pearl:ink,-.432,top+.146,z-.046+i*.012,.102,.018-.002*i,.011);
    for(const s of [-1,1]) {
      const tent = (u,v,d) => [-.695+s*(.033-.31*v+d),top+.099+v,z+u];
      plate(white,tent,.385,.196,.006,.003,-.003);
      if(s<0) rect('#233148',tent,0,0,.348,.156,.004);
    }
  }

  // Printed S7 edge and Gear S3 classic on the low divider, including the cropped diagonal strap.
  const art = (u,v,d) => [.055+u,top+.01+v,d];
  plate(white,(u,v,d)=>art(u,v+.1,d),.65,.2,.008,.004,-.004);
  const print = (key,d,...points) => b.quad(key,...points.map(([u,v])=>art(u,v,d)));
  print('#7789b6',.0044,[-.26,0],[-.063,0],[.008,.055],[-.054,.155]);
  print(ink,.0048,[-.25,0],[-.069,0],[-.003,.05],[-.068,.14]);
  print('#6b338f',.0052,[-.239,.002],[-.103,.002],[-.036,.051],[-.092,.109]);
  print('#a850a7',.0056,[-.195,.003],[-.106,.003],[-.057,.039],[-.098,.075]);
  print(ink,.005,[.105,0],[.159,0],[.018,.199],[-.035,.199]);
  for(const [d,r,k] of [[.006,.049,silver],[.007,.043,'#343c52'],[.008,.038,ink]])
    b.rod(k,art(.052,.126,d),art(.052,.126,d+.0008),r,r,28);
  for(let i=0;i<12;i++) {
    const tick = r => art(.052+r*sin(i*PI/6),.126+r*cos(i*PI/6),.0093);
    b.rod(pearl,tick(.031),tick(.036),.0008,.0008,4);
  }
  for(const [x,y] of [[.052,.158],[.034,.118]]) b.rod('#82a4ff',art(.052,.126,.01),art(x,y,.01),.0014);
  label(-.165,1.154,.006,.155,.029,'SAMSUNG');
  label(.278,1.154,.006,.176,.024,'Galaxy S7 edge');
  label(.27,1.125,.006,.16,.022,'Gear S3 classic');
  const rear = (u,v,d) => [.055+u,1.09+v,-2.25+d];
  plate(white,rear,.65,.2,.008,.004,-.004);
  label(-.117,1.147,-2.244,.267,.032,'Galaxy A 2017');
  for(const [i,tint] of ['#efa89a','#d7b58d','#2d416e'].entries()) {
    const x = .015+.05*i;
    plate(tint,(u,v,d)=>rear(x+.82*u-.57*v,.57*u+.82*v,d),.078,.176,.009,.005+i*.002);
  }

  function handset(x,z,s,i,aSeries) {
    const mat = (u,v,d) => [x+u,top+d,z-v];
    plate('#aab4c2',mat,.158,.187,.016,.001);
    plate(led,mat,.152,.181,.014,.009,.0012);
    plate(silver,mat,.15,.179,.013,.014,.009);
    plate(aSeries?pearl:ink,mat,.147,.176,.012,.0146);
    b.disc('#347caf',x+.054*s,z+.026*s,top+.0148,.013,.013,.0007,12);
    box(clear,x,top+.015,z,.067,.021,.043);
    box(bright,x,top+.016,z,.062,.003,.042);
    box(led,x,top+.02,z+.021*s,.019,.002,.002);
    // Side elevation in mobile.ir 1689_04: the screen leans about 22 degrees.
    const p = (u,v,d) => [x+s*u,top+.036+.927*(v+.073)+.375*d,z+s*(.927*d-.375*(v+.073))];
    const tint = s<0 ? ['#568bdc','#dfd8ca','#719dcc','#c6a579'][i] : aSeries ? '#ddc9aa' : '#182239';
    plate(bright,p,.072,.146,.009,.0039,-.0039);
    plate(tint,p,.071,.145,.008,.0041);
    plate(tint,p,.071,.145,.008,-.0041);
    rect(ink,p,0,0,.065,.119,.0045);
    rect(silver,p,0,.068,.015,.0016,.0048);
    rect(bright,p,0,-.066,.017,.006,.0048);
    rect(tint,p,0,-.066,.015,.004,.0051);
    rect(silver,p,0,.046,.017,.017,-.0046);
    rect(ink,p,0,.046,.014,.014,-.005);
    rect('#ffefbb',p,.014,.046,.005,.01,-.0047);
    for(const [u,v,d,r] of [[.02,.067,.005,.002],[0,.046,-.0055,.0045]])
      b.rod('metal:#2c4168',p(u,v,d),p(u,v,d*1.1),r,r,10);
    if(aSeries||i===0) {
      rect('glow:#4574d2',p,0,0,.063,.117,.0049);
      b.quad('#333384',p(-.031,-.058,.0051),p(.031,-.058,.0051),p(.031,.021,.0051),p(-.014,-.007,.0051));
      b.quad(aSeries?'#77dcf8':'#ffaf56',p(-.031,.02,.0053),p(.031,-.015,.0053),p(.031,-.005,.0053),p(-.031,.04,.0053));
    } else {
      b.rod(i===2?'glow:#e25b49':'glow:#6b95e7',p(0,.01,.0047),p(0,.01,.0052),.009,.009,16);
      b.rod(ink,p(0,.01,.0052),p(0,.01,.0056),.007,.007,16);
      rect('#6685b6',p,0,-.007,.027,.0015,.005);
    }
    // The alarm lead arcs from the heel to a recessed rectangular cable port.
    const lead = t => [x+s*.093*sin(t*PI/2),top+.004+.035*(1-t)+.014*sin(t*PI),z-s*(.005+.118*t*t)];
    box('#495160',x+s*.093,top+.001,z-s*.123,.045,.002,.026);
    for(let j=0;j<10;j++) b.rod('#e8e4da',lead(j/10),lead((j+1)/10),.0048,.004,5);
  }
  for(const s of [-1,1]) for(let i=0;i<4;i++) {
    handset((i-1.5)*.51,.323*s,s,i,false);
    handset((i-1.5)*.51,-2.25+.323*s,s,i,true);
  }

  // Background strip of the showroom: dark runner, lit joint, white swivel seats and track lights.
  box('stone:#929299',0,-.12,-.9,7.2,.12,7.8);
  b.floor('fabric:#4b4d55',0,-1.12,3.54,4.14,.001);
  box('plaster:#bcc0c9',0,0,-4.75,7.2,3.46,.1);
  box(led,0,.48,-4.695,7.19,.018,.02);
  for(const s of [-1,1]) {
    box('plaster:#bdc2cc',s*3.555,0,-.85,.09,3.46,7.7);
    box(silver,s*3.5,0,-.85,.024,.131,7.7);
    box(led,s*3.505,.48,-.85,.016,.018,7.7);
  }
  // The illuminated wall rack visible down the aisle in 1689_04.
  box(ink,3.424,.34,-1.18,.169,2.065,3.16);
  for(let i=0;i<4;i++) {
    const y=.43+.472*i;
    box(led,3.33,y,-1.18,.024,.448,3.05);
    box(silver,3.242,y-.018,-1.18,.18,.018,3.05);
    for(let j=0;j<14;j++) {
      const z=-2.56+j*.21;
      box((i+j)%3?white:'#39455d',3.24,y,z,.071,.241,.124);
      box((i+j)%3?'#5c687d':pearl,3.202,y+.047,z,.01,.154,.082);
    }
  }
  box('metal:#5c616c',-1.98,0,-4.41,.4,3.46,.31);
  box(white,.72,1.02,-4.39,4.81,.062,.61);
  for(let i=0;i<7;i++) {
    const x = -1.32+.68*i;
    b.disc(silver,x,-3.82,0,.208,.208,.027,16);
    b.rod(silver,[x,.025,-3.82],[x,.75,-3.82],.036);
    box(white,x,.731,-3.82,.438,.073,.397);
    box(pearl,x,.766,-3.635,.438,.29,.042);
    box(silver,x,.25,-3.94,.29,.021,.2);
  }
  box(ink,0,3.46,-.9,7.2,.12,7.8);
  for(const z of [-3.6,-1.15,1.3]) {
    box('#2f343d',0,3.32,z,7.2,.14,.08);
    for(const x of [-2.4,-1.2,0,1.2,2.4]) {
      b.disc(ink,x,z,3.17,.06,.06,.15,10);
      b.disc(led,x,z,3.16,.05,.05,.012,10);
    }
  }
}
