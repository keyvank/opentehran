import * as T from './vendor/three.module.min.js';
import { graphic } from './scenery.js';

// All lettering, lenses, glass and wheel faces share a texture. Keeping the
// paint mask separate lets a whole line of differently coloured cars draw in
// one call, without tinting tyres, glass or number plates.
const W = 2048,
  H = 2048;
const tiles = {};
const digits = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
function atlas() {
  return graphic(W, H, (c) => {
    function tile(key, x, y, w, h, paint) {
      tiles[key] = [x + 2, y + 2, w - 4, h - 4];
      c.save();
      c.translate(x, y);
      c.beginPath();
      c.rect(0, 0, w, h);
      c.clip();
      paint(w, h);
      c.restore();
    }
    const fill = (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    const text = (s, x, y, size, color, w, font = 'Inter') => {
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = `bold ${size}px ${font}`;
      c.fillStyle = color;
      c.fillText(s, x, y, w);
    };
    function gradient(h, ...colors) {
      const g = c.createLinearGradient(0, 0, 0, h);
      colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
      return g;
    }
    function circle(x, y, r, color) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, r, 0, 2 * Math.PI);
      c.fill();
    }
    // Sample registrations: white private, yellow ت taxis and ع public buses.
    for (let i = 0; i < 36; i++) {
      const bus = i >= 32, taxi = i >= 16 && !bus;
      const rect = bus
        ? [1792, 1440 + (i - 32) * 56, 256, 56]
        : [(i % 4) * 512, Math.floor(i / 4) * 112, 512, 112];
      tile('plate' + i, ...rect, () => {
        if (bus) c.scale(0.5, 0.5);
        fill('#1d2123', 0, 0, 512, 112);
        fill(taxi || bus ? '#ffc42d' : '#f6f5ee', 5, 5, 502, 102);
        fill('#11459a', 5, 5, 50, 102);
        fill('#209359', 10, 13, 40, 9);
        fill('white', 10, 22, 40, 9);
        fill('#c21b29', 10, 31, 40, 9);
        text('I.R.', 29, 72, 16, 'white', 40);
        text('IRAN', 29, 92, 16, 'white', 40);
        const ink = '#16181d';
        text(digits(14 + ((i * 23) % 81)), 109, 59, 80, ink, 96, 'Vazir');
        text(bus ? 'ع' : taxi ? 'ت' : 'بدسجقلمن'[i % 8], 200, taxi ? 72 : 59, 73, ink, 72, 'Vazir');
        if (taxi) text('TAXI', 200, 24, 20, ink, 65);
        text(digits(138 + ((i * 157) % 849)), 318, 59, 80, ink, 152, 'Vazir');
        fill(ink, 407, 4, 4, 105);
        text('ایران', 460, 24, 32, ink, 76, 'Vazir');
        text(digits([11, 22, 33, 44, 55, 66, 77, 88, 99][i % 9]), 460, 76, 61, ink, 79, 'Vazir');
        for (const x of [65, 397]) circle(x, 57, 4, '#616365');
      });
    }
    for (let style = 0; style < 4; style++) {
      tile('rim' + style, style * 384, 896, 384, 384, () => {
        c.translate(192, 192);
        const steel = gradient(360, '#a4a8aa', '#ecece6', '#bbbcc0', '#6c7278');
        circle(0, 0, 192, '#16171a');
        circle(0, 0, 186, '#c4c6c8');
        circle(0, 0, 178, '#3b3f42');
        circle(0, 0, 170, steel);
        const n = [5, 8, 12, 6][style];
        for (let i = 0; i < n; i++) {
          c.rotate((Math.PI * 2) / n);
          for (const [color, y] of [
            ['#f0eee6', 112],
            ['#646970', 108],
            ['#1b1c20', 104],
          ]) {
            c.fillStyle = color;
            c.beginPath();
            if (!style) {
              c.moveTo(-44, y + 27);
              c.quadraticCurveTo(0, y + 65, 44, y + 27);
              c.quadraticCurveTo(53, y + 19, 10, y - 32);
              c.quadraticCurveTo(0, y - 43, -10, y - 32);
              c.quadraticCurveTo(-52, y + 19, -44, y + 27);
            } else c.ellipse(0, y + 19, style === 2 ? 15 : 24, style === 3 ? 38 : 22, 0, 0, Math.PI * 2);
            c.fill();
          }
        }
        circle(0, 0, 61, '#88898a');
        circle(0, 0, 57, '#bfc1c3');
        for (let i = 0; i < 4; i++) {
          c.rotate(Math.PI / 2);
          circle(0, 46, 12, '#414145');
          circle(0, 46, 7, steel);
        }
        circle(0, 0, 29, '#65686c');
        circle(0, 0, 24, steel);
        text(['S', '♜', '◆', 'Z'][style], 0, 1, 29, '#4e5053', 38);
      });
    }
    // At distance a low-contrast, radially averaged wheel avoids strobing.
    tile('softRim', 1920, 896, 128, 128, () => {
      for (const [r, color] of [
        [64, '#17191b'], [61, '#a8acb1'], [57, '#565857'], [54, '#94989a'],
        [48, '#63666b'], [36, '#868990'], [27, '#b8bab8'], [17, '#8a8b8b'], [9, '#ccd0ca'],
      ]) circle(64, 64, r, color);
    });
    // An occupied windscreen has the same UVs as the empty one, one row up.
    for (const [i, key] of ['screen', 'back', 'window', 'driver'].entries()) {
      tile(key, i * 512, i === 3 ? 1024 : 1280, 512, 256, (w, h) => {
        fill(gradient(h, '#102126', '#48585d', '#2c3740', '#141b20'), 0, 0, w, h);
        for (const x of i === 2 ? [390] : [125, 385]) {
          c.fillStyle = '#0c101599';
          c.beginPath();
          c.roundRect(x - 41, 103, 82, 60, 18);
          c.roundRect(x - 81, 153, 162, 120, 26);
          c.fill();
        }
        if (i === 1) for (let y = 21; y < 255; y += 20) fill('#ad78584a', 0, y, w, 1.3);
        if (i === 0 || i === 3) {
          // Left-hand drive: on the viewer's right when looking at the nose.
          if (i === 3) {
            c.fillStyle = '#10161e';
            c.beginPath();
            c.ellipse(382, 108, 34, 46, -0.06, 0, Math.PI * 2);
            c.ellipse(382, 206, 78, 64, 0, 0, Math.PI * 2);
            c.fill();
            fill('#12171c', 365, 130, 32, 32);
            c.fillStyle = '#51413b';
            c.beginPath();
            c.ellipse(378, 117, 28, 34, -0.1, 0, Math.PI * 2);
            c.fill();
            fill('#29292c', 353, 105, 50, 8);
          }
          c.strokeStyle = '#080c10';
          c.lineWidth = 9;
          c.beginPath();
          c.arc(382, 235, 63, Math.PI, 2 * Math.PI);
          c.stroke();
          fill('#171d24', 0, 207, w, 49);
          fill('#262d30', 24, 9, 148, 29);
          fill('#16191d', 206, 27, 98, 27);
          fill('#16191d', 248, 0, 16, 30);
        }
        fill('#121315', 0, 230, w, 26);
        c.strokeStyle = '#45847d66';
        c.lineWidth = 8;
        c.strokeRect(11, 11, w - 22, h - 22);
        c.strokeStyle = '#101216';
        c.lineWidth = 16;
        c.strokeRect(0, 0, w, h);
      });
    }
    for (const [i, key] of ['head', 'tail', 'indicator', 'reverse'].entries()) {
      tile(key, i * 384, 1536, 384, 160, (w, h) => {
        const red = i === 1;
        const g = red
          ? gradient(h, '#61040c', '#ff3548', '#cd0c24', '#800619', '#480307')
          : gradient(h, '#535459', '#faf5e8', '#92979b', '#fffdf1', '#bbbdb8', '#3a393b');
        fill(g, 0, 0, w, h);
        for (const x of [100, 265]) {
          const bulb = c.createRadialGradient(x, 78, 3, x, 78, 77);
          bulb.addColorStop(0, red ? '#ff7562' : '#fff');
          bulb.addColorStop(0.4, red ? '#fb1b2a' : '#ffffff81');
          bulb.addColorStop(0.88, '#31162049');
          bulb.addColorStop(1, '#36212400');
          circle(x, 78, 77, bulb);
        }
        for (let x = 0; x < w; x += 5) fill('#16091038', x, 0, 1, h);
        for (let y = 0; y < h; y += 7) fill('#fff2', 0, y, w, 2);
        if (i === 2) fill('#ff8703cc', 0, 0, w, h);
        c.strokeStyle = '#15171b';
        c.lineWidth = 11;
        c.strokeRect(0, 0, w, h);
      });
    }
    tile('stripe', 0, 1696, 1536, 64, () => {
      fill('#ffcc26', 0, 0, 1536, 64);
      for (let j = 0; j < 72; j++)
        for (let r = 0; r < 3; r++) if ((j + r) % 2) fill('#201e1e', j * 21.34, r * 21.34, 22, 22);
    });
    // Solid panels sample a single white texel. Narrow strips should never
    // pull the colours of adjacent atlas tiles into a distant car's paint.
    fill('#fff', 1536, 896, 64, 128);
    tiles.white = [1568, 960, 0, 0];
    for (let i = 0; i < 2; i++) {
      tile('salon' + i, 1600 + i * 160, 896, 160, 128, (w, h) => {
        fill(gradient(h, '#202d30', '#847c61', '#42535a', '#172029'), 0, 0, w, h);
        fill('#d4cda9', 5, 6, 150, 4);
        fill('#b59b4f', i ? 111 : 74, 10, 4, h);
        for (const x of [26, 82, 133]) {
          fill('#564828', x, 11, 3, 13);
          c.strokeStyle = '#ad9359';
          c.lineWidth = 3;
          c.beginPath();
          c.arc(x + 1, 30, 7, 0, Math.PI * 2);
          c.stroke();
        }
        for (const [x, y] of i ? [[32, 87], [79, 49], [132, 79]] : [[52, 75], [115, 81]]) {
          circle(x, y, 13, '#141d21');
          c.fillStyle = '#172328';
          c.beginPath();
          c.roundRect(x - 24, y + 10, 48, 74, 14);
          c.fill();
        }
        fill('#19262a', 0, 112, w, 16);
      });
    }
    tile('taxi', 1536, 1280, 512, 160, (w, h) => {
      fill('#ffecb6', 0, 0, w, h);
      text('تاکسی', 132, 79, 112, '#1c1d1b', 225, 'Vazir');
      text('TAXI', 381, 80, 94, '#1c1d1b', 221);
    });
    tile('city', 1536, 1440, 256, 256, (w, h) => {
      fill('#fcc52b', 0, 0, w, h);
      c.strokeStyle = '#6c5927';
      c.lineWidth = 8;
      c.beginPath();
      c.arc(128, 128, 119, 0, Math.PI * 2);
      c.stroke();
      text('تاکسیرانی', 128, 80, 42, '#584927', 184, 'Vazir');
      text('تهران', 128, 134, 46, '#584927', 152, 'Vazir');
      text('TAXI', 128, 187, 39, '#584927', 137);
    });
    // Lines 1 and 10 serve the east-west and Ashrafi median busways.
    const destinations = ['پایانه آزادی', 'چهارراه تهرانپارس', 'پایانه آزادی', 'علوم و تحقیقات'];
    destinations.forEach((name, i) => {
      tile(i ? 'route' + i : 'route', (i % 2) * 512, 1760 + (i >> 1) * 72, 512, 72, (w, h) => {
        fill('#101417', 0, 0, w, h);
        text(i < 2 ? '۱' : '۱۰', 47, 36, 57, '#ffac28', 72, 'Vazir');
        fill('#da8525', 91, 11, 3, 50);
        text(name, 301, 36, 52, '#ffbe3e', 380, 'Vazir');
        for (let x = 0; x < w; x += 4) fill('#10141766', x, 0, 1, h);
        for (let y = 0; y < h; y += 4) fill('#10141755', 0, y, w, 1);
      });
    });
    tile('brt', 1536, 1696, 512, 64, (w, h) => {
      fill('#781516', 0, 0, w, h);
      text('BRT', 85, 32, 55, '#fff3de', 146);
      text('اتوبوس تندرو', 333, 30, 47, '#fff3de', 299, 'Vazir');
    });
    tile('bus', 1024, 1760, 1024, 144, (w, h) => {
      fill('#ededdd', 0, 0, w, h);
      text('شرکت واحد اتوبوسرانی تهران', 512, 72, 94, '#323836', 926, 'Vazir');
    });
    for (const [i, name] of ['SAIPA', 'PEUGEOT', '206', '405 GLX', 'SAMAND', 'ZAMYAD'].entries())
      tile(name, i * 320, 1904, 320, 144, (w, h) => {
        fill('#292a2d', 0, 0, w, h);
        text(name, 160, 74, 112, '#e1e0db', 302);
      });
  });
}

// Role in finish.w, shared across every LOD. Non-instanced player cars still
// take the brake intensity from their own clone of the material.
const roles = {
  head: 2, indicator: 3, reverse: 3, taxi: 4, route: 5, plate0: 6, plate16: 6,
  plate32: 7, screen: 8, salon0: 14, salon1: 14,
};
function finish(map) {
  const m = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    vertexColors: true,
    map,
    emissive: 0xc40501,
    emissiveIntensity: 0.23,
  });
  m.onBeforeCompile = (shader) => {
    shader.vertexShader =
      `
      attribute vec4 finish;
      varying vec3 vSurface;
      varying vec3 vGlow;
      #ifdef USE_INSTANCING
        // Registration + turn bank, running lights, brake pressure, rim angle.
        // A scalar plate (Tajrish) also works: absent y and z default to zero.
        attribute vec4 plate;
      #endif
    ` +
      shader.vertexShader.replace(
        '#include <color_vertex>',
        `
      vSurface=vec3(finish.yz,0.);
      vGlow=vec3(0.);
      vColor=color;
      #ifdef USE_INSTANCING_COLOR
        if(finish.x>0.) {
          float dust=(1.-smoothstep(.16,.68,position.y))*mod(plate.x,8.)*.022;
          vColor*=mix(instanceColor,vec3(.29,.23,.17),dust);
          vSurface.x+=dust;
        }
        if(finish.w>0.) {
          float reg=mod(plate.x,16.);
          float lamps=plate.y;
          if(finish.w==1.) {
            vGlow=vec3(.88,.07,.03)*lamps+vec3(3.8,.52,.16)*plate.z;
          } else if(finish.w==2.) {
            vGlow=mix(vec3(2.8,1.95,1.14),vec3(2.45,2.38,2.15),mod(reg,3.)*.5)*lamps;
          } else if(finish.w==3.) {
            if(floor(plate.x/16.)*position.x>0.) vGlow=vec3(5.,1.4,.02);
          } else if(finish.w==4.) {
            vGlow=vec3(1.,.89,.55)*lamps;
          } else if(finish.w==5.) {
            vMapUv+=vec2(mod(reg,2.)*512.,-floor(mod(reg,4.)*.5)*72.)/2048.;
            if(lamps>0.) vGlow=vec3(1.45,1.04,.5);
            else vColor*=.12;
          } else if(finish.w==6. || finish.w==7.) {
            if(finish.w==6.) vMapUv+=vec2(mod(reg,4.)*512.,-floor(reg/4.)*112.)/2048.;
            else vMapUv.y-=floor(reg/4.)*56./2048.;
            if(position.z>0.) vGlow=vec3(.47,.44,.38)*lamps;
          } else if(finish.w==8. && lamps>0. && position.z<0.) {
            if(position.z < -5.) vMapUv.x=.25-vMapUv.x;
            vMapUv+=vec2(1536.,256.)/2048.;
          } else if(finish.w==9.) {
            vGlow=vec3(7.,.5,.1)*plate.z;
          } else if(finish.w==14.) {
            if(lamps>0.) vGlow=vec3(1.,.92,.76)*lamps;
            else vColor*=.13;
          } else if(finish.w>=10. && lamps>0.) {
            vec2 hub=vec2(192.+384.*(finish.w-10.),960.)/2048.;
            float c=cos(plate.w), s=sin(plate.w);
            vMapUv=hub+mat2(c,-s,s,c)*(vMapUv-hub);
          }
        }
      #else
        if(finish.w==1.) vSurface.z=1.;
      #endif
    `,
      );
    shader.fragmentShader =
      'varying vec3 vSurface;\nvarying vec3 vGlow;\n' +
      shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vSurface.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vSurface.y;')
        .replace('#include <emissivemap_fragment>', `
          totalEmissiveRadiance=totalEmissiveRadiance*vSurface.z*diffuseColor.r+vGlow*diffuseColor.rgb;
        `);
  };
  return m;
}

// A finish is [sRGB tint, takes body colour, roughness, metalness, surface role].
export const paint = [0xffffff, 1, 0.2, 0.29, 0],
  rubber = [0x19191c, 0, 0.81, 0.04, 0],
  plastic = [0x2d3034, 0, 0.5, 0.13, 0],
  dark = [0x101014, 0, 0.72, 0, 0],
  chrome = [0xbec4ca, 0, 0.23, 0.7, 0],
  glass = [0xffffff, 0, 0.08, 0.51, 0],
  enamel = [0xffffff, 0, 0.49, 0.08, 0],
  lens = [0xffffff, 0, 0.21, 0.23, 0],
  stop = [0xffffff, 0, 0.2, 0.17, 1];

export class Panels {
  pos = [];
  idx = [];
  uv = [];
  color = [];
  coating = [];
  // Parametric patches share normals within a panel but not across creases.
  patch(style, cols, rows, point, tile = 'white') {
    const base = this.pos.length / 3,
      rgb = new T.Color(style[0]);
    const [x, y, w, h] = tiles[tile];
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const u = i / cols,
          v = j / rows;
        this.pos.push(...point(u, v, i, j));
        this.uv.push((x + w * u) / W, 1 - (y + h * (1 - v)) / H);
        this.color.push(rgb.r, rgb.g, rgb.b);
        this.coating.push(style[1], style[2], style[3], roles[tile] ?? style[4]);
        if (i && j) {
          const d = base + j * (cols + 1) + i;
          this.idx.push(d - cols - 2, d - cols - 1, d, d - cols - 2, d, d - 1);
        }
      }
  }
  quad(style, a, b, c, d, tile) {
    const p = [a, b, d, c];
    this.patch(style, 1, 1, (_, __, i, j) => p[j * 2 + i], tile);
  }
  box(style, x, y, z, w, h, d) {
    const p = (u, v, t) => [x + u * w * 0.5, y + v * h * 0.5, z + t * d * 0.5];
    for (const s of [-1, 1]) {
      this.quad(style, p(-1, -1, s), p(1, -1, s), p(1, 1, s), p(-1, 1, s));
      this.quad(style, p(s, -1, -1), p(s, -1, 1), p(s, 1, 1), p(s, 1, -1));
      this.quad(style, p(-1, s, -1), p(1, s, -1), p(1, s, 1), p(-1, s, 1));
    }
  }
  oval(style, x, y, z, w, h, d) {
    this.patch(style, 12, 6, (u, v) => {
      const a = u * Math.PI * 2,
        b = (v - 0.5) * Math.PI;
      return [x + w * Math.cos(a) * Math.cos(b), y + h * Math.sin(b), z + d * Math.sin(a) * Math.cos(b)];
    });
  }
  geometry(tint) {
    const g = new T.BufferGeometry();
    g.setIndex(this.idx);
    for (const [key, data, n] of [
      ['position', this.pos, 3],
      ['uv', this.uv, 2],
      ['color', this.color, 3],
      ['finish', this.coating, 4],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(data, n));
    if (tint) {
      const { color } = g.attributes,
        rgb = new T.Color(tint);
      for (let i = 0; i < color.count; i++)
        if (this.coating[i * 4]) color.setXYZ(i, rgb.r, rgb.g, rgb.b);
    }
    g.computeVertexNormals();
    return g;
  }
}

export function wheel(b, r, style, detail, x = 0, y = 0, z = 0, side = 1) {
  const n = detail ? 28 : 10;
  const edge = (u, a, d) => [
    x + side * d * r,
    y + Math.sin(u * 2 * Math.PI) * a * r,
    z + Math.cos(u * 2 * Math.PI) * a * r,
  ];
  const section = detail
    ? [
        [0.68, -0.31],
        [0.92, -0.31],
        [1, -0.23],
        [1, 0.23],
        [0.96, 0.29],
        [0.83, 0.32],
        [0.71, 0.31],
        [0.66, 0.27],
      ]
    : [
        [1, -0.28],
        [1, 0.28],
        [0.67, 0.29],
      ];
  b.patch(rubber, n, section.length - 1, (u, v, i, j) => edge(u, ...section[j]));
  if (detail)
    for (const d of [-0.14, 0, 0.14]) b.patch(dark, n, 1, (u, v) => edge(u, 1.003, d + 0.023 * v));
  // Radial UVs keep the metal disc circular without transparent edges.
  const start = b.uv.length;
  const disc = detail ? [0xffffff, 0, 0.39, 0.19, 10 + style] : enamel;
  b.patch(disc, n, 1, (u, v) => edge(u, 0.68 * v, detail ? 0.33 - 0.055 * v : 0.29));
  const [a, t, w, h] = tiles[detail ? 'rim' + style : 'softRim'];
  for (let j = 0; j < 2; j++)
    for (let i = 0; i <= n; i++) {
      const k = start + (j * (n + 1) + i) * 2,
        angle = (i / n) * Math.PI * 2;
      b.uv[k] = (a + w * 0.5 * (1 + j * Math.cos(angle))) / W;
      b.uv[k + 1] = 1 - (t + h * 0.5 * (1 - j * Math.sin(angle))) / H;
    }
}

export function motorPool() {
  const material = finish(atlas());
  // daylight.js binds the window-height reflection probe for each sky.
  material.envMapIntensity = 1.16;
  const shadow = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    map: graphic(128, 256, (c) => {
      c.fillStyle = '#0c0910df';
      c.filter = 'blur(8px)';
      c.fillRect(18, 34, 92, 188);
      c.filter = 'blur(3px)';
      for (const x of [17, 99]) for (const y of [63, 179]) c.fillRect(x, y, 13, 14);
    }),
  });
  return { material, shadow };
}
