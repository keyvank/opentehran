import * as T from './vendor/three.module.min.js';
import { miladModel } from './milad.js';

export function towerViewer(canvas, context, motion) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1200);
  const tower = miladModel(scene);
  const sun = new T.DirectionalLight(0xffeed9, 2.45);
  const rim = new T.DirectionalLight(0xc9e4ff, 2);
  sun.position.set(-5, 6, 4);
  rim.position.set(3, 3, -4);
  scene.add(sun, rim, new T.HemisphereLight(0xfafcff, 0x9caec9, 1.94));
  const base = new T.Mesh(new T.CylinderGeometry(67, 63, 9, 96), new T.MeshLambertMaterial({ color: 0xf1eddf }));
  base.position.y = -4.5;
  scene.add(base);

  const panel = canvas.parentElement;
  const spin = panel.querySelector('#spin');
  const zoom = panel.querySelector('#zoom');
  let visible = false, auto = !motion.matches, full = false;
  let frame, last = 0, drag, progress = 0;
  function labels() {
    const fa = document.documentElement.lang === 'fa';
    const label = (button, en, faText) => button.ariaLabel = button.title = fa ? faText : en;
    label(canvas, 'Drag or use the arrow keys to rotate Milad Tower', 'با کشیدن یا کلیدهای جهت، برج میلاد را بچرخانید');
    if (auto) label(spin, 'Pause rotation', 'توقف چرخش');
    else label(spin, 'Start rotation', 'شروع چرخش');
    if (full) label(zoom, 'Zoom in on the observation deck', 'نمای نزدیک سکوی دید');
    else label(zoom, 'View whole tower', 'نمای کامل برج');
    spin.classList.toggle('paused', !auto);
    zoom.classList.toggle('full', full);
  }

  // Render on demand when stationary. Never run the loop below the fold.
  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = null;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    if (auto && !drag) tower.rotation.y += dt * 0.29;
    const step = motion.matches ? 1 : dt * 1.65;
    progress = full ? Math.min(1, progress + step) : Math.max(0, progress - step);
    const t = progress * progress * (3 - 2 * progress);
    const aspect = panel.clientWidth / panel.clientHeight;
    const span = Math.max(126, 116 / aspect);
    const size = span + (527 - span) * t;
    camera.top = size / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    const focus = 274 - 61 * t;
    camera.position.set(0, focus - 94 + 200 * t, 520);
    camera.lookAt(0, focus, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if ((auto && !drag) || progress !== Number(full)) schedule();
  }
  function resize() {
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.setSize(panel.clientWidth, panel.clientHeight, false);
    schedule();
  }
  function rotate(delta) {
    tower.rotation.y += delta;
    schedule();
  }
  canvas.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, id: e.pointerId };
  };
  canvas.onpointermove = e => {
    if (drag?.id !== e.pointerId) return;
    rotate((e.clientX - drag.x) * 5 / panel.clientWidth);
    drag.x = e.clientX;
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    schedule();
  };
  canvas.onkeydown = e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    rotate(e.key === 'ArrowRight' ? 0.2 : -0.2);
  };
  function play(value) {
    auto = value;
    labels();
    schedule();
  }
  spin.onclick = () => play(!auto);
  zoom.onclick = () => {
    full = !full;
    labels();
    schedule();
  };
  motion.addEventListener('change', () => play(!motion.matches));
  document.addEventListener('visibilitychange', schedule);
  new ResizeObserver(resize).observe(panel);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(panel);
  labels();
  canvas.hidden = panel.querySelector('.viewer-actions').hidden = false;
  panel.querySelector('img').hidden = true;
  return { labels };
}
