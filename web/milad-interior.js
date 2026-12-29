import * as T from './vendor/three.module.min.js';
import { Batch, mesh } from './scenery.js';
import { height } from './terrain.js';
import { Plaza, tau } from './plaza.js';
import { plaque, beam } from './architecture.js';
import { axis, milad, deckHeight, cabin } from './milad-plan.js';

const sides = [-1, 1];
const point = (a, r, h) => [r * Math.sin(a), h, -r * Math.cos(a)];

function landing(group, upper) {
  const b = new Plaza({});
  const R = upper ? 29.97 : 33.65;
  const core = upper ? 11 : 15.18;
  b.disc('porcelain', 0, 0, -0.22, R, R, 0.22, 96);
  b.disc('slate', 0, 0, 5.91, R, R, 0.42, 96);
  b.floor('slate', 0, 0, 2 * core, 2 * core, 5.9);
  for (const r of [17.5, 23, R - 1.17]) {
    b.ring('bronze', 0, 0, 0.018, r, r, 0.14, 96);
    b.ring('goldLight', 0, 0, 5.78, r, r, 0.12, 96);
  }
  for (let j = 0; j < 72; j++) {
    const t = j * tau / 72, u = (j + 1) * tau / 72;
    const wall = (key, r, a, h) => b.quad(key,
      point(t, r, a), point(u, r, a), point(u, r, h), point(t, r, h));
    if (j > 1 && j < 70) {
      wall('miladRoof', core, 0, 6);
      wall('teal', core + 0.04, 0.2, 0.54);
      wall('goldLight', core + 0.04, 3.83, 3.91);
    }
    b.quad('ivory', point(t, core, 5.87), point(u, core, 5.87),
      point(u, R, 5.87), point(t, R, 5.87), 2, 7);
    if (upper) {
      wall('quayStone', R, 0, 0.37);
      wall('clear', R, 0.37, 1.08);
      wall('steel', R - 0.04, 1.08, 1.17);
      wall('slate', R, 5.19, 5.97);
      const post = (t + u) / 2;
      b.rod('metal', point(post, R, 0.21), point(post, R, 1.21), 0.042);
      // Frame the view from the lift, leaving its centreline clear.
      if (j % 4 === 2) b.rod('ivory', point(t, R, 0), point(t, R - 0.42, 5.95), 0.19);
    }
    if (j % 3 === 0) {
      b.disc('fluorescent', Math.sin(t) * 22, -Math.cos(t) * 22, 5.72, 0.28, 0.28, 0.06, 10);
      b.floor('lampPool', Math.sin(t) * 22, -Math.cos(t) * 22, 10, 10, 0.023);
    }
    if (j && j % 9 === 0) {
      const [x, , z] = point(t, core + 0.12, 2.45);
      plaque(group, x, 2.45, z, 4.65, 1.24, upper ? 'برج میلاد تهران' : 'آسانسور',
        upper ? 'MILAD   /   280 m' : 'ELEVATOR  ·  280 m', '#142c37', '#ffdf9a', Math.PI - t);
    }
  }
  if (upper) {
    for (const [j, fa, label] of [[0, 'البرز', 'ALBORZ  ·  N'], [1, 'شرق تهران', 'TEHRAN  ·  E'],
      [2, 'ری', 'REY  ·  S'], [3, 'آزادی', 'AZADI  ·  W']]) {
      const a = j * Math.PI / 2 - axis;
      const [x, , z] = point(a, R - 0.33, 0);
      plaque(group, x, 4.74, z, 4.2, 0.96, fa, label, '#153546', '#ffdfa7', -a);
    }
    b.box('slate', 0, 0, -10.89, 5.92, 5.9, 0.91);
  } else {
    b.floor('teal', 0, -24.59, 3.75, 17.82, 0.019);
    for (const i of sides) {
      b.floor('bronze', 1.76 * i, -24.59, 0.078, 17.72, 0.024);
      for (let j = 0; j < 4; j++) {
        const x = i * (5.14 + 0.92 * j), z = -17.31 - 3.78 * j;
        b.disc('miladRoof', x, z, 0, 0.57, 0.57, 0.62, 16);
        b.ball('leaf', x, 1.13, z, 0.63, 0.86);
      }
    }
    for (const z of [-29, -25, -21])
      for (const i of sides) beam(b, 'goldLight', [0, 0.037, z + 0.33], [0.46 * i, 0.037, z], 0.11, 0.021);
  }
  for (const s of sides) {
    b.box('slate', 2.12 * s, 0, -13.46, 0.69, 5.88, 4.71);
    b.box('bronze', 1.43 * s, 0, cabin.door, 0.78, 3.61, 0.24);
    b.box('goldLight', 1.12 * s, 0, cabin.door - 0.15, 0.063, 3.5, 0.07);
    b.box('iron', 1.5 * s, 1.18, cabin.door - 0.16, 0.28, 0.49, 0.1);
    b.ball('goldLight', 1.5 * s, 1.44, cabin.door - 0.24, 0.072);
  }
  b.box('slate', 0, 3.15, cabin.door, 4.93, 2.74, 0.4);
  plaque(group, 0, 4.18, cabin.door - 0.23, 4.55, 1.08, 'آسانسور برج میلاد',
    upper ? '↓   LOBBY   /   G' : '↑   OBSERVATION   /   280 m', '#102f37', '#ffe8b0', Math.PI);
  b.finish(group);
}

function car(group) {
  const b = new Batch();
  const { door, rear, width } = cabin;
  const mid = (door + rear) / 2;
  b.box('slate', 0, -0.22, mid, 2 * width, 0.26, 3.78);
  b.floor('pavers', 0, mid, 3.37, 3.57, 0.063, 1.65);
  b.floor('ivory', 0, mid, 3.63, 3.63, 3.08);
  b.floor('fluorescent', 0, mid, 2.84, 2.47, 3.061);
  b.box('slate', 0, 0, rear, 3.59, 3.22, 0.15);
  b.box('teal', 0, 0, rear - 0.083, 1.59, 3.11, 0.045);
  for (const i of sides) {
    b.box('bronze', 0.81 * i, 0, rear - 0.09, 0.05, 3.11, 0.055);
    b.box('goldLight', 0.87 * i, 0, rear - 0.092, 0.027, 3.1, 0.06);
    for (let j = 0; j < 6; j++)
      b.box('bronze', (0.97 + j * 0.13) * i, 0, rear - 0.1, 0.043, 3.1, 0.056);
    b.box('slate', i * width, 0, mid, 0.15, 3.14, 3.7);
    b.box('bronze', i * 1.6, 0.89, mid, 0.094, 0.073, 3.45);
    b.box('goldLight', i * 1.57, 2.88, mid, 0.051, 0.044, 3.56);
    b.box('steel', i * 1.41, 0, door, 0.68, 3.11, 0.13);
    b.box('iron', i * 1.37, 1.1, door + 0.087, 0.38, 0.98, 0.077);
    for (const j of [1.32, 1.7]) b.box('goldLight', i * 1.37, j, door + 0.134, 0.19, 0.16, 0.04);
  }
  b.box('metal', 0, 2.68, door, 3.39, 0.43, 0.14);
  b.box('bronze', 0, 0.89, rear - 0.22, 3.46, 0.073, 0.11);
  plaque(group, 0, 2.12, rear - 0.112, 1.43, 0.42, 'برج میلاد تهران', 'MILAD TOWER', '#143647', '#ffdc9e', Math.PI);
  plaque(group, 0, 1.58, rear - 0.112, 1.43, 0.51, 'سکوی دید باز', 'G   ↑   280 m', '#143647', '#ffdc9e', Math.PI);
  b.finish(group);
  return sides.map(i => {
    const leaf = new T.Group(), panel = new Batch();
    panel.box('clear', 0, 0.04, 0, 1.06, 2.68, 0.054);
    for (const s of sides) panel.box('steel', s * 0.515, 0, 0, 0.069, 2.79, 0.076);
    for (const h of [0.09, 0.93, 2.6]) panel.box('bronze', 0, h, 0, 1.08, 0.089, 0.084);
    panel.finish(leaf);
    leaf.position.set(i * 0.54, 0, cabin.door - 0.03);
    group.add(leaf);
    return leaf;
  });
}

export function interior(scene) {
  const root = new T.Group(), lobby = new T.Group(), upper = new T.Group(), lift = new T.Group();
  root.position.set(milad[0], height(...milad) + 0.212, milad[1]);
  root.rotation.y = -axis;
  root.add(lobby, upper, lift);
  scene.add(root);
  upper.position.y = deckHeight;
  landing(lobby, false);
  landing(upper, true);
  const doors = car(lift);
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  mesh(lift, new T.PlaneGeometry(1.71, 0.312), new T.MeshBasicMaterial({ map }), 0, 2.89, cabin.door + 0.091);
  let last;
  return (visible, rise, opening, direction) => {
    root.visible = visible;
    if (!visible) return;
    lobby.visible = rise < 1;
    upper.visible = rise > deckHeight - 1;
    lift.position.y = rise;
    doors.forEach((leaf, j) => { leaf.position.x = sides[j] * (0.54 + 1.08 * opening); });
    const text = `${direction || (rise ? 'DECK' : 'G')}   ${Math.round(rise)} m`;
    if (text === last) return;
    last = text;
    const c = canvas.getContext('2d');
    c.fillStyle = '#091720';
    c.fillRect(0, 0, 512, 96);
    c.fillStyle = '#ffd797';
    c.font = 'bold 62px Inter';
    c.textAlign = 'center';
    c.fillText(text, 256, 70);
    map.needsUpdate = true;
  };
}
