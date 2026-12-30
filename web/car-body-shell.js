import { paint, dark, rubber, plastic, chrome, enamel, lens } from './motor-pool.js';
import { signs, sat, bow, mix, profile, rounded, inset, seam, disk, gap, satin } from './car-body-shapes.js';
import { cabin } from './car-body-cabin.js';
import { fittings } from './car-body-ends.js';

// Bake the sky occlusion of the sills and stamped waist into the paint mask
// once per template. Apply *after* player tinting, before traffic instancing.
// Neither path needs an extra texture, pass or per-frame work.
export function shadeBody({ attributes: { position, color, finish } }, spec) {
  const { W, L, cabin: [a, , , d], heights: [, front, rear] } = spec;
  for (let i = 0; i < position.count; i++) {
    if (!finish.getX(i)) continue;
    const x = Math.abs(position.getX(i)), y = position.getY(i), z = position.getZ(i);
    const side = sat((x - W + 0.145) / 0.116);
    const sill = sat((0.59 - y) / 0.43);
    const belt = mix(front, rear, sat((z - a) / (d - a)));
    const lip = sat(1 - Math.abs(y - belt + 0.056) / 0.069);
    const panel = sat((L - Math.abs(z)) / 0.54);
    const occlusion = 1 - sill * (0.32 + side * 0.17) - lip * 0.115 * side * panel;
    color.setXYZ(i, color.getX(i) * occlusion, color.getY(i) * occlusion, color.getZ(i) * occlusion);
  }
}

// Coordinates on the waist are real metres. Keep the two wheel centres fixed
// and derive the bumper returns, arches and door bottoms from those centres.
export function bodywork(b, spec, id, taxi, detail) {
  const { W, L, R, axles, bend, cabin: [a, , , d], heights: [nose, front, rear, tail] } = spec;
  const truck = id === 'zamyad', pride = id === 'pride', hatch = id === '206', samand = id === 'samand';
  const sill = truck ? 0.339 : pride ? 0.18 : 0.167;
  const radius = R + (truck ? 0.077 : pride ? 0.037 : 0.044);
  const lip = truck ? 0.036 : hatch || samand ? 0.047 : 0.026;
  const section = (e) => {
    const round = truck ? 0.071 : hatch && e > 0 ? 0.097 : bend;
    const setback = truck ? 0.074 : hatch ? 0.058 : pride ? 0.091 : 0.082;
    const sweep = truck ? 0.009 : hatch && e > 0 ? 0.014 : hatch ? 0.07 : pride ? 0.027 : 0.042;
    const edge = L - round - setback - sweep;
    const corner = W - round, arc = corner + round * Math.PI / 2;
    const wheel = Math.abs(axles[e < 0 ? 0 : 1]);
    return { e, round, setback, sweep, edge, corner, arc, end: arc + edge - wheel - radius - lip };
  };
  const frontEnd = section(-1), rearEnd = section(1);
  const belt = (z) => {
    if (z < a) {
      const t = (z + frontEnd.edge) / (a + frontEnd.edge);
      return mix(nose, front, t) + bow(t) * (hatch ? 0.058 : truck ? 0.014 : 0.022);
    }
    if (z > d) {
      const t = (z - d) / (rearEnd.edge - d);
      return mix(rear, tail, t) + bow(t) * (hatch || truck ? 0 : 0.011);
    }
    return mix(front, rear, (z - a) / (d - a));
  };
  const rail = (z) => (hatch ? 0.496 + 0.047 * z : truck ? 0.66 : 0.474 + 0.017 * z);
  const fold = (z) => belt(z) - (truck ? 0.096 : hatch ? 0.139 : pride ? 0.128 : 0.105);
  const rocker = sill + 0.064;
  // Sill return, door dish, rubbing strip, sharp swage, then the rollover
  // into the glass. Use the same section for the attached parts and gaps.
  const waist = (z) => {
    const crease = fold(z), rub = Math.min(rail(z), crease - 0.093), high = belt(z);
    return [
      [sill, 0.068], [sill + 0.023, 0.043], [rocker, 0.038], [rocker + 0.021, 0.048],
      [rub - 0.068, 0.019], [rub, 0.009], [rub + 0.038, 0.016],
      [crease - 0.016, 0.005], [crease, 0], [crease + 0.013, 0.006],
      [high - 0.045, truck ? 0.008 : 0.022], [high - 0.014, truck ? 0.019 : 0.038],
      [high, truck ? 0.028 : hatch ? 0.067 : 0.054],
    ];
  };
  const taper = (z) => (truck ? 0.007 : hatch ? 0.048 : 0.026) * (z / L) ** 4;
  const width = (z, y) => W - taper(z) - profile(waist(z), y);
  const flank = (s) => (z, y, out = 0) => [s * (width(z, y) + out), y, z];
  const car = {
    ...spec, b, detail, taxi, truck, pride, hatch, samand, sill, radius, lip, belt, rail,
    rocker, width, flank, fold, waist,
    split: truck ? 0.052 : pride ? 0.104 : hatch ? 0.147 : 0.114,
    cut: truck ? 0.052 : pride ? 0.978 : hatch ? 1.174 : samand ? 1.186 : 1.214,
  };
  sides(car, -frontEnd.edge, rearEnd.edge);
  for (const end of [frontEnd, rearEnd]) {
    sheetMetal(car, end);
    fittings(car, end);
  }
  cabin(car);
  if (truck) pickup(car);
}

function sides(car, first, last) {
  const { b, W, L, R, detail, truck, pride, hatch, samand, axles, cabin: [a, , , d], sill,
    lip, radius, belt, rail, fold, flank, rocker, split, cut, taxi, waist } = car;
  const stations = [[first, sill]], wells = [];
  const n = detail ? 16 : 6;
  for (const centre of axles) {
    // The rear wing of the old Kia and the 405 is flatter over the tyre.
    const flatten = centre > 0 && !truck && !hatch ? 0.026 : 0;
    const edge = (i, offset) => {
      const r = radius + offset, t = ((i - 1) / n) * Math.PI;
      if (i === 0 || i === n + 2) return [centre + (i ? r : -r), sill];
      return [centre - r * Math.cos(t), R + 0.01 + r * Math.sin(t) - flatten * Math.sin(t) ** 6];
    };
    for (let i = 0; i <= n + 2; i++) stations.push(edge(i, detail ? lip : 0));
    wells.push(edge);
    if (centre < 0) {
      if (detail) stations.push([-0.546, sill], [split, sill], [0.584, sill]);
      else stations.push([0.04, sill]);
    }
  }
  stations.push([last, sill]);
  // Match the exact deck/cab boundary even where it crosses a wheel opening.
  for (const z of [a, d]) {
    const i = stations.findIndex(([p]) => p > z);
    if (i < 1) continue;
    const [z0, y0] = stations[i - 1], [z1, y1] = stations[i];
    if (z - z0 > 0.001 && z1 - z > 0.001)
      stations.splice(i, 0, [z, mix(y0, y1, (z - z0) / (z1 - z0))]);
  }
  const rows = stations.map(([z]) => detail ? waist(z).map(([y]) => y) : [sill, rail(z), fold(z), belt(z)]);
  b.box(dark, 0, sill + 0.026, pride ? -0.164 : 0, 2 * W - 0.362, 0.085,
    2 * L - (pride ? 0.81 : 0.477));
  for (const s of signs) {
    const face = flank(s);
    b.patch(paint, stations.length - 1, rows[0].length - 1, (_, __, i, j) => {
      const [z, h] = stations[i];
      let y = Math.max(rows[i][j], h + j * 0.001);
      // Recess the valance behind the wraparound bumper at both ends.
      const apron = z < axles[0] - radius - lip || z > axles[1] + radius + lip;
      if (pride && apron && z > 0) y += 0.09 * sat((0.31 - y) / 0.13);
      return face(z, y, apron && y < 0.33 ? -0.035 : 0);
    });
    for (const edge of wells) {
      if (detail) {
        const offsets = [[0, 0.008], [0.18, 0.021], [0.53, 0.017], [1, 0]];
        b.patch(paint, n + 2, 3, (_, __, i, j) => {
          const [k, h] = offsets[j];
          return face(...edge(i, k * lip), h);
        });
      }
      // Tub wall *and* inboard liner: no views through to the opposite wheel.
      b.patch(dark, n + 2, 2, (_, __, i, j) => {
        const [z, y] = edge(i, 0);
        return j ? [s * (W - 0.242), j === 1 ? y : sill, z] : face(z, y, detail ? 0.008 : 0);
      });
    }
    const start = axles[0] + radius + lip, finish = axles[1] - radius - lip;
    if (!truck) {
      const x0 = start + 0.014, x1 = finish - 0.012;
      const trim = (z, h, out) => face(z, rail(z) + h, out);
      const reach = hatch ? 0.043 : 0.03;
      const mould = rounded(trim, x0, x1, -reach, reach, hatch ? 0.04 : 0.017, 0.006);
      inset(b, (u, v, out) => mould(u, v, out + 0.009 * bow(v)),
        detail ? 7 : 2, detail ? 4 : 1, satin, undefined, detail && plastic, 0.013, 0.007, 0.1);
      if (taxi) {
        b.patch(enamel, detail ? 24 : 6, 1, (u, v) => {
          const z = mix(-1.77, 1.867, u);
          return face(z, fold(z) + 0.011 + v * 0.047, 0.011);
        }, 'stripe');
        b.patch(enamel, 1, 2, (u, v) => face(-0.56 - 0.202 * s * (u - 0.5), 0.544 + 0.202 * v, 0.012), 'city');
      }
    }
    if (!detail) continue;
    b.patch(dark, 1, 1, (u, v) => face(mix(start, finish, u), sill, -0.149 * v));
    for (const z of axles) b.box(rubber, s * (W - 0.095), sill + 0.018, z + radius, 0.184, truck ? 0.36 : 0.21, 0.016);
    const foot = a + 0.038, bottom = Math.max(start + 0.035, foot + 0.039);
    const lowGap = (z) => [z, rocker + 0.006];
    const shoulder = (z) => [[z, fold(z)], [z, fold(z) + 0.013], [z, belt(z) - 0.045],
      [z, belt(z) - 0.014], [z, belt(z)]];
    seam(b, face, [lowGap(bottom + 0.042), [bottom, rocker + 0.03], [bottom - 0.01, rail(bottom)],
      ...shoulder(foot)]);
    seam(b, face, [lowGap(bottom + 0.04), lowGap(truck ? cut : finish - 0.063)]);
    for (const z of truck ? [cut] : [split, cut]) {
      if (z === split || truck) {
        seam(b, face, [lowGap(z + 0.018), [z + 0.014, rocker + 0.062], [z - 0.01, rail(z)],
          ...shoulder(z)]);
      } else {
        const steps = [lowGap(finish - 0.063), [finish - 0.021, rocker + 0.033], [finish - 0.013, R]];
        for (let i = 1; i <= 6; i++) {
          const theta = Math.acos((axles[1] - z + 0.028) / (radius + lip + 0.013)) * i / 6;
          steps.push([axles[1] - (radius + lip + 0.013) * Math.cos(theta), R + 0.01 + (radius + lip + 0.013) * Math.sin(theta)]);
        }
        steps.push([z - 0.026, R * 2 + 0.105], [z - 0.013, fold(z) - 0.042], ...shoulder(z));
        seam(b, face, steps, 0.006, 0.006);
      }
      const x = z - (pride ? 0.148 : 0.152), y = belt(x) - (hatch ? 0.151 : 0.075);
      if (hatch) {
        disk(b, face, gap, x, y, 0.064, 0.061, 0.006);
        disk(b, face, paint, x, y - 0.008, 0.058, 0.051, 0.009);
      } else {
        inset(b, rounded(face, x - 0.079, x + 0.079, y - 0.059, y + 0.026, 0.034, 0.002),
          2, 5, gap, undefined, paint, 0.006, 0.07, 0.09);
      }
      inset(b, rounded(face, x - 0.073, x + 0.073, y - 0.025, y + 0.026, 0.017, 0.01),
        3, 4, hatch ? paint : truck ? chrome : plastic, undefined, rubber, 0.016, 0.05, 0.11);
      if (z === split) {
        disk(b, face, chrome, x + (pride ? 0.099 : 0.03), y - (pride ? 0 : 0.096), 0.015, 0.015, 0.01, 0.006);
      }
      if (!truck) seam(b, face, [[z - 0.01, rail(z) - 0.027], [z - 0.01, rail(z) + 0.027]], 0.006, 0.026, rubber);
    }
    if (s < 0) {
      const z = axles[1] + (hatch ? 0.036 : 0.119), y = truck ? 0.91 : belt(z) - (hatch ? 0.148 : 0.194);
      if (hatch || samand) {
        disk(b, face, gap, z, y, 0.078, 0.078, 0.006, 0, 20);
        disk(b, face, hatch ? paint : plastic, z, y, 0.072, 0.072, 0.009, 0.002, 20);
      } else {
        inset(b, rounded(face, z - 0.097, z + 0.097, y - 0.079, y + 0.079, 0.031, 0.004),
          2, 6, paint, undefined, gap, 0.004, 0.036, 0.039);
        disk(b, face, chrome, z + 0.056, y, 0.013, 0.013, 0.014, 0.006);
      }
    }
    const z = axles[0] + (truck ? 0.272 : 0.208), y = fold(z) - 0.064;
    inset(b, rounded(face, z - 0.035, z + 0.035, y - 0.021, y + 0.021, 0.012, 0.003),
      2, 3, lens, hatch ? 'reverse' : 'indicator', gap, 0.011, 0.06, 0.08);
  }
}

// Develop each end as one continuous surface: a bowed centre, circular
// corners and straight returns to the fenders. 'x' is arc distance from
// the centre, so a moulding can continue around the corner at constant depth.
function sheetMetal(car, end) {
  const { b, L, detail, truck, pride, hatch, samand, width, belt, taxi, sill, cabin: [a, , , d] } = car;
  const { e, arc, round, sweep, corner, edge, setback } = end;
  const back = e === 1;
  const station = e * edge, join = back ? d : a, high = belt(station);
  const crown = truck ? 0.021 : hatch ? 0.049 : 0.036;
  const slope = truck ? 0.015 : hatch ? 0.151 : samand ? 0.129 : 0.079;
  const top = (x) => high + crown * (1 - (x / arc) ** 2);
  const wrap = (x, y, out = 0) => {
    const s = x < 0 ? -1 : 1, u = Math.abs(x);
    if (u > arc) {
      const z = e * (edge + arc - u);
      return [s * (width(z, y) + out), y, z];
    }
    const m = (Math.min(u, corner) / corner);
    const turn = Math.max(0, (u - corner) / round);
    const c = Math.cos(turn), r = Math.sin(turn);
    const roll = slope * (Math.max(0, y - 0.53) + 0.045 * sat((y - high + 0.021) / 0.021));
    const w = m * (width(station, y) - round) + (round + out) * r;
    const z = L - setback - sweep * m * m - round * (1 - c) + c * (out - roll);
    return [s * w, y, e * z];
  };
  // Press the licence recess into the boot, rather than floating a thick
  // plaque in front of it. Sample both lips of the recess explicitly.
  const press = back && (pride || hatch || samand);
  const plateY = pride ? 0.704 : hatch ? 0.684 : 0.742;
  const half = samand ? 0.337 : 0.354;
  const depth = detail && press ? 0.047 : 0;
  const low = plateY - 0.103, hi = plateY + 0.113;
  const face = (x, y, out = 0) => {
    if (depth) {
      const t = sat(Math.min(hi - y, y - low) / 0.028);
      out -= depth * t * sat((half - Math.abs(x) - (hi - y) * 0.068) / 0.046);
    }
    return wrap(x, y, out);
  };
  const turns = detail ? 6 : 2;
  const right = detail
    ? (press ? [0.173, half - 0.066, half - 0.046, half - 0.012, half] : [0.167, 0.325, 0.438])
    : [0.327];
  if (detail && corner > 0.605) right.push(0.528);
  for (let j = 0; j <= turns; j++) right.push(mix(corner, arc, j / turns));
  const across = [...right.map((x) => -x).reverse(), 0, ...right];
  const levels = detail
    ? [sill, 0.437, 0.535, ...(press ? [low, low + 0.009, low + 0.028, hi - 0.028, hi - 0.009, hi] : []),
      high - 0.089, high - 0.046, high - 0.016]
    : [sill, 0.52];
  b.patch(paint, across.length - 1, levels.length, (_, __, i, j) => {
    const x = across[i];
    const y = !j && pride && back ? 0.27 : levels[j];
    return face(x, j === levels.length ? top(x) : y, j === 0 ? -0.05 : 0);
  });
  const deck = (u, t, out = 0) => {
    const x = u * arc;
    const [endX, endY, endZ] = wrap(x, top(x));
    const y0 = belt(join) + crown * (1 - u * u);
    const z0 = join + e * (truck ? 0.017 : 0.064) * (1 - u * u);
    const bulge = back ? (hatch || truck ? 0 : 0.011) : hatch ? 0.058 : truck ? 0.014 : 0.022;
    const ridge = Math.max(0, 1 - Math.abs(Math.abs(u) - (back ? 0.7 : 0.61)) * 7);
    return [
      mix(u * width(join, belt(join)), endX, t),
      mix(y0, endY, t) + bow(t) * (bulge + ridge * (back ? 0.004 : 0.013)) + out,
      mix(z0, endZ, t),
    ];
  };
  b.patch(paint, across.length - 1, detail ? 7 : 2, (_, v, i) => deck(across[i] / arc, v));
  const lid = pride ? 0.431 : samand ? 0.529 : hatch ? 0.54 : 0.632;
  if (detail && !(back && truck)) {
    for (const s of signs) {
      b.patch(gap, 1, 8, (u, v) => {
        const t = mix(back ? 0.797 : 0.903, back ? lid / arc : truck ? 0.752 : hatch ? 0.43 : 0.727, v);
        return deck(s * (t + (u - 0.5) * 0.009), v, 0.004);
      });
      if (back) {
        const y0 = hatch ? 0.556 : 0.574;
        const dx = pride ? 0.013 : hatch ? -0.061 : 0;
        seam(b, wrap, [[s * (lid + dx - 0.014), y0], [s * (lid + dx), y0 + 0.016],
          [s * (lid + dx), hi - 0.024], [s * lid, high - 0.018], [s * lid, top(lid)]], 0.007);
      }
    }
    if (!back || hatch || pride || samand) {
      const span = back ? lid : 0.728 * arc;
      b.patch(gap, 16, 1, (u, v) => {
        const x = (2 * u - 1) * span;
        return wrap(x, (back ? hatch ? 0.556 : 0.574 : top(x) - 0.012) + v * 0.006, 0.005);
      });
    }
    if (hatch && !back) {
      for (const u0 of [-0.71, -0.567]) {
        b.patch(plastic, 3, 5, (u, v) => deck(u0 + 0.119 * u, 0.073 + 0.317 * v, 0.009));
        for (let k = 0; k < 4; k++)
          b.patch(dark, 1, 4, (u, v) => deck(u0 + k * 0.028 + 0.014 * u, 0.079 + 0.303 * v, 0.012));
      }
    }
  }
  if (back && taxi)
    b.patch([0x418acf, 0, 0.29, 0.26, 0], 4, 7, (u, v) => deck(0.136 * (u * 2 - 1), v, 0.004));
  Object.assign(end, { wrap, face, deck, across, high, plateY, back });
}

function pickup({ b, detail, L, W }) {
  const floor = 1.151, wall = 1.578, roof = 1.858;
  b.box(dark, 0, floor, 1.215, 1.554, 0.023, 2.084);
  if (detail)
    for (let i = -6; i <= 6; i++) b.box(plastic, i * 0.115, floor + 0.016, 1.21, 0.039, 0.017, 2.037);
  for (const s of signs) {
    b.box(paint, s * 0.794, 1.335, 1.222, 0.055, 0.465, 2.143);
    b.box(paint, s * 0.794, wall, 1.222, 0.08, 0.046, 2.143);
    b.box(paint, s * 0.794, roof, 1.222, 0.076, 0.079, 2.143);
    b.box(rubber, s * 0.719, 0.289, 1.87, 0.229, 0.431, 0.027);
    for (let i = 0; i <= 5; i++) {
      const z = 0.186 + i * 0.413;
      b.box(paint, s * 0.815, 1.485, z, 0.056, 0.786, 0.046);
      if (!detail) continue;
      b.box(chrome, s * W, 1.109, z, 0.026, 0.136, 0.052);
      b.box(plastic, s * W, 1.079, z + 0.048, 0.022, 0.043, 0.096);
    }
    if (detail) {
      b.box(paint, s * 0.797, 1.704, 1.225, 0.041, 0.032, 2.14);
      b.box(paint, s * 0.815, 1.207, 1.225, 0.03, 0.026, 2.14);
      b.box(paint, s * 0.815, 1.462, 1.225, 0.03, 0.026, 2.14);
      b.box(dark, s * 0.831, 0.832, 0.149, 0.02, 0.58, 0.018);
      b.box(chrome, s * 0.805, 0.324, -0.457, 0.143, 0.044, 1.011);
      b.box(plastic, s * 0.842, 1.05, 1.215, 0.014, 0.016, 2.086);
      b.box(paint, s * 0.842, 1.081, 1.215, 0.028, 0.044, 2.086);
      b.box(paint, s * 0.785, 1.788, -0.428, 0.04, 0.044, 1.216);
      for (const z of [-0.747, -0.046])
        b.box(paint, s * 0.783, 1.746, z, 0.041, 0.146, 0.052);
      for (const z of [0.51, 0.872, 1.234, 1.596, 1.958])
        b.box(paint, s * 0.838, 0.94, z, 0.021, 0.15, 0.036);
    }
  }
  const z = L - 0.06;
  b.box(paint, 0, 1.335, z - 0.028, 1.542, 0.471, 0.054);
  b.box(paint, 0, wall, z, 1.632, 0.052, 0.064);
  b.box(paint, 0, 1.482, 0.187, 1.59, 0.818, 0.063);
  b.box(paint, 0, roof, -0.466, 1.692, 0.079, 1.424);
  if (detail) {
    for (const y of [1.207, 1.482]) b.box(paint, 0, y, z, 1.517, 0.039, 0.036);
    for (const s of signs) {
      b.box(chrome, s * 0.586, 1.147, z + 0.017, 0.174, 0.048, 0.043);
      b.box(chrome, s * 0.742, 1.493, z + 0.012, 0.038, 0.151, 0.027);
    }
  }
  b.quad(enamel, [-0.404, 1.254, z], [0.404, 1.254, z], [0.404, 1.439, z], [-0.404, 1.439, z], 'ZAMYAD');
}
