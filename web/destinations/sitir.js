import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { centre, poleOffset, rows } from './sitir-plan.js';
import { dishes } from './sitir-art.js';
import { Market, finishes, lighting, vapour, black, brass, milk, red, steel, timber, both, deck } from './sitir-kit.js';
import { serve, glass } from './sitir-food.js';
import { crowd } from './sitir-people.js';

const gold = 0xffcc66, ice = 0x54b9ff, skyBlue = 0x4182ff;

function cable(b, x, z, endX, endZ, n, cool) {
  const p = i => {
    const t = i / n;
    return [x + (endX - x) * t, 5.79 - 3.78 * t * (1 - t), z + (endZ - z) * t];
  };
  for (let i = 1; i <= n; i++) {
    const a = p(i - 1), v = p(i);
    beam(b, black, a, v, 0.023, 0.027);
    if (i === n) continue;
    const [u, y, w] = v;
    b.box(black, u, y - 0.105, w, 0.043, 0.108, 0.044);
    b.lamp(i % 4 === 0 ? milk : cool ? (i % 2 ? skyBlue : ice) : gold,
      u, y - 0.166, w, 0.091, true);
  }
}

function avenue(b, row) {
  const lo = row.from - 2, hi = row.to + 2;
  const corner = (z, r, h) => [centre(z) + r, h, z];
  // The cross streets keep their own surfaces and painted crossings.
  const strip = (r, d, h, rep) => b.quad('stones', corner(lo, r, h), corner(hi, r, h),
    corner(hi, r + d, h), corner(lo, r + d, h), (hi - lo) / rep, d / rep);
  strip(-4.51, 9.02, 0.057, 4.45);
  for (const k of both) strip(2.98 * k - 0.177, 0.354, 0.063, 2.85);
  for (const [j, z] of row.poles.entries()) {
    const x = centre(z), a = x - poleOffset, d = x + poleOffset;
    for (const u of [a, d]) {
      b.box(black, u, 0, z, 0.18, 0.45, 0.18);
      b.rod(black, [u, 0.45, z], [u, 5.87, z], 0.058, 0.036, 6);
      for (const y of [0.42, 3.76, 5.72]) b.disc(brass, u, z, y, 0.08, 0.08, 0.084);
      b.lamp(gold, u, 5.983, z, 0.162, true);
    }
    cable(b, a, z, d, z, 14, !(j % 2));
    if (j === 0 || j === row.poles.length - 1) {
      const sign = j ? 1 : -1;
      b.turn(x - sign * poleOffset, z, j ? 0 : Math.PI, () => {
        b.box(black, 0, 3.01, 0, 2.144, 0.589, 0.104);
        b.panel('street', 0, 3.302, 0.058, 2.124, 0.563);
      });
    }
    if (row.from === 1181 && j) {
      const last = row.poles[j - 1], k = j % 2 ? 1 : -1;
      cable(b, x + k * poleOffset, z, centre(last) - k * poleOffset, last, 21, false);
    }
  }
}

// Each mat spans just the open joob under that pitch. Its chamfered approach
// and the tables alongside it leave gaps to get back to the pavement.
function mat(b, p) {
  const r = p.w + 0.14, a = -Math.min(1.11, 6.34 - Math.abs(p.x - centre(p.z)));
  const v = Math.abs(p.x - centre(p.z)) - 4.14;
  b.box(timber, 0, -deck, (a + v) / 2, r * 2, deck, v - a);
  b.quad(0xd0995b, [-r, -0.105, v + 0.14], [r, -0.105, v + 0.14], [r, 0, v], [-r, 0, v]);
  b.floor('shadow', 0, 0, r * 2.84, 3.13, 0.007);
  b.floor('lampPool', 0, 1.24, 6.3, 5.64, 0.016);
}

function awning(b, x, width, back, front, top, colour) {
  const n = width > 3 ? 15 : 11;
  for (let i = 0; i < n; i++) {
    const a = x + width * (i / n - 0.5), d = a + width / n;
    const key = i % 2 ? milk : colour;
    b.quad(key, [a, top, back], [d, top, back], [d, top - 0.21, front], [a, top - 0.21, front]);
    b.wall(key, [a, front], [d, front], top - 0.349, 0.142);
    b.quad(key, [a, top - 0.349, front], [d, top - 0.349, front],
      [d - 0.079, top - 0.415, front], [a + 0.079, top - 0.415, front]);
    if (i % 2 === 0) b.lamp(gold, (a + d) / 2, top - 0.457, front - 0.016, 0.041);
  }
  for (const k of both) {
    const u = x + k * width * 0.479;
    b.rod(steel, [u, top - 0.66, back], [u, top - 0.22, front], 0.013, 0.013, 4);
  }
}

function wheel(b, x, z, r, cart) {
  const pt = (i, d, thickness) => [x + Math.sin(i * tau / 12) * d, r + Math.cos(i * tau / 12) * d, z + thickness];
  for (let i = 0; i < 12; i++) {
    const a = pt(i, r, 0.055), c = pt(i + 1, r, 0.055);
    b.quad(black, pt(i, r, -0.055), pt(i + 1, r, -0.055), c, a);
    b.quad(black, a, c, pt(i + 1, r * 0.79, 0.055), pt(i, r * 0.79, 0.055));
    if (!cart) {
      b.quad(steel, pt(i, r * 0.78, 0.051), pt(i + 1, r * 0.78, 0.051),
        pt(i + 1, 0, 0.075), pt(i, 0, 0.075));
    } else if (i % 2) {
      b.rod(brass, [x, r, z + 0.035], pt(i, r * 0.82, 0.056), 0.012, 0.013, 4);
    }
  }
  b.bead(cart ? brass : black, x, r, z + 0.078, 0.076, 0.076, 0.031);
}

function cart(b, id, paint) {
  b.box(paint, 0, 0.331, 0, 2.031, 0.566, 0.863);
  b.box(brass, 0, 0.316, 0, 2.1, 0.041, 0.91);
  b.box(milk, 0, 0.898, 0, 2.19, 0.068, 1.036);
  b.panel(`${id}-menu`, 0, 0.65, 0.439, 1.39, 0.351);
  for (const s of both) {
    wheel(b, s * 0.83, 0.483, 0.295, true);
    b.box(black, 0.879 * s, 0.01, -0.32, 0.054, 0.33, 0.054);
    b.box(brass, s * 0.995, 0.92, -0.246, 0.052, 1.608, 0.052);
    beam(b, brass, [s * 0.995, 2.585, -0.787], [s * 0.995, 2.372, 0.776], 0.041);
  }
  awning(b, 0, 2.46, -0.808, 0.791, 2.591, paint);
  b.box(paint, 0, 2.374, 0.744, 2.298, 0.596, 0.11);
  b.panel(id, 0, 2.672, 0.805, 2.234, 0.558);
}

function stall(b, id, paint) {
  b.box(timber, 0, 0.016, -0.836, 3.41, 2.713, 0.139);
  for (const s of both) {
    b.box(0x653820, s * 1.607, 0, -0.015, 0.17, 2.552, 1.78);
    b.box(paint, s * 1.577, 0, 0.89, 0.247, 2.531, 0.068);
    b.box(milk, s * 1.605, 2.006, 0, 0.237, 0.074, 1.87);
  }
  b.box(paint, 0, 0, 0.59, 3.18, 0.941, 0.58);
  for (let i = -7; i <= 7; i++) b.box(i % 2 ? 0xb77848 : timber, i * 0.192, 0.054, 0.896, 0.184, 0.836, 0.048);
  b.box(milk, 0, 0.942, 0.59, 3.56, 0.065, 0.791);
  b.panel(`${id}-menu`, 0, 0.526, 0.927, 2.235, 0.564);
  b.box(paint, 0, 2.526, 0, 3.646, 0.172, 2.058);
  b.box(black, 0, 2.637, 0.827, 3.284, 0.814, 0.104);
  b.panel(id, 0, 3.049, 0.886, 3.232);
  b.panel('flowers', 0, 1.641, -0.754, 2.996);
  awning(b, 0, 3.741, 0.781, 1.787, 2.645, paint);
  for (const h of [1.315, 1.738]) b.box(0x542a22, 0, h, -0.654, 3.05, 0.053, 0.277);
}

function van(b, id, paint) {
  const glass = 0x244052;
  // Split cab with raked windscreen, handles and chrome bumpers.
  b.box(black, 0, 0.219, 0, 4.922, 0.198, 1.473);
  b.box(paint, 0, 0.361, 0, 5.068, 0.724, 1.764);
  b.box(milk, 0, 1.009, 0, 5.082, 0.11, 1.784);
  b.box(milk, -1.757, 1.107, 0, 1.508, 0.114, 1.745);
  b.box(milk, -1.675, 1.214, 0, 1.291, 0.766, 1.739);
  const cab = (k, h, v) => [-2.496 + h * 0.249, 1.218 + h * 0.714, k * v];
  for (const k of both) {
    b.quad(glass, cab(k, 0, 0.816), cab(k, 1, 0.816),
      cab(k, 1, 0.034), cab(k, 0, 0.034));
    b.quad(glass, cab(k, 0, 0.881), [-1.124, 1.218, k * 0.881],
      [-1.124, 1.934, k * 0.881], cab(k, 1, 0.881));
    b.box(milk, -1.684, 1.198, k * 0.888, 0.058, 0.789, 0.023);
    b.box(steel, -1.238, 1.063, k * 0.903, 0.172, 0.029, 0.027);
    b.box(black, -2.265, 1.293, k * 0.958, 0.148, 0.234, 0.087);
    b.box(steel, 2.55 * k, 0.289, 0, 0.149, 0.149, 1.878);
    b.lamp(milk, -2.554, 0.766, k * 0.65, 0.131);
    b.lamp(red, 2.542, 0.705, k * 0.684, 0.098);
    for (const u of [-1.681, 1.646]) wheel(b, u, k * 0.905, 0.367, false);
  }
  for (let j = 0; j < 5; j++) b.box(black, -2.546, 0.61 + j * 0.051, 0, 0.039, 0.027, 0.748);
  b.box(milk, -2.565, 0.463, 0, 0.036, 0.119, 0.428);
  b.box(milk, -1.631, 1.958, 0, 1.573, 0.139, 1.836);
  // The serving window is open all the way to the back shelves.
  b.box(paint, 0.75, 1.105, -0.84, 3.56, 1.219, 0.101);
  for (const x of [-0.951, 2.449]) b.box(milk, x, 1.107, 0, 0.157, 1.228, 1.791);
  b.box(paint, 0.761, 2.299, 0, 3.741, 0.183, 1.978);
  b.box(milk, 0.761, 2.472, 0, 3.561, 0.073, 1.826);
  b.box(steel, 0.758, 1.106, 0.953, 3.477, 0.054, 0.709);
  b.panel(`${id}-menu`, 0.373, 0.696, 0.889, 1.91);
  b.panel('flowers', 0.749, 1.685, -0.778, 3.179, 0.838);
  b.box(black, 0.756, 2.455, 0.721, 2.97, 0.73, 0.134);
  b.panel(id, 0.756, 2.827, 0.797, 2.899);
  awning(b, 0.763, 3.664, 0.879, 1.787, 2.418, paint);
}

function seating(b, p) {
  const paint = [0x118889, 0xcd3032, 0xe59a26, 0x3c6298][Math.floor(p.z) % 4];
  b.disc(black, 0, 0, 0.017, 0.069, 0.069, 0.713);
  b.disc(timber, 0, 0, 0.733, 0.467, 0.467, 0.061, 12);
  for (const k of both) {
    b.box(paint, k * 0.758, 0.405, 0, 0.413, 0.066, 0.436);
    b.box(paint, k * 0.968, 0.696, 0, 0.053, 0.176, 0.445);
    for (const t of both) {
      b.box(black, k * 0.958, 0, t * 0.179, 0.042, 0.828, 0.041);
      b.box(black, k * 0.607, 0, t * 0.179, 0.042, 0.409, 0.041);
    }
  }
  if (p.z === 1200.9 || p.z === 1053.8) return;
  b.box(milk, 0, 0.79, 0, 0.05, 1.842, 0.05);
  const pt = (i, r, y) => [r * Math.sin(i * tau / 14), y, r * Math.cos(i * tau / 14)];
  for (let i = 0; i < 14; i++) {
    const colour = i % 2 ? paint : milk;
    b.quad(colour, pt(i, 1.249, 2.127), pt(i + 1, 1.249, 2.127), pt(i + 1, 0.035, 2.602), pt(i, 0.035, 2.602));
    b.quad(colour, pt(i, 1.249, 1.982), pt(i + 1, 1.249, 1.982), pt(i + 1, 1.249, 2.127), pt(i, 1.249, 2.127));
  }
  b.bead(brass, 0, 2.643, 0, 0.064);
}

function music(b) {
  for (let j = 0; j < 2; j++) {
    const z = j * 0.853;
    b.tile('rug', [-2.06, 0.009, z], [2.06, 0.009, z], [2.06, 0.009, z - 0.853], [-2.06, 0.009, z - 0.853]);
  }
  for (const s of both) {
    b.box(black, 1.704 * s, 0, 0.122, 0.409, 0.706, 0.392);
    for (const h of [0.238, 0.542]) b.bead(0x596573, 1.704 * s, h, 0.319, h / 4 + 0.044, h / 4 + 0.044, 0.038);
    b.box(timber, s * 1.268, 0, -0.588, 0.056, 2.716, 0.056);
  }
  b.box(black, 0, 2.145, -0.587, 2.658, 0.672, 0.069);
  b.panel('music', 0, 2.481, -0.547, 2.624);
  b.disc(black, -1.155, 0.39, 0.012, 0.148, 0.148, 0.037);
  b.rod(steel, [-1.155, 0.051, 0.39], [-1.155, 1.339, 0.39], 0.019);
  b.rod(black, [-1.193, 1.292, 0.39], [-0.803, 1.493, 0.284], 0.024);
  b.bead(black, -0.801, 1.491, 0.276, 0.066, 0.047, 0.048);
  b.disc(black, 0, 0.602, 0.016, 0.619, 0.153, 0.068, 12);
  b.disc(0x9c3542, 0, 0.602, 0.084, 0.589, 0.131, 0.004, 12);
  for (let i = 0; i < 8; i++) b.box(i % 3 ? 0x9dc692 : milk, Math.sin(i * 5) * 0.36, 0.093 + i * 0.004, 0.605 + Math.sin(i * 4) * 0.065, 0.148, 0.004, 0.061);
}

function photo(b) {
  b.box(black, 0, 0, 0, 4.431, 0.431, 0.534);
  b.box(0x12525c, 0, 0.407, 0, 4.362, 1.389, 0.192);
  b.panel('photo', 0, 1.118, 0.103, 4.171, 1.138);
  for (const k of both) for (let i = -9; i <= 9; i++) {
    b.lamp(k < 0 && i < -2 ? red : gold, i * 0.223, 1.118 + k * 0.636, 0.108, 0.039, !(i % 3));
  }
}

function pitch(b, p, detail, lean) {
  const { x, z, side, type, dish } = p;
  b.at(x, z, -side * Math.PI / 2);
  if (detail) {
    if (type === 'table') for (const k of both) glass(b, k * 0.256, 0.107, 0.796);
    if (dish) {
      const van = type === 'van', cart = type === 'cart';
      b.turn(van ? 0.734 : 0, van ? 1.019 : cart ? 0.103 : 0.621, 0, () => serve(b, dish),
        van ? 1.164 : cart ? 0.968 : 1.009);
      if (!cart) for (const k of both) for (let i = 0; i < 3; i++) {
        const px = (van ? 0.739 : 0) + k * (0.983 + i * 0.146), pz = van ? 0.916 : 0.608;
        const h = van ? 1.161 : 1.008;
        b.lathe([red, brass, 0x207450][i], px, pz, h, [[0.055, 0], [0.059, 0.153], [0.017, 0.244]], 6);
        b.disc(milk, px, pz, h + 0.244, 0.019, 0.019, 0.031, 6);
      }
    }
    crowd(b, p, lean);
    return;
  }
  mat(b, p);
  if (type === 'table') seating(b, p);
  else if (type === 'band') music(b);
  else if (type === 'sign') photo(b);
  else ({ cart, stall, van })[type](b, dish, dishes[dish][0]);
}

export function build(game) {
  const lean = game.software || globalThis.innerWidth < 710;
  // Split the two longest rows at a break in the stalls. From an end of
  // the block we can see the lights but don't need all the far diners.
  const pockets = rows.map(row => {
    const groups = row.to - row.from > 50
      ? [row.items.filter(p => p.z < row.from + 31), row.items.filter(p => p.z >= row.from + 31)]
      : [row.items];
    return { row, sections: groups.map(items => ({
      items, from: Math.min(...items.map(p => p.z)), to: Math.max(...items.map(p => p.z)),
    })) };
  });
  let materials, sky;
  return (x, z, timeMs) => {
    let active = false;
    const dx = x - centre(z), t = timeMs * 0.001;
    for (const pocket of pockets) {
      const { row } = pocket;
      const distance = Math.hypot(dx, Math.max(0, row.from - z, z - row.to));
      const near = distance < (lean ? 87 : 130);
      if (near && !pocket.group) {
        materials ??= finishes();
        const b = new Market();
        avenue(b, row);
        for (const p of row.items) pitch(b, p, false, lean);
        pocket.group = b.finish(game.scene, materials);
      }
      if (!pocket.group) continue;
      pocket.group.visible = near;
      if (!near) continue;
      if (sky !== game.scene.userData.sky) {
        sky = game.scene.userData.sky;
        lighting(materials, sky);
      }
      for (const section of pocket.sections) {
        const close = Math.hypot(dx, Math.max(0, section.from - z, z - section.to)) < (lean ? 27 : 45);
        if (close && !section.group) {
          const b = new Market();
          for (const p of section.items) pitch(b, p, true, lean);
          section.group = b.finish(pocket.group, materials);
          section.animate = vapour(section.group, materials.steam, b.kettles);
        }
        if (section.group) section.group.visible = close;
        if (close) {
          materials.dial.value = t;
          section.animate?.(t);
          active = true;
        }
      }
    }
    return active;
  };
}
