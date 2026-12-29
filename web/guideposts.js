// Plan in metres along a continuous route, before splitting into streaming
// cells. A short OSM bridge or merge is not a new highway or a new exit.
function heading(road) {
  const l = road.line;
  const x = l.at(-3) - l[0], z = l.at(-2) - l[1];
  return Math.abs(x) > Math.abs(z) ? (x > 0 ? ['شرق', 'East'] : ['غرب', 'West'])
    : z > 0 ? ['جنوب', 'South'] : ['شمال', 'North'];
}

function throughName(r, fallback) {
  const [df, de] = heading(r);
  const road = r.fa || r.en ? r : fallback;
  let fa = road?.fa, en = road?.en;
  if (r.ashrafi) {
    fa = 'بزرگراه اشرفی اصفهانی';
    en = 'Ashrafi Esfahani Expwy';
  }
  if (!fa && !en) return ['مسیر اصلی · ' + df, 'Through traffic · ' + de];
  if (r.twoWay) return [fa, en];
  return [fa && !fa.includes(df) ? fa + ' · ' + df : fa,
    en && !en.includes(de) ? en + ' · ' + de : en];
}

function turn(road, link) {
  const a = road.line, b = link.line;
  const j = Math.min(9, b.length - 3);
  const cross = (a.at(-3) - a.at(-6)) * (b[j + 1] - b[1]) -
    (a.at(-2) - a.at(-5)) * (b[j] - b[0]);
  return cross < 0 ? -1 : 1;
}

export function planSigns(roads, starts, destinations) {
  for (const r of roads) {
    r.boards = [];
    if (!r.link) continue;
    const [df, de] = heading(r);
    r.destination = destinations[r.id] || r.exit ||
      ((r.fa || r.en) ? [r.fa, r.en] : ['خروجی محلی · ' + df, 'Local exit · ' + de]);
  }
  const runs = new Map();
  for (const r of roads) {
    if (!r.major && !r.link) continue;
    const key = `${r.stream}:${r.link}`;
    if (!runs.has(key)) runs.set(key, []);
    runs.get(key).push(r);
  }
  for (const run of runs.values()) {
    run.sort((a, b) => a.phase - b.phase);
    const ramp = run[0].link;
    const begin = run[0].phase;
    const end = run.at(-1).phase + run.at(-1).length;
    const nodes = [];
    const named = run.find(r => r.fa || r.en);
    for (const r of run) {
      if (r.ashrafi) {
        const l = r.line;
        for (const [d, fa, en] of [
          [2914, 'جلال آل احمد', 'Jalal Al Ahmad'], [3940, 'مرزداران', 'Marzdaran'],
          [4990, 'حکیم', 'Hakim'], [5670, 'همت', 'Hemmat Expwy'],
          [6644, 'میدان پونک', 'Punak Sq.'], [7830, 'نیایش', 'Niayesh'],
        ]) {
          const t = (-d * 10 - l[1]) / (l.at(-2) - l[1]);
          if (t >= 0 && t < 1)
            nodes.push({ at: r.phase + t * r.length, exit: [fa, en], side: 1 });
        }
      }
      const b = starts.get(r.line.at(-3) + ':' + r.line.at(-2)) || [];
      const link = b.find(q => q.link && q !== r.next) ||
        (!ramp ? b.find(q => q.link) : null);
      if (!link && !r.exit) continue;
      const exit = r.exit || link.destination;
      const side = link ? turn(r, link) : 1;
      nodes.push({ at: r.phase + r.length, exit, side });
    }
    nodes.sort((a, b) => a.at - b.at);
    // Reserve room for advance exit boards first. Fill the intervening
    // stretches with reassurance signs and repeat the next exit farther out.
    const stations = [];
    const reserve = d => {
      if (stations.every(v => Math.abs(v - d) > (ramp ? 44 : 68))) stations.push(d);
    };
    for (const n of nodes) {
      const lead = Math.min(ramp ? 48 : 112, (n.at - begin) * 0.6);
      reserve(n.at - lead);
    }
    const spacing = ramp ? 162 : 226;
    const count = Math.ceil((end - begin) / spacing);
    for (let i = 0; i < count; i++) reserve(begin + (i + 0.45) * (end - begin) / count);
    for (const d of stations) {
      const r = run.find(q => q.phase <= d && d < q.phase + q.length);
      if (!r) continue;
      const next = nodes.find(n => n.at > d && n.at - d < (ramp ? 135 : 480));
      const label = ramp ? r.destination : throughName(r, named);
      const extra = next && next.exit[0] !== label[0];
      r.boards.push({
        d: d - r.phase, label, side: next?.side || 1,
        exit: extra ? next.exit : null,
        metres: extra ? Math.round((next.at - d) / 10) * 10 : 0,
      });
    }
  }
}
