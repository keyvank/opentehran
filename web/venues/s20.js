// The long axis of the shop is also the axis of the row of six bar seats.
const seats = Array.from({length: 6}, (_, i) => [.23, -1.04 - .68*i]).concat([[-1.34, -1.93]]);
export const venue = {
  name: 'Cafe Linette', fa: 'کافه لینت',
  photos: [
    'https://balad.ir/p/24338st0sE1xCu/gallery', // 362826 front, 362825 bar, 353994 detail, 353995 entry, 353996 framed print
    'https://www.cafeyab.com/guide/linette-cafe', // item-58f7600c1b0ef, oblique storefront
  ],
  observed: 'Sanaei, Tehran. Both listings give کافه لینت on Fajr and the same phone number. The same Linette OPEN card, snack sign, stepped sills and blinds appear in both. Gold food silhouettes on folded dark fascia; narrow terrazzo room with a honey-coloured bar, red-brown chrome stools, suspended trays and copper pots, and a drinks fridge across the end.',
  estimated: 'The Fajr listings are about one block east of the roster point (Balad 120 m); the photos agree despite an old Balad URL slug. Modelled as photographed, not verified current. Sizes from door and stools; widened open leaf for passage. Depth, left ledge extent, print position, small stock and service area behind fridge inferred.',
  width: 3.8, depth: 6.4, entry: -1.02, eye: [-1.06, -.53, -.16], aim: [.45, -3.63],
  solids: [[-1.84,-3.2,.06,3.2],[1.84,-3.2,.06,3.2],[0,-6.34,1.78,.06],
    [.68,-.1,1.1,.1],[-1.7,-.76,.09,.69],[.14,-.4,.46,.22],[-1.63,-3.2,.15,1.74],
    [.70,-2.56,.34,2.38],[-.35,-5.32,.71,.38],[1.09,-5.64,.69,.64],
    ...seats.map(([x,z]) => [x,z,.2,.2])],
};

const dark = 'wood:#392823', nut = 'wood:#70381f', oak = 'wood:#d4a253', cream = 'plaster:#eed9b6';
const iron = 'metal:#252021', silver = 'metal:#c7c5bd', brass = 'metal:#bc8043', glass = 'glass:#a9c5c6';

// Cut brass reliefs. Each station gives the left and right edge of a horizontal
// section, in the coordinate system of the straight-on photograph.
function fascia(b) {
  b.box(iron,0,2.705,.055,3.8,1.54,.43);
  const joins = [-1.9,-1.47,-.86,-.25,.36,.97,1.58,1.9];
  joins.slice(1).forEach((x,i) => b.box('metal:#403837',(x+joins[i])/2,2.69,.105,x-joins[i]-.018,1.56,.4));
  function relief(...rows) {
    const p = ([y,l,r],side,z=.343) => [((side ? r : l)-540)*.0035,4.17-y*.0035,z];
    for (let i=1;i<rows.length;i++) {
      const a=rows[i-1], c=rows[i];
      b.quad('metal:#ffe097',p(a,0),p(c,0),p(c,1),p(a,1));
      for (const s of [0,1]) b.quad(brass,p(a,s),p(a,s,.303),p(c,s,.303),p(c,s));
    }
    for (const a of [rows[0],rows.at(-1)]) b.quad(brass,p(a,0),p(a,1),p(a,1,.303),p(a,0,.303));
  }
  relief([318,513,616],[329,514,614],[340,519,608],[349,526,600],[356,534,593]);
  relief([321,615,619],[326,615,627],[333,623,630],[340,615,626],[346,604,617],[348,602,610]);
  relief([356,507,623],[362,512,617],[367,526,606],[369,541,590]);
  relief([292,753,757],[330,694,790],[338,689,788],[341,690,786]);
  relief([345,692,787],[355,688,790]); relief([356,674,805],[363,681,795],[368,701,780],[371,715,762]);
  for (const [x,y] of [[546,277],[700,265]]) {
    relief([y,x+4,x+8],[y+5,x+10,x+15],[y+12,x+11,x+19],[y+20,x+4,x+18],[y+29,x,x+14],[y+37,x+1,x+6]);
    relief([y+17,x+22,x+26],[y+22,x+28,x+35],[y+30,x+29,x+38],[y+36,x+25,x+32]);
  }
  relief([60,894,905],[67,882,919],[77,874,927],[86,870,931]);
  relief([6,941,946],[86,926,934]); relief([26,944,949],[86,937,943]);
  relief([86,857,951],[325,898,924],[332,890,931],[340,890,929],[346,898,923],[362,868,956]);
}

function entrance(b, sign) {
  fascia(b);
  b.box(dark,0,2.18,-.16,3.56,.51,.28);
  for (let i=0;i<27;i++) b.box('wood:#624631',(i-13)*.13,2.27,-.02,.119,.32,.034);
  for (const [x,y] of [[-1.42,2.48],[-1.42,2.4],[-1.29,2.45],[-1.29,2.34]])
    b.rod(iron,[x,y,-.002],[x,y,0],.033,0,9);
  b.box(oak,0,2.17,-.036,3.55,.118,.067);
  b.box(iron,0,2.57,-.04,3.56,.07,.08);
  for (let i=-7;i<7;i++) for (const j of [0,1])
    b.rod(iron,[i*.25,2.60+j*.11,-.03],[i*.25+.25,2.71-j*.11,-.03],.008,.008,4);
  for (const x of [-1.74,-.39,.67,1.74]) b.box(dark,x,0,-.116,.074,2.175,.124);
  for (const [x,h] of [[.14,.6],[1.205,1.21]]) {
    b.box(dark,x,0,-.114,1.01,h,.114);
    b.box(glass,x,h,-.115,.99,2.17-h,.008);
    // Narrow courses of split-faced stone below the two different sill heights.
    for (let i=0;i<Math.round((h-.1)/.055);i++) for (let j=0;j<6;j++) {
      const joint=k=>k===0||k===6 ? 0 : .045*Math.sin(i*31.7+k*11.1);
      const l=x-.488+j*.162+joint(j), y=.058+.055*i;
      const r=x-.49+(j+1)*.162+joint(j+1), z=-.039+.008*Math.cos(i*17+j*25);
      b.quad(['stone:#bc895f','stone:#d1a26d','stone:#a87752','stone:#c49a72'][(i*7+j*j+i*j)%4],
        [l,y,z],[r,y,z],[r,y+.051,z-.007],[l,y+.051,z-.007]);
    }
  }
  b.box('#efe7d5',.67,.2,-.038,.067,1.97,.048);
  b.rod(silver,[.67,.077,-.055],[.67,.077,-.006],.017);
  // Open door, inner gold bead, venetians and key plate.
  for (const z of [-.235,-1.34]) b.box(dark,-1.70,0,z,.068,2.153,.18);
  for (const [y,h] of [[0,.61],[2,.153]]) b.box(dark,-1.70,y,-.787,.068,h,.93);
  b.box(glass,-1.703,.61,-.787,.006,1.39,.93);
  for (const z of [-1.25,-.325]) b.box(oak,-1.66,.606,z,.02,1.4,.022);
  for (const y of [.61,2]) b.box(oak,-1.66,y,-.787,.02,.02,.95);
  b.box(brass,-1.66,.96,-1.336,.02,.168,.044);
  b.rod(silver,[-1.65,1.082,-1.336],[-1.60,1.082,-1.336],.015);
  b.rod(silver,[-1.6,1.082,-1.336],[-1.6,1.055,-1.195],.014,.011);
  for (let i=0;i<47;i++) {
    const y=.62+i*.029;
    b.quad(nut,[-1.694,y,-1.25],[-1.694,y,-.325],[-1.68,y+.012,-.325],[-1.68,y+.012,-1.25]);
    if (i<32) b.quad(dark,[.71,y+.6,-.139],[1.704,y+.6,-.139],[1.704,y+.61,-.157],[.71,y+.61,-.157]);
  }
  for (const j of [-1,1]) {
    b.rod(brass,[-1.676,.61,-.787+.31*j],[-1.676,2,-.787+.31*j],.0025);
    b.rod(brass,[1.205+.31*j,1.21,-.162],[1.205+.31*j,2.17,-.162],.0025);
  }
  // Double-faced cards suspended in the middle light.
  for (const x of [-.29,-.11,.03,.35]) b.rod(brass,[x,2.19,-.165],[x,x<0?1.69:2,-.165],.003);
  b.box(iron,.19,1.81,-.165,.46,.216,.018); b.box('#f5e5c4',.19,1.82,-.165,.44,.196,.021);
  b.box('#9b3d2c',-.20,1.54,-.165,.24,.193,.018);
  for (const side of [-1,1]) {
    const z=-.165+side*.014, a=side>0?0:Math.PI, x=.19+side*.145;
    sign(.19-side*.064,1.924,z,.26,.178,'SNACK &','COFFEE','transparent','#241c17',a);
    sign(-.20,1.637,z,.222,.17,side>0?'باز':'بسته',side>0?'Linette OPEN':'Linette CLOSED','#fff7db','#8d2b24',a);
    b.box('#291d19',x,1.883,z,.068,.07,.003); b.box('#291d19',x,1.87,z,.104,.01,.003);
    b.box('#291d19',x+side*.046,1.914,z,.024,.027,.003);
    b.box('#f5e5c4',x+side*.042,1.921,z+.002*side,.015,.013,.002);
  }
  b.box(oak,0,2.195,-.366,3.55,.485,.48); b.box(nut,0,2.19,-.401,3.55,.108,.44);
  b.box('#edd7ae',-.19,2.31,-.686,.987,.352,.2);
  b.box(iron,-.19,2.345,-.781,.918,.046,.017);
  for (let i=0;i<12;i++) b.box('#ab8356',-.19,2.495+.012*i,-.787,.93,.004,.004);
  for (let i=0;i<43;i++) {
    const x=-1.15+.023*Math.sqrt(i)*Math.cos(2.4*i), y=2.48+.023*Math.sqrt(i)*Math.sin(2.4*i);
    b.rod(iron,[x,y,-.609],[x,y,-.619],.012,0,6);
  }
  for (let i=-3;i<=3;i++) if (i!==1) b.disc(iron,i*.47,-.44,2.17,.071,.071,.02,10);
  // Pothos trough and wrought stand.
  for (const x of [-.2,.48]) for (const z of [-.33,-.513]) b.rod(iron,[x,0,z],[x,.30,z],.007);
  b.box('#a34c2d',.14,.285,-.42,.84,.231,.22);
  for (const y of [.283,.39,.516]) b.box('#ba5436',.14,y,-.42,.89,.023,.255);
  b.floor('#42271c',.14,-.42,.84,.22,.54);
  for (let i=0;i<61;i++) {
    const x=-.247+.76*((i*17)%61)/61, z=-.42+.084*Math.sin(i*31), d=.064*Math.cos(i*7);
    const y=i%6 ? .63+.105*Math.sin(16*i)**2 : .23+.23*Math.cos(i)**2, v=y<.55 ? -.60 : z+.08*Math.sin(i*7);
    b.rod('#618039',[x,.54,z],[x+d,y,v],.003,.002,4);
    for (const s of [-1,1]) b.quad(i%3?'#46672a':'#82a33b',[x+d,y,v],[x+d+s*.045,y+.02,v-.028],
      [x+d+s*.04,y,v-.076],[x+d,y-.039,v-.101]);
  }
}

function stool(b,x,z) {
  b.lathe('fabric:#843f31',x,z,.714,[[0,0],[.159,0],[.175,.014],[.178,.046],[.161,.066],[.118,.072],[0,.075]],16);
  b.lathe('fabric:#54271e',x,z,.716,[[.169,0],[.177,.009]],16);
  for (const i of [-1,1]) for (const j of [-1,1]) {
    const p=(a,y)=>[x+i*a,y,z+j*a];
    b.rod(iron,p(.161,0),p(.159,.033),.016);
    b.rod(silver,p(.159,.029),p(.111,.644),.013,.014);
    b.rod(silver,p(.111,.644),p(.101,.688),.014);
    b.rod(silver,p(.101,.688),p(.069,.719),.014);
    const a=[x+i*.159,.268,z+j*.132], c=[x+i*.132,.268,z+j*.159];
    b.rod(silver,a,c,.011); b.rod(silver,a,[a[0],.268,z],.011); b.rod(silver,c,[x,.268,c[2]],.011);
  }
}

// Handles, turned bellies and a rolled lip. The same profile at small scale
// makes the glazed pots next to the tissue boxes.
function pot(b,x,y,z,s) {
  b.lathe(s===1?'metal:#b4723b':'#8a401e',x,z,y,[[0,0],[.08,.007],[.096,.028],[.10,.058],[.068,.108],[.066,.12],[.075,.127]].map(a=>a.map(v=>v*s)),14);
  b.lathe(dark,x,z,y+.12*s,[[.067*s,0],[.076*s,.01*s],[.064*s,.015*s],[0,.012*s]],12);
  if (s===1) {
    for(const i of [-1,1]) {
      b.rod(iron,[x,y+.259,z],[x,y+.218,z+i*.072],.004);
      b.rod(iron,[x,y+.218,z+i*.072],[x,y+.101,z+i*.078],.004);
    }
    b.rod(iron,[x,y+.248,z],[x,2.24,z],.005);
  } else b.rod(brass,[x,y+.08,z],[x-.06,y+.128,z+.03],.003);
}

function bar(b) {
  b.box(iron,.75,0,-2.56,.469,.11,4.74);
  b.box('wood:#dfb46f',.745,.106,-2.56,.51,.9,4.74);
  b.box(nut,.707,1,-2.56,.687,.054,4.76);
  b.rod('wood:#93502b',[.363,1.027,-.18],[.363,1.027,-4.94],.027,.027,10);
  b.box(nut,.70,2.19,-2.78,.71,.49,4.32);
  b.box(oak,.70,2.3,-2.77,.72,.38,4.34);
  for (let i=0;i<12;i++) b.box('wood:#994f2a',.344,2.196+i*.0085,-2.78,.008,.003,4.32);
  b.disc(iron,.273,-4.43,2.663,.066,.066,.016,12);
  b.ball('#e8dece',.273,2.631,-4.43,.058,.056,.058,9);
  b.ball('#202025',.247,2.609,-4.392,.034,.033,.02,8);
  for (const z of [-.24,-1.8,-3.36,-4.88]) {
    b.box(nut,.485,.086,z,.044,.914,.058); b.box(silver,.426,.962,z,.13,.035,.038);
    b.box(nut,.34,2.3,z,.004,.38,.008);
  }
  for (const z of [-.85,-1.92,-2.99,-4.06]) {
    b.box(cream,.746,1.939,z,.406,.022,.578);
    for (const j of [-1,1]) {
      b.box(nut,.746+j*.205,1.938,z,.021,.039,.601);
      b.box(oak,.746,1.937,z+j*.29,.412,.048,.025);
      b.box(oak,.746,1.985,z+j*.29,.196,.038,.023);
      b.box(dark,.746,1.987,z+j*.29,.113,.025,.025);
      b.rod(silver,[.746+j*.178,2.084,z-.256],[.746+j*.178,2.084,z+.256],.004);
      for(const k of [-1,1]) b.rod(silver,[.746+j*.178,1.96,z+k*.246],[.746+j*.178,2.19,z+k*.246],.014);
    }
    for (let i=0;i<5;i++) {
      const u=z-.192+i*.096;
      if (z> -2.5) {
        b.lathe(glass,.65,u,1.963,[[.038,0],[.037,.04],[.029,.064],[.007,.078],[.005,.124],[.035,.13]],8);
        b.lathe(silver,.65,u,1.963,[[.039,0],[.039,.006]],8);
        b.rod(silver,[.65,2.035,u],[.65,2.089,u],.004,.003,5);
        b.rod('#fff6de',[.614,1.971,u],[.622,2.022,u],.002,.002,4);
      } else b.lathe(i<3?'#f8e9da':iron,.655,u,1.962,[[.04,0],[.032,.074],[0,.074]],9);
    }
  }
  for (const z of [-1.38,-3.52]) pot(b,.70,1.801,z,1);
  for (const z of [-.44,-1.45,-2.51,-3.58,-4.64]) {
    b.disc(silver,.501,z,2.172,.084,.084,.021,12);
    b.lathe('glow:#fff3ce',.501,z,2.17,[[.074,0],[0,.003]],12);
  }
  for (const z of [-.83,-2.53,-4.05]) {
    b.box('#642f23',.892,1.055,z,.13,.076,.209); pot(b,.886,1.055,z+.18,.61);
    for (const j of [-1,1]) b.quad('#fff8e9',[.89,1.127,z-.04],[.89,1.127,z+.048],
      [.89+.047*j,1.188,z+.08],[.89+.027*j,1.213,z-.034]);
  }
  for (const z of [-1.58,-2.12]) b.box(silver,.99,1.055,z,.19,.203,.022);
  b.box(iron,.99,1.259,-1.85,.218,.019,.607); b.box('#fff2d6',.99,1.28,-1.98,.16,.041,.197);
}

function back(b,sign) {
  // Bottle cooler, louvred compressor, notices and microwave.
  b.box(dark,-.35,0,-5.405,1.42,1.2,.585); b.box(nut,-.35,1.198,-5.32,1.465,.044,.768);
  b.box(iron,-.35,.055,-5.03,1.29,.35,.17);
  b.box(iron,-.35,.405,-5.102,1.29,.71,.026);
  for (const x of [-1.027,.327]) b.box(dark,x,0,-5.037,.066,1.199,.181);
  b.box(dark,-.35,1.113,-5.035,1.29,.085,.179);
  for (let i=0;i<4;i++) b.box(silver,-.763,.092+i*.077,-4.94,.37,.036,.034);
  for (let i=0;i<11;i++) b.box(dark,-.506+i*.078,.066,-4.94,.071,.313,.039);
  for (const x of [-.978,.278]) b.box(silver,x,.413,-4.93,.038,.704,.053);
  for (const y of [.41,.75,1.08]) b.box(silver,-.35,y,-5.003,1.29,.033,.209);
  b.box(glass,-.35,.444,-4.909,1.218,.635,.008);
  for (let i=0;i<13;i++) {
    const x=-.917+i*.094;
    b.lathe('metal:#334e72',x,-5.031,.446,[[.037,0],[.037,.169],[.021,.201],[.02,.239],[0,.239]],8);
    b.disc(i<7?'#446da4':'#ac4f38',x,-5.031,.48,.039,.039,.083,8);
    b.disc('#0c3477',x,-5.031,.67,.023,.023,.023,7);
    b.disc(i%4?'metal:#bab5a7':'#9e5633',x,-5.024,.785,.04,.04,.161,9);
    b.disc(silver,x,-5.024,.946,.038,.038,.012,8);
  }
  b.box('wood:#dcb377',-.35,1.242,-5.26,1.34,.414,.454);
  b.box(dark,-.35,1.656,-5.26,1.39,.032,.47);
  for (const x of [-.83,-.41,.03]) b.box(x<0?dark:'#ffefd4',x,1.48,-5.024,.337,.137,.01);
  b.box('#993b29',-.304,1.489,-5.014,.078,.073,.009);
  b.box('#e2bd82',-.488,1.315,-5.026,.218,.115,.014);
  b.box('#f5dfb8',-.41,1.57,-5.014,.291,.012,.008);
  b.box(brass,-.83,1.488,-5.014,.322,.111,.007);
  b.box(dark,-.83,1.498,-5.008,.306,.091,.007);
  b.rod('#ba4427',[.03,1.577,-5.018],[.03,1.577,-5.013],.034,0,12);
  b.rod('#ffefd4',[.03,1.577,-5.013],[.03,1.577,-5.01],.026,0,12);
  b.rod('#ba4427',[.008,1.599,-5.01],[.052,1.555,-5.01],.004);
  sign(.03,1.519,-5.01,.31,.069,'','No Smoking Area','transparent','#342d2a');
  b.box('#f4e3c9',-.131,1.688,-5.27,.639,.322,.357);
  b.box('#c3b099',-.066,1.735,-5.088,.412,.234,.017);
  for (let i=0;i<6;i++) b.ball('#572744',-.065+.048*Math.cos(i*1.047),1.85+.049*Math.sin(i*1.047),-5.072,.031,.031,.009,6);
  for (let i=0;i<11;i++) b.box('#655243',-.371,1.735+i*.018,-5.09,.098,.005,.006);
  // Espresso machine beside the fridge.
  b.box(iron,.702,1.055,-4.656,.55,.519,.467);
  b.box('#151618',.703,1.084,-4.419,.48,.455,.027);
  b.box('#282423',.703,1.106,-4.401,.449,.109,.013);
  b.box('#423d34',.703,1.476,-4.401,.272,.016,.009);
  for (const x of [.55,.68,.82]) b.lathe('#f6e8d2',x,-4.56,1.574,[[.054,0],[.037,.084],[0,.084]],10);
  for (let i=0;i<21;i++) b.box('#544f4a',.421,1.117+i*.018,-4.65,.018,.006,.374);
  b.box('fabric:#f1ad32',.81,1.655,-4.55,.199,.025,.136);
  b.box('tile:#e5ded2',1.08,.79,-6.264,1.375,1.23,.022);
  b.box(iron,1.06,1.961,-5.74,1.41,.274,1.051);
  b.box('glow:#ffdfae',1.08,1.944,-5.688,.917,.028,.394);
  for (const y of [.91,1.36]) b.rod(dark,[-1.76,y,-6.18],[-.39,y+1.285,-6.18],.016);
  for (const x of [-1.509,-.86]) b.rod(dark,[x,.04,-6.18],[x,2.65,-6.18],.019);
}

function walls(b,sign) {
  b.box('stone:#b89a7b',1.757,0,-3.2,.045,.984,6.1);
  b.box('stone:#734432',1.752,.98,-3.2,.054,.096,6.1);
  b.box('#f7ecd5',1.764,1.29,-4.556,.029,.676,.396);
  sign(1.74,1.63,-4.556,.336,.56,'KEEP CALM','AND DRINK A COFFEE','#dfb67c','#382118',-Math.PI/2);
  for (let i=0;i<5;i++) {
    const y=1.19+i*.205;
    b.box(nut,1.675,y,-2.82,.21,.036,1.058);
    for (const z of [-3.23,-2.41]) b.box(dark,1.71,y-.073,z,.13,.074,.042);
    if (i===1 || i===2) for (let j=0;j<5;j++) {
      const z=-3.127+j*.157;
      b.disc([nut,silver,iron][(i+j)%3],1.67,z,y+.037,.057,.057,.122,10);
      b.disc(brass,1.67,z,y+.16,.059,.059,.012,10);
    }
  }
  for (const z of [-.615,-1.178]) {
    b.rod(dark,[1.769,1.55,z],[1.732,1.55,z],.238,.239,19);
    b.rod('wood:#925632',[1.732,1.55,z],[1.723,1.55,z],.222,0,19);
    for (const s of [-1,1]) b.rod(brass,[1.743,1.678,z+.16*s],[1.743,2.68,z+.062*s],.004);
    for (let i=-4;i<=4;i++) b.box(dark,1.72,1.55+i*.036,z,.006,.008,.23-.006*i*i);
  }
  for (const z of [-1.882,-3.77]) for (let i=0;i<4;i++) {
    const y=1.176+.409*(i%2), u=z+.286*(Math.floor(i/2)-.5);
    b.box(dark,1.759,y,u,.027,.378,.269);
    b.box(['#b8814b','#604038','#ead4b4','#482e20'][i],1.742,y+.019,u,.011,.34,.236);
    const c=i===2?dark:cream;
    b.rod(c,[1.735,y+.179,u],[1.73,y+.179,u],.082,0,12);
    b.rod(nut,[1.73,y+.179,u],[1.725,y+.179,u],.046,0,12);
    b.box(c,1.728,y+.178,u+.064,.01,.019,.069);
    b.box(c,1.728,y+.044,u,.011,.008,.179);
  }
  // Opposite the shelves the framed print has four mugs with different fill levels.
  b.box(nut,-1.624,1,-3.2,.307,.052,3.45);
  for (const z of [-1.63,-3.16,-4.73]) b.rod(dark,[-1.78,.671,z],[-1.52,1,z],.021);
  b.box(dark,-1.753,1.395,-2.85,.058,.471,1.327);
  b.box('#352a21',-1.719,1.429,-2.85,.015,.406,1.26);
  for (let i=0;i<4;i++) {
    const z=-3.339+i*.31;
    for (const s of [-1,1]) b.box('#d0bfa1',-1.707,1.47,z+s*.076,.007,.28,.009);
    for (const y of [1.47,1.738]) b.box('#d0bfa1',-1.707,y,z,.007,.011,.15);
    b.box('#c78741',-1.706,[1.511,1.607,1.754,1.493][i],z,.005,[.088,.098,.046,.015][i],.142);
    const handle=t=>[-1.706,1.608+.078*Math.cos(t),z+.08+.056*Math.sin(t)];
    for (let j=0;j<7;j++) b.rod('#d0bfa1',handle(j*Math.PI/7),handle((j+1)*Math.PI/7),.006,.006,4);
  }
}

export function draw(b,sign) {
  b.box('concrete:#633d37',0,-.118,-3.2,3.8,.118,6.4);
  for (let i=0;i<16;i++) b.floor('#3a2626',0,-.39-i*.38,3.55,.005,.002);
  for (let i=-4;i<=4;i++) b.floor('#3a2626',.38*i,-3.2,.005,6.382,.003);
  for (let i=1;i<=660;i++) {
    const x=-1.63+2.17*((i*127)%661)/661, z=-.013-4.93*((i*i*113)%659)/659, r=.003+.005*Math.cos(i)**2;
    b.quad(i%4?'#a8725d':'#dab39a',[x-r,.004,z],[x,.004,z+r],[x+r,.004,z],[x+r*.5,.004,z-r*1.65]);
  }
  b.box(cream,0,2.68,-3.2,3.8,.16,6.4);
  b.box(cream,0,0,-6.34,3.56,2.68,.12);
  for (const s of [-1,1]) b.box(cream,s*1.84,0,-3.2,.12,2.68,6.4);
  entrance(b,sign);
  walls(b,sign);
  back(b,sign);
  bar(b);
  for (const [x,z] of seats) stool(b,x,z);
}
