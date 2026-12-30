import * as T from '../vendor/three.module.min.js';
import { dialog } from '../metro.js';
import { renderVenue } from '../venues/render.js';
import { centers } from './catalog.js';
import { studies } from './studies.js';
import { rooms } from '../venues/index-data.js';

// Each section is calibrated to its own recorded camera, rather than
// assuming that unrelated photos describe a connected floor plan.
export async function showMall(game, code) {
  const branches = code?.startsWith('study-');
  if (branches) code = code.slice(6);
  const d = dialog(game, branches ? 'Venue studies · مکان‌ها' : 'Mall studies · مراکز خرید', `
    <div id="mallBrowser">
      <div class="sightFilters">
        <select id="mallName" aria-label="${branches ? 'Neighbourhood' : 'Shopping centre'}"></select>
        <select id="mallSection" aria-label="Architectural section"></select>
      </div>
      <div id="mallStage">
        <canvas tabindex="0" aria-label="Drag or use arrows to rotate; plus and minus to zoom"></canvas>
        <span role="status">Loading…</span>
      </div>
      <div class="lineChips">
        <button data-go="-1" aria-label="Previous study">←</button>
        <button data-go="1" aria-label="Next study">→</button>
        <button data-zoom="1.25" aria-label="Zoom out">−</button>
        <button data-zoom=".8" aria-label="Zoom in">+</button>
        <button id="mallReset">Reset view</button>
        <button id="mallLight">Night</button>
        <button id="mallVisit" hidden>Visit in city</button>
        <a id="mallLink" target="_blank" rel="noopener">Open link ↗</a>
      </div>
      <details><summary>Photo references &amp; estimates · منابع</summary>
       <p id="mallSeen"></p><p id="mallEstimate"></p><div id="mallSources"></div>
      </details>
    </div>`);
  const el = selector => d.querySelector(selector);
  const mall = el('#mallName'), section = el('#mallSection');
  const canvas = el('#mallStage canvas'), status = el('#mallStage span');
  const titles = branches ? Object.fromEntries(rooms.map(([id,en,fa])=>[id,[en,fa]])) : studies;
  const groups = branches ? [
    ['i','Iranshahr','ایرانشهر'], ['s','Sanaei','سنایی'],
    ['n','Nofel Loshato','نوفل لوشاتو'], ['e','Enghelab','انقلاب'],
  ].map(([id,name,fa])=>({id,name,fa,
    sections:rooms.filter(([key])=>key[0]===id).map(([code])=>({code}))})) : centers;
  const available = groups.filter(c => c.sections.some(s => titles[s.code]));
  for (const c of available) mall.add(new Option(`${c.name} · ${c.fa}`, c.id));
  if (!available.length) {
    status.textContent = 'No published studies yet';
    return;
  }
  const selected = available.find(c => c.sections.some(s => s.code === code));
  if (selected) mall.value = selected.id;
  const renderer = new T.WebGLRenderer({canvas, antialias:true});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  renderer.outputColorSpace = T.SRGBColorSpace;
  const camera = new T.PerspectiveCamera(55,1,.028,1500);
  const scene = new T.Scene();
  scene.environment = game.scene.environment;
  const sun = new T.DirectionalLight(), hemi = new T.HemisphereLight(0xfff8ec,0xb7afac);
  sun.position.set(-5,9,6);
  scene.add(sun,hemi);
  const target = new T.Vector3(), orbit = new T.Spherical(), home = new T.Spherical();
  let root, request = 0, drag, closed = false, frame;
  const paint = () => {
    if (closed || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!root || !canvas.clientWidth || !canvas.clientHeight) return;
      const {clientWidth:w,clientHeight:h} = canvas;
      camera.aspect = w/h;
      camera.fov = Math.min(87, 55/Math.min(1,camera.aspect));
      camera.updateProjectionMatrix();
      camera.position.setFromSpherical(orbit).add(target);
      camera.lookAt(target);
      renderer.setSize(w,h,false);
      renderer.render(scene,camera);
    });
  };
  function lighting(night) {
    scene.userData.sky = night ? 'night' : 'day';
    scene.background = new T.Color(night ? 0x11192b : 0xb7cede);
    scene.environmentIntensity = night ? .18 : .82;
    hemi.intensity = night ? .37 : 1.48;
    sun.intensity = night ? .21 : 2.05;
    sun.color.setHex(night ? 0xb9ccff : 0xfff3da);
    el('#mallLight').textContent = night ? 'Day' : 'Night';
    paint();
  }
  const dispose = object => {
    if (!object) return;
    object.removeFromParent();
    object.traverse(m => m.geometry?.dispose());
  };
  async function load() {
    const key = section.value, job = ++request;
    status.hidden = false;
    status.textContent = 'Loading…';
    el('#mallLink').href = `#${branches ? 'study-' : ''}${key}`;
    el('#mallVisit').hidden = true;
    el('#mallSources').replaceChildren();
    el('#mallSeen').textContent = el('#mallEstimate').textContent = '';
    try {
      const {section,venue,draw} = branches ? await import(`../venues/${key}.js`) : await import(`./${key}.js`);
      if (job !== request) return;
      const info = venue ?? section;
      const next = await renderVenue({venue:venue ?? {name:info.title},draw});
      if (job !== request) return dispose(next);
      dispose(root);
      scene.add(root = next);
      if (venue) {
        const [u,v,pitch] = venue.eye;
        const [a,b] = venue.aim;
        target.set(a,1.65 + Math.tan(pitch)*Math.hypot(u-a,v-b),b);
        home.setFromVector3(new T.Vector3(u,1.65,v).sub(target));
        el('#mallVisit').hidden = false;
        el('#mallVisit').onclick = () => {
          d.close();
          game.jump(rooms.find(([id]) => id === key).slice(3,5));
        };
      } else {
        target.fromArray(info.target);
        home.setFromVector3(new T.Vector3().fromArray(info.camera).sub(target));
      }
      orbit.copy(home);
      lighting(/night|evening|illuminated exterior/i.test(info.title ?? info.name));
      status.hidden = true;
      el('#mallSeen').textContent = info.observed;
      el('#mallEstimate').textContent = info.estimated;
      for (const [i,url] of info.photos.entries()) {
        if (!/^https?:\/\//i.test(url)) continue;
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${i+1} · ${link.hostname}`;
        el('#mallSources').append(link);
      }
      canvas.dataset.code = key;
      paint();
    } catch (error) {
      if (job !== request) return;
      console.warn('Mall study unavailable',key,error);
      status.textContent = 'Could not load section. Choose another view.';
    }
  }
  function fill() {
    section.replaceChildren();
    for (const {code:key} of available.find(c => c.id === mall.value).sections)
      if (titles[key]) section.add(new Option(`${key} · ${titles[key].join(' · ')}`,key));
    if (code && titles[code]) section.value = code;
    code = null;
    load();
  }
  const zoom = scale => {
    orbit.radius = T.MathUtils.clamp(orbit.radius * scale, home.radius*.16,home.radius*2.7);
    paint();
  };
  function turn(dx,dy) {
    orbit.theta -= dx;
    orbit.phi = T.MathUtils.clamp(orbit.phi - dy,.05,Math.PI-.05);
    paint();
  }
  const observer = new ResizeObserver(paint);
  observer.observe(canvas);
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    drag = e;
  };
  canvas.onpointermove = e => {
    if (drag?.pointerId !== e.pointerId) return;
    turn(.006*(e.clientX-drag.clientX),.006*(e.clientY-drag.clientY));
    drag = e;
  };
  canvas.onlostpointercapture = () => drag = null;
  canvas.onwheel = e => { e.preventDefault(); zoom(Math.exp(.001*e.deltaY)); };
  canvas.onkeydown = e => {
    if (['+','=','-'].includes(e.key)) zoom(e.key === '-' ? 1.2 : .83);
    else if (e.key.startsWith('Arrow')) turn(
      e.key==='ArrowRight' ? .09 : e.key==='ArrowLeft' ? -.09 : 0,
      e.key==='ArrowDown' ? .09 : e.key==='ArrowUp' ? -.09 : 0);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  for (const b of d.querySelectorAll('[data-go]')) b.onclick = () => {
    section.selectedIndex = (section.selectedIndex + Number(b.dataset.go) + section.length) % section.length;
    load();
  };
  for (const b of d.querySelectorAll('[data-zoom]')) b.onclick = () => zoom(Number(b.dataset.zoom));
  el('#mallReset').onclick = () => { orbit.copy(home); paint(); };
  el('#mallLight').onclick = () => lighting(scene.userData.sky !== 'night');
  d.addEventListener('close', () => {
    closed = true;
    ++request;
    observer.disconnect();
    cancelAnimationFrame(frame);
    dispose(root);
    renderer.dispose();
    renderer.forceContextLoss();
  }, {once:true});
  mall.onchange = fill;
  section.onchange = load;
  fill();
}
