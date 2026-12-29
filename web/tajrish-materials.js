import * as T from './vendor/three.module.min.js';
import { graphic, mats, lambert } from './scenery.js';

const loader = new T.TextureLoader();
const side = T.DoubleSide;
export function marketMaterials(game) {
  const load = (id, color = true) => {
    const map = loader.load(`/assets/tajrish/${id}.webp`, () => (game.dirty = true));
    if (color) map.colorSpace = T.SRGBColorSpace;
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.anisotropy = 6;
    return map;
  };
  for (const [id, tint, rough, metal] of [
    ['brick', 0xefcca1, 0.97, 0],
    ['flagstone', 0xc6b49b, 0.49, 0.12],
    ['wood', 0xe8a977, 0.75, 0.05],
    ['ribs', 0xaeb8af, 0.89, 0.35],
    ['pavers', 0xffffff, 0.91, 0],
    ['slab', 0xece1cb, 0.72, 0.03],
  ]) {
    const map = load(id);
    mats['taj' + id] = new T.MeshStandardMaterial({
      map,
      side,
      color: tint,
      roughness: rough,
      metalness: metal,
      normalMap: load(id + '_nor_gl', false),
      roughnessMap: load(id + '_rough', false),
      emissiveMap: map,
      emissive: 0x73543c,
      normalScale: new T.Vector2(0.65, 0.65),
    });
  }
  mats.relief = lambert(0xffeed9, load('relief'));
  mats.tajPhoto = new T.MeshBasicMaterial({ map: load('bazaar'), side, color: 0xe9dfd2 });
  mats.tajCopper = new T.MeshStandardMaterial({
    side,
    roughness: 0.27,
    metalness: 0.67,
    color: 0xdf8952,
    emissive: 0x532608,
  });
  mats.tajFrame = lambert(0x113d32, mats.curb.map, { emissive: 0x08261b });
  mats.tajBlack = lambert(0x211c1a);
  mats.tajGlass = new T.MeshStandardMaterial({
    color: 0x618182,
    metalness: 0.6,
    roughness: 0.19,
    side,
    emissive: 0x202527,
  });
  mats.tajLit = new T.MeshBasicMaterial({ side, color: 0xfff0c4 });
  mats.tajDiscount = lambert(
    0xffffff,
    graphic(320, 170, (c) => {
      c.fillStyle = '#ffe89b';
      c.fillRect(0, 0, 320, 170);
      c.fillStyle = '#8f1010';
      c.font = 'bold 64px Vazir';
      c.textAlign = 'center';
      c.fillText('حراج', 160, 72);
      c.fillText('۳۵٬۰۰۰', 160, 145);
    }),
  );
  mats.tajSky = new T.MeshBasicMaterial({ side, color: 0xfffcf6 });
  mats.tajGlow = new T.MeshBasicMaterial({
    side,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    map: graphic(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      for (const [r, a] of [
        [0, 1],
        [0.08, 0.72],
        [0.17, 0.23],
        [0.5, 0.065],
        [1, 0],
      ])
        g.addColorStop(r, `rgba(255,176,77,${a})`);
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  });
  mats.tajPool = mats.tajGlow.clone();
  mats.tajPool.opacity = 0.56;
  mats.tajShade = mats.shadow.clone();
  mats.tajShade.opacity = 0.95;
  const prices = [
    'انار',
    'پرتقال',
    'لیمو شیرین',
    'خرمالو',
    'سیب زرد',
    'آلو',
    'گردو',
    'پسته',
    'توت خشک',
    'خرما',
    'زعفران',
    'انجیر',
    'خیار',
    'گوجه فرنگی',
    'بادام',
    'به',
  ];
  const names = [
    'میوه‌سرای تجریش',
    'میوه و تره‌بار بهار',
    'میوه‌سرای شمیران',
    'باغ میوه',
    'ادویه‌جات بهار',
    'زعفران خراسان',
    'عطاری شمیران',
    'خشکبار و آجیل تجریش',
    'مسگری بازارچه',
    'ظروف مسی',
    'چرم و کیف',
    'کیف شمیران',
    'خواربار فروشی',
    'ترشیجات سنتی',
    'سفارش رسید',
    'بار رسید',
  ];
  // Four physical sign types share one sheet. Draw at natural glyph width
  // and adapt the surround to each shop rather than scaling the script.
  const lettering = graphic(3072, 640, (c) => {
    for (const [i, name] of names.entries()) {
      c.save();
      c.translate((i % 4) * 768, (i >> 2) * 160);
      c.fillStyle = i >= 14 ? '#f7dfa3' : ['#114631', '#9f2d20', '#255c83', '#372924'][i % 4];
      c.fillRect(0, 0, 768, 160);
      c.strokeStyle = i >= 14 ? '#563624' : '#ecc785';
      c.lineWidth = 3;
      c.strokeRect(17, 9, 734, 142);
      c.fillStyle = i >= 14 ? '#483829' : '#fff1c5';
      c.direction = 'rtl';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      let size = 94;
      do {
        c.font = `bold ${size--}px Vazir`;
      } while (c.measureText(name).width > 684);
      c.fillText(name, 384, 74);
      c.restore();
    }
  });
  mats.enamelShop = new T.MeshStandardMaterial({
    map: lettering,
    side,
    roughness: 0.27,
    metalness: 0.27,
    emissiveMap: lettering,
    emissive: 0x938063,
  });
  mats.acrylicShop = new T.MeshBasicMaterial({ map: lettering, side });
  mats.oldShop = lambert(0xb49580, lettering, { transparent: true, opacity: 0.32, depthWrite: false });
  mats.tajNote = lambert(
    0xffffff,
    graphic(320, 352, (c) => {
      c.fillStyle = '#ffedb9';
      c.fillRect(0, 0, 320, 352);
      c.fillStyle = '#334d70';
      c.font = 'bold 54px Vazir';
      c.textAlign = 'center';
      c.rotate(-0.048);
      c.fillText('بار رسید', 145, 116);
      c.fillText('تحویل از', 145, 199);
      c.fillText('درب پشتی', 145, 269);
      c.strokeStyle = '#b44f31';
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(44, 131);
      c.quadraticCurveTo(133, 124, 238, 137);
      c.stroke();
    }),
  );
  mats.tajTags = new T.MeshBasicMaterial({
    side,
    map: graphic(1024, 640, (c) => {
      for (let i = 0; i < 16; i++) {
        const x = (i % 4) * 256,
          y = (i >> 2) * 160;
        c.fillStyle = ['#fff5cd', '#ebdeb0', '#ffde48', '#fdf7e4'][i % 4];
        c.fillRect(x, y, 256, 160);
        c.strokeStyle = '#8c3429';
        c.lineWidth = 3;
        c.strokeRect(x + 6, y + 6, 244, 148);
        c.textAlign = 'center';
        c.font = 'bold 43px Vazir';
        c.fillStyle = '#192242';
        c.fillText(prices[i], x + 128, y + 64, 225);
        c.fillStyle = '#a92316';
        c.font = 'bold 52px Vazir';
        c.fillText(['۸۵٬۰۰۰', '۱۲۵٬۰۰۰', '۹۰٬۰۰۰', '۱۵۰٬۰۰۰', '۶۸٬۰۰۰'][i % 5], x + 128, y + 128, 225);
      }
    }),
  });
  return (sky) => {
    mats.tajSky.color.set(sky === 'night' ? 0x394263 : sky === 'sunset' ? 0xfbc58a : 0xfffcf6);
  };
}

// Inset every crop by a few texels to keep the neighboring sign out of
// oblique views down the lane. The tag and photo sheets have different grids.
export function photo(b, id, a, t, u, v, reverse = false, key = 'tajPhoto') {
  const rows = key === 'tajPhoto' ? 8 : 4,
    x = (id % 4) / 4,
    y = 1 - ((id >> 2) + 1) / rows;
  const left = x + 0.004,
    right = x + 0.246,
    base = y + 0.004,
    top = y + 1 / rows - 0.004;
  const l = reverse ? right : left,
    r = reverse ? left : right;
  b.quad(key, a, t, u, v);
  b.parts[key].uv.splice(-8, 8, l, base, r, base, r, top, l, top);
}
