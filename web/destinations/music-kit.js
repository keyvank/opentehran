import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { X, Z, angle, world } from './music-plan.js';

const captions = {
  museum: ['موزه موسیقی ایران', 'MUSIC MUSEUM OF IRAN'],
  strings: ['سازهای زهی', 'STRING INSTRUMENTS'],
  drums: ['سازهای کوبه‌ای', 'PERCUSSION'],
  sound: ['آرشیو گلشن ابراهیمی', 'GOLSHAN EBRAHIMI ARCHIVE'],
  tar: ['تار', 'TAR   /   Double-bowl lute'],
  setar: ['سه‌تار', 'SETAR   /   Long-necked lute'],
  fiddle: ['کمانچه', 'KAMANCHEH   /   Spike fiddle'],
  oud: ['عود', 'OUD   /   Fretless lute'],
  santur: ['سنتور', 'SANTUR   /   Hammered dulcimer'],
  ney: ['نی', 'NEY   /   Reed flute'],
  sorna: ['سرنا', 'SORNA   /   Double reed'],
  daf: ['دف', 'DAF   /   Frame drum'],
  tombak: ['تنبک', 'TOMBAK   /   Goblet drum'],
  kettle: ['نقاره', 'NAQQAREH   /   Kettledrums'],
  workshop: ['کارگاه سازسازی', 'INSTRUMENT WORKSHOP'],
  records: ['گرامافون', 'GRAMOPHONE'],
  tape: ['ضبط صوت', 'REEL TO REEL'],
  exit: ['باغ و خروج', 'GARDEN   /   EXIT'],
};
const labels = Object.keys(captions);
const rows = labels.length / 2;
function atlas() {
  return graphic(1024, 128 * rows, ctx => {
    labels.forEach((name, i) => {
      const [fa, en] = captions[name];
      ctx.save();
      ctx.translate(i % 2 * 512, (i >> 1) * 128);
      ctx.fillStyle = i < 4 || name === 'exit' ? '#123834' : '#361e18';
      ctx.fillRect(0, 0, 512, 128);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ce9e5e';
      ctx.strokeRect(9, 9, 494, 110);
      ctx.fillStyle = '#e2b971';
      for (const x of [25, 487]) {
        ctx.save(); ctx.translate(x, 64); ctx.rotate(Math.PI / 4);
        ctx.fillRect(-6, -6, 12, 12); ctx.restore();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff6db';
      ctx.font = 'bold 51px Vazir, sans-serif';
      ctx.direction = 'rtl';
      ctx.fillText(fa, 256, 45, 431);
      ctx.fillStyle = '#ffd696';
      ctx.font = '600 31px Inter, sans-serif';
      ctx.direction = 'ltr';
      ctx.fillText(en, 256, 94, 433);
      ctx.restore();
    });
  });
}

// Travertine courses, parquet boards and slatted wooden shutters. The
// variation is deterministic, including when streaming the building again.
function grain(wood) {
  return graphic(512, 512, ctx => {
    const w = wood ? 256 : 128, h = wood ? 32 : 64;
    ctx.fillStyle = wood ? '#3d2019' : '#bdaa92';
    ctx.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 512 / h; j++) for (let i = -1; i < 512 / w; i++) {
      const x = w * (i + (j % 2) / 2), y = j * h;
      ctx.fillStyle = (wood ? ['#874728', '#904b2a', '#a8603c', '#9c5435'] :
        ['#ebdac3', '#eedfc9', '#f2e3cc', '#efdec7'])[(i * 3 + j * 7 + 4) % 4];
      ctx.fillRect(x, y, w - 1, h - 1);
      for (let k = 0; k < h; k++) {
        const t = i * 19 + j * 41 + k * 7;
        ctx.fillStyle = k % 3 ? (wood ? '#43160520' : '#55321208') : '#fff3d718';
        ctx.fillRect(x + w * (0.25 + 0.25 * Math.sin(t)), y + k, w * (0.3 + 0.18 * Math.cos(t)), 1);
      }
    }
  });
}
function shutter() {
  return graphic(192, 384, ctx => {
    ctx.fillStyle = '#542616'; ctx.fillRect(0, 0, 192, 384);
    for (const x of [8, 102]) {
      ctx.fillStyle = '#241a17'; ctx.fillRect(x, 8, 82, 368);
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = '#87482d'; ctx.fillRect(x, i * 10 + 12, 82, 7);
        ctx.fillStyle = '#c18456'; ctx.fillRect(x, i * 10 + 11, 82, 2);
      }
      ctx.fillStyle = '#bc7c55'; ctx.fillRect(x - 4, 6, 2, 372);
    }
  });
}

const palette = {
  cream: 0xf6e3c2, chalk: 0xfff4dd, biscuit: 0xcfad83, stone: 0xc3b09a, shade: 0x796044,
  jade: 0x1a635e, patina: 0x48716d, iron: 0x242729, charcoal: 0x342c28, ink: 0x160f10,
  walnut: 0x67311d, mulberry: 0x9c4a26, cedar: 0xc4773e, maple: 0xedb56c, oxblood: 0x491e1b,
  ivory: 0xffedbe, copper: 0xb77943, brass: 0xe7ab57, gold: 0xffda87, silver: 0xd5d3c7,
  red: 0xce3026, ruby: 0x8e1215, velvet: 0x293f3a, parchment: 0xe5cc97, khaki: 0xaf915c,
  rose: 0xe8435a, lemon: 0xffcf54, moss: 0x345e35, leaf: 0x568336, lime: 0x8ea447,
};
const tints = Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, new T.Color(v).toArray()]));

export function finishes() {
  const both = { side: T.DoubleSide };
  const colors = { ...both, vertexColors: true };
  const amber = graphic(256, 256, ctx => {
    const g = ctx.createRadialGradient(128, 45, 7, 128, 100, 189);
    g.addColorStop(0, '#ffeb9e'); g.addColorStop(0.52, '#c29150'); g.addColorStop(1, '#573118');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  });
  const m = {
    outside: lambert(0xffffff, null, colors), inside: lambert(0xffffff, null, colors),
    ashlar: lambert(0xffffff, grain(false)), shutter: lambert(0xffffff, shutter()),
    parquet: lambert(0xffffff, grain(true)),
    pane: new T.MeshStandardMaterial({ ...both, color: 0x658583, metalness: 0.2, roughness: 0.27 }),
    label: new T.MeshBasicMaterial({ ...both, map: atlas() }),
    amber: new T.MeshBasicMaterial({ ...both, map: amber }),
    glint: new T.MeshBasicMaterial({ ...both, color: 0xffe6ac }),
    glass: new T.MeshBasicMaterial({ ...both, color: 0xbfebe4, transparent: true, opacity: 0.079, depthWrite: false }),
    grass: mats.grass, paving: mats.porcelain, shadow: mats.shadow,
    lampPool: mats.lampPool, water: mats.poolTile,
  };
  let sky;
  m.light = key => {
    if (sky === key) return;
    sky = key;
    const night = key === 'night', dusk = key === 'sunset';
    m.ashlar.emissive.setHex(night ? 0x362517 : dusk ? 0x180f08 : 0);
    m.shutter.emissive.setHex(night ? 0x311609 : 0);
    m.pane.emissive.setHex(night ? 0xedac54 : dusk ? 0x915933 : 0x112427);
    m.inside.color.setRGB(...(night ? [6.8, 5, 3.2] : dusk ? [2.4, 2.1, 1.65] : [1.86, 1.7, 1.44]));
    m.outside.color.setScalar(night ? 2 : 1.09);
    m.parquet.emissive.setHex(night ? 0x331809 : 0x1b0c05);
    m.amber.color.setScalar(night ? 0.65 : 0.8);
  };
  return m;
}

// Bake local frames into a Plaza; even the small inlaid pieces of the
// instruments go into the one vertex-colour batch, not separate meshes.
export class Museum extends Plaza {
  constructor(interior = false) {
    super({});
    this.solidKey = interior ? 'inside' : 'outside';
    this.datum = height(X, Z);
    this.frame = new T.Matrix4();
  }
  base(x, z) { return height(...world(x, z)) - this.datum; }
  at(x, y, z, yaw, draw, roll = 0, tilt = 0, scale = 1) {
    const parent = this.frame;
    const local = new T.Matrix4().makeRotationFromEuler(new T.Euler(tilt, yaw, roll, 'YXZ'));
    local.scale(new T.Vector3(scale, scale, scale)).setPosition(x, y, z);
    this.frame = parent.clone().multiply(local);
    draw();
    this.frame = parent;
  }
  point([x, y, z]) {
    const m = this.frame.elements;
    return [x * m[0] + y * m[4] + z * m[8] + m[12],
      x * m[1] + y * m[5] + z * m[9] + m[13], x * m[2] + y * m[6] + z * m[10] + m[14]];
  }
  quad(key, a, b, c, d, ...uv) {
    const rgb = tints[key], name = rgb ? this.solidKey : key;
    super.quad(name, this.point(a), this.point(b), this.point(c), this.point(d), ...uv);
    if (rgb) (this.parts[name].tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
  }
  disc(key, x, z, y, a, b, h, n = 20) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  // Draw a front-facing ellipse including its rim, e.g. drum skins.
  oval(key, x, y, z, rx, ry, depth = 0.012, n = 20) {
    this.at(x, y, z, 0, () => this.disc(key, 0, 0, 0, rx, ry, depth, n), 0, Math.PI / 2);
  }
  sign(id, x, y, z, w, h = w * 0.25) {
    const i = labels.indexOf(id);
    this.wall('label', [x - w / 2, z], [x + w / 2, z], y, h);
    const a = i % 2 * 0.5 + 0.003, b = 1 - (i >> 1) / rows - 0.003;
    const t = b - 1 / rows + 0.006;
    this.parts.label.uv.splice(-8, 8, a, t, a + 0.494, t, a + 0.494, b, a, b);
  }
  finish(parent, materials) {
    const grade = new T.Group(), rigid = new T.Group();
    const pavement = ['grass', 'paving', 'lampPool', 'shadow', 'parquet'];
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const draped = pavement.includes(key);
      if (draped) g.rotateY(-angle);
      else g.computeVertexNormals();
      const m = mesh(draped ? grade : rigid, g, materials[key]);
      m.castShadow = key === 'outside' || key === 'ashlar';
    }
    rigid.position.y = this.datum;
    rigid.rotation.y = -angle;
    groundGroup(grade, X, Z, pavement.map(k => materials[k]));
    parent.add(grade, rigid);
    return rigid;
  }
}
