export const venue = {
  name: 'Kharazmi Restaurant', fa: 'رستوران خوارزمی',
  photos: ['https://balad.ir/p/74IyoF2CiMrTsw/gallery'], // viewed all 4 Balad photos: 0 poi_photo-362577 facade, 1 poi_photo-362576 kebab plate, 2 poi_photo-362575 buffet table, 3 poi_photo-362574 interior
  observed: 'Exact branch verified: Balad رستوران خوارزمی token 74IyoF2CiMrTsw at 35.701238,51.392224 (roster 35.701235,51.392188),Enghelab St,Daneshgah Tehran. Photo 0 shows the single bay: weathered cream plaster piers, one broad dark-tinted glass shopfront with neon Persian lettering (purple خوارزمی, red رستوران خوارزمی, blue کباب left, red/blue lower line), dark ornamental cutout valance behind the glass, a wide saddle-sagging taupe canvas awning on a cylindrical weathered roll housing, large pale-grey vertical cladding panels above, a neighbouring dark doorway at left, and paper استخدام notices/electrical box on the right pier. Photo 3 shows the interior: cream glossy tiled floor, white ceiling with orange-lit recessed tray coves, square recessed bright light panels and downlights, square wood-grain clad columns, dark espresso chairs with lattice-cut backs, tables under white plastic cloths with patterned metal tissue boxes, lemon-yellow pump bottles and shakers, right-side white zig-zag metal staircase, white menu board, pomegranate mural, blue drinks fridges and a left stainless service counter with glass guard and food pictures.',
  estimated: 'Interior depth, back-wall mirror/counter details, exact stair rise, and closed sliding glass entrance (placed at the left of the glazing with a 1.2 m clear opening) are inferred from the single interior view and street frontage. Food and people omitted; buffet close-ups informed tabletop condiments. Unobserved rear service rooms simplified. All geometry is original.',
  width: 7.2, depth: 12.0, entry: -1.55, eye: [0.0, 5.1, 0.05], aim: [0.0, -3.2],
  solids: [
    [-3.52,-6,.14,6],[3.52,-6,.14,6],[0,-11.92,3.6,.12],
    [-2.48,-.05,.30,.16],[2.58,-.05,.42,.16],[3.26,-.35,.30,.35],
    [-2.86,-2.85,.58,.95],[-2.86,-4.85,.58,.95],
    [.45,-1.75,.83,.98],[1.95,-1.75,.83,.98],
    [.45,-3.85,.83,.98],[1.95,-3.85,.83,.98],
    [.45,-5.95,.83,.98],[1.95,-5.95,.83,.98],
    [.5,-8.15,.83,.98],[1.95,-8.15,.83,.98],
    [1.2,-10.3,.9,.95],
    [1.38,-2.75,.25,.25],[1.38,-4.85,.25,.25],[1.38,-6.95,.25,.25],[1.38,-9.15,.25,.25],
    [-.22,-5.9,.22,.22],[-.22,-9.0,.22,.22],
    [-3.0,-9.05,.45,2.0],[3.1,-4.35,.4,2.3],[-2.1,-11.45,.65,.42],
  ],
};
export function draw(b, sign) {
  const {sin, cos} = Math;
  const box = (...a) => b.box(...a);
  const rod = (k,A,B,r=.015,r2=r,n=6) => b.rod(k,A,B,r,r2,n);
  const panel = (k,x,z,y,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const pier='plaster:#dcd5c4', trim='metal:#6a6458', frame='metal:#4d4a42';
  const glass='glass:#3c4b4f', wood='wood:#9a7445', woodD='wood:#5c3c21', chair='wood:#2b1e17';
  const cloth='fabric:#f1eee3', clothS='fabric:#e3dfd1', steel='metal:#b9bab4';
  const wallK='plaster:#ddd1b9', ceilingK='plaster:#f2eee4', floorK='tile:#d7caae';

  // Foundation, interior floor, perimeter walls and high ceiling slab.
  box('stone:#8d8577',0,-.18,-6,7.2,.18,12);
  b.floor(floorK,0,-6,6.85,11.72,.004);
  for (const s of [-1,1]) {
    box(wallK,s*3.52,0,-6,.16,3.56,12);
    box('stone:#b7a78d',s*3.42,0,-6,.07,.95,11.7);
  }
  box(wallK,0,0,-11.94,7.0,3.56,.14);
  box('stone:#b7a78d',0,0,-11.85,6.85,.95,.06);
  box(ceilingK,0,3.50,-6,6.88,0.08,11.9);

  // Exterior ground-floor piers, left dark neighbouring doorway and right niche.
  box(pier,-2.475,0,-.02,.55,3.15,.20);
  box(pier,2.575,0,-.02,.75,3.15,.20);
  box(pier,-3.085,2.22,-.02,.67,.93,.20);
  box(pier,3.275,2.64,-.02,.65,.51,.20);
  box('#22211f',-3.085,0,-.58,.66,2.23,.05);
  box('metal:#3a566c',-3.30,0,-.52,.34,2.02,.04);
  box('stone:#c3bcab',-3.085,0,-.05,.67,.12,.24);
  box('plaster:#cac4b6',3.275,0,-.54,.64,2.65,.10);
  // White plastic chairs stacked inside right-hand niche (from photo 0).
  for (let i=0;i<4;i++) {
    const y=.20+i*.09;
    box('#dfddd4',3.25,y,-.20,.42,.05,.40);
    box('#d7d5cc',3.25,y+.28,-.40,.42,.32,.05);
  }
  for (const s of [-1,1]) rod('metal:#a9aaa5',[3.25+s*.16,.02,-.05],[3.25+s*.16,.55,-.05],.015);

  // Front glazing, threshold, slim bronze-grey frames and sliding door.
  box('stone:#c9c1ae',0,0,-.03,4.4,.34,.25);
  box(glass,0,.34,-.10,4.4,2.50,.025);
  for (const x of [-2.20,-2.14,-.95,1.98,2.20]) box(frame,x,.34,-.09,.06,2.52,.11);
  box(frame,0,2.82,-.09,4.48,.07,.13);
  box(frame,0,.34,-.09,4.48,.07,.13);
  for (const x of [-2.14,-.95]) box(frame,x,.34,-.03,.045,2.42,.07);
  box(frame,-1.545,.34,-.03,1.18,.06,.10);
  rod(trim,[-1.015,1.42,-.015],[-1.015,.86,-.015],.015,.015,6);
  rod(trim,[-2.075,1.42,-.015],[-2.075,.86,-.015],.015,.015,6);
  // Dark ornamental pointed-arch valance behind upper glass (photo 0).
  box('wood:#2a1c14',0,2.44,-.34,4.34,.37,.06);
  for (let i=0;i<13;i++) {
    const x=-2.0+i*.333, y=2.60;
    rod('wood:#4a3020',[x-.10,2.56,-.30],[x,y+.19,-.30],.018,.012,5);
    rod('wood:#4a3020',[x+.10,2.56,-.30],[x,y+.19,-.30],.018,.012,5);
    rod('wood:#4a3020',[x-.07,2.47,-.30],[x+.07,2.47,-.30],.014,.014,5);
  }

  // Upper pale-grey panel cladding with vertical joints and trim band.
  box('metal:#d3d6d9',0,3.18,.015,7.2,2.02,.14);
  for (let i=-3;i<=3;i++) box('#b2b6b8',i*1.02,3.18,.088,.018,2.02,.012);
  box('#b2b6b8',0,4.16,.088,7.2,.018,.012);
  box('metal:#989489',0,3.12,.06,7.2,.09,.15);
  box('metal:#8b877d',0,5.16,.04,7.24,.10,.18);

  // Retractable taupe canvas awning: cylindrical roll housing, sagging canvas, front bar, arms.
  rod('metal:#b7ad98',[-2.66,3.10,.26],[2.66,3.10,.26],.078,.078,12);
  for (const s of [-1,1]) rod('metal:#8c7a5e',[s*2.45,3.05,.26],[s*2.58,3.05,.26],.085,.085,8);
  const sag = x => 2.44 - .095*(1 - Math.pow(x/2.60,2));
  for (let i=0;i<8;i++) {
    const x0=-2.58+i*5.16/8, x1=-2.58+(i+1)*5.16/8;
    b.quad(i%2?'fabric:#887b66':'fabric:#8f826c',
      [x0,3.02,.22],[x1,3.02,.22],[x1,sag(x1),1.12],[x0,sag(x0),1.12]);
  }
  for (const x of [-2.58,2.58]) b.quad('fabric:#766a57',[x,3.02,.22],[x,2.47,.30],[x,sag(x),1.12],[x,2.50,1.06]);
  rod('metal:#cfcabd',[-2.58,2.405,1.12],[0,2.36,1.12],.024,.024,7);
  rod('metal:#cfcabd',[0,2.36,1.12],[2.58,2.405,1.12],.024,.024,7);
  for (const s of [-1,1]) rod('metal:#8a8274',[s*2.38,3.02,.13],[s*2.52,2.45,1.09],.018,.018,6);

  // Exterior notices and small electrical box on right pier (photo 0).
  box('#2e2c28',2.53,1.86,.083,.15,.20,.035);
  b.quad('#d9d5c8',[2.47,1.27,.086],[2.67,1.27,.086],[2.67,1.62,.086],[2.47,1.62,.086]);
  sign(2.57,1.45,.09,.18,.26,'استخدام','','#e8e3d5','#37322b',0);
  box('#ebe7dc',2.35,.78,.095,.13,.18,.012);
  for (let i=0;i<4;i++) box('#544e45',2.35,.82+i*.035,.103,.09,.01,.008);

  // Glowing neon lettering on the glass (purple name, red full restaurant name, blue kebab).
  sign(1.05,2.34,-.065,1.12,.30,'خوارزمی','','transparent','#aa72ff',0);
  sign(.35,1.96,-.062,1.65,.34,'رستوران خوارزمی','','transparent','#e34532',0);
  sign(-1.48,2.20,-.062,.78,.27,'کباب','','transparent','#4f6bff',0);

  // Ceiling tray with warm orange cove strips and bright square light panels.
  box(ceilingK,-2.66,3.12,-6,1.58,.38,11.7);
  box(ceilingK,2.66,3.12,-6,1.58,.38,11.7);
  box(ceilingK,0,3.12,-.76,3.74,.38,1.52);
  box(ceilingK,0,3.12,-11.24,3.74,.38,1.34);
  for (const s of [-1,1]) box('glow:#ff9f70',s*1.84,3.29,-6.0,.045,.13,8.9);
  for (const z of [-1.52,-10.58]) box('glow:#ff9f70',0,3.29,z,3.62,.13,.045);
  const lightPanel=(x,z)=>{
    box('#b7aa92',x,3.115,z,1.0,.035,1.0);
    box('glow:#fff6d8',x,3.09,z,.80,.025,.80);
    box('#c7bfae',x,3.075,z,.88,.018,.05);
    box('#c7bfae',x,3.075,z,.05,.018,.88);
    for (const [dx,dz] of [[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])
      b.ball('glow:#fffdf0',x+dx,3.145,z+dz,.07,.035,.07,8);
  };
  for (const [x,z] of [[-.9,-2.8],[.9,-4.6],[-.9,-6.6],[.9,-8.4],[0,-10.4],[2.55,-2.0],[-2.55,-4.2],[2.55,-7.2],[-2.55,-9.4]]) lightPanel(x,z);
  for (let i=0;i<14;i++) {
    const x=-3.0+(i%2)*6.0, z=-1.5-Math.floor(i/2)*1.55;
    box('glow:#ffeec6',x,3.11,z,.085,.02,.085);
  }

  // Wood-clad columns with vertical grain strips and dark skirting.
  const column=(x,z,r=.19)=>{
    box('wood:#8f6a3e',x,0,z,r*2,3.12,r*2);
    box('stone:#6f6352',x,0,z,r*2+.08,.14,r*2+.08);
    for (const s of [-1,1]) {
      box('wood:#a98251',x+s*(r+.006),.14,z,.012,2.92,r*1.4);
      box('wood:#72512f',x,z,r*1.4,.012,2.92,.012);
    }
    box('glow:#c8ad78',x,2.98,z,r*2+.05,.06,r*2+.05);
  };
  for (const z of [-2.75,-4.85,-6.95,-9.15]) column(1.38,z,.20);
  for (const z of [-5.9,-9.0]) column(-.22,z,.16);

  // Right-side white metal staircase with angular zig-zag balustrade.
  for (let i=0;i<13;i++) {
    const z=-1.9-i*.34, y=i*.215;
    box('#c9cac5',3.10,y,z,.64,.055,.32);
    box('wood:#6b4c2e',3.10,y+.055,z,.56,.025,.28);
  }
  rod('metal:#e7e7e1',[2.80,.05,-2.05],[2.80,2.92,-6.0],.035,.035,6);
  rod('metal:#e7e7e1',[3.42,.05,-2.05],[3.42,2.92,-6.0],.035,.035,6);
  for (let i=0;i<9;i++) {
    const z=-2.0-i*.47, y=i*.33;
    const A=[2.76,y+.15,z], B=[2.76,y+.64,z];
    rod('metal:#efefe9',A,B,.022,.022,5);
    rod('metal:#efefe9',[2.76,y+.64,z],[2.76,y+.30,z-.30],.018,.018,5);
    rod('metal:#efefe9',[2.76,y+.30,z-.30],[2.76,y+.15,z],.018,.018,5);
  }
  rod('metal:#e4e4de',[2.76,.62,-2.0],[2.76,3.52,-6.0],.030,.030,6);
  box('metal:#d7d8d2',3.1,2.82,-6.15,.72,.12,1.2);
  box('#d8b441',2.80,2.76,-6.7,.85,.20,.04);

  // Pomegranate/autumn mural panel on right wall near front.
  box('wood:#6e241c',3.39,1.45,-2.35,.035,2.35,1.85);
  box('glow:#c65a2c',3.37,1.55,-2.35,.02,1.15,1.65);
  box('glow:#e7a24d',3.36,1.60,-2.35,.012,.22,1.55);
  for (const [y,z,r] of [[1.95,-2.85,.14],[2.2,-2.55,.11],[1.85,-2.1,.12],[2.35,-2.25,.10],[2.05,-1.72,.09]])
    b.ball('#c8321f',3.34,y,z,r,r*.95,.55,8);
  for (const [y,z] of [[1.8,-2.7],[2.15,-2.4],[2.4,-2.0],[1.7,-2.05]])
    rod('wood:#44241b',[3.34,y,z],[3.34,y+.25,z+.28],.018,.010,5);

  // Left-side stainless service counter, glass guard, plates, heat lamps and food frames.
  box('metal:#8f918d',-3.0,.14,-9.05,.82,.76,3.8);
  box('metal:#c3c5c1',-3.0,.90,-9.05,.92,.055,3.95);
  box(glass,-2.63,1.22,-9.05,.025,.62,3.72);
  for (const z of [-7.25,-9.05,-10.85]) rod(steel,[-2.63,.95,z],[-2.63,1.56,z],.022);
  rod(steel,[-2.63,1.55,-10.9],[-2.63,1.55,-7.2],.022);
  box('metal:#9c9d98',-3.0,1.78,-9.05,.74,.06,3.6);
  for (let i=0;i<5;i++) {
    const z=-7.6-i*.63;
    box('glow:#ffb64e',-3.0,1.74,z,.55,.04,.28);
    b.ball('glow:#fff0cf',-2.55,1.80,z,.07,.085,.07,8);
  }
  for (let i=0;i<7;i++) {
    const x=-3.0,y=.96+i*.045,z=-7.55;
    b.disc('#f4f2e8',x,z,y,.13,.13,.045,12);
  }
  for (let i=0;i<4;i++) box('#6e6a60',-3.38,1.45+i*.01,-9.05,.04,1.0,.04);
  // Four framed food pictures along the left wall.
  const foods=[['#b84a24','#e7b34f'],['#8f4b25','#d7c26d'],['#a13a21','#7d9d55'],['#c16a25','#e0cb7d']];
  foods.forEach((f,i)=>{
    const z=-1.55-i*1.38;
    box('wood:#4d3826',-3.38,1.48,z,.055,.92,1.03);
    box(f[0],-3.35,1.54,z,.03,.80,.91);
    b.ball(f[1],-3.32,1.94,z,.16,.11,.25,8);
    box('#f3e6c9',-3.31,1.66,z,.02,.08,.55);
  });

  // Blue glass-door drinks fridges against the rear wall.
  for (const x of [-2.35,-1.38]) {
    box('metal:#1d4f96',x,0,-11.48,.94,1.95,.66);
    box('glow:#bfe3ff',x,.38,-11.14,.76,1.34,.025);
    box('glow:#6eb7f0',x,1.05,-11.125,.70,.035,.02);
    for (const dx of [-.24,.24]) box('metal:#163f79',x+dx,.38,-11.11,.035,1.34,.03);
    box('#eff5fb',x,1.76,-11.12,.66,.16,.02);
  }
  // Rear mirror/glass panels beside fridges.
  box('wood:#6f5b3c',.55,1.05,-11.79,2.55,1.80,.04);
  box('glass:#a7b9bc',.55,1.14,-11.75,2.35,1.60,.025);
  box('metal:#8b8b84',.55,1.03,-11.72,2.45,.06,.05);

  // White vertical menu board on right side, with many small red/black text rows.
  box('wood:#7c6a4d',2.18,1.28,-8.05,.78,1.62,.055);
  box('#f7f5ec',2.18,1.34,-8.01,.68,1.48,.025);
  for (let i=0;i<16;i++) {
    const y=1.42+i*.082;
    box(i%5===1?'#a72c25':'#3c3832',1.95,y,-7.985,.17,.018,.012);
    box(i%4===2?'#a72c25':'#3c3832',2.30,y,-7.985,.20,.018,.012);
  }

  // Dining tables under white plastic cloths, with chairs and tabletop items.
  const table=(x,z,w,d,leftEnd=false)=>{
    for (const sx of [-1,1]) for (const sz of [-1,1])
      box('wood:#2b231d',x+sx*(w/2-.11),0,z+sz*(d/2-.11),.055,.71,.055);
    box(clothS,x,.46,z,w+.04,.29,d+.04);
    box(cloth,x,.71,z,w+.06,.045,d+.06);
    box('fabric:#faf8ef',x,.748,z,w,.012,d);
    // Tissue box with cutout pattern and tissue puff.
    box('metal:#aaa9a1',x+.18,.765,z+.03,.24,.11,.13);
    for (let i=-1;i<=1;i++) box('#5f5c54',x+.18+i*.07,.79,z+.097,.035,.045,.012);
    b.ball('#f7f5ee',x+.18,.895,z+.02,.055,.045,.045,7);
    // Lemon-yellow pump bottle and salt shaker (photo 3).
    b.disc('#f0d23c',x-.24,z-.05,.76,.036,.036,.145,12);
    b.disc('#ecdf9a',x-.24,z-.05,.86,.037,.037,.04,12);
    rod('metal:#2e2b27',[x-.24,.90,z-.05],[x-.24,.98,z-.05],.012);
    rod('metal:#2e2b27',[x-.24,.97,z-.05],[x-.19,.97,z-.05],.010);
    b.disc('#eeeeea',x+.31,z-.08,.76,.028,.028,.095,10);
    b.disc('#c9c6bd',x+.37,z-.08,.76,.022,.022,.07,10);
  };
  const chairZ=(x,z,dir)=>{
    const bz=z+dir*.21;
    for (const sx of [-1,1]) for (const sz of [-1,1])
      box(chair,x+sx*.205,.0,z+sz*.19,.048,.45,.048);
    box(chair,x,.44,z,.45,.06,.45);
    box('fabric:#302721',x,.50,z,.39,.035,.39);
    for (const sx of [-1,1]) box(chair,x+sx*.205,.48,bz,.048,.52,.048);
    box(chair,x,.90,bz,.46,.10,.052);
    box(chair,x,.60,bz,.40,.05,.045);
    for (const sx of [-1,1]) {
      rod('wood:#3a281c',[x+sx*.15,.66,bz],[x-sx*.15,.86,bz],.015,.015,5);
      rod('wood:#3a281c',[x-sx*.15,.66,bz],[x+sx*.15,.86,bz],.015,.015,5);
    }
  };
  const chairX=(x,z,dir)=>{
    const bx=x+dir*.21;
    for (const sz of [-1,1]) for (const sx of [-1,1])
      box(chair,x+sx*.19,.0,z+sz*.205,.048,.45,.048);
    box(chair,x,.44,z,.45,.06,.45);
    box('fabric:#302721',x,.50,z,.39,.035,.39);
    for (const sz of [-1,1]) box(chair,bx,.48,z+sz*.205,.048,.52,.048);
    box(chair,bx,.90,z,.052,.46,.10);
    for (const sz of [-1,1]) {
      rod('wood:#3a281c',[bx,.66,z+sz*.15],[bx,.86,z-sz*.15],.015,.015,5);
      rod('wood:#3a281c',[bx,.66,z-sz*.15],[bx,.86,z+sz*.15],.015,.015,5);
    }
  };
  const dining=(x,z,w,d,nSide=2,rightEnd=true)=>{
    table(x,z,w,d);
    for (const dir of [-1,1]) {
      if (nSide===2) for (const dx of [-.32,.32]) chairZ(x+dx,z+dir*(d/2+.27),dir);
      else chairZ(x,z+dir*(d/2+.27),dir);
    }
    if (rightEnd) chairX(x+w/2+.27,z,1);
  };
  const rights=[[.45,-1.75],[1.95,-1.75],[.45,-3.85],[1.95,-3.85],[.45,-5.95],[1.95,-5.95],[.5,-8.15],[1.95,-8.15]];
  rights.forEach(([x,z],i)=>dining(x,z,1.35,.84,2,i===7?false:x<1.5));
  dining(1.20,-10.30,1.35,.84,2,false);
  dining(-2.86,-2.85,.94,.80,1,false);
  dining(-2.86,-4.85,.94,.80,1,false);
}
