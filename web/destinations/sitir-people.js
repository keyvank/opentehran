import { black, brass, milk, red, timber, both } from './sitir-kit.js';

const coats = [0x005669, 0x30405e, 0xe7a454, 0x76485c, 0x9d293e, 0x2a766e,
  0x525364, 0x285e98, 0xdcd1aa, 0x384950, 0x683640, 0x59866c];
const scarves = [0xe29b62, 0x241e30, 0x962848, 0x277887, 0xd6c6bf, 0x494065];
const skin = [0xd28f64, 0xeeaf83, 0xb8764e, 0xe3a16f, 0xd09467];
const hair = 0x322027;

function instrument(b, tar) {
  if (tar) {
    // Two joined soundboxes, skin faces and the long fretted neck of a tar.
    for (const [x, r] of [[-0.18, 0.15], [0.015, 0.113]]) {
      b.bead(timber, x, 1.109 + x * 0.2, 0.236, r, r, 0.1, 9);
      b.bead(0xf5d496, x, 1.109 + x * 0.2, 0.327, r * 0.81, r * 0.8, 0.015);
    }
    b.rod(0x513028, [0.02, 1.119, 0.278], [0.72, 1.423, 0.278], 0.036, 0.026);
    for (let i = 0; i < 11; i++) {
      const x = 0.14 + i * 0.05, y = 1.11 + 0.43 * x;
      b.rod(milk, [x, y + 0.03, 0.31], [x + 0.02, y - 0.023, 0.31], 0.004, 0.004, 4);
    }
    b.box(hair, 0.746, 1.39, 0.282, 0.131, 0.078, 0.062);
    for (const s of both) {
      b.rod(milk, [-0.203, 1.03 + s * 0.008, 0.34], [0.742, 1.424 + s * 0.008, 0.316], 0.003, 0.003, 4);
      b.box(brass, 0.75 + s * 0.026, 1.364, 0.282, 0.019, 0.127, 0.023);
    }
  } else {
    // Circular daf viewed upright rather than a horizontal drum.
    for (let i = 0; i < 20; i++) {
      const pt = (j, r, z) => [-0.04 + r * Math.cos(j * Math.PI / 10),
        1.15 + r * Math.sin(j * Math.PI / 10), z];
      b.quad(timber, pt(i, 0.286, 0.22), pt(i + 1, 0.286, 0.22),
        pt(i + 1, 0.286, 0.313), pt(i, 0.286, 0.313));
      for (const [r, d, colour] of [[0.286, 0.26, brass], [0.26, 0, 0xf3d6a5]])
        b.quad(colour, pt(i, r, 0.313), pt(i + 1, r, 0.313), pt(i + 1, d, 0.313), pt(i, d, 0.313));
    }
  }
}

function guest(b, x, z, angle, seed, pose = 'chat', lift = 0) {
  const sit = pose === 'sit', cook = pose === 'cook', player = pose === 'tar' || pose === 'daf';
  const scarf = seed % 2, fabric = scarves[(seed >> 1) % scarves.length];
  const face = skin[seed % skin.length], coat = cook ? milk : coats[seed % coats.length];
  const hip = sit ? 0.49 : 0.85 + 0.035 * (seed % 4);
  const neck = hip + 0.567, eye = neck + 0.161;
  b.turn(x, z, angle, () => {
    const { c, s } = b.frame;
    b.layer = 'people';
    const sway = player ? 0.025 : 0.014 + 0.002 * (seed % 7);
    b.dx = c * sway; b.dz = -s * sway;
    b.phase = seed; b.tempo = player ? 3.4 : 1.1 + (seed % 5) * 0.22;
    const jeans = seed % 3 ? 0x2d3e56 : 0x393136;
    for (const k of both) {
      const foot = 0.111 * k, v = sit ? 0.329 : k * 0.056;
      b.box(black, foot, 0, v + 0.04, 0.137, 0.09, 0.241);
      const knee = [foot, 0.427, v];
      b.rod(jeans, [foot, 0.064, v], knee, 0.069, 0.079, 5);
      b.rod(jeans, knee, [k * 0.094, hip, 0], 0.082, 0.107, 5);
    }
    b.lathe(coat, 0, 0, hip, [[0.207, scarf && !sit ? -0.205 : -0.06],
      [0.181, 0.19], [0.217, 0.462], [0.112, 0.565]], 7, 0.64);
    if (cook) {
      b.box(0x293d54, 0, hip - 0.18, 0.128, 0.344, 0.564, 0.03);
      for (const k of both) b.rod(timber, [k * 0.121, hip + 0.31, 0.129],
        [k * 0.105, neck, 0.041], 0.018, 0.018, 4);
      b.box(red, 0, hip + 0.18, 0.149, 0.149, 0.05, 0.012);
    } else if (seed % 3 === 1 && !player && !sit) {
      b.box(timber, 0, hip + 0.045, -0.163, 0.313, 0.398, 0.155);
      b.box(brass, 0, hip + 0.17, -0.249, 0.225, 0.019, 0.028);
    }
    b.rod(face, [0, neck - 0.06, 0], [0, eye, 0], 0.071, 0.066, 6);
    b.lathe(face, 0, 0.019, eye, [[0.075, -0.138], [0.122, -0.046],
      [0.124, 0.068], [0.066, 0.131]], 8, 0.93);
    for (const k of both) b.box(hair, k * 0.045, eye, 0.122, 0.025, 0.015, 0.012);
    b.box(face, 0, eye - 0.047, 0.137, 0.029, 0.051, 0.038);
    b.box(0x9e5341, 0, eye - 0.083, 0.12, 0.05, 0.012, 0.008);
    b.bead(scarf ? fabric : hair, 0, eye + 0.091, -0.001, 0.141, 0.089, 0.133, 8);
    b.bead(scarf ? fabric : hair, 0, eye - 0.011, -0.074, 0.134, 0.146, 0.076);
    if (scarf) {
      b.lathe(fabric, 0, 0, neck, [[0.204, -0.063], [0.161, 0.024], [0.137, 0.065]], 7, 0.83);
      for (const k of both) b.rod(fabric, [k * 0.136, neck, 0], [k * 0.112, eye + 0.095, 0], 0.061, 0.033, 5);
    } else if (cook) {
      b.disc(red, 0, 0, eye + 0.097, 0.144, 0.144, 0.069);
      b.box(red, 0, eye + 0.091, 0.128, 0.182, 0.013, 0.152);
    }
    if (player) instrument(b, pose === 'tar');
    for (const k of both) {
      const elbow = [k * 0.27, hip + 0.198, 0.065];
      const hand = [k * 0.17, sit ? 0.851 : cook ? 1.174 : k > 0 ? neck - 0.16 : hip, 0.323];
      if (pose === 'tar') hand.splice(0, 3, ...(k < 0 ? [-0.13, 1.08, 0.37] : [0.325, 1.23, 0.333]));
      if (pose === 'daf') hand.splice(0, 3, ...(k < 0 ? [-0.28, 1.044, 0.313] : [0.017, 1.184, 0.36]));
      if (pose === 'phone' && k > 0) hand[1] = eye - 0.055;
      b.rod(coat, [k * 0.153, neck - 0.112, 0], elbow, 0.084, 0.061, 5);
      if ((player && k === (pose === 'tar' ? -1 : 1)) || (cook && k === 1)) {
        b.dx = (player ? 0.12 : 0.062) * (pose === 'daf' ? s : c);
        b.dz = (player ? 0.12 : 0.062) * (pose === 'daf' ? c : -s);
        b.tempo = player ? 10.2 : 2.96;
      }
      b.rod(coat, elbow, hand, 0.064, 0.043, 5);
      b.bead(face, ...hand, 0.061, 0.066);
      if (k > 0 && pose === 'phone') b.box(black, 0.17, hand[1], 0.34, 0.087, 0.16, 0.024);
      if (k > 0 && pose === 'chat') b.disc(milk, 0.17, 0.38, hand[1] - 0.04, 0.053, 0.053, 0.128, 6);
      b.dx = c * sway; b.dz = -s * sway;
      b.tempo = player ? 3.4 : 1.1 + (seed % 5) * 0.22;
    }
    b.layer = null;
    if (!cook && !sit) b.floor('shadow', 0, 0, 0.97, 0.69, 0.018);
  }, lift);
}

export function crowd(b, p, lean) {
  const seed = Math.floor(p.z * 7) + p.side, { type } = p;
  if (type === 'table') {
    guest(b, -0.758, 0, 1.48, seed, 'sit');
    if (seed % 3) guest(b, 0.758, 0, -1.48, seed + 5, 'sit');
  } else if (type === 'band') {
    guest(b, -0.692, -0.09, -0.12, 16, 'tar');
    guest(b, 0.601, 0, 0.27, 29, 'daf');
    for (const k of both) {
      guest(b, k * 2.07, 1.49, -k * 2.2, seed + 4 * k, k > 0 ? 'phone' : 'chat', -0.102);
      guest(b, k * 2.77, 1.06, -k * 2.13, seed - k, 'chat', -0.102);
    }
  } else if (type === 'sign') {
    guest(b, -2.47, 0.51, 0.43, seed, 'chat');
    guest(b, 2.46, 1.74, -1.96, seed + 1, 'phone', -0.102);
  } else {
    const van = type === 'van', cart = type === 'cart';
    guest(b, van ? 0.39 : 0, cart ? -0.75 : 0.041, 0, seed, 'cook', van ? 0.22 : 0);
    // Keep an open sight line from each guide arrival to the display.
    const side = [979, 1050, 1197, 1275].includes(p.z) ? -1 : 1;
    const dist = cart ? 1.32 : 1.79;
    guest(b, side * (van ? 1.67 : 0.976), dist, -side * 2.68, seed + 11, 'chat', -0.102);
    if (!lean || !cart) guest(b, side * (van ? 2.32 : 1.608), dist - 0.26, -side * 1.96,
      seed + 6, 'phone', -0.102);
  }
}
