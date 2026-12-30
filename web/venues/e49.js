// Cafe Sols / کافه ثلث, Enghelab St., Tehran (Enghelab walk roster e49).
// Reconstructed from 4 Google Maps 360/interior photos of the exact place
// "Cafe Sols" at 35.7015342,51.4099491 (place 0x3f8e010b54ac557d:0xcfd0fc0c1d79fb0a,
// کافه ثلث, Phone +98 912 701 4424): the dark stacked-slate drum with pebble
// planter and glowing opal globes in the entrance lobby; curved orange-red
// brick wall with white oval mirror, shelf and coat-hook; the curved brick bar
// with rows of coloured hookahs and lit green aquarium under a blue-LED
// mezzanine; the great curved brick rotunda wall with wooden triangle, clock
// and lantern sconces; the high wood-panel ceiling with white ribs and red
// centre square; woven-tile central column, driftwood cashier and red chairs.
export const venue = {
  name: 'Cafe Sols', fa: 'کافه ثلث',
  photos: [
    'https://www.google.com/maps/place/Cafe+Sols,+PC25%2BJX8+District+6,+Tehran,+Tehran+Province,+Iran/@35.7015342,51.4099491,21z',
    'https://www.google.com/maps/place/Cafe+Sols,+PC25%2BJX8+District+6,+Tehran,+Tehran+Province,+Iran/@35.7015342,51.4099491,3240a,13.1y/data=!4m2!3m1!1s0x3f8e010b54ac557d:0xcfd0fc0c1d79fb0a'
  ], // 4 unique Google place photos inspected: gphoto-0 (bar/rotunda), -1 (lobby), -2 (corridor), -3 (vault/cashier)
  observed: 'Exact Enghelab branch: Google Maps Cafe Sols / کافه ثلث at 35.7015342,51.4099491, 5 reviews 4.6, phone 09127014424, opening hours 08:00-24:00, same coordinates as roster e49 and OSM node 10147437548; Balad has only a separate كافه ثلث branch 8.6 km away in Saadat Abad. Photos show two connected interior zones: upper entrance lobby/corridor with light grey square floor tiles, saturated orange ceiling at the glazed daylight entrance, round patterned rug, red curtain, white lion figure, huge dark stacked-slate cylindrical drum on a charcoal curved planter with pebble border, small round pots, purple fairy lights and two glowing white opal globes; curved orange-red brick wall with ornate white oval mirror, white shelf and white curly coat-hook, brick corner then dark charcoal wall with rough beige ceramic/plaster relief and red plate. Steps lead down past white ribbed ceiling and recessed spots to the main dining hall: dark red patterned tile floor, wood-tone ceiling with white curved ribs, red centre square above a beige woven-tile column with calligraphy/portrait panels and black speaker, cream perimeter bulkhead with blue-white LED cove; curved red-brick bar with wood band and cream stone top, jumble of colourful glass hookahs with brass stems along the back, large rectangular lit green aquarium of plants/rocks/fish at the right end, grey draped curtain behind and a curved mezzanine with metal/glass railing washed in blue-violet LED; huge convex curved brick wall on the right with wooden triangular line sculpture, white-faced wall clock and black lantern sconces; dark red upholstered chairs around brown speckled granite tables with caddies, pink flowers and yellow table cards; driftwood-base cashier with pale stone top and beige register; wooden spindle settee with red cushions; brick rear/left walls with white lattice windows, framed art, TV and bright rear doorway.',
  estimated: 'Only interior photographs (4 panoramas, no street photo) were available, so the exterior and facade are left as a plain interior/entrance wall; the camera arrives inside the main hall. Exact dimensions (12.6 x 16.2 m), split-level resolution (kept on one level y=0 with a dark threshold band and mat instead of the photographed short stair), precise curve radii, rear service rooms, ceiling rib layout and the unseen right-hand passage are inferred from wide-angle distortion. Table/chair count, hookah and bottle ordering, plant species, ceramic relief details and the unreadable calligraphy on the column are simplified; the small "کافه ثلث" panel lettering is the researched venue name rather than a literal transcription of the tiny wall art.',
  width: 12.6, depth: 16.2, entry: -4.25,
  eye: [-0.6, -5.85, 0.04], aim: [-0.7, -11.8],
  solids: [
    [-6.2, -8.1, 0.14, 8.1], [6.2, -8.1, 0.14, 8.1], [0, -16.1, 6.3, 0.14],
    [-5.83, -0.1, 0.48, 0.16], [1.58, -0.1, 4.72, 0.16],
    [-1.2, -2.5, 1.72, 1.72], [3.75, -2.65, 1.15, 2.0],
    [-4.55, -5.4, 1.75, 0.14], [5.25, -5.4, 1.05, 0.14],
    [-4.3, -9.2, 2.0, 2.8], [0.4, -11.3, 0.38, 0.38], [-0.9, -6.75, 0.78, 0.45],
    [2.83, -8.47, 0.4, 0.4], [2.83, -10.13, 0.4, 0.4], [2.7, -9.3, 0.4, 0.4],
    [3.19, -7.72, 0.4, 0.4], [3.19, -10.88, 0.4, 0.4],
    [3.76, -7.11, 0.4, 0.4], [3.76, -11.49, 0.4, 0.4],
    [1.2, -7.9, 0.88, 0.76], [1.5, -10.4, 0.86, 0.76], [4.8, -6.15, 0.92, 0.76],
    [-1.6, -12.7, 0.88, 0.76], [2.0, -13.2, 0.88, 0.76], [-1.2, -15.0, 0.88, 0.72],
    [-3.7, -14.4, 0.88, 0.76], [-5.65, -13.3, 0.66, 1.5]
  ]
};

const PI = Math.PI, sin = Math.sin, cos = Math.cos;

export function draw(b, sign) {
  // ---------- local helpers ----------
  function arc(key, cx, cz, r, a0, a1, y0, y1, segs) {
    for (let i = 0; i < segs; i++) {
      const a = a0 + (a1 - a0) * i / segs, c = a0 + (a1 - a0) * (i + 1) / segs;
      const p = [cx + r * cos(a), y0, cz + r * sin(a)], q = [cx + r * cos(c), y0, cz + r * sin(c)];
      b.quad(key, p, q, [q[0], y1, q[2]], [p[0], y1, p[2]]);
    }
  }
  function ring(key, cx, cz, r0, r1, a0, a1, y, segs) {
    for (let i = 0; i < segs; i++) {
      const a = a0 + (a1 - a0) * i / segs, c = a0 + (a1 - a0) * (i + 1) / segs;
      b.quad(key,
        [cx + r0 * cos(a), y, cz + r0 * sin(a)], [cx + r1 * cos(a), y, cz + r1 * sin(a)],
        [cx + r1 * cos(c), y, cz + r1 * sin(c)], [cx + r0 * cos(c), y, cz + r0 * sin(c)]);
    }
  }
  function ribX(z, sag, drop) {
    const mid = 0, half = 6.05;
    for (let i = 0; i < 10; i++) {
      const x0 = -half + 2 * half * i / 10, x1 = -half + 2 * half * (i + 1) / 10;
      const y0 = 4.28 - sag * cos(PI * (x0 - mid) / (2 * half)) - drop;
      const y1 = 4.28 - sag * cos(PI * (x1 - mid) / (2 * half)) - drop;
      b.quad('plaster:#eeeade', [x0, y0, z - 0.055], [x1, y1, z - 0.055], [x1, y1, z + 0.055], [x0, y0, z + 0.055]);
    }
  }
  function ribZ(x, sag, drop) {
    const mid = -10.75, half = 5.25;
    for (let i = 0; i < 10; i++) {
      const z0 = mid - half + 2 * half * i / 10, z1 = mid - half + 2 * half * (i + 1) / 10;
      const y0 = 4.27 - sag * cos(PI * (z0 - mid) / (2 * half)) - drop;
      const y1 = 4.27 - sag * cos(PI * (z1 - mid) / (2 * half)) - drop;
      b.quad('plaster:#eeeade', [x - 0.055, y0, z0], [x + 0.055, y0, z0], [x + 0.055, y1, z1], [x - 0.055, y1, z1]);
    }
  }
  function chair(x, z, side) {
    const seat = 'fabric:#7b2b22', leg = 'wood:#2e2119';
    b.box(seat, x, 0.43, z, 0.44, 0.085, 0.43);
    b.box('wood:#5a3524', x, 0.40, z, 0.47, 0.045, 0.46);
    b.box(seat, x, 0.50, z + side * 0.22, 0.44, 0.50, 0.065);
    b.box('wood:#5a3524', x, 0.98, z + side * 0.22, 0.46, 0.055, 0.075);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
      b.box(leg, x + sx * 0.185, 0, z + sz * 0.175, 0.035, 0.40, 0.035);
  }
  function table(x, z, w, d, number) {
    b.box('stone:#a79a85', x, 0.72, z, w, 0.06, d);
    b.box('wood:#5b3e2b', x, 0.63, z, w - 0.16, 0.09, d - 0.14);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
      b.box('metal:#3c3935', x + sx * (w / 2 - 0.11), 0, z + sz * (d / 2 - 0.10), 0.055, 0.63, 0.055);
    // white caddy, salt/pepper, pink carnations, yellow number card
    b.box('plaster:#eee9dc', x - 0.15, 0.78, z - 0.02, 0.22, 0.10, 0.12);
    b.box('plaster:#d9d4c7', x - 0.15, 0.88, z - 0.02, 0.17, 0.045, 0.09);
    b.box('glass:#d5c9b4', x + 0.22, 0.78, z + 0.05, 0.06, 0.12, 0.06);
    b.rod('plaster:#3c6a35', [x + 0.22, 0.88, z + 0.05], [x + 0.20, 1.04, z + 0.04], 0.009, 0.006, 5);
    b.ball('fabric:#c74f73', x + 0.20, 1.06, z + 0.04, 0.075, 0.06, 0.07, 7);
    b.ball('fabric:#e27c98', x + 0.13, 1.01, z + 0.09, 0.05, 0.045, 0.05, 7);
    b.box('fabric:#e8c431', x + 0.34, 0.78, z - 0.12, 0.13, 0.008, 0.10);
    void number;
  }
  function hookah(x, y, z, key, tall, lit) {
    b.lathe(key, x, z, y, [[0.065, 0], [0.115, 0.13 * tall], [0.085, 0.29 * tall], [0.045, 0.42 * tall]], 8);
    b.disc('metal:#9a7b3e', x, z, y + 0.27 * tall, 0.075, 0.075, 0.022, 8);
    b.rod('metal:#b79a56', [x, y + 0.40 * tall, z], [x, y + 0.80 * tall, z], 0.018, 0.012, 6);
    b.lathe('metal:#2c2925', x, z, y + 0.80 * tall, [[0.05, 0], [0.065, 0.10], [0.025, 0.15]], 8);
    b.rod(key, [x + 0.04, y + 0.55 * tall, z], [x + 0.22, y + 0.33 * tall, z + 0.10], 0.013, 0.010, 5);
    b.rod('#2b2520', [x + 0.22, y + 0.33 * tall, z + 0.10], [x + 0.12, y + 0.08, z + 0.24], 0.013, 0.011, 5);
    if (lit) b.ball('glow:#ff7b2a', x, y + 0.965 * tall, z, 0.025, 0.022, 0.025, 6);
  }

  // ---------- floors, shell and ceilings ----------
  b.floor('tile:#b7b5af', 0, -2.7, 12.6, 5.4, 0);
  b.floor('tile:#7c4b3b', 0, -10.8, 12.6, 10.8, 0);
  b.box('stone:#a9a49a', -4.25, 0, -0.14, 2.2, 0.035, 0.22); // door threshold
  b.box('stone:#4f4c47', 1.2, 0, -5.44, 3.5, 0.025, 0.16); // lobby/hall threshold strip
  b.box('fabric:#3f403f', 1.45, 0, -4.95, 1.55, 0.018, 0.85); // dark entry mat
  b.box('brick:#a94f2d', -6.2, 0, -2.7, 0.2, 3.35, 5.4); // lobby side walls
  b.box('brick:#a94f2d', 6.2, 0, -2.7, 0.2, 3.35, 5.4);
  b.box('brick:#9d472b', -6.2, 0, -10.8, 0.2, 4.3, 10.8); // hall walls
  b.box('brick:#9d472b', 6.2, 0, -10.8, 0.2, 4.3, 10.8);
  b.box('brick:#9d472b', 0, 0, -16.1, 12.6, 4.3, 0.2); // rear wall
  // front interior wall around the glazed entrance opening (x -5.35..-3.15)
  b.box('plaster:#313639', -5.825, 0, -0.1, 0.95, 3.35, 0.2);
  b.box('plaster:#363b3d', 1.575, 0, -0.1, 9.45, 3.35, 0.2);
  b.box('wood:#2c2a28', -4.25, 2.5, -0.1, 2.2, 0.85, 0.2);
  // main hall front screen, header beam over the lobby opening and closing piers
  b.box('plaster:#c7c0af', 0.7, 2.95, -5.4, 7.0, 1.35, 0.24);
  b.box('plaster:#bdb5a4', -4.55, 0, -5.4, 3.5, 4.3, 0.22);
  b.box('plaster:#bdb5a4', 5.25, 0, -5.4, 2.1, 4.3, 0.22);
  b.box('metal:#26282b', 0.7, 2.88, -5.52, 7.0, 0.08, 0.08);
  // lobby ceilings: orange entrance ceiling and pale ribbed walkway ceiling
  b.box('plaster:#e95a26', -3.65, 3.35, -2.7, 5.3, 0.12, 5.4);
  b.box('plaster:#d9d4c6', 2.65, 3.35, -2.7, 7.3, 0.12, 5.4);
  b.box('wood:#2d2926', -1.0, 3.32, -2.7, 0.14, 0.10, 5.4);
  for (let i = 0; i < 8; i++) b.box('plaster:#e9e4d7', 1.55, 3.27, -0.75 - i * 0.62, 3.1, 0.08, 0.13);
  for (const [x, z] of [[-4.9, -0.9], [-3.2, -2.6], [-5.2, -3.8], [-2.2, -4.3], [0.0, -1.1], [1.7, -2.5], [0.4, -3.7], [2.8, -4.4]])
    b.box('glow:#fff2d2', x, 3.30, z, 0.11, 0.045, 0.11);
  // main hall wood-tone ceiling, white ribs, red centre square, cove and lights
  b.box('wood:#634331', 0, 4.3, -10.8, 12.6, 0.1, 10.8);
  b.box('fabric:#8b1f25', 0.4, 4.22, -11.3, 2.7, 0.04, 2.7);
  for (const s of [-1, 1]) {
    b.box('wood:#b98347', 0.4, 4.18, -11.3 + s * 1.35, 2.78, 0.05, 0.04);
    b.box('wood:#b98347', 0.4 + s * 1.37, 4.18, -11.3, 0.04, 0.05, 2.74);
  }
  for (const z of [-6.4, -8.0, -9.6, -11.2, -12.8, -14.4]) ribX(z, 0.14, 0);
  for (const x of [-4.8, -2.4, 0, 2.4, 4.8]) ribZ(x, 0.13, 0.012);
  for (const [x, z] of [[-5.2, -6.3], [-2.8, -6.3], [0.3, -6.2], [3.2, -6.2], [5.2, -6.5], [-4.4, -11.5], [-1.5, -9.2], [1.6, -9.4], [5.0, -13.2], [1.5, -15.2]])
    b.box('glow:#ffe8bb', x, 4.255, z, 0.12, 0.02, 0.12);
  // perimeter bulkhead and cool LED cove lines
  b.box('plaster:#d7d0bf', -5.92, 3.55, -10.8, 0.34, 0.42, 10.8);
  b.box('plaster:#d7d0bf', 5.92, 3.55, -10.8, 0.34, 0.42, 10.8);
  b.box('plaster:#d7d0bf', 0, 3.55, -15.82, 12.1, 0.42, 0.34);
  b.box('glow:#bfe4ff', -5.74, 3.50, -10.8, 0.05, 0.06, 10.4);
  b.box('glow:#bfe4ff', 5.74, 3.50, -10.8, 0.05, 0.06, 10.4);
  b.box('glow:#bfe4ff', 0, 3.50, -15.64, 11.5, 0.06, 0.05);
  b.box('glow:#b9dcff', 0.7, 3.50, -5.57, 6.7, 0.055, 0.05);

  // ---------- lobby: entrance doorway, curtain, rug, lion ----------
  b.box('glow:#fff5dc', -4.25, 0.06, -0.05, 2.14, 2.42, 0.03);
  for (const x of [-4.74, -3.76]) {
    b.box('plaster:#e7e4da', x, 0.05, -0.15, 0.94, 0.08, 0.06);
    b.box('plaster:#e7e4da', x, 2.40, -0.15, 0.94, 0.08, 0.06);
    b.box('plaster:#e7e4da', x - 0.44, 0.08, -0.15, 0.07, 2.36, 0.06);
    b.box('plaster:#e7e4da', x + 0.44, 0.08, -0.15, 0.07, 2.36, 0.06);
    b.box('glass:#dce7e5', x, 0.13, -0.12, 0.82, 2.22, 0.025);
    b.box('plaster:#e7e4da', x, 1.14, -0.15, 0.82, 0.055, 0.05);
  }
  b.rod('metal:#b8b5a9', [-4.33, 1.05, -0.18], [-4.33, 1.55, -0.18], 0.022, 0.022, 6);
  b.rod('metal:#b8b5a9', [-4.17, 1.05, -0.18], [-4.17, 1.55, -0.18], 0.022, 0.022, 6);
  b.box('fabric:#3d3a39', -4.25, 2.62, -0.32, 4.07, 0.05, 0.38); // ribbed dark door canopy
  for (let i = 0; i < 22; i++) b.box('wood:#4a4037', -6.2 + i * 0.185, 2.52, -0.50, 0.045, 0.12, 0.05);
  // red velvet curtain gathered right of the door
  for (let i = 0; i < 4; i++) {
    const zz = -0.28 - i * 0.065;
    b.box(i % 2 ? 'fabric:#a42626' : 'fabric:#8f1f20', -2.88 + i * 0.055, 0.08, zz, 0.16, 2.36, 0.12);
  }
  b.rod('metal:#c6a44e', [-3.02, 1.12, -0.18], [-2.72, 1.12, -0.45], 0.035, 0.03, 6);
  // round patterned entrance rug
  b.disc('fabric:#4e5965', -4.25, -1.35, 0.002, 0.96, 0.96, 0.004, 22);
  b.disc('fabric:#bdb6a8', -4.25, -1.35, 0.007, 0.84, 0.84, 0.003, 22);
  b.disc('fabric:#76838b', -4.25, -1.35, 0.011, 0.50, 0.50, 0.003, 20);
  b.disc('fabric:#d5cec1', -4.25, -1.35, 0.015, 0.20, 0.20, 0.003, 16);
  // stylised white seated lion on plinth beside the cylinder
  b.box('wood:#4b3726', -2.55, 0, -0.72, 0.48, 0.22, 0.48);
  b.ball('plaster:#ece8dc', -2.55, 0.56, -0.72, 0.20, 0.29, 0.20, 9);
  b.ball('plaster:#ece8dc', -2.55, 1.00, -0.78, 0.19, 0.18, 0.18, 9);
  b.ball('plaster:#ddd6c6', -2.55, 0.94, -0.88, 0.22, 0.20, 0.14, 8);
  b.ball('plaster:#f4f0e5', -2.55, 0.99, -0.94, 0.09, 0.085, 0.06, 7);
  b.box('plaster:#ece8dc', -2.65, 0.24, -0.58, 0.09, 0.24, 0.24);
  b.box('plaster:#ece8dc', -2.45, 0.24, -0.58, 0.09, 0.24, 0.24);

  // ---------- lobby: stacked-slate drum and pebble planter ----------
  const dcx = -1.2, dcz = -2.5;
  b.disc('stone:#8d8a81', dcx, dcz, 0.003, 2.06, 2.06, 0.035, 24);
  for (let i = 0; i < 12; i++) {
    const rr = [1.04, 1.09, 1.06, 1.10][i % 4];
    b.disc(i % 2 ? 'stone:#33393e' : 'stone:#41484f', dcx, dcz, 0.35 + i * 0.25, rr, rr, 0.25, 20);
  }
  b.lathe('plaster:#33373a', dcx, dcz, 0, [[1.62, 0], [1.62, 0.52], [1.56, 0.56], [1.50, 0.56]], 20);
  b.lathe('stone:#807d74', dcx, dcz, 0.50, [[1.56, 0], [1.56, 0.055], [1.07, 0.055]], 20);
  b.lathe('stone:#d2cbbd', dcx, dcz, 0.52, [[1.635, 0], [1.635, 0.048], [1.575, 0.048]], 20);
  b.ball('glow:#fff8e6', dcx - 1.14, 0.74, dcz + 1.16, 0.20, 0.20, 0.20, 10);
  b.ball('glow:#fff8e6', dcx + 1.16, 0.73, dcz + 0.80, 0.19, 0.19, 0.19, 10);
  for (let i = 0; i < 10; i++) {
    const a = -0.25 + i * 0.58, rr = 1.88, x = dcx + rr * cos(a), z = dcz + rr * sin(a);
    b.lathe(i % 3 ? 'stone:#89857c' : 'plaster:#9b968b', x, z, 0.038, [[0.095, 0], [0.125, 0.14], [0.105, 0.16]], 8);
    b.ball(i % 2 ? 'plaster:#4d7c42' : 'plaster:#639350', x, 0.24, z, 0.085, 0.075, 0.085, 6);
    if (i % 3 === 0) b.ball('glow:#c36bff', x + 0.10, 0.085, z + 0.06, 0.018, 0.018, 0.018, 5);
  }
  for (let i = 0; i < 6; i++) {
    const a = 0.15 + i * 0.62, x = dcx + 1.32 * cos(a), z = dcz + 1.32 * sin(a);
    b.lathe('plaster:#8f8a80', x, z, 0.555, [[0.07, 0], [0.09, 0.11], [0.075, 0.13]], 7);
    b.ball('plaster:#4e7d43', x, 0.73, z, 0.065, 0.065, 0.065, 6);
    if (i % 2 === 0) b.ball('glow:#bb63ff', x - 0.08, 0.60, z + 0.06, 0.016, 0.016, 0.016, 5);
  }

  // ---------- lobby: curved brick wall, mirror, shelf, coat-hook, charcoal corner ----------
  const lcx = 4.45, lcz = -2.65, lR = 2.15;
  const la0 = PI - 1.05, la1 = PI + 1.05;
  arc('brick:#b6542d', lcx, lcz, lR, la0, la1, 0, 3.35, 16);
  b.box('brick:#b6542d', 3.40, 0, -0.82, 0.34, 3.35, 0.28);
  b.box('brick:#b6542d', 3.40, 0, -4.50, 0.34, 3.35, 0.28);
  const lwx = t => lcx - lR * cos(t), lwz = t => lcz - lR * sin(t);
  // ornate white oval mirror around t = -0.14
  const mt = -0.14, mx = lwx(mt) - 0.07, mz = lwz(mt);
  b.ball('#9ba9ad', mx + 0.025, 1.85, mz, 0.025, 0.40, 0.24, 12);
  for (let i = 0; i < 12; i++) {
    const a = i * 2 * PI / 12;
    b.ball('plaster:#eeeade', mx, 1.85 + 0.48 * sin(a), mz + 0.31 * cos(a), 0.065, 0.075, 0.075, 7);
  }
  for (const [dy, dz, r] of [[0.53, 0, 0.085], [-0.53, 0, 0.08], [0.48, -0.20, 0.06], [0.48, 0.20, 0.06], [-0.47, -0.17, 0.055], [-0.47, 0.17, 0.055]])
    b.ball('plaster:#f3f0e5', mx + 0.02, 1.85 + dy, mz + dz, 0.045, r, r, 7);
  b.box('plaster:#e8e4d8', mx - 0.03, 1.12, mz, 0.25, 0.075, 0.66);
  b.ball('plaster:#e8e4d8', mx + 0.04, 1.02, mz - 0.23, 0.07, 0.08, 0.08, 7);
  b.ball('plaster:#e8e4d8', mx + 0.04, 1.02, mz + 0.23, 0.07, 0.08, 0.08, 7);
  // white scroll coat-hook at t = -0.55
  const ht = -0.55, hx = lwx(ht) - 0.085, hz = lwz(ht);
  b.rod('plaster:#efebe0', [hx, 1.78, hz], [hx, 2.26, hz], 0.035, 0.03, 7);
  for (const [dy, dz, r] of [[0.24, -0.18, 0.07], [0.24, 0.18, 0.07], [0.06, -0.22, 0.06], [0.06, 0.22, 0.06], [-0.10, -0.15, 0.055], [-0.10, 0.15, 0.055]])
    b.rod('plaster:#efebe0', [hx, 1.96 + dy, hz], [hx - 0.02, 1.96 + dy + 0.05, hz + dz], 0.022, 0.02, 5);
  b.ball('plaster:#f4f1e8', hx, 2.30, hz, 0.055, 0.075, 0.055, 7);
  // charcoal front wall at right with rough beige ceramic relief and red plate
  b.ball('plaster:#c4b8a1', 4.95, 1.88, -0.245, 0.58, 0.44, 0.055, 10);
  for (const [dx, dy, r, key] of [[-0.30, 0.10, 0.16, '#b27d58'], [0.22, 0.18, 0.15, '#8f5c42'], [0.05, -0.18, 0.18, '#d1c7b2'], [-0.25, -0.20, 0.11, '#a16b4e'], [0.34, -0.12, 0.10, '#c9a483']])
    b.ball('plaster:' + key, 4.95 + dx, 1.88 + dy, -0.30, r, r * 0.9, 0.03, 8);
  b.ball('plaster:#a83a2a', 4.95, 2.68, -0.26, 0.19, 0.19, 0.035, 9);
  b.ball('plaster:#e0c9a5', 4.95, 2.68, -0.30, 0.10, 0.10, 0.02, 8);

  // ---------- main hall: curved bar, drape, hookahs and aquarium ----------
  const bcx = -5.85, bcz = -9.2, bR = 3.0;
  arc('stone:#1f2224', bcx, bcz, bR + 0.005, -1.05, 1.05, 0, 0.10, 16);
  arc('brick:#b9542c', bcx, bcz, bR, -1.05, 1.05, 0.10, 0.78, 16);
  arc('wood:#9f5d2b', bcx, bcz, bR + 0.03, -1.05, 1.05, 0.78, 0.93, 16);
  arc('stone:#d8cdb7', bcx, bcz, bR + 0.09, -1.05, 1.05, 0.93, 1.00, 16);
  ring('stone:#ddd2bd', bcx, bcz, bR - 0.74, bR + 0.09, -1.05, 1.05, 1.00, 16);
  // grey pleated drape behind the bar
  for (let i = 0; i < 16; i++) {
    const a0 = -1.02 + i * 2.04 / 16, a1 = a0 + 2.04 / 16;
    const rr = bR - 0.64;
    const p = [bcx + rr * cos(a0), 1.28, bcz + rr * sin(a0)], q = [bcx + rr * cos(a1), 1.28, bcz + rr * sin(a1)];
    b.quad(i % 2 ? 'fabric:#8d8b85' : 'fabric:#a19e96', p, q, [q[0], 2.55, q[2]], [p[0], 2.55, p[2]]);
  }
  // mezzanine slab, curved fascia and metal/glass ballustrade
  const mR = bR + 0.30, ma = 1.12;
  arc('plaster:#c9c5b7', bcx, bcz, mR, -ma, ma, 2.52, 3.12, 16);
  ring('plaster:#c1bcae', bcx, bcz, 2.0, mR, -ma, ma, 2.52, 16);
  b.box('plaster:#b8b3a5', -5.05, 3.12, -9.2, 2.0, 0.12, 5.4);
  arc('glass:#6d8d9d', bcx, bcz, mR - 0.02, -ma, ma, 3.16, 3.86, 16);
  arc('glow:#5269ff', bcx, bcz, mR - 0.045, -ma, ma, 3.12, 3.17, 16);
  for (let i = 0; i <= 8; i++) {
    const a = -ma + i * (2 * ma) / 8;
    const x = bcx + (mR - 0.02) * cos(a), z = bcz + (mR - 0.02) * sin(a);
    b.rod('metal:#3a3d42', [x, 3.12, z], [x, 3.88, z], 0.028, 0.026, 6);
  }
  for (let i = 0; i < 16; i++) {
    const a0 = -ma + i * 2 * ma / 16, a1 = -ma + (i + 1) * 2 * ma / 16;
    const p0 = [bcx + (mR - 0.02) * cos(a0), 3.88, bcz + (mR - 0.02) * sin(a0)];
    const p1 = [bcx + (mR - 0.02) * cos(a1), 3.88, bcz + (mR - 0.02) * sin(a1)];
    b.rod('metal:#45494e', p0, p1, 0.032, 0.032, 6);
    const q0 = [p0[0], 3.50, p0[2]], q1 = [p1[0], 3.50, p1[2]];
    b.rod('metal:#45494e', q0, q1, 0.018, 0.018, 5);
  }
  for (const a of [-0.85, -0.35, 0.2, 0.75]) {
    const x = bcx + (mR - 0.09) * cos(a), z = bcz + (mR - 0.09) * sin(a);
    b.ball('glow:#8358ff', x, 3.36, z, 0.035, 0.035, 0.035, 6);
  }
  for (const [ux, uz] of [[-4.7, -8.4], [-4.4, -10.1]]) {
    b.box('metal:#2c2b29', ux, 3.12, uz, 0.10, 0.64, 0.10);
    b.box('wood:#4f3727', ux, 3.76, uz, 0.8, 0.06, 0.7);
    b.box('fabric:#6e2320', ux + 0.56, 3.45, uz, 0.08, 0.48, 0.42);
    b.box('wood:#3b2a1e', ux + 0.56, 3.94, uz, 0.10, 0.06, 0.46);
  }
  // bar counter hookahs (angles avoid the aquarium bay)
  const hcols = ['#2d8a4d', '#d79a1c', '#2655aa', '#d35c1c', '#2b9b99', '#b92b2b', '#e3bf40', '#4b7f3a', '#7746a6'];
  const hangs = [-1.0, -0.84, -0.68, -0.52, -0.36, -0.20, 0.58, 0.74, 0.90];
  hangs.forEach((a, i) => {
    const rr = bR - 0.34, x = bcx + rr * cos(a), z = bcz + rr * sin(a);
    hookah(x, 1.00, z, hcols[i], i % 3 === 0 ? 1.13 : 1.0, i === 2 || i === 6);
  });
  // tall back-row brass hookahs near left wall shelf
  for (const [z, col] of [[-10.6, '#9b7c3e'], [-10.25, '#b08a45'], [-7.8, '#8d6d34']])
    hookah(-5.55, 1.00, z, 'metal:' + col, 1.38, false);
  // colorful bottles on wall shelves behind the bar
  b.box('wood:#4a3324', -6.06, 1.45, -9.0, 0.18, 0.04, 3.2);
  b.box('wood:#4a3324', -6.06, 1.98, -9.0, 0.18, 0.04, 3.2);
  for (let i = 0; i < 9; i++) {
    const z = -10.3 + i * 0.33, key = hcols[(i * 2 + 1) % hcols.length];
    b.lathe(key, -5.93, z, 1.49, [[0.04, 0], [0.055, 0.16], [0.025, 0.30], [0.02, 0.39]], 7);
    if (i % 2 === 0) b.lathe(hcols[(i + 4) % hcols.length], -5.93, z + 0.09, 2.02, [[0.035, 0], [0.05, 0.14], [0.022, 0.25], [0.018, 0.33]], 7);
  }
  // large lit aquarium on the right end of the bar
  const ax = -3.15, az = -8.66, ay = 1.00;
  b.box('metal:#2c2d2c', ax, ay, az, 0.72, 0.07, 1.88);
  b.box('glass:#8ccfc3', ax + 0.29, ay + 0.07, az, 0.025, 0.64, 1.72);
  b.box('glass:#8ccfc3', ax - 0.29, ay + 0.07, az, 0.025, 0.64, 1.72);
  b.box('glass:#8ccfc3', ax, ay + 0.07, az - 0.86, 0.60, 0.64, 0.025);
  b.box('glass:#8ccfc3', ax, ay + 0.07, az + 0.86, 0.60, 0.64, 0.025);
  b.box('glow:#2f7a3e', ax - 0.25, ay + 0.10, az, 0.035, 0.58, 1.62);
  b.box('stone:#6c6753', ax, ay + 0.10, az, 0.50, 0.08, 1.62);
  b.box('metal:#2a2a28', ax, ay + 0.70, az, 0.74, 0.10, 1.92);
  b.box('glow:#e9f8df', ax + 0.18, ay + 0.66, az, 0.06, 0.035, 1.58);
  for (const [dx, dz, r, key] of [[-0.06, -0.58, 0.16, '#79766c'], [0.08, -0.35, 0.12, '#8c877a'], [-0.04, 0.22, 0.17, '#706d62'], [0.06, 0.56, 0.12, '#8a8578']])
    b.ball('stone:' + key, ax + dx, ay + 0.24, az + dz, r, r * 0.8, r * 1.2, 8);
  for (let i = 0; i < 9; i++) {
    const zz = az - 0.68 + i * 0.17, hh = 0.28 + (i % 3) * 0.13;
    b.rod(i % 2 ? 'plaster:#2f7a45' : 'plaster:#4b9a4c', [ax - 0.10 + (i % 3) * 0.08, ay + 0.17, zz], [ax - 0.07 + (i % 2) * 0.10, ay + 0.17 + hh, zz + 0.04], 0.016, 0.010, 5);
    b.ball(i % 2 ? 'plaster:#3d8f4e' : 'plaster:#69ad55', ax - 0.07 + (i % 2) * 0.10, ay + 0.17 + hh, zz + 0.04, 0.055, 0.045, 0.05, 6);
  }
  b.ball('glow:#f1cd45', ax + 0.05, ay + 0.42, az - 0.28, 0.055, 0.04, 0.023, 6);
  b.ball('plaster:#e67e2f', ax - 0.05, ay + 0.38, az + 0.12, 0.05, 0.036, 0.022, 6);

  // ---------- main hall: great curved brick rotunda wall and wall decorations ----------
  const rcx = 5.5, rcz = -9.3, rR = 2.8;
  arc('brick:#a94b2b', rcx, rcz, rR, PI - 1.0, PI + 1.0, 0, 4.3, 18);
  b.box('brick:#a94b2b', 3.82, 0, -7.12, 0.30, 4.3, 0.30);
  b.box('brick:#a94b2b', 3.82, 0, -11.48, 0.30, 4.3, 0.30);
  const rwx = z => rcx - Math.sqrt(Math.max(0, rR * rR - (z - rcz) * (z - rcz)));
  // wooden triangular line sculpture
  const tri = [[-9.62, 2.70], [-8.55, 3.02], [-8.92, 2.12]];
  for (let i = 0; i < 3; i++) {
    const A = tri[i], C = tri[(i + 1) % 3];
    b.rod('wood:#c99962', [rwx(A[0]) - 0.07, A[1], A[0]], [rwx(C[0]) - 0.07, C[1], C[0]], 0.035, 0.035, 6);
  }
  b.rod('wood:#c99962', [rwx(-9.45) - 0.075, 2.82, -9.45], [rwx(-9.12) - 0.075, 2.66, -9.12], 0.024, 0.024, 5);
  // white wall clock
  const czc = -8.12;
  b.ball('plaster:#f1eee2', rwx(czc) - 0.07, 2.28, czc, 0.035, 0.27, 0.27, 11);
  b.ball('metal:#33383b', rwx(czc) - 0.10, 2.28, czc, 0.012, 0.025, 0.025, 5);
  b.box('metal:#33383b', rwx(czc) - 0.105, 2.28, czc - 0.09, 0.012, 0.03, 0.17);
  // four black lantern sconces on the curved wall
  for (const z of [-8.95, -9.75, -10.35, -10.95]) {
    const x = rwx(z) - 0.16;
    b.box('metal:#252321', x + 0.12, 2.02, z, 0.06, 0.08, 0.10);
    b.rod('metal:#252321', [x + 0.12, 2.06, z], [x, 2.17, z], 0.022, 0.016, 6);
    b.box('glass:#d8d0b8', x, 2.17, z, 0.17, 0.23, 0.17);
    b.ball('glow:#ffd58c', x, 2.30, z, 0.055, 0.075, 0.055, 7);
    b.box('metal:#252321', x, 2.40, z, 0.21, 0.045, 0.21);
    b.box('metal:#252321', x, 2.44, z, 0.14, 0.05, 0.14);
  }

  // ---------- main hall: woven central column, cashier, settee, tables ----------
  const colx = 0.4, colz = -11.3;
  b.box('wood:#a15c2b', colx, 0, colz, 0.66, 0.55, 0.66);
  b.box('tile:#b6a37c', colx, 0.55, colz, 0.62, 3.75, 0.62);
  for (const y of [1.2, 1.85, 2.5, 3.15]) b.box('stone:#938a72', colx, y, colz, 0.64, 0.025, 0.64);
  b.box('wood:#2a211b', colx, 1.66, colz + 0.315, 0.46, 0.74, 0.05);
  sign(colx, 2.38, colz + 0.345, 0.40, 0.58, 'کافه ثلث', '', '#1c2a40', '#efe6d1', 0);
  b.box('wood:#2a211b', colx, 1.18, colz + 0.315, 0.42, 0.38, 0.05);
  b.box('metal:#3a6b88', colx, 1.22, colz + 0.345, 0.33, 0.28, 0.025);
  b.ball('plaster:#d9b38c', colx, 1.34, colz + 0.37, 0.085, 0.10, 0.02, 7);
  b.box('plaster:#e7ddc7', colx + 0.12, 0.72, colz + 0.325, 0.22, 0.30, 0.025);
  b.box('metal:#1b1c1e', colx + 0.39, 2.92, colz - 0.06, 0.14, 0.44, 0.28);
  b.box('metal:#2c2e31', colx + 0.43, 2.98, colz - 0.06, 0.08, 0.30, 0.20);
  // rustic driftwood cashier desk
  const kx = -0.9, kz = -6.75;
  b.box('wood:#5b3b25', kx, 0, kz, 1.30, 0.82, 0.46);
  for (let i = 0; i < 8; i++) {
    const yy = 0.10 + i * 0.095;
    b.rod(i % 2 ? 'wood:#9c7a55' : 'wood:#7a5738', [kx - 0.68, yy, kz + 0.25], [kx + 0.68, yy + (i % 2 ? 0.025 : -0.02), kz + 0.25], 0.028, 0.024, 5);
  }
  for (let i = 0; i < 6; i++)
    b.rod(i % 2 ? 'wood:#8e6a46' : 'wood:#b08a60', [kx - 0.50 + i * 0.19, 0.04, kz + 0.24], [kx - 0.42 + i * 0.17, 0.80, kz + 0.26], 0.025, 0.020, 5);
  b.box('stone:#c8c6bd', kx, 0.82, kz, 1.50, 0.075, 0.66);
  b.box('plaster:#b9b6aa', kx - 0.12, 0.895, kz - 0.05, 0.58, 0.21, 0.42);
  b.box('plaster:#ddd9cb', kx - 0.12, 1.02, kz + 0.20, 0.52, 0.06, 0.18);
  b.box('plaster:#9f9c91', kx - 0.02, 1.105, kz - 0.05, 0.24, 0.035, 0.18);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
    b.box('stone:#7c7b76', kx - 0.20 + i * 0.075, 1.14, kz - 0.10 + j * 0.09, 0.045, 0.015, 0.05);
  b.box('glass:#cdbfa8', kx + 0.42, 0.895, kz + 0.12, 0.07, 0.15, 0.07);
  b.ball('fabric:#c74f73', kx + 0.42, 1.10, kz + 0.12, 0.085, 0.07, 0.085, 7);
  // wooden spindle settee with red patterned cushions along back-left wall
  b.box('wood:#9a6b37', -5.62, 0.24, -13.3, 0.88, 0.18, 2.75);
  b.box('fabric:#8a2a24', -5.57, 0.42, -13.3, 0.72, 0.14, 2.45);
  b.box('wood:#9a6b37', -6.02, 0.42, -13.3, 0.12, 0.90, 2.75);
  for (let i = 0; i < 12; i++) b.rod('wood:#b58549', [-5.98, 0.45, -14.55 + i * 0.23], [-5.98, 1.26, -14.55 + i * 0.23], 0.022, 0.022, 5);
  b.box('wood:#a7793d', -5.97, 1.28, -13.3, 0.14, 0.09, 2.82);
  b.box('fabric:#7d2521', -5.78, 0.56, -13.3, 0.16, 0.55, 2.35);
  for (const z of [-12.09, -14.51]) {
    b.box('wood:#9a6b37', -5.6, 0.45, z, 0.94, 0.13, 0.14);
    b.box('wood:#9a6b37', -5.6, 0.22, z, 0.14, 0.55, 0.14);
    b.ball('wood:#b58549', -5.13, 0.60, z, 0.12, 0.16, 0.09, 7);
  }
  for (const z of [-12.85, -13.3, -13.75]) b.box('fabric:#d0b17a', -5.57, 0.565, z, 0.45, 0.014, 0.035);
  // seven granite tables with red chairs
  const tables = [[1.2, -7.9, 1.25, 0.78], [1.5, -10.4, 1.25, 0.78], [4.8, -6.15, 1.35, 0.82], [-1.6, -12.7, 1.25, 0.78], [2.0, -13.2, 1.25, 0.78], [-1.2, -15.0, 1.25, 0.78], [-3.7, -14.4, 1.25, 0.78]];
  tables.forEach(([x, z, w, d], i) => {
    table(x, z, w, d, i + 1);
    for (const dx of [-0.34, 0.34]) { chair(x + dx, z + d / 2 + 0.28, 1); chair(x + dx, z - d / 2 - 0.28, -1); }
  });

  // ---------- rear wall and right wall: lattice windows, art, TV, bright door ----------
  const wz = -15.985;
  const lattice = (x0, y0, w, h) => {
    b.box('wood:#e4dfd1', x0, y0, wz + 0.03, w + 0.16, h + 0.16, 0.08);
    b.box('glass:#aebbb8', x0, y0 + 0.08, wz + 0.06, w - 0.06, h - 0.06, 0.025);
    for (let i = 1; i < 4; i++) b.box('wood:#eae6da', x0 - w / 2 + i * w / 4, y0 + 0.05, wz + 0.085, 0.045, h - 0.02, 0.04);
    for (let j = 1; j < 4; j++) b.box('wood:#eae6da', x0, y0 + j * h / 4, wz + 0.085, w - 0.04, 0.045, 0.04);
  };
  lattice(-4.65, 1.42, 1.45, 1.25);
  lattice(-2.85, 1.45, 1.15, 1.15);
  // framed pictures and TV on rear/right brick walls
  for (const [x, y, w, h, key] of [[0.65, 2.25, 0.55, 0.72, '#6d8792'], [3.35, 2.20, 0.68, 0.52, '#8b6b4e'], [4.20, 2.02, 0.50, 0.66, '#56706a'], [5.02, 2.32, 0.55, 0.45, '#9a6b52']]) {
    b.box('wood:#3b2a1d', x, y - h / 2 - 0.05, wz + 0.04, w + 0.12, h + 0.12, 0.06);
    b.box(key, x, y - h / 2, wz + 0.09, w, h, 0.025);
  }
  b.box('metal:#1f2022', 1.90, 2.64, wz + 0.04, 1.22, 0.72, 0.08);
  b.box('glow:#b9d8e5', 1.90, 2.69, wz + 0.09, 1.08, 0.60, 0.025);
  b.box('wood:#4b3525', 1.90, 0.98, wz + 0.22, 1.32, 0.06, 0.38);
  // warm wall sconces on rear wall
  for (const x of [-0.35, 2.85, 5.92]) {
    b.box('metal:#252321', x, 2.0, wz + 0.07, 0.10, 0.08, 0.07);
    b.rod('metal:#252321', [x, 2.04, wz + 0.10], [x, 2.16, wz + 0.28], 0.022, 0.016, 6);
    b.box('glass:#d8d0b8', x, 2.16, wz + 0.28, 0.17, 0.22, 0.17);
    b.ball('glow:#ffd58c', x, 2.28, wz + 0.28, 0.055, 0.075, 0.055, 7);
    b.box('metal:#252321', x, 2.38, wz + 0.28, 0.21, 0.045, 0.21);
  }
  // bright glazed rear doorway (far end of right-hand aisle)
  b.box('glow:#fff1cf', 5.45, 0.05, wz + 0.05, 0.94, 2.28, 0.03);
  for (const x of [4.98, 5.92]) b.box('plaster:#e6e1d4', x, 0, wz + 0.10, 0.10, 2.38, 0.12);
  b.box('plaster:#e6e1d4', 5.45, 2.30, wz + 0.10, 1.04, 0.10, 0.12);
  b.box('plaster:#e6e1d4', 5.45, 1.12, wz + 0.10, 0.94, 0.07, 0.10);
  b.box('wood:#4d3423', 5.45, 0, wz + 0.35, 1.15, 0.04, 0.45);
  // framed art / mirrors on left wall above settee
  for (const [z, y, w, h, key] of [[-13.6, 2.25, 0.85, 0.65, '#5f7d85'], [-12.5, 2.05, 0.55, 0.75, '#7f6450'], [-14.6, 2.02, 0.60, 0.58, '#9a7a56']]) {
    b.box('wood:#3e2b1d', -6.085, y - h / 2 - 0.05, z, 0.05, h + 0.10, w + 0.12);
    b.box(key, -6.05, y - h / 2, z, 0.025, h, w);
  }
  // extra framed art and sconces on right wall
  for (const [z, y, w, h, key] of [[-6.2, 2.15, 0.55, 0.68, '#6a7f84'], [-13.4, 2.12, 0.62, 0.72, '#8b6950'], [-14.7, 2.18, 0.50, 0.60, '#688078']]) {
    b.box('wood:#3e2b1d', 6.085, y - h / 2 - 0.05, z, 0.05, h + 0.10, w + 0.12);
    b.box(key, 6.05, y - h / 2, z, 0.025, h, w);
  }
  for (const z of [-7.2, -12.9, -14.1]) {
    b.box('metal:#252321', 6.05, 2.02, z, 0.08, 0.07, 0.10);
    b.rod('metal:#252321', [6.02, 2.06, z], [5.84, 2.17, z], 0.022, 0.016, 6);
    b.box('glass:#d8d0b8', 5.84, 2.17, z, 0.17, 0.22, 0.17);
    b.ball('glow:#ffd58c', 5.84, 2.29, z, 0.055, 0.075, 0.055, 7);
    b.box('metal:#252321', 5.84, 2.39, z, 0.21, 0.04, 0.21);
  }
  // subtle patterned floor medallion in the main aisle
  b.disc('tile:#5d382e', 0.2, -9.2, 0.002, 2.25, 2.25, 0.004, 24);
  b.disc('tile:#8c5942', 0.2, -9.2, 0.007, 1.95, 1.95, 0.003, 24);
  b.disc('tile:#6b4033', 0.2, -9.2, 0.011, 1.20, 1.20, 0.003, 20);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    b.box('tile:#b08762', 0.2 + 1.55 * cos(a), 0.014, -9.2 + 1.55 * sin(a), 0.22, 0.008, 0.09);
  }
}
