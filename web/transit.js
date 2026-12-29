// Stops belong to route relations. A track crossing is never an interchange.
export const stations = [],
  lines = [];
let loading;
export function loadTransit() {
  return (loading ??= fetch('/assets/metro.json')
    .then((r) => r.json())
    .then((data) => {
      lines.push(...data.lines);
      for (const [id, s] of data.stations.entries()) {
        const routes = lines.filter((l) => l.stops.includes(id));
        const street = Math.abs(s.door[0]) < 30140 && Math.abs(s.door[1]) < 23540;
        const place = [
          s.en + ' Metro',
          'مترو ' + s.fa,
          ...s.door,
          'metro',
          `Tehran Metro · ${routes.map((l) => 'L' + l.id).join(' / ')}`,
        ];
        stations.push({ ...s, id, routes, place, street });
      }
    }));
}
export function closestStation(x, z) {
  let best,
    d = Infinity;
  for (const s of stations) {
    const r = Math.hypot(s.door[0] - x, s.door[1] - z);
    if (s.street && r < d) {
      best = s;
      d = r;
    }
  }
  return best;
}
export const terminus = (line, dir) => stations[line.stops.at(dir === 1 ? -1 : 0)];
export function departures(stop) {
  return stop.routes.flatMap((line) => {
    const i = line.stops.indexOf(stop.id);
    return [1, -1].filter((dir) => line.stops[i + dir] != null).map((dir) => ({ line, dir, i }));
  });
}
// All stations reachable without changing service form a leg. Charge four
// stop equivalents for each change. Retain the actual direction and platform.
export function itinerary(start, end) {
  const queue = [{ stop: start, cost: 0, legs: [] }],
    best = new Map([[start, 0]]);
  while (queue.length) {
    queue.sort((a, b) => b.cost - a.cost);
    const { stop, cost, legs } = queue.pop();
    if (stop === end) return legs;
    if (cost > best.get(stop)) continue;
    for (const { line, dir, i } of departures(stop)) {
      for (let j = i + dir; line.stops[j] != null; j += dir) {
        const to = stations[line.stops[j]],
          count = Math.abs(j - i),
          fare = cost + 4 + count;
        if (fare >= (best.get(to) ?? Infinity)) continue;
        best.set(to, fare);
        queue.push({ stop: to, cost: fare, legs: [...legs, { line, dir, to, count }] });
      }
    }
  }
  return [];
}

export function drawTransit(c, v) {
  c.save();
  c.lineCap = c.lineJoin = 'round';
  for (const l of lines) {
    c.beginPath();
    for (const track of l.tracks) {
      c.moveTo(...v.project(...track[0]));
      for (const p of track) c.lineTo(...v.project(...p));
    }
    c.strokeStyle = '#111325';
    c.lineWidth = 6;
    c.stroke();
    c.strokeStyle = l.color;
    c.lineWidth = 3.5;
    c.stroke();
  }
  for (const s of stations) {
    const [x, y] = v.project(...s.p);
    if (x < -100 || y < 0 || x > v.w || y > v.h) continue;
    const hub = s.routes.length > 1;
    c.beginPath();
    c.arc(x, y, hub ? 5 : 3, 0, Math.PI * 2);
    c.strokeStyle = hub ? '#171521' : s.routes[0].color;
    c.lineWidth = 2;
    c.fillStyle = '#fff';
    c.fill();
    c.stroke();
    if (v.scale < (hub ? 21 : 7)) {
      c.font = 'bold 11px Inter';
      c.strokeStyle = '#121523';
      c.lineWidth = 3;
      c.strokeText(s.en, x + 8, y - 5);
      c.fillText(s.en, x + 8, y - 5);
    }
  }
  c.restore();
}
