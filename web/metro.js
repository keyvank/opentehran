import { stations, lines, closestStation, departures, terminus, itinerary } from './transit.js';
import { entrances, platformScene, doorAt } from './platform.js';
import { $, esc, dist, icon, approx } from './hud.js';
import { clamp } from './city.js';

const chip = (l) => `<b style="--rail:${l.color}">L${l.id}</b>`;
const label = (s) => `${s.en} · ${s.fa}`;
const service = ({ line, dir }) => `L${line.id} → ${terminus(line, dir).en}`;
const same = (a, b) => a?.line === b?.line && a?.dir === b?.dir;
export const fold = (s) =>
  s
    .toLowerCase()
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک')
    .replace(/[^\p{Letter}\p{Number}]/gu, '');
export function dialog(game, title, body) {
  game.keys.clear();
  const d = $('dialog');
  d.innerHTML = `<h2>${title}<button class="round" title="Close">${icon('x')}</button></h2>${body}`;
  d.querySelector('button').onclick = () => d.close();
  if (!d.open) d.showModal();
  return d;
}

export class Metro {
  inside = false;
  constructor(game) {
    this.game = game;
    this.gates = entrances(game.scene);
    $('ride').onclick = () => this.planner();
  }
  async load() {
    this.render = await platformScene();
  }
  planner(goal) {
    const g = this.game,
      origin = this.inside ? this.stop : closestStation(g.x, g.z);
    const d = dialog(
      g,
      'Tehran Metro · مترو',
      `
      <label>From<select id="railFrom" ${this.inside ? 'disabled' : ''}>${stations
        .filter((s) => s.street || (this.inside && s === origin))
        .map(
          (s) => `<option value="${s.id}" ${s === origin ? 'selected' : ''}>${esc(label(s))}</option>`,
        )
        .join('')}</select></label>
      <div id="railSteps"></div>
      <input id="railSearch" dir="auto" placeholder="Find station · جستجوی ایستگاه" aria-label="Find a station">
      <div class="lineChips">${lines.map((l) => `<button title="${esc(service({ line: l, dir: 1 }))}">${chip(l)}</button>`).join('')}</div>
      <div class="guideList" id="railList"></div>`,
    );
    const start = () => stations[+$('railFrom').value];
    let end = goal || this.goal,
      filter;
    const show = () => {
      const steps = end ? itinerary(start(), end) : [],
        box = $('railSteps');
      box.innerHTML = `${steps.map(({ line, dir, to, count }) => `<div>${chip(line)} ${esc(terminus(line, dir).en)} · ${count} stops<br>↳ ${esc(to.en)}</div>`).join('')}
        ${end && !end.street ? '<small>Outside the street extract · platform and return trains only</small><br>' : ''}
        <button id="railStart">${this.inside ? 'Use this route' : `Visit ${esc(start().en)} entrance`}</button>
        <br><small>${this.inside ? 'Change trains on the platform.' : approx(dist([g.x, g.z], start().door)) + ' to entrance · walk forward or use X'} · Accelerated service</small>`;
      $('railStart').onclick = () => {
        d.close();
        if (!this.inside) return this.visit(start(), end);
        this.goal = end;
        this.setLeg(steps[0]);
        if (!this.onboard && steps.length) this.select(steps[0], true);
        this.hudKey = null;
      };
    };
    const list = () => {
      const text = fold($('railSearch').value);
      const matches = (filter ? filter.stops.map((i) => stations[i]) : stations).filter((s) =>
        fold(label(s)).includes(text),
      );
      const el = $('railList');
      el.innerHTML =
        matches
          .map(
            (s) =>
              `<button data-id="${s.id}">${s.routes.map(chip).join('')}<span>${esc(s.en)}<small>${esc(s.fa)}</small></span>${s === end ? '✓' : '→'}</button>`,
          )
          .join('') || 'No matching station';
      for (const b of el.children)
        b.onclick = () => {
          end = stations[+b.dataset.id];
          show();
          list();
        };
    };
    for (const [i, b] of d.querySelectorAll('.lineChips button').entries())
      b.onclick = () => {
        filter = filter === lines[i] ? null : lines[i];
        for (const [j, v] of d.querySelectorAll('.lineChips button').entries())
          v.ariaPressed = String(lines[j] === filter);
        list();
      };
    $('railFrom').onchange = show;
    $('railSearch').oninput = list;
    show();
    list();
  }
  visit(s, goal = null) {
    const [x, z] = s.door;
    return this.game.jump([x, z + 10], { heading: 0, pitch: 0.14, station: s, goal });
  }
  reset() {
    document.body.classList.remove('onRail');
    this.inside = this.onboard = false;
    this.requested = false;
    this.hudKey = this.goal = this.near = this.alightAt = null;
    $('railPanel').hidden = true;
  }
  street() {
    const g = this.game;
    this.gates(g.x, g.z);
    const s = closestStation(g.x, g.z);
    const x = g.x - s.door[0],
      z = g.z - s.door[1];
    this.near = !g.drive && Math.abs(x) < 12 && z > -0.5 && z < 17 ? s : null;
    if (this.near && Math.abs(x) < 2.78 && z < 0.75) return this.enter(s);
    this.hud();
  }
  enter(s) {
    this.stop = s;
    this.inside = true;
    this.onboard = false;
    const g = this.game;
    g.speed = g.yaw = 0;
    g.keys.clear();
    g.drive = false;
    g.state.dest = g.state.route = null;
    document.body.classList.add('onRail');
    this.select((this.goal && itinerary(s, this.goal)[0]) || departures(s)[0], false);
    this.x = 0;
    this.z = 31.6;
    g.pitch = -0.45;
    this.hud();
  }
  // Keep the agreed interchange for the entire leg. Replanning at every
  // station makes a new transfer look free and changes the published trip.
  setLeg(leg) {
    this.alightAt = leg && same(leg, this) ? leg.to : null;
  }
  select({ line, dir }, onPlatform = true) {
    const g = this.game;
    this.line = line;
    this.dir = dir;
    this.setLeg(this.goal && itinerary(this.stop, this.goal)[0]);
    this.index = line.stops.indexOf(this.stop.id);
    this.destination = terminus(line, dir);
    this.next = stations[line.stops[this.index + dir]];
    [g.x, g.z] = this.stop.p;
    this.x = 0;
    this.z = onPlatform ? 4.6 : 31.6;
    g.heading = 0;
    g.pitch = 0;
    g.dirty = true;
    this.opened = 0;
    this.phase = 'approach';
    this.progress = this.timer = 0;
  }
  async exit() {
    if (this.onboard || this.game.loading) return;
    if (!this.stop.street) {
      this.z = 5;
      this.game.pitch = 0;
      this.game.heading = 0;
      return this.game.toast('Beyond the street map · take a return train');
    }
    const [x, z] = this.stop.door;
    const taj = this.stop.en === 'Tajrish';
    this.z = Math.min(32, this.z);
    const ok = await this.game.jump([x, z + 3.4], {
      heading: taj ? -1.23 : Math.PI,
      pitch: 0,
      station: this.stop,
    });
    if (ok && taj) this.game.toast('West along Shahrdari · Bazaar → Tajrish Square');
  }
  action() {
    const g = this.game;
    if (g.loading) return;
    if (!this.inside) return this.near ? this.enter(this.near) : this.planner();
    if (this.z > 8) {
      this.z = 4.9;
      this.x = 0;
      g.pitch = 0;
      g.heading = 0;
    } else if (this.phase === 'dwell') {
      this.x = doorAt(this.x);
      this.onboard = !this.onboard;
      this.z = this.onboard ? -1.57 : 3.7;
      g.heading = this.onboard ? (this.dir * Math.PI) / 2 : Math.PI;
      g.pitch = 0;
      if (this.onboard) this.timer = Math.min(8.7, Math.max(7, this.timer));
    } else if (this.onboard) this.requested = !this.requested;
    else if (this.phase === 'approach') this.timer = 4.8;
    this.hudKey = null;
    g.dirty = true;
  }
  move(dx, dz) {
    const free = (x, z) => {
      if (z > 8) return Math.abs(x) < 2.7;
      if (Math.abs(x) > 62 || z < -2.72) return false;
      if (z > 0) {
        const col = Math.round(x / 7.8);
        if (col && Math.abs(x - col * 7.8) < 0.65 && z > 5.06 && z < 6.45) return false;
        if (z > 6.48 && Math.abs(x) > 2.7) return false;
      }
      if (z < 0.23 && z > -0.39) return this.phase === 'dwell' && Math.abs(x - doorAt(x)) < 0.61;
      if (z < -0.38 && Math.abs(doorAt(x) - x) > 0.67 && (z > -0.91 || z < -2.42)) return false;
      return true;
    };
    if (free(this.x + dx, this.z)) this.x += dx;
    if (free(this.x, this.z + dz)) this.z += dz;
    if (this.z > 32.9) return this.exit();
    if (this.z < -0.38) this.onboard = true;
    else if (this.z > 0.22) this.onboard = false;
    if (this.z < 8 && this.game.pitch === -0.45) this.game.pitch = 0;
  }
  depart() {
    if (!this.onboard) {
      this.phase = 'leave';
      return;
    }
    this.phase = 'run';
    const track = this.line.tracks[Math.min(this.index, this.index + this.dir)];
    this.path = this.dir === 1 ? track : track.slice().reverse();
    this.cumulative = [0];
    for (let i = 1; i < this.path.length; i++)
      this.cumulative.push(this.cumulative.at(-1) + dist(this.path[i - 1], this.path[i]));
    this.length = this.cumulative.at(-1);
    this.duration = clamp(this.length / 140, 6, 23);
  }
  advance(dt) {
    const g = this.game;
    this.timer += dt;
    const change = (phase) => {
      this.timer = this.progress = 0;
      this.phase = phase;
    };
    const t = this.timer;
    switch (this.phase) {
      case 'approach':
        this.progress = Math.min(1, t / 5);
        if (t >= 5) change('opening');
        break;
      case 'opening':
        this.opened = Math.min(1, t / 0.8);
        if (t >= 0.8) {
          change('dwell');
          if (
            this.onboard &&
            (this.requested || !this.next || this.goal === this.stop || this.alightAt === this.stop)
          ) {
            this.requested = false;
            this.alightAt = null;
            this.action();
          }
        }
        break;
      case 'dwell':
        // Door interlock: wait for anyone still passing through.
        if (!this.onboard && this.z > 3 && this.z < 8 && Math.abs(this.x) < 2 && t > 6 && g.speed > 0) {
          this.timer = 6;
          break;
        }
        if (t >= 10 && (this.z < -0.39 || this.z > 0.23)) {
          if (!this.next) {
            this.dir *= -1;
            this.destination = terminus(this.line, this.dir);
            this.next = stations[this.line.stops[this.index + this.dir]];
          }
          change('closing');
        }
        break;
      case 'closing':
        this.opened = Math.max(0, 1 - t / 0.8);
        if (t >= 0.8) {
          change('leave');
          this.depart();
        }
        break;
      case 'leave':
        this.progress = Math.min(1, t / 4);
        if (t >= 4) change('approach');
        break;
      case 'run': {
        const u = Math.min(1, t / this.duration);
        this.progress = u * u * (3 - 2 * u);
        const d = this.progress * this.length;
        let i = 1;
        while (this.cumulative[i] < d && i < this.path.length - 1) i++;
        const f = (d - this.cumulative[i - 1]) / (this.cumulative[i] - this.cumulative[i - 1] || 1);
        [g.x, g.z] = this.path[i].map((p, j) => this.path[i - 1][j] * (1 - f) + p * f);
        if (u >= 1) {
          this.stop = this.next;
          this.index += this.dir;
          this.next = stations[this.line.stops[this.index + this.dir]];
          [g.x, g.z] = this.stop.p;
          change('opening');
          g.toast(label(this.stop));
        }
        break;
      }
    }
    g.dirty = true;
  }
  hud() {
    const el = $('railPanel'),
      s = this.inside ? this.stop : this.near;
    el.hidden = !s;
    if (!s) {
      this.hudKey = null;
      return;
    }
    const stairs = this.z > 8,
      state = this.inside ? this.phase : 'street';
    const time =
      state === 'dwell'
        ? Math.max(0, Math.ceil(10 - this.timer))
        : state === 'run'
          ? Math.ceil(this.duration - this.timer)
          : 0;
    const key = [
      s.id,
      state,
      this.line?.id,
      this.dir,
      stairs,
      this.onboard,
      time,
      this.goal?.id,
      this.requested,
    ].join();
    if (key === this.hudKey) return;
    this.hudKey = key;
    const buttons = $('railButtons');
    buttons.replaceChildren();
    const button = (title, fn) => {
      const b = document.createElement('button');
      b.textContent = title;
      b.onclick = fn;
      buttons.append(b);
    };
    el.style.setProperty('--rail', (this.inside ? this.line : s.routes[0]).color);
    $('railTitle').textContent = this.inside
      ? `${service(this)} · ${state === 'run' ? 'In transit' : s.en}`
      : label(s);
    const status = $('railStatus');
    if (!this.inside) {
      status.textContent = s.routes.map((l) => 'Line ' + l.id).join(' · ');
      button('Enter metro · X', () => this.action());
      return;
    }
    const next = this.next && label(this.next);
    status.textContent = stairs
      ? 'Walk down to the platform · سکو'
      : state === 'run'
        ? `Next · ${next} · ${time}s`
        : state === 'dwell'
          ? `${s.fa} · Doors open · ${time}s`
          : state === 'approach'
            ? 'Train arriving · behind the yellow line'
            : state === 'leave'
              ? 'Train leaving'
              : state === 'opening'
                ? 'Opening doors'
                : 'Doors closing';
    if (this.goal)
      status.textContent +=
        this.goal === s && state !== 'run' ? ' · Destination reached' : ` · To ${this.goal.en}`;
    if (stairs) button('Go to platform · X', () => this.action());
    else if (state === 'dwell') button(this.onboard ? 'Get off · X' : 'Board · X', () => this.action());
    else if (this.onboard)
      button(this.requested ? 'Stop requested ✓' : 'Get off next · X', () => this.action());
    else if (state === 'approach') button('Wait for train · X', () => this.action());
    if (!this.onboard) {
      const leg = this.goal && itinerary(s, this.goal)[0];
      for (const dep of departures(s))
        if (!same(dep, this)) {
          button((same(leg, dep) ? '★ ' : '') + service(dep), () => this.select(dep));
        }
      if (s.street) button('Exit · خروج', () => this.exit());
      else status.textContent += ' · Beyond street map';
    }
  }
}
