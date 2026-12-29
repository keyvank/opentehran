// Sample drives around the city. Styling and geometry are selected by
// the link flag in expressways.json, independently of these bookmarks.
export const rampDrives = [
  ['Sattari · Hemmat loop', 'رمپ ستاری به همت', -7690, -6020, 4338776],
  ['Hamedani · Azadegan loop', 'رمپ همدانی · آزادگان', -13388, -4236, 93213682],
  ['Chamran north ramp', 'رمپ چمران شمال', -1151, -5506, 4832323],
  ['Kordestan south ramp', 'رمپ کردستان جنوب', 450, -8633, 152211004],
  ['Bagheri south loop', 'رمپ باقری جنوب', 12303, -7366, 368419715],
  ['Azadegan east loop', 'رمپ آزادگان شرق', -1028, 9688, 36448241],
  ['Darvish Bridge loop', 'رمپ پل شهید درویش', -2860, -4545, 179485628],
  ['Sepah underpass', 'زیرگذر میدان سپاه', 3530, -750, 1308118202],
  ['Sa’idi · Azadi ramp', 'رمپ سعیدی · آزادی', -6509, 50, 208969536],
];
export const rampPlaces = rampDrives.map(([en, fa, x, z]) => [en, fa, x, z, 'view', 'Interchange · Drive']);

// Round sampled bends using a quadratic fillet, in decimetres. Keep all
// shared nodes and the tangent at each end of a way. Limit the setback on
// short intervals so two adjacent fillets cannot cross one another.
export function roundRamp(line, joints) {
  const out = line.slice(0, 3);
  for (let i = 3; i < line.length - 3; i += 3) {
    const x = line[i], z = line[i + 1], h = line[i + 2];
    const dx = x - line[i - 3], dz = z - line[i - 2];
    const u = line[i + 3] - x, v = line[i + 4] - z;
    const l = Math.hypot(dx, dz), m = Math.hypot(u, v);
    const bend = Math.atan2(Math.abs(dx * v - dz * u), dx * u + dz * v);
    if (bend < 0.075 || Math.min(l, m) < 14 || joints.has(x + ':' + z)) {
      out.push(x, z, h);
      continue;
    }
    const steps = Math.ceil(bend / 0.19) + 1;
    const cut = Math.min(51, 0.41 * l, 0.41 * m);
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, a = (1 - t) ** 2 * cut / l, b = t * t * cut / m;
      out.push(x - a * dx + b * u, z - a * dz + b * v,
        h + a * (line[i - 1] - h) + b * (line[i + 5] - h));
    }
  }
  out.push(...line.slice(-3));
  return out;
}
