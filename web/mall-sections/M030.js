// Karnaval, Kourosh Complex Tehran, gallery 1 (night); official elevations K001/K004.
export const section = {
  title: 'Kourosh Complex · illuminated corner sign',
  fa: 'نورپردازی شبانهٔ تابلوی کورش و کنج نما',
  photos: [
    'https://media.karnaval.ir/uploads/2018/09/1cB3vH8ikgZahi2H-1535997040517.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K001.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K004.jpg'
  ],
  observed: 'Eleven dotted light strips turn the corner under the white کورش lettering. A separate amber line picks out the lower lip. The night photograph reads “Kourosh Complex” above the podium; a violet line traces the roof and the recessed glass wing shows rows of ceiling lights.',
  estimated: 'Heights start at the podium roof. Panel pitch, setbacks, channel depths and light output are estimated. The daylight views clarify the sign outline and joints but show “Mall” lettering. Only a shallow slice behind the glazing is modeled.',
  camera: [15, 1.65, 17.5], target: [2.4, 13.8, -0.25]
};

// Paired outlines of the raised acrylic strokes, in the proportions of the panel grid.
function lettering(b, sign) {
  const white = 'glow:#eef7ff', edge = 'metal:#49516b';
  function ribbon(ink, path, z = 0.37) {
    const point = (x, y, d) => [(x - 568) * 0.0136, 6 + (1093 - y) * 0.0125, d];
    let prev;
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[Math.max(0, i - 1)], p = path[i], q = path[i + 1], r = path[Math.min(i + 2, path.length - 1)];
      for (let j = i ? 1 : 0; j <= 3; j++) {
        const t = j / 3, u = 1 - t;
        const [x,y,X,Y] = p.map((v,k) => v*u*u*(1+2*t) + q[k]*t*t*(1+2*u)
          + 0.5*t*u*(u*(q[k]-a[k]) - t*(r[k]-v)));
        const now = [point(x,y,z), point(X,Y,z), point(X,Y,0.105), point(x,y,0.105)];
        if (!prev) b.quad(edge, ...now);
        else for (let k = 0; k < 4; k++) {
          const n = (k + 1) % 4;
          b.quad(k ? edge : ink, prev[k], prev[n], now[n], now[k]);
        }
        prev = now;
      }
    }
    b.quad(edge, ...prev);
  }
  // Coloured outer crescent and the two nested sweeps above the opening.
  ribbon('glow:#7460ff', [[240,418,242,421],[151,459,175,468],[100,537,126,538],
    [94,621,121,621],[118,699,150,700],[177,767,200,759],[249,804,249,792]]);
  ribbon('glow:#ff3641', [[203,503,206,505],[237,456,244,467],[301,436,300,450],
    [369,456,359,467],[413,515,406,516]]);
  ribbon('glow:#ffd025', [[205,521,209,522],[243,481,246,494],[293,475,286,496],
    [332,486,319,513],[357,508,334,534]]);
  ribbon('glow:#ffd025', [[238,481,242,481],[286,456,287,470],[343,464,335,486],
    [379,498,353,507],[395,534,334,534]], 0.375);
  ribbon(white, [[181,477,185,477],[141,538,161,538],[136,602,168,617],
    [162,671,214,670],[226,736,258,668],[311,763,311,665]]);
  ribbon(white, [[248,438,250,441],[195,472,211,479],[169,536,191,533],
    [179,608,205,600],[219,675,258,647],[270,695,309,664]], 0.376);
  ribbon(white, [[333,688,333,759],[398,670,414,726],[438,609,465,636],
    [455,541,480,539],[462,491,481,531],[501,486,502,522],
    [521,471,531,508],[539,464,548,490],[555,444,559,448]]);
  for (const [x,y] of [[523,202],[487,278],[559,269]]) {
    ribbon(white, [[x,y,x+3,y],[x-21,y+30,x+28,y+28],[x-33,y+59,x+31,y+57],
      [x-22,y+76,x+21,y+78],[x-2,y+91,x+2,y+91]]);
  }
  ribbon(white, [[558,579,564,580],[536,635,554,646],[505,694,522,718],
    [448,739,470,752],[435,756,438,759]]);
  ribbon(white, [[1012,44,1016,45],[938,118,957,138],[834,217,850,242],
    [742,303,753,331],[717,361,721,361]]);
  ribbon(white, [[714,366,718,366],[685,449,717,447],[685,540,713,547],
    [669,594,691,614],[654,616,667,644]]);
  ribbon(white, [[638,572,642,572],[605,603,666,599],[592,644,670,637],
    [603,666,660,665],[636,665,643,700],[601,709,613,730],
    [553,742,571,751],[542,756,546,759]], 0.382);
  for (const [text, y] of [['Kourosh',8.8], ['Complex',7.54]]) {
    sign(-2.04, y - 0.06, 0.108, 8.18, 1.93, '', text, 'transparent', '#0a0c19');
    sign(-2.09, y, 0.33, 8.18, 1.93, '', text, 'transparent', '#f4faff');
  }
}

export function draw(b, sign) {
  const shadow = '#100f19', frame = 'metal:#19212d', lilac = 'glow:#d7caff';
  const x0 = -52.8, corner = 7.2, depth = 14.4;
  // Three planes: dark curtain wall, inset stone borders, projecting sign carrier.
  for (const [inset, y, h] of [[0.82,0,27.6],[0.32,3.84,18.72],[0,6,14.4]]) {
    const right = corner - inset - 0.018, front = -inset - 0.018;
    b.box(shadow, (x0 + right)/2, y, (front-depth)/2, right-x0, h, depth+front);
  }
  b.box('metal:#151825', -55.32, 0, -8, 5.04, 29, 13.6);
  b.box('stone:#403640', -54, 0, -8, 2.4, 28.1, 15);
  b.box(lilac, -55.32, 28.94, -1.19, 5.05, 0.065, 0.1);
  b.box('concrete:#292831', -14.4, -0.32, -4.5, 88, 0.32, 37);
  for (const side of [false, true]) {
    const count = side ? 12 : 50, span = count * 1.2;
    const pt = (u, y, d) => side ? [corner+d, y, -u] : [x0+u, y, d];
    function panel(key, u, y, w, h, d) {
      b.quad(key, pt(u,y,d), pt(u+w,y,d), pt(u+w,y+h,d), pt(u,y+h,d));
    }
    function channel(key, y, h, d, thick) {
      const w = span + d, [x,,z] = pt((side ? -d : 0) + w/2, y, d-thick/2);
      b.box(key, x, y, z, side ? thick : w, h, side ? w : thick);
    }
    const stone = side ? ['#242330','#24252e','#252633'] : ['#352630','#30242f','#332632'];
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 24; j++)
        panel('stone:'+stone[(i*7+j*j+i*j)%3], i*1.2+0.009, 6+j*0.6+0.009, 1.182, 0.582, 0);
      const cut = (side ? i === 0 : i === count-1) ? 0.32 : 0;
      for (const y of [3.84,20.4]) for (let j = 0; j < 4; j++) {
        const key = y > 6 ? '#322f38' : ['#514036','#654632','#7e5031','#a8622c'][j];
        panel('stone:'+key, i*1.2+0.01+(side ? cut : 0), y+j*0.54+0.01, 1.18-cut, 0.52, -0.32);
      }
    }
    const panes = side ? 5 : 20, w = (span-0.82)/panes;
    for (let i = 0; i < panes; i++) for (let j = 0; j < 9; j++)
      panel(i%3 === 1 ? 'metal:#131827' : 'metal:#171b28', i*w+(side?0.835:0.015),
        j < 4 ? j*0.96 : 22.56+(j-4)*1.008, w-0.03, j < 4 ? 0.936 : 0.984, -0.82);
    channel(lilac, 27.53, 0.07, -0.79, 0.08);
    channel('metal:#7e4c34', 5.86, 0.14, -0.028, 0.3);
    channel('glow:#ffae47', 5.927, 0.067, 0.012, 0.08);
    for (let r = 1; r <= 11; r++) {
      const y = 6 + r*1.2, cool = side || r <= 3;
      panel(cool ? '#4a4055' : '#593441', 0, y-0.094, span, 0.188, 0.008);
      channel(frame, y-0.048, 0.096, 0.062, 0.06);
      channel(cool ? 'glow:#c9baf9' : 'glow:#f29eab', y-0.026, 0.052, 0.07, 0.012);
      for (let i = 0; i < count*6; i++)
        panel(cool ? '#867e92' : '#8f535f', i*0.2+0.159, y-0.03, 0.041, 0.06, 0.075);
    }
  }
  lettering(b, sign);

  // Recessed gallery seen beyond the return. Spandrels hide the slab ends.
  b.box('plaster:#494b3c', 14.9, 0, -22.2, 17.2, 24.9, 0.3);
  b.box('metal:#18282c', 23.48, 0, -18.3, 0.14, 24.9, 7.8);
  for (let floor = 0; floor < 5; floor++) {
    const y = 4.8*floor;
    b.box('concrete:#929571', 14.9, y+4.4, -18.6, 17, 0.4, 7.3);
    b.box('metal:#495655', 14.9, y+4.1, -14.98, 17, 0.88, 0.34);
    b.box('glow:#e9b46b', 14.9, y+4.02, -14.94, 17, 0.06, 0.06);
    for (let i = 0; i < 10; i++) {
      const x = 7.25 + 1.7*i;
      for (const z of (i%2 ? [-17.2] : [-16.1,-19.35])) {
        b.floor(frame, x, z, 0.38, 0.38, y+4.39);
        b.disc('glow:#fbffcf', x, z, y+4.345, 0.142, 0.142, 0.045, 8);
      }
      if (i%3 === 1) b.box('stone:#667058', x, y, -18.4, 0.46, 4.4, 0.56);
      b.box(frame, x, y+0.94, -15.44, 1.7, 0.045, 0.05);
      b.box('glass:#699a8c', x, y, -15.44, 1.66, 0.93, 0.024);
      b.quad('glass:#6c998b', [x-0.85,y,-14.5], [x+0.85,y,-14.5],
        [x+0.85,y+4.8,-14.5], [x-0.85,y+4.8,-14.5]);
    }
  }
  for (let j = 1; j <= 15; j++) b.box(frame, 14.9, 1.6*j, -14.49, 17, 0.052, 0.115);
  for (let j = 0; j <= 10; j++) b.box(frame, 6.4+j*1.7, 0, -14.5, 0.086, 24.8, 0.15);
  b.box(frame, 14.9, 24, -18.42, 17.12, 0.8, 8);
  b.box(lilac, 14.9, 24.74, -14.39, 17.16, 0.06, 0.08);
}
