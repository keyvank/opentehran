// Arg Center, AboutUs.aspx (aboutus.jpg); Balad 4jal8f9Efk1DFS, poi_photo-261701.
export const section = {
  title: 'Arg Center · twin glazed sliding doors',
  fa: 'ورودی شیشه‌ای با دو جفت در کشویی ارگ تجریش',
  photos: [
    'https://argcenter.com/pic/aboutus.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/4jal8f9Efk1DFS-2bfbcadeae604313b5f9874988b0c006.jpg'
  ],
  observed: 'Eleven lower lights, two wide fanlights over paired leaves, black sensors in the silver header, red bands on fixed panes and square decals on the doors. The Balad view shows a pale notice, linear lights, festoons and a white pot at the right jamb.',
  estimated: 'Scaled from people and mullion spacing. The faint framing behind the glass is interpreted as an inner screen; its spacing, ceiling, tracks and finishes are approximate. The view stops in shadow beyond it. Notice text is illegible.',
  camera: [-1.52, 1.64, 5.33], target: [0.22, 1.8, 0]
};

export function draw(b, sign) {
  const satin = 'metal:#c8cdd1', edge = 'metal:#edf1f0', dark = 'metal:#41474d';
  const seal = '#202529', stone = 'stone:#474b54', red = '#d42728';
  const box = (...args) => b.box(...args);
  const panel = (key,x,y,z,w,h) => b.quad(key,
    [x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // The cut runs through the recess just beyond the little Arg plaque.
  box('concrete:#56565b',0,-.18,.3,14.4,.175,11.4);
  for (let i=-6; i<6; i++) for (let j=-9; j<10; j++) {
    const tint = Math.abs(i*17+j*7+i*j)%3;
    const color = j<0 ? ['#908b87','#918d89','#888585'] : ['#8e9198','#94959b','#898e96'];
    b.floor('stone:'+color[tint],(i+.5)*1.2,(j+.5)*.6,1.194,.595,0);
  }
  box('#252832',0,0,-5.36,14.4,3.54,.08);
  box('plaster:#706f70',0,3.52,-2.36,14.4,.51,6.08);
  box('#292a30',0,3.52,.46,14.4,.81,.45);
  for (const s of [-1,1]) {
    box('#30323a',s*6.25,0,-2.37,1.9,4.33,6.09);
    box(dark,s*5.29,0,-2.58,.055,.12,5.04);
    for (let i=0;i<3;i++) for (let j=0;j<4;j++)
      box((i+j)%3 ? stone : 'stone:#50535a',s*(5.62+i*.63),j*1.08,.7,.625,1.074,.065);
    b.floor('#53535a',s*6.25,.79,1.91,.13,.001);
  }
  for (let i=-8;i<=8;i++) box(stone,i*.62,3.535,.703,.614,.78,.055);
  box('metal:#695649',0,4.31,.44,14.4,2.1,1.13);
  for (let i=-7;i<=7;i++) {
    box(i%2 ? 'metal:#937967' : 'metal:#907361',i*.96,5.08,1.012,.956,1.33,.012);
    box('metal:#c7af97',(i+.5)*.96,4.31,1.025,.024,2.1,.045);
  }
  for (const y of [4.31,5.07]) box('metal:#bba18b',0,y,1.023,14.4,.026,.046);
  for (const z of [-.61,-1.64,-2.67,-4.32]) for (let i=-2;i<=2;i++) {
    box(dark,i*2,3.49,z,1.89,.03,.155);
    box('glow:#fff7df',i*2,3.48,z,1.8,.012,.098);
  }

  // The two pairs run on a second plane behind the fixed sidelights.
  const p = .96, span = 11*p;
  for (const z of [0,-3.22]) {
    const frame = z===0 ? satin : 'metal:#8b9196';
    const glass = z===0 ? 'glass:#57717e' : 'glass:#425464';
    box(dark,0,.002,z-.03,span,.012,.268);
    for (const dz of [-.119,-.057,.029,.084]) box(frame,0,.014,z+dz,span,.008,.036);
    box(seal,0,2.605,z-.041,span,.215,.255);
    box(frame,0,2.63,z-.038,span,.182,.266);
    for (const y of [2.632,2.793,3.476]) box(edge,0,y,z+.087,span,.014,.025);
    box(frame,0,3.46,z,span,.065,.155);
    for (let i=-5;i<=5;i++) {
      const leaf = Math.abs(i)===2 || Math.abs(i)===3;
      const x = i*p, d = leaf ? z-.074 : z+.012;
      panel(glass,x,.066,d,p-.038,2.513);
      for (const s of [-1,1]) {
        box(seal,x+s*(p/2-.022),.045,d,.013,2.56,.024);
        box(frame,x+s*(p/2-.01),.025,d,.018,2.58,.048);
        box(edge,x+s*(p/2-.014),.03,d+.026,.005,2.56,.006);
      }
      box(frame,x,.022,d,p-.003,leaf ? .044 : .067,.059);
      box(frame,x,2.57,d,p-.003,.035,.048);
      if (leaf) {
        panel('#f7f3e7',x,1.11,d+.009,.192,.192);
        b.quad(red,[x-.095,1.11,d+.011],[x+.096,1.11,d+.011],
          [x+.096,1.301,d+.011],[x+.028,1.173,d+.011]);
        box(satin,x+Math.sign(2.5-Math.abs(i))*Math.sign(i)*.397,.96,d+.027,.135,.022,.021);
      } else {
        panel(red,x,.991,d+.008,.916,.068);
        panel('#f04739',x,1.071,d+.008,.916,.022);
      }
    }
    // Omit just the two transom mullions directly over the meeting stiles.
    for (let i=-5.5;i<=5.5;i++) {
      if (Math.abs(i)===2.5) continue;
      box(frame,i*p,2.812,z,.043,.65,.131);
      if (i===5.5) continue;
      const w = (i===-3.5 || i===1.5) ? 2*p : p;
      panel(glass,i*p+w/2,2.812,z,w-.043,.648);
    }
    for (const s of [-1,1]) {
      const x = s*2.5*p;
      box(frame,s*span/2,0,z,.055,2.63,.151);
      box(dark,x,2.669,z+.114,.139,.091,.042);
      b.ball('#141922',x,2.708,z+.134,.059,.038,.023,8);
      box('glow:#ff5939',x+.033,2.717,z+.156,.009,.006,.003);
    }
  }

  // Pale board seen through the fixed pane. Only the layout is resolved.
  box(dark,.96,0,-.52,.62,.053,.31);
  box(dark,.96,.04,-.52,.069,1.09,.075);
  box('#2c3336',.96,.424,-.51,.675,1.192,.048);
  panel('#d2dfcc',.96,.452,-.482,.625,1.133);
  for (let i=0;i<9;i++) {
    panel('#607571',.774,.61+i*.094,-.475,.034,.033);
    panel('#83948a',.997,.616+i*.094,-.475,.19+(i%4)*.045,.014);
  }
  box(dark,5.97,2.53,.783,.756,1.369,.109);
  panel('#faf8ee',5.97,2.544,.841,.726,1.336);
  for (let i=0;i<3;i++) {
    const x = 5.65+i*.171, y = 3.81-i*.181;
    b.quad('#f06630',[x,2.91,.846],[x+.145,2.91,.846],[6.291,y-.13,.846],[6.291,y,.846]);
  }
  sign(5.97,2.732,.852,.69,.235,'','ARG Center','transparent','#22242b');

  // White rolled rim and sprays of long, folded leaves beside the jamb.
  const X = 4.72, Z = .72;
  b.disc('#545158',X,Z,.002,.487,.427,.003,24);
  b.lathe('stone:#efeae5',X,Z,.005,[[.317,0],[.32,.052],[.44,.753],[.491,.76],
    [.515,.962],[.503,.99],[.462,.99],[.45,.897]],24);
  b.disc('#332e27',X,Z,.895,.451,.451,.013,24);
  for (let i=0;i<53;i++) {
    const a=i*2.4, c=Math.cos(a), s=Math.sin(a), r=.28+.058*(i%6), h=1.81-r*.84;
    const leaf = ['#244334','#264935','#496344','#39543d'][i%4];
    const point=(d,y,w)=>[X+c*d-s*w,y,Z+s*d+c*w];
    for (const side of [-1,1]) {
      const mid=point(r*.68,h-.044,side*.063);
      b.quad(leaf,point(.105,.907,0),point(.35*r,h-.095,side*.038),mid,point(.67*r,h,0));
      b.quad(leaf,point(.67*r,h,0),mid,point(r*.93,h-r*.34,side*.034),point(r,h-r*.59,0));
    }
  }
  const runner = 'fabric:#af1926', a = [1.74,.006,2.92], c = [3.06,.006,1.6];
  b.quad(runner,[1.74,.006,.18],[3.06,.006,.18],c,a);
  b.quad(runner,a,c,[7.2,.006,1.83],[7.2,.006,3.15]);
  const posts = [[3.46,.32],[3.61,1.21],[5.49,1.33]];
  posts.forEach(([x,z],i)=>{
    b.disc('#544950',x,z,.008,.179,.172,.003);
    b.lathe(satin,x,z,.011,[[.16,0],[.16,.024],[.072,.061],[.026,.111],[.019,.821],
      [.048,.83],[.048,.861],[.026,.873],[.026,.917]],14);
    b.ball(edge,x,.97,z,.055,.055,.055,10);
    if (!i) return;
    const [u,v]=posts[i-1];
    const at=t=>[u+(x-u)*t,.86-.76*t*(1-t),v+(z-v)*t];
    for (let k=0;k<12;k++) b.rod('fabric:#811933',at(k/12),at((k+1)/12),.018);
  });

  // Two depths of festoon on the underside of the overhang.
  for (let j=-2;j<2;j++) for (const sag of [.45,.78]) {
    const at=t=>[(j+t)*2.65,4.31-sag*4*t*(1-t),.62+sag*.46];
    for (let i=0;i<10;i++) {
      const a=at(i/10), [x,y,z]=a;
      b.rod('#27232a',a,at((i+1)/10),.006,.006,5);
      b.rod(dark,a,[x,y-.053,z],.011,.016,5);
      b.ball('glow:#d7f6ff',x,y-.082,z,.031,.038,.031,6);
    }
  }
}
